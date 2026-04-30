from __future__ import annotations

import argparse
import gc
import sys
from pathlib import Path

from embed import embed_book
from ingest import (
    _normalise_marker_artifacts,
    book_slug_from_pdf,
    enrich_chunks,
    normalise_chunk_sizes,
    parse_marker_output,
    save_outputs,
)


def get_pdfs(pdf_dir: Path) -> list[Path]:
    return list(pdf_dir.rglob("*.pdf"))


def phase1_marker(pdf_dir: Path, pdfs: list[Path], base_output_dir: Path):
    print(f"\n--- Phase 1: Marker Extraction ({len(pdfs)} files) ---")
    print("Loading Marker models ONCE to save memory...")
    
    from marker.config.parser import ConfigParser
    from marker.models import create_model_dict
    from marker.output import save_output
    import torch

    models = create_model_dict()
    
    kwargs = {
        "output_format": "markdown",
        "disable_multiprocessing": True,
        "disable_ocr": True,
    }
    config_parser = ConfigParser(kwargs)
    converter_cls = config_parser.get_converter_cls()
    converter = converter_cls(
        config=config_parser.generate_config_dict(),
        artifact_dict=models,
        processor_list=config_parser.get_processors(),
        renderer=config_parser.get_renderer(),
        llm_service=config_parser.get_llm_service(),
    )
    
    for pdf_path in pdfs:
        rel_dir = pdf_path.parent.relative_to(pdf_dir)
        output_dir = base_output_dir / rel_dir
        slug = book_slug_from_pdf(pdf_path)
        book_dir = output_dir / slug
        marker_dir = book_dir / "marker_output"
        marker_dir.mkdir(parents=True, exist_ok=True)
        
        print(f"Extracting: {slug}")
        try:
            rendered = converter(str(pdf_path))
            save_output(rendered, str(marker_dir), slug)
            _normalise_marker_artifacts(marker_dir, slug)
        except Exception as e:
            print(f"Failed to extract {slug}: {e}")
            
    print("Phase 1 complete. Clearing massive models from memory...")
    del converter
    del models
    gc.collect()
    try:
        if torch.backends.mps.is_available():
            torch.mps.empty_cache()
    except Exception:
        pass


def phase2_enrich(pdf_dir: Path, pdfs: list[Path], base_output_dir: Path):
    print(f"\n--- Phase 2: Parse & Enrich ({len(pdfs)} files) ---")
    for pdf_path in pdfs:
        rel_dir = pdf_path.parent.relative_to(pdf_dir)
        output_dir = base_output_dir / rel_dir
        slug = book_slug_from_pdf(pdf_path)
        
        print(f"Enriching: {slug}")
        try:
            chunks, elements = parse_marker_output(slug, output_dir=output_dir)
            chunks = normalise_chunk_sizes(chunks)
            chunks = enrich_chunks(chunks)
            save_outputs(slug, chunks, elements, output_dir=output_dir)
        except Exception as e:
            print(f"Failed to enrich {slug}: {e}")


def phase3_embed(pdf_dir: Path, pdfs: list[Path], base_output_dir: Path):
    print(f"\n--- Phase 3: Embeddings ({len(pdfs)} files) ---")
    print("Loading SentenceTransformer model ONCE...")
    import torch
    
    for pdf_path in pdfs:
        rel_dir = pdf_path.parent.relative_to(pdf_dir)
        output_dir = base_output_dir / rel_dir
        slug = book_slug_from_pdf(pdf_path)
        
        print(f"Embedding: {slug}")
        try:
            embed_book(slug, output_dir=output_dir)
        except Exception as e:
            print(f"Failed to embed {slug}: {e}")
            
    print("Phase 3 complete. Cleaning up...")
    gc.collect()
    try:
        if torch.backends.mps.is_available():
            torch.mps.empty_cache()
    except Exception:
        pass


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Optimized Batch Pipeline")
    parser.add_argument("pdf_dir", help="Path to data/books directory")
    parser.add_argument("output_dir", help="Path to data/artifacts/output directory")
    args = parser.parse_args()
    
    pdf_dir = Path(args.pdf_dir).resolve()
    output_dir = Path(args.output_dir).resolve()
    
    if not pdf_dir.exists():
        print(f"Directory not found: {pdf_dir}")
        sys.exit(1)
        
    pdfs = get_pdfs(pdf_dir)
    if not pdfs:
        print(f"No PDFs found in {pdf_dir}")
        sys.exit(0)
        
    print(f"Found {len(pdfs)} PDFs. Starting Phased Execution...")
    
    phase1_marker(pdf_dir, pdfs, output_dir)
    phase2_enrich(pdf_dir, pdfs, output_dir)
    phase3_embed(pdf_dir, pdfs, output_dir)
    
    print("\n✅ All batches completed successfully.")
