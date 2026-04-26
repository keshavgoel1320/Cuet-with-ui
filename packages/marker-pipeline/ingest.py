from __future__ import annotations

import json
import re
import shutil
import subprocess
import sys
import time
import uuid
from pathlib import Path
from typing import Any

import google.auth
from google import genai
from google.genai import types
from tqdm import tqdm


MIN_FLUSH_CHARS = 80
MIN_CHUNK_WORDS = 150
MAX_CHUNK_WORDS = 400
CHUNK_OVERLAP_WORDS = 50

SYSTEM_PROMPT = (
    "You are processing a chunk from an NCERT textbook.\n"
    "Return only a raw JSON object. No markdown, no backticks, no "
    "preamble, no explanation. Schema exactly:\n"
    '{"summary": "one sentence describing what this chunk covers",\n'
    '"questions": ["question1", "question2", "question3"]}\n'
    "Questions must be specific things a student could ask that this "
    "chunk directly and completely answers."
)
GEMINI_SCOPES = ["https://www.googleapis.com/auth/cloud-platform"]
ENRICHMENT_RESPONSE_SCHEMA = {
    "type": "object",
    "properties": {
        "summary": {"type": "string"},
        "questions": {
            "type": "array",
            "items": {"type": "string"},
            "minItems": 3,
            "maxItems": 3,
        },
    },
    "required": ["summary", "questions"],
}


def book_slug_from_pdf(pdf_path: str | Path) -> str:
    return Path(pdf_path).stem.lower().replace(" ", "_")


def run_marker(pdf_path: str | Path, output_dir: str | Path = "output") -> Path:
    pdf_path = Path(pdf_path)
    slug = book_slug_from_pdf(pdf_path)
    book_dir = Path(output_dir) / slug
    marker_dir = book_dir / "marker_output"
    marker_dir.mkdir(parents=True, exist_ok=True)

    marker_executable = shutil.which("marker_single") or str(Path(sys.executable).with_name("marker_single"))
    command = [
        marker_executable,
        str(pdf_path),
        "--output_dir",
        str(marker_dir),
        "--output_format",
        "markdown",
        "--disable_multiprocessing",
        "--disable_ocr",
    ]
    result = subprocess.run(command, capture_output=True, text=True)
    if result.returncode != 0 and "output_format" in (result.stderr + result.stdout):
        fallback = ["marker_single", str(pdf_path), "--output_dir", str(marker_dir)]
        result = subprocess.run(fallback, capture_output=True, text=True)
    if result.returncode != 0:
        raise RuntimeError(
            "marker_single failed:\n"
            f"STDOUT:\n{result.stdout}\n"
            f"STDERR:\n{result.stderr}"
        )

    _normalise_marker_artifacts(marker_dir, slug)
    return marker_dir


def parse_marker_output(book_slug: str, output_dir: str | Path = "output") -> tuple[list[dict[str, Any]], dict[str, dict[str, Any]]]:
    book_dir = Path(output_dir) / book_slug
    marker_dir = book_dir / "marker_output"
    figures_dir = book_dir / "figures"
    figures_dir.mkdir(parents=True, exist_ok=True)

    md_path = marker_dir / f"{book_slug}.md"
    if not md_path.exists():
        candidates = sorted(marker_dir.rglob("*.md"))
        if not candidates:
            raise FileNotFoundError(f"No Marker markdown file found for {book_slug}")
        md_path = candidates[0]

    parser = MarkerMarkdownParser(book_slug, marker_dir, figures_dir)
    return parser.parse(md_path)


def normalise_chunk_sizes(chunks: list[dict[str, Any]]) -> list[dict[str, Any]]:
    merged: list[dict[str, Any]] = []
    for chunk in chunks:
        if (
            merged
            and _word_count(chunk["text"]) < MIN_CHUNK_WORDS
            and merged[-1].get("section") == chunk.get("section")
        ):
            predecessor = merged[-1]
            predecessor["text"] = _clean_text(f"{predecessor['text']} {chunk['text']}")
            predecessor["associated_elements"] = _dedupe(
                predecessor["associated_elements"] + chunk["associated_elements"]
            )
            if chunk["page_start"] > predecessor["page_end"]:
                predecessor["page_end"] = chunk["page_start"]
            continue
        merged.append(chunk)

    sized: list[dict[str, Any]] = []
    for chunk in merged:
        words = chunk["text"].split()
        if len(words) <= MAX_CHUNK_WORDS:
            sized.append(chunk)
            continue

        step = MAX_CHUNK_WORDS - CHUNK_OVERLAP_WORDS
        for start in range(0, len(words), step):
            window = words[start : start + MAX_CHUNK_WORDS]
            if not window:
                continue
            sub_chunk = {
                **chunk,
                "chunk_id": str(uuid.uuid4()),
                "text": " ".join(window),
                "associated_elements": list(chunk["associated_elements"]),
            }
            sized.append(sub_chunk)
            if start + MAX_CHUNK_WORDS >= len(words):
                break
    return sized


