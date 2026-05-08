"""FastAPI server wrapping the CUET RAG engine for the PWA frontend.

Mirrors the original webapp.py as closely as possible:
- Same /api/ask endpoint with identical input/output
- Same image handling: accepts base64 images, runs OCR, then RAG
- No response caching — direct pass-through to engine
- CORS open for direct browser access (no Next.js proxy needed)

Usage:
    cd apps/api
    uv run uvicorn api_server:app --host 0.0.0.0 --port 8001
"""

from __future__ import annotations

import asyncio
import base64
import logging
import traceback
from concurrent.futures import ThreadPoolExecutor
from typing import Any

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import config

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

_rag_pool = ThreadPoolExecutor(max_workers=config.API_MAX_WORKERS, thread_name_prefix="rag")

app = FastAPI(
    title="CUET RAG API",
    description="AI-powered NCERT explanations for the CUET Prep PWA",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Request models ──────────────────────────────────────
class ImageData(BaseModel):
    """Single image — matches the original webapp.py format."""
    name: str = ""
    data: str = ""     # base64-encoded image bytes
    type: str = ""     # mime type, e.g. "image/jpeg"


class AskRequest(BaseModel):
    """Accepts BOTH the original webapp.py format and simpler formats.

    Original webapp.py format:
        {"query": "...", "images": [{name, data, type}, ...]}

    Simple format (for direct text / single-image calls):
        {"question": "...", "image_data": "base64..."}
    """
    # Original webapp.py fields
    query: str = ""
    images: list[ImageData] = []

    # Simplified PWA fields (aliased for compatibility)
    question: str = ""
    image_data: str = ""


# ── Engine — singleton, identical to webapp.py ──────────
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


def _run_ask(query: str, images: list[ImageData], image_data_raw: str) -> dict[str, Any]:
    """Synchronous worker — runs in the thread pool.

    Handles OCR + RAG exactly like webapp.py:
    1. Decode base64 images → bytes
    2. Run extract_text_from_images() to get OCR text
    3. Pass query + ocr_text to engine.answer_question()
    """
    from ocr import extract_text_from_images, extract_text_from_image

    ocr_text = ""

    # Path 1: Multiple images (original webapp.py format)
    if images:
        image_bytes_list = []
        for img_obj in images:
            try:
                raw_b64 = img_obj.data
                image_bytes_list.append(base64.b64decode(raw_b64))
            except Exception as e:
                logger.warning("Skipping bad image: %s", e)

        if image_bytes_list:
            logger.info("Running OCR on %d image(s)...", len(image_bytes_list))
            ocr_text = extract_text_from_images(image_bytes_list)
            logger.info("OCR complete. Extracted %d chars.", len(ocr_text))

    # Path 2: Single image as base64 string (simple format)
    elif image_data_raw.strip():
        raw = image_data_raw.strip()
        # Strip data URI prefix if present: "data:image/png;base64,..."
        if "," in raw and raw.startswith("data:"):
            raw = raw.split(",", 1)[1]

        try:
            img_bytes = base64.b64decode(raw)
            logger.info("Running OCR on single image...")
            ocr_text = extract_text_from_image(img_bytes)
            logger.info("OCR complete. Extracted %d chars.", len(ocr_text))
        except Exception as e:
            logger.error("Failed to decode base64 image: %s", e)

    # ── Build final query and call engine ────────────────
    result = _get_engine().answer_question(
        question=query,
        image_data=ocr_text,
    )

    # Add OCR metadata to response (matches webapp.py)
    if ocr_text:
        result["ocr_extracted_text"] = ocr_text
        result["input_type"] = "image"
    else:
        result["input_type"] = "text"

    return result


# ── Endpoints ───────────────────────────────────────────
@app.get("/health")
def health():
    return {"status": "ok", "engine_loaded": _engine is not None}


@app.post("/api/ask")
async def ask_question(req: AskRequest):
    # Normalise: accept both "query" and "question" fields
    query = (req.query or req.question or "").strip()

    if not query and not req.images and not req.image_data.strip():
        raise HTTPException(status_code=400, detail="Query or image is required")

    try:
        loop = asyncio.get_event_loop()
        result = await loop.run_in_executor(
            _rag_pool,
            lambda: _run_ask(query, req.images, req.image_data),
        )
        return result
    except Exception as exc:
        logger.error("RAG engine error: %s", traceback.format_exc())
        raise HTTPException(status_code=500, detail=str(exc))
