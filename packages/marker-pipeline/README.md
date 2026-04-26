# NCERT Marker Pipeline

This project extracts structured handoff artifacts from NCERT textbook PDFs. It does not perform RAG, search, retrieval, or query answering.

## Setup

```powershell
uv sync
```

Authentication for Vertex AI Gemini enrichment must come from Google ADC:

```powershell
gcloud auth application-default login
```

## Run

```powershell
uv run python run.py input_files\leac200.pdf
```

The PDF filename determines the book slug: lowercase, spaces replaced with underscores, without the extension.

## Validate

```powershell
uv run python validate.py leac200
```

## Outputs

For each PDF, handoff artifacts are written under `output/<book_slug>/`:

- `chunks.json`
- `elements.json`
- `embeddings.npy`
- `chunk_id_map.pkl`

The `figures/` directory contains figure PNGs renamed by `elem_id`. Intermediate Marker files are not part of the handoff.