def enrich_chunks(chunks: list[dict[str, Any]]) -> list[dict[str, Any]]:
    credentials, _ = google.auth.default(scopes=GEMINI_SCOPES)
    project = getattr(credentials, "quota_project_id", None)
    if not project:
        _, project = google.auth.default(scopes=GEMINI_SCOPES)
    if not project:
        raise RuntimeError("Could not determine a Google Cloud project for Vertex AI Gemini enrichment")

    client = genai.Client(
        vertexai=True,
        project=project,
        location="global",
        credentials=credentials,
    )

    for chunk in tqdm(chunks, desc="enriching chunks"):
        try:
            response = client.models.generate_content(
                model="gemini-2.5-flash-lite",
                contents=chunk["text"],
                config=types.GenerateContentConfig(
                    system_instruction=SYSTEM_PROMPT,
                    temperature=0,
                    response_mime_type="application/json",
                    response_schema=ENRICHMENT_RESPONSE_SCHEMA,
                ),
            )
            payload = _parse_json_object(response.text or "")
            summary = str(payload["summary"]).strip()
            questions = [str(item).strip() for item in payload["questions"]]
            if len(questions) < 3 or not summary or any(not q for q in questions[:3]):
                raise ValueError("Gemini response did not match the enrichment schema")
            questions = questions[:3]
            chunk["enriched_text"] = f"{summary} {' '.join(questions)}"
        except Exception as exc:
            chunk["enriched_text"] = chunk["text"]
            print(
                f"enrichment failed for chunk_id {chunk['chunk_id']}, using raw text "
                f"({type(exc).__name__}: {exc})"
            )
        time.sleep(0.5)
    return chunks


def save_outputs(
    book_slug: str,
    chunks: list[dict[str, Any]],
    elements: dict[str, dict[str, Any]],
    output_dir: str | Path = "output",
) -> Path:
    book_dir = Path(output_dir) / book_slug
    book_dir.mkdir(parents=True, exist_ok=True)
    with (book_dir / "chunks.json").open("w", encoding="utf-8") as f:
        json.dump(chunks, f, indent=2, ensure_ascii=False)
    with (book_dir / "elements.json").open("w", encoding="utf-8") as f:
        json.dump(elements, f, indent=2, ensure_ascii=False)
    return book_dir


def ingest_pdf(pdf_path: str | Path, output_dir: str | Path = "output") -> tuple[str, Path, list[dict[str, Any]], dict[str, dict[str, Any]]]:
    slug = book_slug_from_pdf(pdf_path)
    run_marker(pdf_path, output_dir)
    chunks, elements = parse_marker_output(slug, output_dir)
    chunks = normalise_chunk_sizes(chunks)
    chunks = enrich_chunks(chunks)
    book_dir = save_outputs(slug, chunks, elements, output_dir)
    return slug, book_dir, chunks, elements


