# CUET-RAG - Economics Q&A System

A modular RAG system for CUET exam preparation, built on structured NCERT pipeline artifacts.

The app consumes read-only artifact folders such as:

```text
output/<book_slug>/chunks.json
output/<book_slug>/elements.json
output/<book_slug>/embeddings.npy
output/<book_slug>/chunk_id_map.pkl
output/<book_slug>/figures/
```

It does not run PDF ingestion or read `marker_output` as an application source.

## Quick Start

```powershell
# 1. Install uv (one-time)
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"

# 2. Install dependencies
uv sync

# 3. Set your Groq API key
$env:GROQ_API_KEY = "gsk_your_key_here"

# 4. Optional: point at a different artifact output folder
$env:CUET_RAG_OUTPUT = "C:\path\to\output"

# 5. Run the CLI
uv run main.py

# 6. Or run the local web UI
uv run webapp.py
```

## Project Structure

| File | Responsibility |
|---|---|
| `config.py` | API keys, model names, artifact paths |
| `loader.py` | Artifact loading, validation, and element linking |
| `vectorstore.py` | Artifact-backed FAISS plus enriched BM25 index creation |
| `llm.py` | LLM setup and retry logic (`safe_invoke_llm`) |
| `citations.py` | Cited context and source formatting |
| `rag_pipeline.py` | Dual-rewrite retrieval, confidence scoring, and iterative refinement |
| `webapp.py` | Local browser UI with source and element rendering |
| `evaluation.py` | Confidence scoring, entity graphs |
| `display.py` | Rich console output |
| `main.py` | Entry point with interactive Q&A |

## Pipelines

1. **Dynamic Retrieval** - Query expansion plus CrossEncoder reranking
2. **Adaptive Answer** - Multi-hop decomposition plus fusion
3. **Cognitive Engine** - RAG-3.0 with session memory plus justification
4. **Cognitive + Feedback** - Memory-augmented retrieval adjustment
