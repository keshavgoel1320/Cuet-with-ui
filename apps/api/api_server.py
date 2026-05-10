"""FastAPI server wrapping the CUET RAG engine for the PWA frontend.

Mirrors the original webapp.py as closely as possible:
- Same /api/ask endpoint with identical input/output
- Same image handling: accepts base64 images, runs OCR, then RAG
- No response caching — direct pass-through to engine
- CORS open for direct browser access (no Next.js proxy needed)
- Structured request logging and developer log middleware

Usage:
    cd apps/api
    uv run uvicorn api_server:app --host 0.0.0.0 --port 8001
"""

from __future__ import annotations

import asyncio
import base64
import json as json_mod
import mimetypes
import time
import traceback
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from typing import Any, Callable
from uuid import uuid4

from fastapi import FastAPI, HTTPException, Request, Header
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, StreamingResponse
from pydantic import BaseModel
import config
from logger import setup_logging, get_logger
from ocr import extract_text_from_images, extract_text_from_image
from scheduler import FairScheduler, Priority, RateLimitExceeded

# ── Initialize structured logging ───────────────────────
setup_logging(level="INFO", dev_mode=True)
log = get_logger("api")
rag_log = get_logger("rag")
req_log = get_logger("requests")

_rag_pool = ThreadPoolExecutor(max_workers=config.API_MAX_WORKERS, thread_name_prefix="rag")

# ── Fair scheduler (Phase 4) ────────────────────────────
scheduler = FairScheduler(
    max_concurrent=config.API_MAX_WORKERS,
    max_per_user=2,
    executor=_rag_pool,
)

TIER_TO_PRIORITY = {
    "FREE": Priority.FREE,
    "PRO": Priority.PRO,
    "PREMIUM": Priority.PREMIUM,
}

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


# ── Request logging middleware ──────────────────────────
@app.middleware("http")
async def log_requests(request: Request, call_next):
    """Log every HTTP request with timing, status, and a unique request ID."""
    request_id = str(uuid4())[:8]
    start = time.monotonic()

    # Attach request_id so downstream handlers can use it
    request.state.request_id = request_id

    req_log.info(
        f"→ {request.method} {request.url.path}",
        extra={"extra_data": {
            "request_id": request_id,
            "method": request.method,
            "path": str(request.url.path),
            "query": str(request.url.query) if request.url.query else None,
            "client": request.client.host if request.client else None,
        }},
    )

    try:
        response = await call_next(request)
    except Exception as exc:
        duration_ms = round((time.monotonic() - start) * 1000, 1)
        req_log.error(
            f"✗ {request.method} {request.url.path} — unhandled exception",
            extra={"extra_data": {
                "request_id": request_id,
                "duration_ms": duration_ms,
                "error": str(exc),
            }},
        )
        raise

    duration_ms = round((time.monotonic() - start) * 1000, 1)
    log_fn = req_log.warning if response.status_code >= 400 else req_log.info
    log_fn(
        f"← {request.method} {request.url.path} {response.status_code} ({duration_ms}ms)",
        extra={"extra_data": {
            "request_id": request_id,
            "status": response.status_code,
            "duration_ms": duration_ms,
        }},
    )

    response.headers["X-Request-ID"] = request_id
    return response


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
        log.info("Loading RAG engine (first request — this takes ~30s)...")
        from rag_pipeline import RAGEngine
        _engine = RAGEngine()
        log.info("RAG engine loaded successfully.")
    return _engine


@app.on_event("startup")
async def _eager_load_engine():
    """Pre-load the RAG engine, blocking startup until ready.

    This ensures the first request doesn't hit cold-start latency,
    matching webapp.py's behavior of calling get_engine() before serving.
    """
    loop = asyncio.get_event_loop()
    await loop.run_in_executor(_rag_pool, _get_engine)
    log.info("Engine loaded and ready to serve requests")


