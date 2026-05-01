"""FastAPI server wrapping the CUET RAG engine for the PWA frontend.

Usage:
    cd apps/api
    uv run uvicorn api_server:app --host 0.0.0.0 --port 8001
"""

from __future__ import annotations

import asyncio
import hashlib
import logging
import time
import traceback
from collections import OrderedDict
from concurrent.futures import ThreadPoolExecutor

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import config

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Dedicated thread pool for CPU-heavy RAG work so the event loop stays free
_rag_pool = ThreadPoolExecutor(max_workers=config.API_MAX_WORKERS, thread_name_prefix="rag")

app = FastAPI(
    title="CUET RAG API",
    description="AI-powered NCERT explanations for the CUET Prep PWA",
    version="0.1.0",
)

# Allow the Next.js dev server + production origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://cuetprep.app",  # future production domain
    ],
    allow_methods=["POST", "GET"],
    allow_headers=["*"],
)


# ── Request / Response models ───────────────────────────
class AskRequest(BaseModel):
    question: str
    image_data: str = ""


class AskResponse(BaseModel):
    answer_markdown: str
    confidence: float
    retrieval_confidence: float
    answer_support_confidence: float
    citations: str
    model: str
    question_type: str
    question_type_label: str
    word_target: int | None = None
    iterations_used: int
    selected_rewrite: str
    sources: list[dict] = []


# ── Lazy engine loading ─────────────────────────────────
_engine = None


def _get_engine():
    global _engine
    if _engine is None:
        logger.info("Loading RAG engine (first request — this takes ~30s)...")
        from rag_pipeline import RAGEngine

        _engine = RAGEngine()
        logger.info("RAG engine loaded successfully.")
    return _engine


@app.on_event("startup")
async def _eager_load_engine():
    """Pre-load the RAG engine in a background thread at server startup."""
    loop = asyncio.get_event_loop()
    loop.run_in_executor(_rag_pool, _get_engine)


# ── Simple dict-based response cache ───────────────────
# Uses an OrderedDict with LRU eviction — no hashability constraints
_response_cache: OrderedDict[str, tuple[dict, float]] = OrderedDict()
_CACHE_MAX = config.RESPONSE_CACHE_SIZE
_CACHE_TTL = 1800  # 30 minutes


def _cache_key(question: str, ocr_text: str) -> str:
    """Create a stable cache key from the question + OCR text."""
    raw = f"{question.strip().lower()}||{ocr_text.strip()}"
    return hashlib.sha256(raw.encode()).hexdigest()


def _get_from_cache(key: str) -> dict | None:
    """Return cached result if it exists and hasn't expired."""
    if key in _response_cache:
        result, ts = _response_cache[key]
        if time.time() - ts < _CACHE_TTL:
            _response_cache.move_to_end(key)  # refresh LRU position
            logger.info("Cache HIT for key %s", key[:12])
            return result
        else:
            del _response_cache[key]  # expired
            logger.info("Cache EXPIRED for key %s", key[:12])
    return None


def _put_in_cache(key: str, result: dict) -> None:
    """Store a result in the cache, evicting oldest if full."""
    _response_cache[key] = (result, time.time())
    _response_cache.move_to_end(key)
    while len(_response_cache) > _CACHE_MAX:
        evicted_key, _ = _response_cache.popitem(last=False)
        logger.info("Cache EVICT key %s (max %d reached)", evicted_key[:12], _CACHE_MAX)


def _run_rag(question: str, ocr_text: str) -> dict:
    """Run the RAG pipeline, using cache when possible."""
    key = _cache_key(question, ocr_text)

    cached = _get_from_cache(key)
    if cached is not None:
        return cached

    engine = _get_engine()
    result = engine.answer_question(question=question, image_data=ocr_text)

    _put_in_cache(key, result)
    return result


# ── Endpoints ───────────────────────────────────────────
@app.get("/health")
def health():
    return {
        "status": "ok",
        "engine_loaded": _engine is not None,
        "cache_size": len(_response_cache),
    }


@app.post("/api/ask", response_model=AskResponse)
async def ask_question(req: AskRequest):
    if not req.question.strip() and not req.image_data.strip():
        raise HTTPException(status_code=400, detail="Question is required")

    try:
        # ── Process image if provided ───────────────────────
        ocr_text = ""
        if req.image_data.strip():
            logger.info("Processing image input via OCR...")
            from ocr import extract_text_from_image
            import base64

            # Handle data URL format (e.g., data:image/png;base64,...)
            raw_data = req.image_data
            if "," in raw_data:
                raw_data = raw_data.split(",")[1]

            try:
                img_bytes = base64.b64decode(raw_data)
                ocr_text = extract_text_from_image(img_bytes)
                logger.info("OCR extraction complete. Length: %d chars", len(ocr_text))
            except Exception as e:
                logger.error("Failed to decode base64 image: %s", e)

        # Run the heavy RAG pipeline in a worker thread so the event loop stays free
        loop = asyncio.get_event_loop()
        result = await loop.run_in_executor(
            _rag_pool,
            _run_rag,
            req.question.strip(),
            ocr_text,
        )

        return AskResponse(
            answer_markdown=result.get("answer_markdown", ""),
            confidence=result.get("confidence", 0.0),
            retrieval_confidence=result.get("retrieval_confidence", 0.0),
            answer_support_confidence=result.get("answer_support_confidence", 0.0),
            citations=result.get("citations", ""),
            model=result.get("model", ""),
            question_type=result.get("question_type", "general"),
            question_type_label=result.get("question_type_label", ""),
            word_target=result.get("word_target"),
            iterations_used=result.get("iterations_used", 1),
            selected_rewrite=result.get("selected_rewrite", ""),
            sources=result.get("sources", []),
        )
    except Exception as exc:
        logger.error("RAG engine error: %s", traceback.format_exc())
        raise HTTPException(status_code=500, detail=str(exc))
