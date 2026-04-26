from __future__ import annotations

import json
import pickle
import sys
from pathlib import Path
from typing import Any

import numpy as np


REQUIRED_CHUNK_FIELDS = {
    "chunk_id",
    "text",
    "page_start",
    "page_end",
    "chapter",
    "section",
    "subsection",
    "associated_elements",
    "enriched_text",
}
VALID_ELEMENT_TYPES = {"table", "formula", "figure"}


def validate_book(book_slug: str, output_dir: str | Path = "output") -> bool:
    book_dir = Path(output_dir) / book_slug
    results: list[tuple[str, bool, str | None]] = []

    chunks: Any = None
    elements: Any = None

    try:
        with (book_dir / "chunks.json").open("r", encoding="utf-8") as f:
            chunks = json.load(f)
        results.append(("chunks.json valid JSON", True, None))
    except Exception as exc:
        results.append(("chunks.json valid JSON", False, str(exc)))

    results.append(("chunks.json top-level array", isinstance(chunks, list), None))
    if isinstance(chunks, list):
        results.append(("every chunk has all 9 required fields", all(REQUIRED_CHUNK_FIELDS <= set(chunk) for chunk in chunks), None))
        results.append(("no chunk.text contains |---, $$, or ![", all("|---" not in chunk.get("text", "") and "$$" not in chunk.get("text", "") and "![" not in chunk.get("text", "") for chunk in chunks), None))
        results.append(("no chunk has empty or null text or chunk_id", all(bool(chunk.get("text")) and bool(chunk.get("chunk_id")) for chunk in chunks), None))
        results.append(("word count: no chunk under 10 words, none over 500 words", all(10 <= len(chunk.get("text", "").split()) <= 500 for chunk in chunks), None))

    try:
        with (book_dir / "elements.json").open("r", encoding="utf-8") as f:
            elements = json.load(f)
        results.append(("elements.json valid JSON", True, None))
    except Exception as exc:
        results.append(("elements.json valid JSON", False, str(exc)))

    results.append(("elements.json top-level object", isinstance(elements, dict), None))
    if isinstance(elements, dict):
        results.append(("every key matches its object's elem_id field", all(key == value.get("elem_id") for key, value in elements.items()), None))
        results.append(("type is one of: table, formula, figure", all(value.get("type") in VALID_ELEMENT_TYPES for value in elements.values()), None))
        results.append(("tables: raw_content non-null, contains |", all(value.get("type") != "table" or (value.get("raw_content") is not None and "|" in value.get("raw_content", "")) for value in elements.values()), None))
        results.append(("formulas: raw_content starts with $$", all(value.get("type") != "formula" or str(value.get("raw_content", "")).startswith("$$") for value in elements.values()), None))
        results.append(("figures: raw_content null, file_path non-null, corresponding file exists in figures/", _figures_are_valid(book_dir, elements), None))
        if isinstance(chunks, list):
            associated_ids = {
                elem_id
                for chunk in chunks
                for elem_id in chunk.get("associated_elements", [])
            }
            results.append(("every associated elem_id exists in elements.json", associated_ids <= set(elements), None))

    embeddings = None
    chunk_id_map = None
    try:
        embeddings = np.load(book_dir / "embeddings.npy")
        results.append(("embeddings.npy readable", True, None))
    except Exception as exc:
        results.append(("embeddings.npy readable", False, str(exc)))

    try:
        with (book_dir / "chunk_id_map.pkl").open("rb") as f:
            chunk_id_map = pickle.load(f)
        results.append(("chunk_id_map.pkl readable", True, None))
    except Exception as exc:
        results.append(("chunk_id_map.pkl readable", False, str(exc)))

    if isinstance(chunks, list) and embeddings is not None:
        results.append(("embeddings.npy shape[0] == len(chunks.json)", embeddings.shape[0] == len(chunks), None))
        results.append(("shape[1] == 768, dtype float32", embeddings.ndim == 2 and embeddings.shape[1] == 768 and embeddings.dtype == np.float32, None))
        if embeddings.shape[0] > 0:
            norm = float(np.linalg.norm(embeddings[0]))
            results.append(("np.linalg.norm(embeddings[0]) is between 0.99 and 1.01", 0.99 <= norm <= 1.01, None))
        else:
            results.append(("np.linalg.norm(embeddings[0]) is between 0.99 and 1.01", False, "no embeddings"))

    if isinstance(chunks, list) and chunk_id_map is not None:
        results.append(("chunk_id_map.pkl length == len(chunks.json)", len(chunk_id_map) == len(chunks), None))

    for label, passed, detail in results:
        suffix = f" - {detail}" if detail else ""
        print(f"{'PASS' if passed else 'FAIL'} {label}{suffix}")
    return all(passed for _, passed, _ in results)


def _figures_are_valid(book_dir: Path, elements: dict[str, dict[str, Any]]) -> bool:
    for value in elements.values():
        if value.get("type") != "figure":
            continue
        file_path = value.get("file_path")
        if value.get("raw_content") is not None or not file_path:
            return False
        if not (book_dir / file_path).exists():
            return False
    return True


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: validate.py <book_slug>")
        raise SystemExit(2)
    raise SystemExit(0 if validate_book(sys.argv[1]) else 1)