def _run_ask(
    query: str,
    images: list[ImageData],
    image_data_raw: str,
    on_stage: Callable[[str], None] | None = None,
) -> dict[str, Any]:
    """Synchronous worker — runs in the thread pool.

    Handles OCR + RAG exactly like webapp.py:
    1. Decode base64 images → bytes
    2. Run extract_text_from_images() to get OCR text
    3. Pass query + ocr_text to engine.answer_question()

    Args:
        on_stage: Optional callback invoked with stage names for SSE streaming.
    """

    ocr_text = ""
    start = time.monotonic()

    # Path 1: Multiple images (original webapp.py format)
    if images:
        if on_stage:
            on_stage("ocr")
        image_bytes_list = []
        for img_obj in images:
            try:
                raw_b64 = img_obj.data
                image_bytes_list.append(base64.b64decode(raw_b64))
            except Exception as e:
                rag_log.warning(f"Skipping bad image: {e}")

        if image_bytes_list:
            rag_log.info(f"Running OCR on {len(image_bytes_list)} image(s)...")
            ocr_text = extract_text_from_images(image_bytes_list)
            rag_log.info(
                f"OCR complete",
                extra={"extra_data": {"chars_extracted": len(ocr_text), "image_count": len(image_bytes_list)}},
            )

    # Path 2: Single image as base64 string (simple format)
    elif image_data_raw.strip():
        if on_stage:
            on_stage("ocr")
        raw = image_data_raw.strip()
        # Strip data URI prefix if present: "data:image/png;base64,..."
        if "," in raw and raw.startswith("data:"):
            raw = raw.split(",", 1)[1]

        try:
            img_bytes = base64.b64decode(raw)
            rag_log.info("Running OCR on single image...")
            ocr_text = extract_text_from_image(img_bytes)
            rag_log.info(
                "OCR complete",
                extra={"extra_data": {"chars_extracted": len(ocr_text)}},
            )
        except Exception as e:
            rag_log.error(f"Failed to decode base64 image: {e}")

    # ── Build final query and call engine ────────────────
    if on_stage:
        on_stage("retrieval")

    rag_log.info(
        "Starting RAG pipeline",
        extra={"extra_data": {
            "query": query[:100],
            "has_ocr": bool(ocr_text),
            "input_type": "image" if ocr_text else "text",
        }},
    )

    if on_stage:
        on_stage("generation")

    result = _get_engine().answer_question(
        question=query,
        image_data=ocr_text,
    )

    duration_ms = round((time.monotonic() - start) * 1000, 1)
    rag_log.info(
        "RAG pipeline complete",
        extra={"extra_data": {
            "query": query[:100],
            "confidence": result.get("confidence"),
            "iterations": result.get("iterations_used"),
            "model": result.get("model"),
            "duration_ms": duration_ms,
        }},
    )

    # Add OCR metadata to response (matches webapp.py)
    if ocr_text:
        result["ocr_extracted_text"] = ocr_text
        result["input_type"] = "image"
    else:
        result["input_type"] = "text"

    return result


def _slim_result(result: dict[str, Any]) -> dict[str, Any]:
    """Strip heavy debug fields for faster first paint.

    Removes full chunk text from rewrites_considered and sources,
    reducing payload by ~80%. The frontend can fetch full details
    on-demand when the user expands those sections.
    """
    slimmed = dict(result)

    # Strip heavy rewrite trace data
    if "rewrites_considered" in slimmed:
        slimmed["rewrites_considered"] = [
            {
                "rewrite": rw.get("rewrite"),
                "iteration": rw.get("iteration"),
                "confidence": rw.get("confidence"),
                "retrieval_confidence": rw.get("retrieval_confidence"),
                "answer_support_confidence": rw.get("answer_support_confidence"),
                # Strip full chunks and citations from trace
            }
            for rw in slimmed["rewrites_considered"]
        ]

    # Strip full text from source chunks (keep metadata for display)
    if "sources" in slimmed:
        slimmed["sources"] = [
            {
                "book_slug": s.get("book_slug"),
                "page_label": s.get("page_label"),
                "heading": s.get("heading"),
                "combined_score": s.get("combined_score"),
                "semantic_score": s.get("semantic_score"),
                "lexical_score": s.get("lexical_score"),
                "elements": s.get("elements", []),
                # text stripped — fetch on expand
            }
            for s in slimmed["sources"]
        ]

    return slimmed


# ── Endpoints ───────────────────────────────────────────
@app.get("/health")
def health():
    return {
        "status": "ok",
        "engine_loaded": _engine is not None,
        "scheduler": scheduler.get_stats(),
    }


