# config.py — Centralised settings for the CUET-RAG system
# ────────────────────────────────────────────────────────
# Edit the values below to match your environment.

import os

from dotenv import load_dotenv


load_dotenv(override=True)

# ── LLM Provider (multi-provider abstraction) ──────────
# Supported: "sambanova" | "groq" | "openai"
LLM_PROVIDER = os.environ.get("LLM_PROVIDER", "sambanova")

# Provider-specific defaults — auto-resolved below
_PROVIDER_DEFAULTS = {
    "sambanova": {
        "base_url": "https://api.sambanova.ai/v1",
        "api_key_env": "SAMBANOVA_API_KEY",
        # Meta-Llama-3.3-70B-Instruct was retired by SambaNova.
        "strong_model": "gemma-4-31B-it",
        "fast_model": "gemma-4-31B-it",
    },
    "groq": {
        "base_url": "https://api.groq.com/openai/v1",
        "api_key_env": "GROQ_API_KEY",
        # Groq retired the Llama 3.x models. qwen3.8-27b answers without hidden
        # reasoning tokens, so it fits the tiny max_tokens (4/16) used for routing.
        "strong_model": "qwen/qwen3.8-27b",
        "fast_model": "qwen/qwen3.8-27b",
    },
    "openai": {
        "base_url": "https://api.openai.com/v1",
        "api_key_env": "OPENAI_API_KEY",
        "strong_model": "gpt-4o",
        "fast_model": "gpt-4o-mini",
    },
}

_defaults = _PROVIDER_DEFAULTS.get(LLM_PROVIDER, _PROVIDER_DEFAULTS["sambanova"])

# Resolve API key: explicit LLM_API_KEY > provider-specific env var
LLM_API_KEY = os.environ.get("LLM_API_KEY") or os.environ.get(
    _defaults["api_key_env"], ""
)
LLM_BASE_URL = os.environ.get("LLM_BASE_URL") or _defaults["base_url"]
STRONG_MODEL = os.environ.get("LLM_STRONG_MODEL") or _defaults["strong_model"]
FAST_MODEL = os.environ.get("LLM_FAST_MODEL") or _defaults["fast_model"]

# ── Legacy aliases (for any old imports) ────────────────
GROQ_API_KEY = os.environ.get("GROQ_API_KEY", "")

# ── Fallback provider ──────────────────────────────────
# Used automatically when the primary provider fails (out of credits,
# bad key, outage). Enabled when GROQ_API_KEY is set and Groq isn't already
# the primary.
FALLBACK_PROVIDER = "groq"
FALLBACK_API_KEY = GROQ_API_KEY if LLM_PROVIDER != "groq" else ""
FALLBACK_BASE_URL = _PROVIDER_DEFAULTS["groq"]["base_url"]
FALLBACK_MODEL = os.environ.get("LLM_FALLBACK_MODEL") or _PROVIDER_DEFAULTS["groq"]["strong_model"]
MODEL_NAME = STRONG_MODEL  # backward compat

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
CHAPTER_PRELOAD_K = 40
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
