from __future__ import annotations

import sys
from pathlib import Path

from embed import embed_book
from ingest import (
    book_slug_from_pdf,
    enrich_chunks,
    normalise_chunk_sizes,
    parse_marker_output,
    run_marker,
    save_outputs,
)


import argparse

def main() -> int:
    parser = argparse.ArgumentParser(description="Run Marker pipeline on a PDF.")
    parser.add_argument("pdf_path", help="Path to the input PDF file")
    parser.add_argument("--output-dir", default="output", help="Directory to save the artifacts")
    args = parser.parse_args()

    pdf_path = Path(args.pdf_path)
    if not pdf_path.exists():
        print(f"PDF not found: {pdf_path}")
        return 1

    slug = book_slug_from_pdf(pdf_path)
    output_dir = args.output_dir

    print("Step 1: Running Marker PDF extraction...")
    run_marker(pdf_path, output_dir=output_dir)
    print("Step 1 complete.")

    print("Step 2: Parsing structured chunks and elements...")
    chunks, elements = parse_marker_output(slug, output_dir=output_dir)
    print(f"Step 2 complete: {len(chunks)} chunks, {len(elements)} elements.")

    print("Step 3: Normalising chunk sizes...")
    chunks = normalise_chunk_sizes(chunks)
    print(f"Step 3 complete: {len(chunks)} chunks, {len(elements)} elements.")

    print("Step 4: Enriching chunks...")
    chunks = enrich_chunks(chunks)
    print(f"Step 4 complete: {len(chunks)} chunks, {len(elements)} elements.")

    print("Step 5: Saving JSON artifacts...")
    book_dir = save_outputs(slug, chunks, elements, output_dir=output_dir)
    print(f"Step 5 complete: {len(chunks)} chunks, {len(elements)} elements.")

    print("Step 6: Creating embeddings...")
    embeddings = embed_book(slug, output_dir=output_dir)
    print(f"Step 6 complete: {embeddings.shape[0]} embeddings.")

    print(f"Output directory: {book_dir.resolve()}")
    print(f"Run validate.py {slug} to verify all artifacts.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