@app.get("/artifact/{book_slug}/{file_path:path}")
async def serve_artifact(book_slug: str, file_path: str):
    """Serve textbook figures/diagrams from the artifact output folder.

    Mirrors webapp.py's /artifact/<book_slug>/<path> endpoint so the
    PWA can display figures, tables, and diagrams embedded in sources.
    """
    root = Path(config.ARTIFACT_OUTPUT_FOLDER).resolve()
    target = (root / book_slug / file_path).resolve()

    # Path-traversal guard
    if not str(target).startswith(str(root)) or not target.exists():
        raise HTTPException(status_code=404, detail="Artifact not found")

    content_type, _ = mimetypes.guess_type(str(target))
    return FileResponse(
        path=target,
        media_type=content_type or "application/octet-stream",
    )


@app.get("/scheduler/stats")
def scheduler_stats():
    """Monitoring endpoint for the fair scheduler."""
    return scheduler.get_stats()


@app.post("/api/ask")
async def ask_question(
    req: AskRequest,
    request: Request,
):
    # Extract user identity from headers (forwarded by Next.js proxy)
    user_id = request.headers.get("x-user-id", "anonymous")
    user_tier = request.headers.get("x-user-tier", "FREE").upper()
    priority = TIER_TO_PRIORITY.get(user_tier, Priority.FREE)
    slim = request.query_params.get("slim", "").lower() in ("1", "true", "yes")

    # Normalise: accept both "query" and "question" fields
    query = (req.query or req.question or "").strip()

    if not query and not req.images and not req.image_data.strip():
        raise HTTPException(status_code=400, detail="Query or image is required")

    try:
        result = await scheduler.submit(
            work_fn=lambda: _run_ask(query, req.images, req.image_data),
            user_id=user_id,
            priority=priority,
        )
        return _slim_result(result) if slim else result
    except RateLimitExceeded:
        raise HTTPException(status_code=429, detail="Rate limit exceeded")
    except Exception as exc:
        rag_log.error(
            "RAG engine error",
            extra={"extra_data": {"error": str(exc), "traceback": traceback.format_exc()}},
        )
        raise HTTPException(status_code=500, detail=str(exc))


@app.post("/api/ask/stream")
async def ask_question_stream(
    req: AskRequest,
    request: Request,
):
    """SSE streaming endpoint — sends stage events + final result progressively.

    Event types:
      stage  — {"stage": "ocr|retrieval|generation|complete"}
      result — the full RAG result JSON
      error  — {"error": "..."}

    Usage:
      const es = new EventSource(...)  // or fetch with ReadableStream
    """
    user_id = request.headers.get("x-user-id", "anonymous")
    user_tier = request.headers.get("x-user-tier", "FREE").upper()
    slim = request.query_params.get("slim", "").lower() in ("1", "true", "yes")
    query = (req.query or req.question or "").strip()

    if not query and not req.images and not req.image_data.strip():
        raise HTTPException(status_code=400, detail="Query or image is required")

    # Queue for stage events from the worker thread
    stage_queue: asyncio.Queue[str | None] = asyncio.Queue()

    def on_stage(stage_name: str):
        """Called from the worker thread to signal stage transitions."""
        asyncio.get_event_loop().call_soon_threadsafe(stage_queue.put_nowait, stage_name)

    async def event_generator():
        # Send initial stage
        yield f"data: {json_mod.dumps({'stage': 'queued'})}\n\n"

        # Start the work in the thread pool
        loop = asyncio.get_event_loop()
        work_future = loop.run_in_executor(
            _rag_pool,
            lambda: _run_ask(query, req.images, req.image_data, on_stage=on_stage),
        )

        # Stream stage events while waiting for the result
        while not work_future.done():
            try:
                stage = await asyncio.wait_for(stage_queue.get(), timeout=0.5)
                if stage:
                    yield f"data: {json_mod.dumps({'stage': stage})}\n\n"
            except asyncio.TimeoutError:
                # Send keepalive comment to prevent connection timeout
                yield ": keepalive\n\n"

        # Drain any remaining stage events
        while not stage_queue.empty():
            stage = stage_queue.get_nowait()
            if stage:
                yield f"data: {json_mod.dumps({'stage': stage})}\n\n"

        try:
            result = work_future.result()
            final = _slim_result(result) if slim else result
            yield f"data: {json_mod.dumps({'stage': 'complete'})}\n\n"
            yield f"data: {json_mod.dumps({'result': final})}\n\n"
        except Exception as exc:
            yield f"data: {json_mod.dumps({'error': str(exc)})}\n\n"

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )
