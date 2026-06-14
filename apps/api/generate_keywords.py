"""One-time script to generate keyword strings and preload chunk IDs per chapter.

Run once:  uv run python generate_keywords.py

Outputs:
  - chapter_keywords.json   — AI-generated keyword strings per chapter
  - chapter_chunk_ids.json  — top-50 chunk IDs per chapter (from hybrid search)

Both files are committed to the repo so the server never needs to regenerate them.
"""

from __future__ import annotations

import json
from pathlib import Path

# Ensure config / .env is loaded before any other imports
from config import *  # noqa: F401,F403

from chapter_index import generate_all_keyword_strings, _load_cache, _chapter_key, CHAPTERS
from rag_pipeline import RAGEngine

CHUNK_IDS_FILE = Path(__file__).parent / "chapter_chunk_ids.json"
PRELOAD_K = 50  # top 50 chunks per chapter


def main() -> None:
    # ── Step 1: Generate keyword strings (LLM calls) ──────────
    print("=" * 60)
    print("Step 1: Generating keyword strings for all chapters...")
    print("=" * 60)
    keyword_cache = generate_all_keyword_strings(force=True)
    print(f"\nKeyword strings ready: {len(keyword_cache)} chapters\n")

    # ── Step 2: Load RAG engine (builds FAISS + BM25) ─────────
    print("=" * 60)
    print("Step 2: Loading RAG engine (this takes ~30s)...")
    print("=" * 60)
    engine = RAGEngine()
    print(f"Engine loaded: {len(engine.docs)} docs\n")

    # ── Step 3: Preload chunk IDs via hybrid search ───────────
    print("=" * 60)
    print("Step 3: Running hybrid search for each chapter...")
    print("=" * 60)

    chunk_ids_map: dict[str, list[str]] = {}

    for subject_slug, classes in CHAPTERS.items():
        for class_level, chapters in classes.items():
            for ch in chapters:
                key = _chapter_key(subject_slug, class_level, ch["slug"])
                keyword_string = keyword_cache.get(key, "")

                if not keyword_string:
                    print(f"  WARN: No keyword string for {key}, using chapter name")
                    keyword_string = ch["name"]

                # Run hybrid search to get top chunks
                results = engine._hybrid_search(keyword_string, k=PRELOAD_K)
                chunk_ids = [
                    doc.metadata.get("chunk_id", "")
                    for doc, _, _, _ in results
                    if doc.metadata.get("chunk_id")
                ]
                chunk_ids_map[key] = chunk_ids
                print(f"  {key}: {len(chunk_ids)} chunks")

    # ── Step 4: Save chunk IDs to disk ────────────────────────
    with open(CHUNK_IDS_FILE, "w", encoding="utf-8") as f:
        json.dump(chunk_ids_map, f, indent=2, ensure_ascii=False)

    print(f"\nSaved chunk IDs to {CHUNK_IDS_FILE}")
    print(f"Total chapters: {len(chunk_ids_map)}")
    total_chunks = sum(len(v) for v in chunk_ids_map.values())
    print(f"Total chunk references: {total_chunks}")
    print("\nDone! Both chapter_keywords.json and chapter_chunk_ids.json are ready.")


if __name__ == "__main__":
    main()
