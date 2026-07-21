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
import mimetypes
import time
import traceback
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from typing import Any
from uuid import uuid4

from fastapi import FastAPI, Request, HTTPException, status, Header
from fastapi.responses import StreamingResponse
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel
import config
from logger import setup_logging, get_logger
from ocr import extract_text_from_images, extract_text_from_image
from scheduler import FairScheduler, Priority, RateLimitExceeded
from llm import warm_up as llm_warm_up, get_recent_metrics
from config import LLM_PROVIDER, STRONG_MODEL, FAST_MODEL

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

import os

ALLOWED_ORIGINS = os.environ.get("CORS_ORIGINS", "http://localhost:3000").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["POST", "GET"],
    allow_headers=["Content-Type", "X-User-ID", "X-User-Tier"],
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
        f">> {request.method} {request.url.path}",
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
            f"FAIL {request.method} {request.url.path} - unhandled exception",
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
        f"<< {request.method} {request.url.path} {response.status_code} ({duration_ms}ms)",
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
    conversation_context: str = ""
    user_id: str | None = None
    tier: str = "FREE"


class ExplainRequest(BaseModel):
    """Simple request for the Explain with AI button without RAG."""
    question: str
    correctAnswer: str
    studentAnswer: str
    reasoning: str


class AskQuestionChatRequest(BaseModel):
    """Request for the inline Ask AI chat without RAG."""
    query: str
    conversation_context: str = ""
    question_context: str = ""


# ── Engine — singleton, identical to webapp.py ──────────
_engine = None


def _get_engine():
    global _engine
    if _engine is None:
        log.info("Loading RAG engine (first request - this takes ~30s)...")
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

    # Warm up the LLM connection (eliminates cold-start on first real request)
    log.info(f"Warming up LLM provider: {LLM_PROVIDER}")
    try:
        warmup_result = await loop.run_in_executor(_rag_pool, llm_warm_up)
        log.info(
            "LLM warm-up complete",
            extra={"extra_data": warmup_result},
        )
    except Exception as exc:
        log.warning(f"LLM warm-up failed (non-fatal): {exc}")


def _run_ask(query: str, images: list[ImageData], image_data_raw: str, conversation_context: str = "") -> dict[str, Any]:
    """Synchronous worker — runs in the thread pool.

    Handles OCR + RAG exactly like webapp.py:
    1. Decode base64 images → bytes
    2. Run extract_text_from_images() to get OCR text
    3. Pass query + ocr_text to engine.answer_question()
    """

    ocr_text = ""
    start = time.monotonic()

    # Path 1: Multiple images (original webapp.py format)
    if images:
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
    rag_log.info(
        "Starting RAG pipeline",
        extra={"extra_data": {
            "query": query[:100],
            "has_ocr": bool(ocr_text),
            "input_type": "image" if ocr_text else "text",
        }},
    )

    result = _get_engine().answer_question(
        question=query,
        image_data=ocr_text,
        conversation_context=conversation_context,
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


# ── Debug key guard ─────────────────────────────────────
API_DEBUG_KEY = os.environ.get("API_DEBUG_KEY", "")


def _require_debug_key(request: Request):
    """Raise 404 if the debug key is set but the request doesn't match."""
    if API_DEBUG_KEY and request.headers.get("X-Debug-Key") != API_DEBUG_KEY:
        raise HTTPException(status_code=404)


# ── Endpoints ───────────────────────────────────────────
@app.get("/health")
def health(request: Request):
    # Minimal public health check (no internal details leaked)
    if API_DEBUG_KEY and request.headers.get("X-Debug-Key") != API_DEBUG_KEY:
        return {"status": "ok", "engine_loaded": _engine is not None}
    return {
        "status": "ok",
        "engine_loaded": _engine is not None,
        "scheduler": scheduler.get_stats(),
        "llm_provider": LLM_PROVIDER,
        "strong_model": STRONG_MODEL,
        "fast_model": FAST_MODEL,
    }


@app.get("/api/benchmark")
async def run_benchmark(request: Request):
    """Run an on-demand LLM latency benchmark."""
    _require_debug_key(request)
    from benchmarks import run_full_benchmark
    loop = asyncio.get_event_loop()
    result = await loop.run_in_executor(_rag_pool, run_full_benchmark)
    return result


@app.get("/api/llm-metrics")
def llm_metrics(request: Request):
    """Return recent LLM call latency metrics for debugging."""
    _require_debug_key(request)
    metrics = get_recent_metrics()
    return {
        "provider": LLM_PROVIDER,
        "strong_model": STRONG_MODEL,
        "fast_model": FAST_MODEL,
        "recent_calls": len(metrics),
        "metrics": metrics,
    }


@app.get("/artifact/{book_slug}/{file_path:path}")
async def serve_artifact(book_slug: str, file_path: str):
    """Serve textbook figures/diagrams from the artifact output folder.

    Mirrors webapp.py's /artifact/<book_slug>/<path> endpoint so the
    PWA can display figures, tables, and diagrams embedded in sources.
    """
    root1 = Path(config.ARTIFACT_OUTPUT_FOLDER).resolve()
    target1 = (root1 / book_slug / file_path).resolve()

    root2 = (Path(config.REPO_ROOT).parent.parent / "ncert metadata").resolve()
    target2 = (root2 / book_slug / file_path).resolve()

    if str(target1).startswith(str(root1)) and target1.exists():
        target = target1
    elif str(target2).startswith(str(root2)) and target2.exists():
        target = target2
    else:
        raise HTTPException(status_code=404, detail="Artifact not found")

    content_type, _ = mimetypes.guess_type(str(target))
    return FileResponse(
        path=target,
        media_type=content_type or "application/octet-stream",
    )


@app.get("/scheduler/stats")
def scheduler_stats(request: Request):
    """Monitoring endpoint for the fair scheduler."""
    _require_debug_key(request)
    return scheduler.get_stats()


@app.post("/api/ask/stream")
async def ask_question_stream(req: AskRequest, request: Request):
    try:
        
        async def _run_ask_stream_gen():
            loop = asyncio.get_running_loop()
            
            # OCR is blocking, run in executor
            def _do_ocr():
                ocr_text = ""
                if req.images:
                    image_bytes_list = []
                    for img_obj in req.images:
                        try:
                            image_bytes_list.append(base64.b64decode(img_obj.data))
                        except:
                            pass
                    if image_bytes_list:
                        from ocr import extract_text_from_images
                        ocr_text = extract_text_from_images(image_bytes_list)
                elif req.image_data.strip():
                    raw = req.image_data.strip()
                    if "," in raw and raw.startswith("data:"):
                        raw = raw.split(",", 1)[1]
                    try:
                        from ocr import extract_text_from_image
                        ocr_text = extract_text_from_image(base64.b64decode(raw))
                    except:
                        pass
                return ocr_text
                
            ocr_text = await loop.run_in_executor(_rag_pool, _do_ocr)
            
            engine = _get_engine()
            async for chunk in engine.answer_question_stream(
                question=req.query, 
                image_data=ocr_text, 
                conversation_context=req.conversation_context
            ):
                yield chunk
                
        return StreamingResponse(
            _run_ask_stream_gen(),
            media_type="text/event-stream"
        )
    except RateLimitExceeded as e:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail=str(e),
        )
    except Exception as e:
        log.error(f"Streaming API Error: {e}", exc_info=True)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e),
        )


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
            work_fn=lambda: _run_ask(query, req.images, req.image_data, req.conversation_context),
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


@app.post("/api/explain")
def explain_question(req: ExplainRequest):
    """Direct LLM endpoint for explaining a practice question (No RAG)."""
    system_prompt = "You are a friendly expert tutor for the CUET exam. Explain the question to a student based on the official reasoning. Be encouraging. If they got it wrong, gently explain why. If right, reinforce the concept. Keep formatting simple."
    user_msg = f"Question: {req.question}\nCorrect Answer: {req.correctAnswer}\nStudent's Answer: {req.studentAnswer}\nOfficial Reasoning: {req.reasoning}"
    
    try:
        from llm import invoke_llm, STRONG_MODEL
        ans = invoke_llm(user_msg, system_prompt=system_prompt, model=STRONG_MODEL, max_tokens=600)
        return {"explanation": ans}
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))


