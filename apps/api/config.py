# config.py — Centralised settings for the CUET-RAG system
# ────────────────────────────────────────────────────────
# Edit the values below to match your environment.

import os

from dotenv import load_dotenv


load_dotenv(override=True)

# ── Groq API (main LLM) ────────────────────────────
GROQ_API_KEY = os.environ.get(
    "GROQ_API_KEY",
    ""
)
MODEL_NAME = os.environ.get("GROQ_MODEL", "llama-3.3-70b-versatile")

# ── OpenRouter API (OCR vision only) ───────────────────
OPENROUTER_API_KEY = os.environ.get(
    "OPENROUTER_API_KEY",
    ""
)

# ── Embeddings ──────────────────────────────────────────
EMBEDDING_MODEL = "BAAI/bge-base-en-v1.5"

# RAG runtime
QUERY_REWRITE_COUNT = 1
BASE_RETRIEVAL_K = 10
MAX_CONTEXT_DOCS = 10
CONFIDENCE_THRESHOLD = 0.68
MAX_REFINEMENT_ROUNDS = 2
API_MAX_WORKERS = int(os.environ.get("API_MAX_WORKERS", 10))
RESPONSE_CACHE_SIZE = int(os.environ.get("RESPONSE_CACHE_SIZE", 500))

# Answer length / format classification
USE_LLM_LENGTH_FALLBACK = False  # Set True to use LLM when regex can't classify

# Data
REPO_ROOT = os.path.dirname(os.path.abspath(__file__))
ARTIFACT_OUTPUT_FOLDER = os.environ.get(
    "CUET_RAG_OUTPUT",
    os.path.abspath(
        os.path.join(REPO_ROOT, os.pardir, os.pardir, "data", "artifacts", "output")
    ),
)

# Kept as an alias so older entrypoints that import PDF_FOLDER still work.
PDF_FOLDER = ARTIFACT_OUTPUT_FOLDER

# ── Chunking ────────────────────────────────────────────
CHUNK_SIZE = 800
CHUNK_OVERLAP = 200
