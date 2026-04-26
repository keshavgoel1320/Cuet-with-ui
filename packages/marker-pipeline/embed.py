from __future__ import annotations

import json
import pickle
from pathlib import Path

import numpy as np
from sentence_transformers import SentenceTransformer


MODEL_NAME = "BAAI/bge-base-en-v1.5"
EXPECTED_DIMENSION = 768


def embed_book(book_slug: str, output_dir: str | Path = "output") -> np.ndarray:
    book_dir = Path(output_dir) / book_slug
    chunks_path = book_dir / "chunks.json"
    with chunks_path.open("r", encoding="utf-8") as f:
        chunks = json.load(f)

    texts = [chunk.get("enriched_text") or chunk["text"] for chunk in chunks]
    chunk_ids = [chunk["chunk_id"] for chunk in chunks]

    model = SentenceTransformer(MODEL_NAME)
    embeddings = model.encode(
        texts,
        normalize_embeddings=True,
        convert_to_numpy=True,
        show_progress_bar=True,
    ).astype(np.float32, copy=False)

    if embeddings.ndim != 2 or embeddings.shape[1] != EXPECTED_DIMENSION:
        raise ValueError(f"Expected embeddings shape (N, {EXPECTED_DIMENSION}), got {embeddings.shape}")

    np.save(book_dir / "embeddings.npy", embeddings)
    with (book_dir / "chunk_id_map.pkl").open("wb") as f:
        pickle.dump(chunk_ids, f)
    return embeddings


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(description="Create normalized BGE embeddings for a book's chunks.")
    parser.add_argument("book_slug")
    args = parser.parse_args()
    array = embed_book(args.book_slug)
    print(f"wrote embeddings.npy with shape {array.shape}")