@app.post("/api/ask-question-chat")
def ask_question_chat(req: AskQuestionChatRequest):
    """Direct LLM chat endpoint scoped to a specific question (No RAG)."""
    system_prompt = """You are a helpful CUET exam tutor. Your task is strictly limited to explaining and answering follow-up questions about the CURRENT practice question provided in the context.
Rules:
1. Use the provided question context to explain the answer. Do NOT use outside information unless clarifying standard concepts directly related to the question.
2. If the user asks for unusual functionality (e.g. "generate MCQs for this chapter", "summarize the whole chapter", "tell me about another topic"), you MUST decline and explicitly tell them: "Please use the 'Ask NCERT' tab on the home page for general questions, generating MCQs, or chapter summaries. Here, I can only help with the current question."
3. Keep answers clear, concise, and helpful."""

    user_msg = f"Question Context:\n{req.question_context}\n\nUser Query:\n{req.query}"
    if req.conversation_context:
        user_msg = f"Previous Conversation:\n{req.conversation_context}\n\n" + user_msg

    try:
        from llm import invoke_llm, FAST_MODEL
        ans = invoke_llm(user_msg, system_prompt=system_prompt, model=FAST_MODEL, max_tokens=800)
        return {"answer": ans}
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))


# ── Chapter-scoped endpoints ───────────────────────────

class ChapterAskRequest(BaseModel):
    """Request for chapter-scoped RAG query."""
    subject_slug: str
    class_level: int
    chapter_slug: str
    query: str
    image_data: str = ""
    conversation_context: str = ""


@app.get("/api/chapters")
def get_chapters():
    """Return the full NCERT chapter list for all subjects."""
    from chapter_index import CHAPTERS, SUBJECT_DISPLAY
    return {
        "subjects": {
            slug: {
                "name": SUBJECT_DISPLAY.get(slug, slug),
                "classes": {
                    str(cls): chapters
                    for cls, chapters in classes.items()
                },
            }
            for slug, classes in CHAPTERS.items()
        }
    }


@app.get("/api/chapter/summary")
async def chapter_summary(
    subject: str,
    chapter: str,
    class_level: int = 12,
):
    """Generate a summary for a specific NCERT chapter using preloaded chunks."""
    try:
        loop = asyncio.get_event_loop()
        result = await loop.run_in_executor(
            _rag_pool,
            lambda: _get_engine().get_chapter_summary(subject, class_level, chapter),
        )
        if "error" in result:
            raise HTTPException(status_code=404, detail=result["error"])
        return result
    except HTTPException:
        raise
    except Exception as exc:
        log.error(f"Chapter summary error: {exc}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(exc))


@app.post("/api/chapter/ask")
async def chapter_ask(req: ChapterAskRequest, request: Request):
    """Answer a question using only a chapter's preloaded chunks."""
    user_id = request.headers.get("x-user-id", "anonymous")

    if not req.query.strip() and not req.image_data.strip():
        raise HTTPException(status_code=400, detail="Query or image is required")

    # ── OCR processing (same logic as _run_ask) ──
    ocr_text = ""
    if req.image_data.strip():
        raw = req.image_data.strip()
        # Strip data URI prefix if present
        if "," in raw and raw.startswith("data:"):
            raw = raw.split(",", 1)[1]
        try:
            img_bytes = base64.b64decode(raw)
            rag_log.info("Running OCR on chapter ask image...")
            ocr_text = extract_text_from_image(img_bytes)
            rag_log.info(
                "Chapter ask OCR complete",
                extra={"extra_data": {"chars_extracted": len(ocr_text)}},
            )
        except Exception as e:
            rag_log.error(f"Failed to decode chapter ask image: {e}")

    try:
        result = await scheduler.submit(
            work_fn=lambda: _get_engine().answer_chapter_question(
                req.subject_slug,
                req.class_level,
                req.chapter_slug,
                req.query,
                image_data=ocr_text,
                conversation_context=req.conversation_context,
            ),
            user_id=user_id,
            priority=Priority.FREE,
        )
        return result
    except RateLimitExceeded:
        raise HTTPException(status_code=429, detail="Rate limit exceeded")
    except Exception as exc:
        log.error(f"Chapter ask error: {exc}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(exc))