class MarkerMarkdownParser:
    def __init__(self, book_slug: str, marker_dir: Path, figures_dir: Path) -> None:
        self.book_slug = book_slug
        self.marker_dir = marker_dir
        self.figures_dir = figures_dir
        self.heading_stack: list[str | None] = [None, None, None]
        self.current_page = 1
        self.text_buf: list[str] = []
        self.elem_buf: list[str] = []
        self.buf_page_start: int | None = None
        self.chunks: list[dict[str, Any]] = []
        self.elements: dict[str, dict[str, Any]] = {}

    def parse(self, md_path: Path) -> tuple[list[dict[str, Any]], dict[str, dict[str, Any]]]:
        lines = md_path.read_text(encoding="utf-8").splitlines()
        table_buf: list[str] = []
        formula_buf: list[str] = []
        in_formula = False

        for line in lines:
            if table_buf and not _is_table_line(line):
                self.register_table(table_buf)
                table_buf = []

            if in_formula:
                formula_buf.append(line)
                if _formula_closes(formula_buf):
                    self.register_formula(formula_buf)
                    formula_buf = []
                    in_formula = False
                continue

            page_match = re.fullmatch(r"\{PAGE_(\d+)\}", line.strip())
            if page_match:
                self.current_page = int(page_match.group(1))
                continue

            heading_level = _heading_level(line)
            if heading_level:
                self.flush()
                heading_text = _clean_text(line.lstrip("#").strip())
                self.heading_stack[heading_level - 1] = heading_text
                for index in range(heading_level, 3):
                    self.heading_stack[index] = None
                continue

            if _is_table_line(line):
                table_buf.append(line)
                continue

            if line.strip().startswith("$$"):
                formula_buf = [line]
                if _formula_closes(formula_buf):
                    self.register_formula(formula_buf)
                    formula_buf = []
                else:
                    in_formula = True
                continue

            figure = re.fullmatch(r"\s*!\[(.*?)\]\((.*?)\)\s*", line)
            if figure:
                self.register_figure(figure.group(1), figure.group(2))
                continue

            if not line.strip():
                self._append_text(" ")
                continue

            self._append_text(line.strip())

        if table_buf:
            self.register_table(table_buf)
        if formula_buf:
            self.register_formula(formula_buf)
        self.flush()
        return self.chunks, self.elements

    def register_table(self, table_buf: list[str]) -> None:
        elem_id = self._new_elem_id("table")
        self.elements[elem_id] = {
            **self._element_base(elem_id, "table"),
            "raw_content": "\n".join(table_buf),
            "caption": None,
            "file_path": None,
        }
        self.elem_buf.append(elem_id)

    def register_formula(self, formula_buf: list[str]) -> None:
        elem_id = self._new_elem_id("formula")
        self.elements[elem_id] = {
            **self._element_base(elem_id, "formula"),
            "raw_content": "\n".join(formula_buf),
            "caption": None,
            "file_path": None,
        }
        self.elem_buf.append(elem_id)

    def register_figure(self, caption: str, src_filename: str) -> None:
        elem_id = self._new_elem_id("figure")
        source = self._find_figure_source(src_filename)
        destination = self.figures_dir / f"{elem_id}.png"
        if source and source.exists():
            shutil.copy2(source, destination)
        self.elements[elem_id] = {
            **self._element_base(elem_id, "figure"),
            "raw_content": None,
            "caption": caption,
            "file_path": f"figures/{elem_id}.png",
        }
        self.elem_buf.append(elem_id)

    def flush(self) -> None:
        text = _clean_text(" ".join(self.text_buf))
        if len(text) >= MIN_FLUSH_CHARS:
            self.chunks.append(
                {
                    "chunk_id": str(uuid.uuid4()),
                    "text": text,
                    "page_start": self.buf_page_start or self.current_page,
                    "page_end": self.current_page,
                    "chapter": self.heading_stack[0],
                    "section": self.heading_stack[1],
                    "subsection": self.heading_stack[2],
                    "associated_elements": _dedupe(self.elem_buf),
                }
            )
        self.text_buf = []
        self.elem_buf = []
        self.buf_page_start = None

    def _append_text(self, text: str) -> None:
        if self.buf_page_start is None and text.strip():
            self.buf_page_start = self.current_page
        self.text_buf.append(text)

    def _element_base(self, elem_id: str, elem_type: str) -> dict[str, Any]:
        return {
            "elem_id": elem_id,
            "type": elem_type,
            "page": self.current_page,
            "chapter": self.heading_stack[0],
            "section": self.heading_stack[1],
            "subsection": self.heading_stack[2],
        }

    def _new_elem_id(self, prefix: str) -> str:
        while True:
            elem_id = f"{prefix}_{uuid.uuid4().hex[:8]}"
            if elem_id not in self.elements:
                return elem_id

    def _find_figure_source(self, src_filename: str) -> Path | None:
        raw = src_filename.strip()
        candidates = [
            self.marker_dir / raw,
            self.marker_dir / f"{self.book_slug}_images" / Path(raw).name,
        ]
        for candidate in candidates:
            if candidate.exists():
                return candidate
        matches = list(self.marker_dir.rglob(Path(raw).name))
        return matches[0] if matches else None


def _normalise_marker_artifacts(marker_dir: Path, slug: str) -> None:
    md_candidates = sorted(marker_dir.rglob("*.md"))
    if md_candidates:
        target_md = marker_dir / f"{slug}.md"
        if md_candidates[0].resolve() != target_md.resolve():
            shutil.copy2(md_candidates[0], target_md)

    meta_candidates = sorted(marker_dir.rglob("*_meta.json")) + sorted(marker_dir.rglob("meta.json"))
    if meta_candidates:
        target_meta = marker_dir / f"{slug}_meta.json"
        if meta_candidates[0].resolve() != target_meta.resolve():
            shutil.copy2(meta_candidates[0], target_meta)

    image_dirs = [path for path in marker_dir.rglob("*_images") if path.is_dir()]
    if image_dirs:
        target_images = marker_dir / f"{slug}_images"
        if image_dirs[0].resolve() != target_images.resolve() and not target_images.exists():
            shutil.copytree(image_dirs[0], target_images)


def _heading_level(line: str) -> int | None:
    match = re.match(r"^(#{1,3})\s+(.+)$", line)
    return len(match.group(1)) if match else None


def _is_table_line(line: str) -> bool:
    stripped = line.strip()
    return stripped.startswith("|") and "|" in stripped[1:]


def _formula_closes(lines: list[str]) -> bool:
    return "\n".join(lines).count("$$") >= 2


def _clean_text(text: str) -> str:
    return re.sub(r"\s+", " ", text).strip()


def _word_count(text: str) -> int:
    return len(text.split())


def _dedupe(values: list[str]) -> list[str]:
    return list(dict.fromkeys(values))


def _parse_json_object(text: str) -> dict[str, Any]:
    stripped = text.strip()
    if stripped.startswith("```"):
        stripped = re.sub(r"^```(?:json)?", "", stripped, flags=re.IGNORECASE).strip()
        stripped = re.sub(r"```$", "", stripped).strip()
    return json.loads(stripped)


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(description="Run Marker parsing, chunking, enrichment, and JSON artifact generation.")
    parser.add_argument("pdf_path")
    args = parser.parse_args()
    slug, book_dir, chunks, elements = ingest_pdf(args.pdf_path)
    print(f"wrote {len(chunks)} chunks and {len(elements)} elements to {book_dir}")
