"""FastAPI server wrapping the CUET RAG engine for the PWA frontend.

Usage:
    cd apps/api
    uv run uvicorn api_server:app --host 0.0.0.0 --port 8001
"""

from __future__ import annotations

import logging
import traceback

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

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


# ── Endpoints ───────────────────────────────────────────
@app.get("/health")
def health():
    return {"status": "ok", "engine_loaded": _engine is not None}


@app.post("/api/ask", response_model=AskResponse)
def ask_question(req: AskRequest):
    if not req.question.strip() and not req.image_data.strip():
        raise HTTPException(status_code=400, detail="Question is required")

    try:
        engine = _get_engine()
        result = engine.answer_question(
            question=req.question.strip(),
            image_data=req.image_data.strip(),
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
