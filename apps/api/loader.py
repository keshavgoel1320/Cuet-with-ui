"""Load structured NCERT pipeline artifacts for downstream RAG."""

from __future__ import annotations

import json
import pickle
from pathlib import Path
from typing import Iterable

import numpy as np
from langchain_core.documents import Document

from config import ARTIFACT_OUTPUT_FOLDER


REQUIRED_BOOK_FILES = {
    "chunks.json",
    "elements.json",
    "embeddings.npy",
    "chunk_id_map.pkl",
}


def _normalise_book_slugs(book_slugs: Iterable[str] | None) -> set[str] | None:
    if book_slugs is None:
        return None
    slugs = {slug.strip() for slug in book_slugs if slug.strip()}
    return slugs or None


def _bm25_body(chunk: dict) -> str:
    return "\n".join(
        [
            chunk.get("chapter") or "",
            chunk.get("section") or "",
            chunk.get("subsection") or "",
            chunk.get("enriched_text") or "",
            chunk.get("text") or "",
        ]
    ).strip()


def _validate_book_files(book_dir: Path) -> None:
    missing = sorted(name for name in REQUIRED_BOOK_FILES if not (book_dir / name).exists())
    if missing:
        raise FileNotFoundError(f"{book_dir} is missing required files: {', '.join(missing)}")


def _resolve_elements(
    chunk: dict,
    elements_by_id: dict[str, dict],
    book_dir: Path,
) -> list[dict]:
    resolved: list[dict] = []
    for elem_id in chunk.get("associated_elements") or []:
        if elem_id not in elements_by_id:
            raise ValueError(
                f"Chunk {chunk.get('chunk_id')} references missing element {elem_id}"
            )

        element = dict(elements_by_id[elem_id])
        file_path = element.get("file_path")
        if file_path:
            element["relative_file_path"] = str(Path(file_path).as_posix())
            element["file_path"] = str((book_dir / file_path).resolve())
        resolved.append(element)
    return resolved


def _document_for_chunk(
    *,
    book_slug: str,
    book_dir: Path,
    chunk: dict,
    elements: list[dict],
    embedding: np.ndarray,
    embedding_row: int,
) -> Document:
    chunk_id = chunk["chunk_id"]
    page_start = chunk.get("page_start")
    page_end = chunk.get("page_end")
    section = chunk.get("section")
    subsection = chunk.get("subsection")

    metadata = {
        "source": f"{book_slug}:{chunk_id}",
        "book_slug": book_slug,
        "book": book_slug,
        "chunk_id": chunk_id,
        "text": chunk.get("text") or "",
        "enriched_text": chunk.get("enriched_text") or "",
        "chapter": chunk.get("chapter"),
        "section": section,
        "subsection": subsection,
        "subheading": subsection or section or "",
        "page_start": page_start,
        "page_end": page_end,
        "page": page_start,
        "associated_elements": list(chunk.get("associated_elements") or []),
        "elements": elements,
        "book_output_dir": str(book_dir.resolve()),
        "bm25_body": _bm25_body(chunk),
        "embedding": embedding.astype("float32", copy=False),
        "embedding_row": embedding_row,
    }
    return Document(page_content=chunk.get("text") or "", metadata=metadata)


def load_artifact_book(book_dir: str | Path) -> list[Document]:
    """Load and validate one ``output/<book_slug>/`` artifact folder."""
    book_dir = Path(book_dir)
    book_slug = book_dir.name
    _validate_book_files(book_dir)

    with (book_dir / "chunks.json").open("r", encoding="utf-8") as f:
        chunks = json.load(f)
    if not isinstance(chunks, list):
        raise ValueError(f"{book_dir / 'chunks.json'} must be a JSON array")

    with (book_dir / "elements.json").open("r", encoding="utf-8") as f:
        elements_by_id = json.load(f)
    if not isinstance(elements_by_id, dict):
        raise ValueError(f"{book_dir / 'elements.json'} must be a JSON object")

    embeddings = np.load(book_dir / "embeddings.npy").astype("float32", copy=False)
    if embeddings.ndim != 2 or embeddings.shape[1] != 768:
        raise ValueError(
            f"{book_dir / 'embeddings.npy'} must have shape (N, 768); got {embeddings.shape}"
        )

    with (book_dir / "chunk_id_map.pkl").open("rb") as f:
        chunk_id_map = pickle.load(f)
    if not isinstance(chunk_id_map, list):
        raise ValueError(f"{book_dir / 'chunk_id_map.pkl'} must contain a list")
    if len(chunk_id_map) != embeddings.shape[0]:
        raise ValueError(
            f"{book_slug}: chunk_id_map has {len(chunk_id_map)} IDs but embeddings has "
            f"{embeddings.shape[0]} rows"
        )

    chunks_by_id = {chunk["chunk_id"]: chunk for chunk in chunks}
    missing_chunks = [chunk_id for chunk_id in chunk_id_map if chunk_id not in chunks_by_id]
    if missing_chunks:
        sample = ", ".join(missing_chunks[:5])
        raise ValueError(f"{book_slug}: chunk_id_map references missing chunks: {sample}")

    docs: list[Document] = []
    for row_index, chunk_id in enumerate(chunk_id_map):
        chunk = chunks_by_id[chunk_id]
        elements = _resolve_elements(chunk, elements_by_id, book_dir)
        docs.append(
            _document_for_chunk(
                book_slug=book_slug,
                book_dir=book_dir,
                chunk=chunk,
                elements=elements,
                embedding=embeddings[row_index],
                embedding_row=row_index,
            )
        )

    return docs


def load_and_split(
    folder: str | Path | None = None,
    book_slugs: Iterable[str] | None = None,
) -> list[Document]:
    """
    Load structured pipeline artifacts as retrieval-ready chunk Documents.

    The name is kept for compatibility with the previous PDF loader entrypoint.
    No PDF ingestion, splitting, or marker output reading happens here.
    """
    output_dir = Path(folder or ARTIFACT_OUTPUT_FOLDER)
    selected_slugs = _normalise_book_slugs(book_slugs)
    all_docs: list[Document] = []

    for chunk_file in output_dir.rglob("chunks.json"):
        book_dir = chunk_file.parent
        if selected_slugs and book_dir.name not in selected_slugs:
            continue
        try:
            docs = load_artifact_book(book_dir)
            all_docs.extend(docs)
            print(f"  Loaded {book_dir.name}: {len(docs)} chunks")
        except Exception as exc:
            print(f"  Failed to load {book_dir.name}: {exc}")

    if not all_docs:
        raise RuntimeError(f"No artifact chunks loaded from {output_dir}")

    print(f"\nTotal artifact chunks loaded: {len(all_docs)}")
    return all_docs
