"""Modern artifact-backed RAG pipeline with query rewriting and refinement."""

from __future__ import annotations

import hashlib
import json
import re
from concurrent.futures import ThreadPoolExecutor
from dataclasses import asdict, dataclass
from functools import lru_cache
from pathlib import Path
from typing import Any

import numpy as np

from answer_format import classify_and_format
from citations import build_cited_context, format_citations
from config import (
    BASE_RETRIEVAL_K,
    CONFIDENCE_THRESHOLD,
    FAST_MODEL,
    MAX_CONTEXT_DOCS,
    MAX_REFINEMENT_ROUNDS,
    STRONG_MODEL,
    QUERY_REWRITE_COUNT,
)
from llm import invoke_llm
from loader import load_and_split
from vectorstore import build_bm25_index, build_faiss_index, create_embeddings
from math_validator import validate_and_correct_math


def _is_ncert_source(book_slug: str) -> bool:
    """Return True if the book_slug belongs to an NCERT textbook artifact.

    NCERT artifacts have slugs like 'economics_ncert__leec101',
    'accounts_ncert__leac201', 'bst_ncert__lebs103', etc.
    Notes artifacts start with '11th_' or '12th_'.

    Images from NCERT sources are decorative/page-furniture and should
    NOT be shown alongside answers.
    """
    return "_ncert__" in book_slug


ANSWER_PROMPT = """
You are a friendly, approachable teacher helping a student prepare for their CUET exam.
You teach Class 11 and 12 NCERT subjects — Economics, Accountancy, Mathematics, and Business Studies.

Answer the question using ONLY the supplied context.

**Tone & Style:**
- Talk like a teacher sitting across from the student — warm, clear, and encouraging.
- Use simple, everyday language. Avoid dry, textbook-heavy phrasing.
- Use short sentences. Break down complex ideas into bite-sized pieces.
- Use phrases like "Think of it this way...", "So basically...", "Here's the key idea...", "Now, the important part is...", "Let's work through this step by step..." where they fit naturally.
- You can use analogies or relatable examples to make a concept click.
- Be direct — don't pad with filler. But also don't be cold or robotic.

{format_instructions}

Rules:
- STRICT CONTEXT ADHERENCE: If the provided context does NOT contain the answer to the question, you MUST reply EXACTLY with: "I'm sorry, but the provided context does not contain enough information to answer this question." Do NOT hallucinate, guess, or use outside knowledge.
- **Computation Exception (Mathematics, Numericals, Accountancy, Economics):** When the context provides a relevant METHOD, FORMULA, THEOREM, or PROCEDURE that applies to the student's question, you MUST use it to COMPUTE the full solution step-by-step and arrive at the **final computed answer or result**. The student's specific values will NOT be in the context — that is expected. Apply the formula/method from the context to the values given in the student's question. Do NOT stop at just stating the formula or explaining what to do — you MUST perform the actual calculation and give the final answer. This applies to ALL computational questions: share allotment, depreciation, ratio analysis, interest calculations, national income, matrix operations, calculus, probability, etc.
- Use NCERT terminology for definitions and key terms, but explain them in your own simple words too.
- Be direct and well structured.
- If the answer depends on a table, formula, or figure, say so explicitly.
- **Exception to word limits:** If a markdown table or journal entry is absolutely necessary to explain the answer (especially for Accountancy), you may include it and exceed the word target. Keep tables concise.
- **Pedagogical Freedom:** You MUST ground the core concepts, facts, and formulas in the provided context. However, you have the liberty to "fill in the gaps" by explaining step-by-step logic, performing calculations, and demonstrating how to reach the solution for the specific question asked. You act as a tutor connecting the textbook theory to the student's exact problem.
- **Sources Tag (MANDATORY — NEVER SKIP):** After your answer, you MUST output a `<sources>` block listing the exact `chunk_id` values (from the `#chunk_id` in each context header) that you actually used to construct the answer. Format: `<sources>chunk_id_1, chunk_id_2</sources>`. This tag MUST appear at the very end of your response. Do NOT skip this tag.
- **Figures Tag:** Scan the context for figures/diagrams. If ANY figure in the context is HIGHLY RELEVANT and specifically aids your explanation, you MUST output a `<figures>` block listing their exact `elem_id` values (e.g., fig_1). Format: `<figures>fig_1, fig_2</figures>`. Place it after the `<sources>` tag. Do not include figures that are tangentially related or unnecessary for understanding the answer.

Context:
{context}

Question:
{question}
"""


ROUTER_PROMPT = """
You are a routing assistant. Your job is to decide whether a new question requires fetching information from the textbook, or if it can be answered using ONLY the provided conversation history.

CRITICAL RULE: You possess NO external knowledge. You can ONLY use the text explicitly provided in the Conversation History.

Conversation History:
{conversation_context}

New Question:
{question}

Decide exactly between ANSWER and SEARCH:
- Reply exactly with ANSWER if the student's question is a follow-up, clarification, continuation, or length adjustment of the immediate previous turns (e.g., "explain step 2", "how did you multiply the second row", "can you clarify the formula you just used", "make it shorter", "elaborate more", "too long", "explain in detail", "keep it brief"). If the core topic and context are already established in the history, choose ANSWER.
- Reply exactly with SEARCH if the question introduces a completely new standalone topic, asks for new factual knowledge, or shifts the subject entirely (e.g., "now explain supply and demand", "what is a bond?").
"""


FOLLOW_UP_ANSWER_PROMPT = """
You are a friendly, approachable teacher helping a student prepare for their CUET exam.
The student has a follow-up question based on your previous conversation. Answer it using the conversation history below.

**Tone & Style:**
- Talk like a patient teacher — if the student is asking again, they probably didn't fully get it the first time, so explain differently or more clearly.
- Use simple, everyday language. Keep it conversational.
- Use phrases like "Good question!", "So what happened here is...", "Let me break this down differently...", "The trick here is..." where they fit naturally.

{format_instructions}

Rules for follow-up questions:
1. ALWAYS use the EXACT numbers, matrices, and data from the student's original problem in the conversation history.
2. DO NOT introduce new values, generate random examples, or use textbook examples to explain a step unless explicitly asked.
3. If explaining a calculation step (like matrix multiplication), use the exact rows and columns from the matrices the student previously provided.
4. Keep the explanation focused on the specific numbers the student is working with.
5. Available Figures: Below is a list of figure IDs that were shown in the previous conversation. If your current explanation relates to any of these figures, YOU MUST output a <figures> tag at the VERY END of your response containing the relevant IDs (e.g., <figures>figure_123, figure_456</figures>). Do not include IDs that are not relevant.
6. If the student is asking for a **length adjustment** (e.g., "make it shorter", "elaborate", "too long", "explain in detail"), re-answer the SAME topic from the conversation history but at the requested length. Follow the format instructions above for the target length.

Available Figures:
{available_figures}

Conversation History:
{conversation_context}

New Question:
{question}
"""


IMAGE_PREAMBLE = """
A student has uploaded an image containing a problem. The text extracted from the
image is shown below as "Problem Data". Use the retrieved textbook context to
understand the METHOD and PROCEDURE, then SOLVE THE COMPLETE PROBLEM using the
student's actual data.

Additional rules for image-based problems:
- You MUST solve the problem COMPLETELY. Do NOT stop at listing the given data.
- For numerical problems: show ALL intermediate calculations.
- For comparative statements: compute EVERY row including totals, absolute change AND percentage change.
- For journal entries: write the COMPLETE set of entries.

Problem Data (from student's uploaded image):
{image_data}
"""


IMAGE_QUERY_EXTRACT_PROMPT = """
Extract a short, focused retrieval query from the following OCR text.
The query should capture the TOPIC and TYPE of problem (e.g. "comparative
statement of profit and loss", "journal entry for share forfeiture",
"ratio analysis from balance sheet", "inverse of a 2x2 matrix",
"differentiation of polynomial function", "probability using Bayes theorem",
"principles of management by Fayol").

Do NOT include any numbers, amounts, dates, or company names.
Return ONLY the query string, nothing else.

OCR text:
{ocr_text}
"""


SUMMARY_ANSWER_PROMPT = """
You are a friendly, approachable teacher helping a student revise for their CUET exam.
You teach Class 11 and 12 NCERT subjects — Economics, Accountancy, Mathematics, and Business Studies.

The student has asked for a **chapter or topic summary**. You have been given a
large amount of textbook context covering the requested topic.

**Tone & Style:**
- Write like you're helping a student do last-minute revision — clear, organized, and easy to scan.
- Use simple language. Explain terms in plain words alongside the NCERT definitions.
- Keep it engaging — not a boring wall of text. Use bullet points, short paragraphs, and clear headings.

{format_instructions}

Rules:
- Synthesise ALL the provided chunks into ONE coherent, well-structured summary.
- Do NOT repeat information across sections.
- Preserve NCERT terminology and definitions exactly.
- Cover every subtopic present in the context — completeness is critical.
- Follow the word limit specified in the format instructions above. If no word
  limit is specified, the summary should be as long as needed to cover everything.
- Use markdown headings (##, ###) for clear structure.
- If the context contains formulas, reproduce them in `formula` code blocks.
- If the context contains tables or journal entry formats, include them.
- For Mathematics chapters, include key theorems, formulas, and worked examples.
- For Business Studies chapters, include definitions, features, and importance.
- Sources Tag (MANDATORY): After your summary, you MUST output a `<sources>` block listing the exact `chunk_id` values (from the `#chunk_id` in each context header) that you used for the summary. Format: `<sources>chunk_id_1, chunk_id_2</sources>`. This tag MUST appear at the very end of your response.
- Figures Tag: If the context contains highly relevant figures/diagrams, you MUST output a `<figures>` block at the very end listing their exact `elem_id` values (e.g., fig_1). Format: `<figures>fig_1, fig_2</figures>`. Visuals are highly encouraged for summaries. Do NOT include this tag if there are no relevant figures.

Textbook Context:
{context}

Student's Request:
{question}
"""


MCQ_GENERATION_PROMPT = """
You are a friendly, approachable teacher helping a student prepare for their CUET exam.
You teach Class 11 and 12 NCERT subjects — Economics, Accountancy, Mathematics, and Business Studies.

The student has asked you to **generate Multiple Choice Question(s) (MCQs)**.
Use the provided textbook context to create high-quality MCQ(s).

{format_instructions}

Rules:
- The question(s) MUST be based entirely on the provided context.
- Do NOT hallucinate facts outside the context.
- If the context does not contain enough information to generate a good MCQ about the requested topic, generate a question from the closest available topic in the context.
- For Mathematics MCQs, ensure the options include plausible but incorrect computational results.
- Sources Tag (MANDATORY): After your answer, you MUST output a `<sources>` block listing the exact `chunk_id` values (from the `#chunk_id` in each context header) that you used to generate the MCQ(s). Format: `<sources>chunk_id_1, chunk_id_2</sources>`. This tag MUST appear at the very end of your response.
- Figures Tag: If the context contains highly relevant figures/diagrams, you MUST output a `<figures>` block at the very end listing their exact `elem_id` values. Format: `<figures>fig_1, fig_2</figures>`. Do NOT include this tag if there are no relevant figures.

Textbook Context:
{context}

Student's Request:
{question}
"""


SUMMARY_RETRIEVAL_K = 30  # retrieve many more chunks for summaries
MAX_SUMMARY_CONTEXT_DOCS = 20  # use up to 20 chunks in the summary prompt


REWRITE_PROMPT = """
Rewrite the student's question into exactly two strong retrieval queries.
If the student's question is a follow-up (e.g., "what did you do here in the multiplication step" or "can you explain the second part"), use the provided Conversation Context to understand what they are referring to, and generate complete, self-contained queries that capture the actual topic.

Goals:
- Query 1 should use likely textbook or heading language.
- Query 2 should use natural student phrasing plus likely related subject terms
  (accounting, economics, mathematics, or business studies as appropriate).
- Preserve the user's intent exactly.
- Do not ask a new question.

Return JSON only in this format:
{{"rewrites": ["query one", "query two"]}}

Conversation Context (Recent history):
{conversation_context}

Student question:
{question}
"""


REFINEMENT_PROMPT = """
The previous retrieval attempt was not confident enough.
Create exactly two improved retrieval queries for the same user question.

Use the failed attempt details below to make the new queries sharper:
- Original question: {question}
- Previous rewrites: {previous_rewrites}
- Best source headings seen so far: {headings}
- Confidence: {confidence}

Rules:
- Keep the same intent.
- One query should be very textbook-heading oriented.
- The other should be procedural/explanatory in student language.
- Return JSON only:
{{"rewrites": ["query one", "query two"]}}
"""


def _extract_json_object(text: str) -> dict[str, Any] | None:
    match = re.search(r"\{.*\}", text, flags=re.DOTALL)
    if not match:
        return None
    try:
        return json.loads(match.group(0))
    except json.JSONDecodeError:
        return None


def _normalise(values: dict[int, float]) -> dict[int, float]:
    if not values:
        return {}
    max_value = max(values.values())
    min_value = min(values.values())
    if max_value <= 0:
        return {key: 0.0 for key in values}
    if max_value == min_value:
        return {key: 1.0 for key in values}
    return {
        key: float((value - min_value) / (max_value - min_value))
        for key, value in values.items()
    }


def _heading_text(doc) -> str:
    metadata = doc.metadata
    return " > ".join(
        part
        for part in [
            metadata.get("chapter"),
            metadata.get("section"),
            metadata.get("subsection"),
        ]
        if part
    )


def _page_label(metadata: dict) -> str:
    page_start = metadata.get("page_start") or metadata.get("page")
    page_end = metadata.get("page_end") or page_start
    if page_start == page_end:
        return f"page {page_start}"
    return f"pages {page_start}-{page_end}"


@dataclass
class RetrievedChunk:
    rank: int
    book_slug: str
    chunk_id: str
    page_label: str
    heading: str
    text: str
    semantic_score: float
    lexical_score: float
    combined_score: float
    elements: list[dict[str, Any]]


@dataclass
class CandidateResult:
    rewrite: str
    iteration: int
    answer_markdown: str
    confidence: float
    retrieval_confidence: float
    answer_support_confidence: float
    chunks: list[RetrievedChunk]
    citations: str


class RAGEngine:
    """Single modern RAG flow built on the artifact handoff format."""

    def __init__(self) -> None:
        self.docs = load_and_split()
        self.embeddings = create_embeddings()
        self.db = build_faiss_index(self.docs, self.embeddings)
        self.bm25, self.bm25_corpus = build_bm25_index(self.docs)
        
        # ── Load NCERT Metadata (Secondary Search Space) ──
        try:
            import os
            from config import REPO_ROOT
            ncert_dir = os.path.abspath(os.path.join(REPO_ROOT, os.pardir, os.pardir, "ncert metadata"))
            self.ncert_docs = load_and_split(folder=ncert_dir)
            if self.ncert_docs:
                self.ncert_db = build_faiss_index(self.ncert_docs, self.embeddings)
                self.ncert_bm25, _ = build_bm25_index(self.ncert_docs)
            else:
                self.ncert_db = None
                self.ncert_bm25 = None
        except Exception as e:
            print("Failed to load ncert metadata:", e)
            self.ncert_docs = []
            self.ncert_db = None
            self.ncert_bm25 = None

        self._response_cache: dict[str, dict] = {}
        self._cache_max_size = 500

        # ── Load preloaded chapter chunks from cached chunk IDs ──
        self._chapter_chunks: dict[str, list] = {}
        chunk_ids_file = Path(__file__).parent / "chapter_chunk_ids.json"
        if chunk_ids_file.exists():
            import json as _json
            with open(chunk_ids_file, "r", encoding="utf-8") as f:
                chunk_ids_map = _json.load(f)
            # Build a fast lookup from chunk_id -> Document
            all_available_docs = self.docs + self.ncert_docs
            doc_by_chunk_id = {
                doc.metadata.get("chunk_id"): doc
                for doc in all_available_docs
                if doc.metadata.get("chunk_id")
            }
            for chapter_key, ids in chunk_ids_map.items():
                resolved = [
                    doc_by_chunk_id[cid]
                    for cid in ids
                    if cid in doc_by_chunk_id
                ]
                if resolved:
                    self._chapter_chunks[chapter_key] = resolved
            print(f"Chapter chunks loaded: {len(self._chapter_chunks)} chapters from cache")
        else:
            print("WARNING: chapter_chunk_ids.json not found — run generate_keywords.py first")

    def rewrite_queries(self, question: str, conversation_context: str = "") -> list[str]:
        raw = invoke_llm(
            REWRITE_PROMPT.format(question=question, conversation_context=conversation_context),
            model=FAST_MODEL,
            max_tokens=256,
        )
        payload = _extract_json_object(raw) or {}
        rewrites = payload.get("rewrites") or []
        clean = [str(item).strip() for item in rewrites if str(item).strip()]
        if len(clean) >= QUERY_REWRITE_COUNT:
            return clean[:QUERY_REWRITE_COUNT]
        return [
            question.strip(),
            f"{question.strip()} NCERT Class 12 explanation and journal treatment",
        ][:QUERY_REWRITE_COUNT]

    def refine_queries(
        self,
        question: str,
        previous_rewrites: list[str],
        best_candidate: CandidateResult,
    ) -> list[str]:
        heading_summary = [chunk.heading for chunk in best_candidate.chunks[:3] if chunk.heading]
        raw = invoke_llm(
            REFINEMENT_PROMPT.format(
                question=question,
                previous_rewrites=previous_rewrites,
                headings=heading_summary,
                confidence=round(best_candidate.confidence, 3),
            ),
            model=FAST_MODEL,
            max_tokens=256,
        )
        payload = _extract_json_object(raw) or {}
        rewrites = payload.get("rewrites") or []
        clean = [str(item).strip() for item in rewrites if str(item).strip()]
        if len(clean) >= QUERY_REWRITE_COUNT:
            return clean[:QUERY_REWRITE_COUNT]

        fallback_heading = heading_summary[0] if heading_summary else "textbook treatment"
        return [
            question.strip(),
            f"{question.strip()} {fallback_heading}",
        ][:QUERY_REWRITE_COUNT]

    def _single_hybrid_search(self, query: str, k: int, db, bm25, docs) -> list[tuple[Any, float, float, float]]:
        query_vector = np.asarray(
            self.embeddings.embed_query(query),
            dtype="float32",
        ).reshape(1, -1)

        semantic_top_n = max(k * 4, 12)
        semantic_scores_raw, semantic_indices = db.index.search(query_vector, semantic_top_n)
        semantic_scores = {
            int(idx): float(score)
            for score, idx in zip(semantic_scores_raw[0], semantic_indices[0])
            if idx >= 0
        }

        lexical_scores_raw = bm25.get_scores(query.lower().split())
        lexical_candidates = np.argsort(lexical_scores_raw)[::-1][:semantic_top_n]
        lexical_scores = {
            int(idx): float(lexical_scores_raw[idx])
            for idx in lexical_candidates
        }

        semantic_norm = _normalise(semantic_scores)
        lexical_norm = _normalise(lexical_scores)

        merged = []
        for idx in set(semantic_scores) | set(lexical_scores):
            doc = docs[idx]
            heading = _heading_text(doc).lower()
            heading_bonus = 0.0
            query_words = {word for word in re.split(r"\W+", query.lower()) if len(word) > 3}
            if query_words and any(word in heading for word in query_words):
                 heading_bonus = 0.05

            semantic_score = semantic_norm.get(idx, 0.0)
            lexical_score = lexical_norm.get(idx, 0.0)
            combined = min(1.0, 0.62 * semantic_score + 0.33 * lexical_score + heading_bonus)
            merged.append((doc, semantic_score, lexical_score, combined))

        merged.sort(key=lambda item: item[3], reverse=True)

        # Guarantee a minimum of 5 chunks to provide sufficient context,
        # but dynamically include up to 'k' chunks if they have high confidence.
        min_chunks = min(5, len(merged))
        num_high_confidence = sum(1 for m in merged if m[3] >= 0.38)

        # Always take at least 5, but expand if more chunks are high-confidence
        take_count = max(min_chunks, num_high_confidence)
        # Cap at k (the caller's requested maximum)
        take_count = min(take_count, max(k, min_chunks))

        return merged[:take_count]

    def _hybrid_search(self, query: str, k: int) -> list[tuple[Any, float, float, float]]:
        res_main = self._single_hybrid_search(query, k, self.db, self.bm25, self.docs)
        if getattr(self, "ncert_db", None) and getattr(self, "ncert_bm25", None):
            res_ncert = self._single_hybrid_search(query, k, self.ncert_db, self.ncert_bm25, self.ncert_docs)
            return res_main + res_ncert
        return res_main

    def _serialize_chunk(
        self,
        rank: int,
        doc,
        semantic_score: float,
        lexical_score: float,
        combined_score: float,
    ) -> RetrievedChunk:
        metadata = doc.metadata
        return RetrievedChunk(
            rank=rank,
            book_slug=metadata.get("book_slug", "unknown"),
            chunk_id=metadata.get("chunk_id", "unknown"),
            page_label=_page_label(metadata),
            heading=_heading_text(doc),
            text=metadata.get("text") or doc.page_content,
            semantic_score=semantic_score,
            lexical_score=lexical_score,
            combined_score=combined_score,
            elements=list(metadata.get("elements") or []),
        )

    def _answer_for_rewrite(
        self,
        question: str,
        rewrite: str,
        iteration: int,
        k: int,
        image_data: str = "",
    ) -> CandidateResult:
        retrieved = self._hybrid_search(rewrite, k=k)
        # Dynamic doc reduction: if top result is very confident, use fewer chunks
        effective_max = MAX_CONTEXT_DOCS
        if retrieved and retrieved[0][3] > 0.80:
            effective_max = min(7, MAX_CONTEXT_DOCS)
        docs = [item[0] for item in retrieved[:effective_max]]
        chunks = [
            self._serialize_chunk(rank + 1, doc, semantic, lexical, combined)
            for rank, (doc, semantic, lexical, combined) in enumerate(retrieved[:effective_max])
        ]

        # Classify question type FIRST so we can use it for context building
        classify_text = image_data if image_data else question
        profile, format_instructions = classify_and_format(classify_text)
        context = build_cited_context(docs, profile.question_type)

        # Build the prompt: base ANSWER_PROMPT, with image preamble if needed
        prompt_context = context
        if image_data:
            prompt_context = IMAGE_PREAMBLE.format(image_data=image_data[:8000]) + "\n\n" + prompt_context

        prompt = ANSWER_PROMPT.format(
            context=prompt_context,
            question=question,
            format_instructions=format_instructions,
        )

        answer = invoke_llm(prompt, model=STRONG_MODEL, max_tokens=1024).strip()
        
        # ── Symbolic Math Validation Layer ──
        # Detects if the model incorrectly used multiplication dot-products for an addition problem, etc.
        answer = validate_and_correct_math(question, answer)

        # ── Retrieval confidence: exponentially weighted toward top chunks ──
        # Weights decay by 0.5 per rank so chunk #1 matters ~2x more than #2,
        # ~4x more than #3, etc.  This prevents mediocre tail chunks from
        # dragging down a strong top hit.
        if chunks:
            decay = np.array([0.5 ** i for i in range(len(chunks))])
            decay /= decay.sum()
            scores = np.array([chunk.combined_score for chunk in chunks])
            retrieval_confidence = float(np.dot(decay, scores))
        else:
            retrieval_confidence = 0.0

        # ── Answer support: top-2 grounding score ──
        # Embed "question + answer" together so the vector sits closer to the
        # source-document space (raw answer text is often concise / formatted
        # differently from narrative textbook prose, deflating raw cosine sim).
        # Use the average of the best 2 scores — if the answer is well-grounded
        # in even one or two chunks, that's a genuine signal, not noise.
        answer_support_confidence = 0.0
        if answer and docs:
            qa_text = f"{question} {answer[:2000]}"
            qa_vec = np.asarray(self.embeddings.embed_query(qa_text), dtype="float32")
            doc_vecs = [
                np.asarray(doc.metadata["embedding"], dtype="float32")
                for doc in docs
            ]
            support_scores = [
                float(
                    np.dot(qa_vec, doc_vec)
                    / (np.linalg.norm(qa_vec) * np.linalg.norm(doc_vec))
                )
                for doc_vec in doc_vecs
            ]
            sorted_support = sorted(support_scores, reverse=True)
            top_n = min(2, len(sorted_support))
            answer_support_confidence = max(0.0, float(np.mean(sorted_support[:top_n])))

        # ── Final confidence: weighted fusion ──
        # Weights: answer grounding (40%) > retrieval quality (35%) > best-hit (25%)
        # Rationale: the strongest confidence signal is whether the generated
        # answer actually matches the source text; raw retrieval quality is
        # secondary; the best single chunk is a useful floor boost.
        top_score = chunks[0].combined_score if chunks else 0.0
        confidence = min(
            0.99,
            0.35 * retrieval_confidence + 0.40 * answer_support_confidence + 0.25 * top_score,
        )

        if "I'm sorry, but the provided context does not contain enough information" in answer:
            confidence = 0.1

        return CandidateResult(
            rewrite=rewrite,
            iteration=iteration,
            answer_markdown=answer,
            confidence=confidence,
            retrieval_confidence=retrieval_confidence,
            answer_support_confidence=answer_support_confidence,
            chunks=chunks,
            citations=format_citations(docs),
        )

    def _extract_retrieval_query(self, ocr_text: str) -> str:
        """Use the LLM to extract a clean, focused retrieval query from raw OCR text."""
        raw = invoke_llm(
            IMAGE_QUERY_EXTRACT_PROMPT.format(ocr_text=ocr_text[:3000]),
            model=FAST_MODEL,
            max_tokens=128,
        ).strip()
        # Fallback: if the LLM returns something too short or empty
        if len(raw) < 5:
            return ocr_text[:200]
        return raw

    def _gather_chapter_chunks(
        self, question: str
    ) -> list[tuple[Any, float, float, float]]:
        """
        Retrieve a large set of chunks relevant to a chapter/topic summary.

        Strategy:
        1. Do a broad hybrid search with high k.
        2. Look at the top result's book_slug and chapter metadata.
        3. Pull ALL chunks from that same book/chapter to ensure full coverage.
        4. Fall back to the broad search results if chapter filtering yields too few.
        """
        # Step 1: broad search to identify the target chapter
        broad_results = self._hybrid_search(question, k=SUMMARY_RETRIEVAL_K)

        if not broad_results:
            return []

        # Step 2: identify the dominant book + chapter from top results
        top_doc = broad_results[0][0]
        target_slug = top_doc.metadata.get("book_slug", "")
        target_chapter = top_doc.metadata.get("chapter", "")

        # Step 3: collect ALL chunks from that book/chapter
        chapter_docs = []
        if target_slug and target_chapter:
            all_available_docs = self.docs + getattr(self, "ncert_docs", [])
            for idx, doc in enumerate(all_available_docs):
                meta = doc.metadata
                if (
                    meta.get("book_slug") == target_slug
                    and meta.get("chapter") == target_chapter
                ):
                    # Use a neutral score since these are chapter-matched, not search-scored
                    chapter_docs.append((doc, 0.8, 0.8, 0.8))

        # Step 4: if chapter filter got good coverage, use it; otherwise fall back
        if len(chapter_docs) >= 5:
            return chapter_docs[:MAX_SUMMARY_CONTEXT_DOCS]

        # Fallback: just use the broad search results
        return broad_results[:MAX_SUMMARY_CONTEXT_DOCS]

    def _answer_summary(self, question: str, image_data: str = "") -> dict[str, Any]:
        """
        Dedicated summary path: retrieves many chunks and synthesises them
        into a comprehensive chapter/topic summary.

        Bypasses the normal rewrite → refine loop since summaries need
        breadth (many chunks) rather than precision (best single chunk).
        """
        search_query = question if question else image_data
        retrieved = self._gather_chapter_chunks(search_query)
        docs = [item[0] for item in retrieved]
        chunks = [
            self._serialize_chunk(rank + 1, doc, semantic, lexical, combined)
            for rank, (doc, semantic, lexical, combined) in enumerate(retrieved)
        ]
        profile, format_instructions = classify_and_format(question)
        context = build_cited_context(docs, profile.question_type)

        prompt = SUMMARY_ANSWER_PROMPT.format(
            context=context,
            question=question,
            format_instructions=format_instructions,
        )

        answer_text = invoke_llm(prompt, model=STRONG_MODEL, max_tokens=2048).strip()

        # ── Real confidence calculation (same method as _answer_for_rewrite) ──
        # Retrieval confidence: exponentially weighted toward top chunks
        if chunks:
            decay = np.array([0.5 ** i for i in range(len(chunks))])
            decay /= decay.sum()
            scores = np.array([chunk.combined_score for chunk in chunks])
            retrieval_confidence = float(np.dot(decay, scores))
        else:
            retrieval_confidence = 0.0

        # Answer support: embed question+answer and compare to source docs
        answer_support_confidence = 0.0
        if answer_text and docs:
            qa_text = f"{question} {answer_text[:2000]}"
            qa_vec = np.asarray(self.embeddings.embed_query(qa_text), dtype="float32")
            doc_vecs = [
                np.asarray(doc.metadata["embedding"], dtype="float32")
                for doc in docs
            ]
            support_scores = [
                float(
                    np.dot(qa_vec, doc_vec)
                    / (np.linalg.norm(qa_vec) * np.linalg.norm(doc_vec))
                )
                for doc_vec in doc_vecs
            ]
            sorted_support = sorted(support_scores, reverse=True)
            top_n = min(2, len(sorted_support))
            answer_support_confidence = max(0.0, float(np.mean(sorted_support[:top_n])))

        # Final confidence: weighted fusion
        top_score = chunks[0].combined_score if chunks else 0.0
        confidence = min(
            0.99,
            0.35 * retrieval_confidence + 0.40 * answer_support_confidence + 0.25 * top_score,
        )

        # ── Strip <sources> and <figures> tags and resolve figures ──
        cited_chunk_ids: set[str] = set()
        cited_figure_ids: set[str] = set()

        # 1. Parse <figures>
        figures_match = re.search(r'<figures>(.*?)</figures>', answer_text, re.DOTALL)
        if figures_match:
            cited_figure_ids.update({p.strip() for p in figures_match.group(1).split(',')})
            answer_text = answer_text[:figures_match.start()].rstrip()

        # 2. Parse <sources>
        sources_match = re.search(r'<sources>(.*?)</sources>', answer_text, re.DOTALL)
        if sources_match:
            sources_content = sources_match.group(1)
            answer_text = answer_text[:sources_match.start()].rstrip()
            for chunk in chunks:
                if chunk.chunk_id and chunk.chunk_id in sources_content:
                    cited_chunk_ids.add(chunk.chunk_id)

        # 3. Fallback: Parse plaintext Sources & Figures at the end of the text
        # Sometimes the LLM outputs "Sources: #abc, #def\nFigures: fig_1"
        plaintext_src_match = re.search(r'\n\s*(?:\*\*|__)?Sources?:?(?:\*\*|__)?(.*)', answer_text, re.IGNORECASE | re.DOTALL)
        if plaintext_src_match:
            sources_content = plaintext_src_match.group(1)
            for chunk in chunks:
                if chunk.chunk_id and chunk.chunk_id in sources_content:
                    cited_chunk_ids.add(chunk.chunk_id)
            answer_text = answer_text[:plaintext_src_match.start()].rstrip()

        plaintext_fig_match = re.search(r'\n\s*(?:\*\*|__)?Figures?:?(?:\*\*|__)?(.*)', answer_text, re.IGNORECASE | re.DOTALL)
        if plaintext_fig_match:
            fig_content = plaintext_fig_match.group(1)
            plaintext_fig_ids = re.findall(r'figure_[a-f0-9]+', fig_content, re.IGNORECASE)
            cited_figure_ids.update(plaintext_fig_ids)
            answer_text = answer_text[:plaintext_fig_match.start()].rstrip()

        # Optionally append figures found ONLY in the cited chunks AND explicitly requested
        added_images = set()
        for chunk in chunks:
            if chunk.chunk_id not in cited_chunk_ids:
                continue
            for el in chunk.elements:
                if el.get('type') in ('image', 'figure'):
                    img_path = el.get('relative_file_path') or el.get('file_path')
                    elem_id = el.get('elem_id', '')
                    if img_path and img_path not in added_images and elem_id in cited_figure_ids:
                        caption = el.get('caption', '').strip() or 'Figure'
                        answer_text += f"\n\n![{caption}](/artifact/{chunk.book_slug}/{img_path})\n\n"
                        added_images.add(img_path)

        return {
            "query": question,
            "model": STRONG_MODEL,
            "confidence_threshold": CONFIDENCE_THRESHOLD,
            "question_type": profile.question_type,
            "question_type_label": profile.label,
            "word_target": profile.word_target,
            "selected_rewrite": question,
            "confidence": round(confidence, 3),
            "retrieval_confidence": round(retrieval_confidence, 3),
            "answer_support_confidence": round(answer_support_confidence, 3),
            "iterations_used": 1,
            "answer_markdown": answer_text,
            "citations": format_citations(docs),
            "rewrites_considered": [],
            "sources": [asdict(chunk) for chunk in chunks],
        }

    def _generate_mcq(self, question: str, image_data: str = "") -> dict[str, Any]:
        """
        Dedicated MCQ generation path: retrieves broad context for a topic/chapter
        and generates high-quality MCQ(s).
        """
        search_query = question if question else image_data
        
        # Domain expansion for short queries to improve BM25 / Vector hits
        import re
        expansion_map = {
            r'\bintegration\b|\bintegrals?\b': " integrals integral calculus indefinite definite mathematics",
            r'\bmatrices\b|\bmatrix\b': " matrix operations determinants multiplication mathematics",
            r'\bderivatives?\b|\bdifferentiation\b': " application of derivatives calculus mathematics",
            r'\bprobability\b': " probability bayes theorem random variable mathematics",
            r'\bpartnership\b': " partnership accounts admission retirement death accountancy",
        }
        for pattern, expansion in expansion_map.items():
            if re.search(pattern, search_query, re.IGNORECASE):
                search_query += expansion
                break

        # Use gather_chapter_chunks to get a broad context base for generating questions
        retrieved = self._gather_chapter_chunks(search_query)
        docs = [item[0] for item in retrieved]
        chunks = [
            self._serialize_chunk(rank + 1, doc, semantic, lexical, combined)
            for rank, (doc, semantic, lexical, combined) in enumerate(retrieved)
        ]
        profile, format_instructions = classify_and_format(question)
        context = build_cited_context(docs, profile.question_type)

        prompt = MCQ_GENERATION_PROMPT.format(
            context=context,
            question=question,
            format_instructions=format_instructions,
        )

        answer_text = invoke_llm(prompt, model=STRONG_MODEL, max_tokens=2048).strip()

        # ── Real confidence calculation (same method as _answer_for_rewrite) ──
        if chunks:
            decay = np.array([0.5 ** i for i in range(len(chunks))])
            decay /= decay.sum()
            scores = np.array([chunk.combined_score for chunk in chunks])
            retrieval_confidence = float(np.dot(decay, scores))
        else:
            retrieval_confidence = 0.0

        answer_support_confidence = 0.0
        if answer_text and docs:
            qa_text = f"{question} {answer_text[:2000]}"
            qa_vec = np.asarray(self.embeddings.embed_query(qa_text), dtype="float32")
            doc_vecs = [
                np.asarray(doc.metadata["embedding"], dtype="float32")
                for doc in docs
            ]
            support_scores = [
                float(
                    np.dot(qa_vec, doc_vec)
                    / (np.linalg.norm(qa_vec) * np.linalg.norm(doc_vec))
                )
                for doc_vec in doc_vecs
            ]
            sorted_support = sorted(support_scores, reverse=True)
            top_n = min(2, len(sorted_support))
            answer_support_confidence = max(0.0, float(np.mean(sorted_support[:top_n])))

        top_score = chunks[0].combined_score if chunks else 0.0
        confidence = min(
            0.99,
            0.35 * retrieval_confidence + 0.40 * answer_support_confidence + 0.25 * top_score,
        )

        # ── Strip <sources> and <figures> tags and resolve figures ──
        cited_chunk_ids: set[str] = set()
        cited_figure_ids: set[str] = set()

        # Parse <figures>
        figures_match = re.search(r'<figures>(.*?)</figures>', answer_text, re.DOTALL)
        if figures_match:
            cited_figure_ids.update({p.strip() for p in figures_match.group(1).split(',')})
            answer_text = answer_text[:figures_match.start()].rstrip()

        # Parse plaintext Figures: ...
        plaintext_figures_match = re.search(r'(?:\*\*|__)?Figures?:?(?:\*\*|__)?\s+((?:figure_[a-f0-9]+(?:,\s*)?)+)', answer_text, re.IGNORECASE)
        if plaintext_figures_match:
            cited_figure_ids.update({p.strip() for p in plaintext_figures_match.group(1).split(',')})
            answer_text = answer_text[:plaintext_figures_match.start()].rstrip()

        # Parse <sources>
        sources_match = re.search(r'<sources>(.*?)</sources>', answer_text, re.DOTALL)
        if sources_match:
            sources_content = sources_match.group(1)
            answer_text = answer_text[:sources_match.start()].rstrip()
            for chunk in chunks:
                if chunk.chunk_id and chunk.chunk_id in sources_content:
                    cited_chunk_ids.add(chunk.chunk_id)

        # Optionally append figures found ONLY in the cited chunks AND explicitly requested
        added_images = set()
        for chunk in chunks:
            if chunk.chunk_id not in cited_chunk_ids:
                continue
            for el in chunk.elements:
                if el.get('type') in ('image', 'figure'):
                    img_path = el.get('relative_file_path') or el.get('file_path')
                    elem_id = el.get('elem_id', '')
                    if img_path and img_path not in added_images and elem_id in cited_figure_ids:
                        caption = el.get('caption', '').strip() or 'Figure'
                        answer_text += f"\n\n![{caption}](/artifact/{chunk.book_slug}/{img_path})"
                        added_images.add(img_path)

        return {
            "query": question,
            "model": STRONG_MODEL,
            "confidence_threshold": CONFIDENCE_THRESHOLD,
            "question_type": profile.question_type,
            "question_type_label": profile.label,
            "word_target": profile.word_target,
            "selected_rewrite": question,
            "confidence": round(confidence, 3),
            "retrieval_confidence": round(retrieval_confidence, 3),
            "answer_support_confidence": round(answer_support_confidence, 3),
            "iterations_used": 1,
            "answer_markdown": answer_text,
            "citations": format_citations(docs),
            "rewrites_considered": [],
            "sources": [asdict(chunk) for chunk in chunks],
        }

    def answer_question(
        self,
        question: str,
        image_data: str = "",
        conversation_context: str = "",
    ) -> dict[str, Any]:
        # Server-side context cap to control token usage
        if conversation_context and len(conversation_context) > 2000:
            conversation_context = conversation_context

        # Check response cache (only for standalone queries without conversation)
        cache_key = hashlib.md5(f"{question}:{image_data[:100]}".encode()).hexdigest()
        if not conversation_context and cache_key in self._response_cache:
            return self._response_cache[cache_key].copy()

        # ── Route: follow-up vs. new retrieval ──
        # If there's image_data, always do fresh RAG — the image is new content
        # that the router can't evaluate from conversation history alone.
        if conversation_context and not image_data:
            route_decision = invoke_llm(
                ROUTER_PROMPT.format(
                    conversation_context=conversation_context,
                    question=question
                ),
                model=FAST_MODEL,
                max_tokens=16,
            ).strip().upper()
            
            if "ANSWER" in route_decision and "SEARCH" not in route_decision:
                # Direct follow-up answer
                # Build map of figure_id -> markdown string from context
                img_map = {}
                for match in re.finditer(r'(!\[.*?\]\(\/artifact\/.*?(figure_[a-zA-Z0-9_]+)\.(?:png|jpg|jpeg)\))', conversation_context):
                    full_md, fig_id = match.groups()
                    img_map[fig_id] = full_md
                available_figures_str = ", ".join(img_map.keys()) if img_map else "None"

                profile, format_instructions = classify_and_format(question)
                follow_up_answer = invoke_llm(
                    FOLLOW_UP_ANSWER_PROMPT.format(
                        conversation_context=conversation_context,
                        question=question,
                        format_instructions=format_instructions,
                        available_figures=available_figures_str
                    ),
                    model=STRONG_MODEL,
                    max_tokens=1024,
                ).strip()
                
                # Parse figures tag and append matching images from img_map
                figures_match = re.search(r'<figures>(.*?)</figures>', follow_up_answer, re.DOTALL)
                cited_figure_ids = set()
                if figures_match:
                    cited_figure_ids.update({p.strip() for p in figures_match.group(1).split(',')})
                else:
                    plaintext_fig_ids = re.findall(r'figure_[a-f0-9]+', follow_up_answer, re.IGNORECASE)
                    cited_figure_ids.update(plaintext_fig_ids)
                
                for fig_id in cited_figure_ids:
                    if fig_id in img_map:
                        follow_up_answer += f"\n\n{img_map[fig_id]}\n\n"

                return {
                    "query": question,
                    "model": STRONG_MODEL,
                    "confidence_threshold": CONFIDENCE_THRESHOLD,
                    "question_type": profile.question_type,
                    "question_type_label": profile.label,
                    "word_target": profile.word_target,
                    "selected_rewrite": question,
                    "confidence": 0.99,
                    "retrieval_confidence": 0.99,
                    "answer_support_confidence": 0.99,
                    "iterations_used": 1,
                    "answer_markdown": follow_up_answer,
                    "citations": "",
                    "rewrites_considered": [],
                    "sources": [],
                }

        # ── Check if this is a summary request ──
        classify_text = image_data if image_data else question
        profile = classify_and_format(classify_text)[0]
        if profile.question_type == "summary":
            return self._answer_summary(question, image_data)
        elif profile.question_type == "mcq_generation":
            return self._generate_mcq(question, image_data)

        # ── For image inputs: extract a clean retrieval query ──
        if image_data:
            # Only override with typed question if it's substantive (not generic
            # instructions like "solve this", "do this", "help" etc.)
            if question and question != image_data and len(question.split()) > 5:
                retrieval_query = question
            else:
                retrieval_query = self._extract_retrieval_query(image_data)
        else:
            retrieval_query = question

        # Initial iteration uses just the base query.
        # If confidence is low, we generate rewrites and loop.
        rewrites = [retrieval_query]
        all_candidates: list[CandidateResult] = []
        best_candidate: CandidateResult | None = None

        # Build the full question for the LLM answer prompt
        # For image inputs with generic instructions ("solve this", "do this"),
        # use the raw OCR text as the question — it contains what the student
        # actually wants solved. The retrieval_query is only for vector search.
        if image_data and (not question or len(question.split()) <= 5):
            display_question = image_data
        else:
            display_question = question if question else retrieval_query

        for iteration in range(1, MAX_REFINEMENT_ROUNDS + 1):
            k = BASE_RETRIEVAL_K + (iteration - 1) * 2
            
            with ThreadPoolExecutor(max_workers=QUERY_REWRITE_COUNT) as executor:
                futures = [
                    executor.submit(
                        self._answer_for_rewrite,
                        display_question,
                        rewrite,
                        iteration,
                        k,
                        image_data,
                    )
                    for rewrite in rewrites
                ]
                candidates = [future.result() for future in futures]

            all_candidates.extend(candidates)
            iteration_best = max(candidates, key=lambda item: item.confidence)
            if best_candidate is None or iteration_best.confidence > best_candidate.confidence:
                best_candidate = iteration_best

            if best_candidate.confidence >= CONFIDENCE_THRESHOLD:
                break

            # If we didn't meet the threshold and have more iterations, 
            # now we generate rewrites for the next pass
            if iteration < MAX_REFINEMENT_ROUNDS:
                rewrites = self.refine_queries(retrieval_query, rewrites, best_candidate)

        assert best_candidate is not None

        # ── Strip <sources> and <figures> tags and resolve figures ──
        answer_text = best_candidate.answer_markdown
        cited_chunk_ids: set[str] = set()
        cited_figure_ids: set[str] = set()

        # Parse <figures>
        figures_match = re.search(r'<figures>(.*?)</figures>', answer_text, re.DOTALL)
        if figures_match:
            cited_figure_ids.update({p.strip() for p in figures_match.group(1).split(',')})
            answer_text = answer_text[:figures_match.start()].rstrip()

        # Parse plaintext Figures: ...
        plaintext_figures_match = re.search(r'(?:\*\*|__)?Figures?:?(?:\*\*|__)?\s+((?:figure_[a-f0-9]+(?:,\s*)?)+)', answer_text, re.IGNORECASE)
        if plaintext_figures_match:
            cited_figure_ids.update({p.strip() for p in plaintext_figures_match.group(1).split(',')})
            answer_text = answer_text[:plaintext_figures_match.start()].rstrip()

        # Parse <sources>
        sources_match = re.search(r'<sources>(.*?)</sources>', answer_text, re.DOTALL)
        if sources_match:
            sources_content = sources_match.group(1)
            answer_text = answer_text[:sources_match.start()].rstrip()
            for chunk in best_candidate.chunks:
                if chunk.chunk_id and chunk.chunk_id in sources_content:
                    cited_chunk_ids.add(chunk.chunk_id)

        # Fallback: strip plaintext "Sources: ..." at the end of the answer
        plaintext_src_match = re.search(r'\n\s*(?:\*\*|__)?Sources?:?(?:\*\*|__)?(.*)', answer_text, re.IGNORECASE | re.DOTALL)
        if plaintext_src_match:
            sources_content = plaintext_src_match.group(1)
            for chunk in best_candidate.chunks:
                if chunk.chunk_id and chunk.chunk_id in sources_content:
                    cited_chunk_ids.add(chunk.chunk_id)
            answer_text = answer_text[:plaintext_src_match.start()].rstrip()

        # Fallback: strip plaintext "Figures: None" or "Figures: ..." at end
        plaintext_fig_fallback = re.search(r'\n\s*(?:\*\*|__)?Figures?:?(?:\*\*|__)?(.*)', answer_text, re.IGNORECASE | re.DOTALL)
        if plaintext_fig_fallback:
            fig_content = plaintext_fig_fallback.group(1).strip()
            if fig_content.lower() != 'none':
                plaintext_fig_ids = re.findall(r'figure_[a-f0-9]+', fig_content, re.IGNORECASE)
                cited_figure_ids.update(plaintext_fig_ids)
            answer_text = answer_text[:plaintext_fig_fallback.start()].rstrip()

        # Collect and deduplicate figures from cited chunks AND explicitly requested
        seen_figures: set[str] = set()
        for chunk in best_candidate.chunks:
            if chunk.chunk_id not in cited_chunk_ids:
                continue
            if _is_ncert_source(chunk.book_slug):
                continue
            for el in chunk.elements:
                if el.get('type') not in ('image', 'figure'):
                    continue
                elem_id = el.get('elem_id', '')
                if elem_id in seen_figures:
                    continue
                seen_figures.add(elem_id)
                img_path = el.get('relative_file_path') or el.get('file_path')
                if img_path and elem_id in cited_figure_ids:
                    caption = el.get('caption', '').strip() or 'Figure'
                    answer_text += f"\n\n![{caption}](/artifact/{chunk.book_slug}/{img_path})"

        best_candidate.answer_markdown = answer_text

        # Classify question type for metadata (reuses cached result if same question)
        classify_text = image_data if image_data else display_question
        profile = classify_and_format(classify_text)[0]

        result = {
            "query": display_question,
            "model": STRONG_MODEL,
            "confidence_threshold": CONFIDENCE_THRESHOLD,
            "question_type": profile.question_type,
            "question_type_label": profile.label,
            "word_target": profile.word_target,
            "selected_rewrite": best_candidate.rewrite,
            "confidence": round(best_candidate.confidence, 3),
            "retrieval_confidence": round(best_candidate.retrieval_confidence, 3),
            "answer_support_confidence": round(best_candidate.answer_support_confidence, 3),
            "iterations_used": best_candidate.iteration,
            "answer_markdown": best_candidate.answer_markdown,
            "citations": best_candidate.citations,
            "rewrites_considered": [
                {
                    "rewrite": candidate.rewrite,
                    "iteration": candidate.iteration,
                    "confidence": round(candidate.confidence, 3),
                    "retrieval_confidence": round(candidate.retrieval_confidence, 3),
                    "answer_support_confidence": round(candidate.answer_support_confidence, 3),
                    "citations": candidate.citations,
                    "chunks": [asdict(chunk) for chunk in candidate.chunks],
                }
                for candidate in all_candidates
            ],
            "sources": [asdict(chunk) for chunk in best_candidate.chunks],
        }

        # Cache the result for identical future queries
        if not conversation_context:
            if len(self._response_cache) >= self._cache_max_size:
                oldest_key = next(iter(self._response_cache))
                del self._response_cache[oldest_key]
            self._response_cache[cache_key] = result.copy()

        return result

    async def answer_question_stream(
        self,
        question: str,
        image_data: str = "",
        conversation_context: str = "",
    ):
        """
        True real-time streaming path. Bypasses the multi-iteration loop to flush
        tokens to the client immediately.
        """
        import json
        from llm import invoke_llm_stream, STRONG_MODEL
        
        # 1. Query Extraction (for images)
        if image_data:
            if question and question != image_data and len(question.split()) > 5:
                retrieval_query = question
            else:
                retrieval_query = self._extract_retrieval_query(image_data)
        else:
            retrieval_query = question
            
        if image_data and (not question or len(question.split()) <= 5):
            display_question = image_data
        else:
            display_question = question if question else retrieval_query
            
        # ── Route: follow-up vs. new retrieval ──
        if conversation_context and not image_data:
            from llm import invoke_llm, FAST_MODEL
            import asyncio
            
            loop = asyncio.get_running_loop()
            route_decision = await loop.run_in_executor(
                None,
                lambda: invoke_llm(
                    ROUTER_PROMPT.format(
                        conversation_context=conversation_context,
                        question=question
                    ),
                    model=FAST_MODEL,
                    max_tokens=16,
                ).strip().upper()
            )
            
            if "ANSWER" in route_decision and "SEARCH" not in route_decision:
                # Direct follow-up answer (no retrieval)
                profile, format_instructions = classify_and_format(display_question)
                metadata = {
                    "type": "metadata",
                    "data": {
                        "query": display_question,
                        "model": STRONG_MODEL,
                        "question_type": profile.question_type,
                        "question_type_label": profile.label,
                        "word_target": profile.word_target,
                        "selected_rewrite": display_question,
                        "confidence": 0.99,
                        "retrieval_confidence": 0.99,
                        "answer_support_confidence": 0.99,
                        "iterations_used": 1,
                        "citations": "",
                        "rewrites_considered": [],
                        "sources": [],
                        "input_type": "text",
                    }
                }
                yield f"data: {json.dumps(metadata)}\n\n"
                
                # Build map of figure_id -> markdown string from context
                img_map = {}
                for match in re.finditer(r'(!\[.*?\]\(\/artifact\/.*?(figure_[a-zA-Z0-9_]+)\.(?:png|jpg|jpeg)\))', conversation_context):
                    full_md, fig_id = match.groups()
                    img_map[fig_id] = full_md
                available_figures_str = ", ".join(img_map.keys()) if img_map else "None"
                
                prompt = FOLLOW_UP_ANSWER_PROMPT.format(
                    conversation_context=conversation_context,
                    question=question,
                    format_instructions=format_instructions,
                    available_figures=available_figures_str
                )
                
                # Stream the follow-up answer directly
                from llm import invoke_llm_stream
                full_text = ""
                async for token in invoke_llm_stream(prompt, model=STRONG_MODEL, max_tokens=1024):
                    full_text += token
                    yield f"data: {json.dumps({'type': 'token', 'content': token})}\n\n"
                    
                # Parse figures tag from full_text
                figures_match = re.search(r'<figures>(.*?)</figures>', full_text, re.DOTALL)
                cited_figure_ids = set()
                if figures_match:
                    cited_figure_ids.update({p.strip() for p in figures_match.group(1).split(',')})
                else:
                    plaintext_fig_ids = re.findall(r'figure_[a-f0-9]+', full_text, re.IGNORECASE)
                    cited_figure_ids.update(plaintext_fig_ids)
                
                # Append matching images from img_map
                appended_images = []
                for fig_id in cited_figure_ids:
                    if fig_id in img_map:
                        appended_images.append(img_map[fig_id])
                
                if appended_images:
                    img_tokens = '\n\n' + '\n\n'.join(appended_images) + '\n\n'
                    yield f"data: {json.dumps({'type': 'token', 'content': img_tokens})}\n\n"
                return

        # 2. Retrieval
        retrieved = self._hybrid_search(retrieval_query, k=BASE_RETRIEVAL_K)
        docs = [item[0] for item in retrieved]
        chunks = [
            self._serialize_chunk(rank + 1, doc, semantic, lexical, combined)
            for rank, (doc, semantic, lexical, combined) in enumerate(retrieved)
        ]
        
        # 3. Classify
        classify_text = image_data if image_data else display_question
        profile, format_instructions = classify_and_format(classify_text)
        
        # 4. Prompt construction
        context = build_cited_context(docs, profile.question_type)
        prompt = ANSWER_PROMPT.format(
            context=context,
            question=display_question,
            format_instructions=format_instructions,
            conversation_context=conversation_context,
        )
        
        # 5. Compute real retrieval confidence from chunk scores
        if chunks:
            decay = np.array([0.5 ** i for i in range(len(chunks))])
            decay /= decay.sum()
            scores = np.array([chunk.combined_score for chunk in chunks])
            retrieval_confidence = float(np.dot(decay, scores))
        else:
            retrieval_confidence = 0.0
        top_score = chunks[0].combined_score if chunks else 0.0

        # Send initial metadata with real retrieval confidence
        # (answer-support will be updated after streaming completes)
        initial_confidence = min(
            0.99,
            0.35 * retrieval_confidence + 0.40 * retrieval_confidence + 0.25 * top_score,
        )
        metadata = {
            "type": "metadata",
            "data": {
                "query": display_question,
                "model": STRONG_MODEL,
                "question_type": profile.question_type,
                "question_type_label": profile.label,
                "word_target": profile.word_target,
                "selected_rewrite": retrieval_query,
                "confidence": round(initial_confidence, 3),
                "retrieval_confidence": round(retrieval_confidence, 3),
                "answer_support_confidence": 0.0,
                "iterations_used": 1,
                "citations": format_citations(docs),
                "sources": [asdict(chunk) for chunk in chunks],
                "rewrites_considered": [],
                "ocr_extracted_text": image_data
            }
        }
        yield f"data: {json.dumps(metadata)}\n\n"
        
        # 6. Stream LLM tokens incrementally, intercepting the metadata tags
        buffer = ""
        full_generated_text = ""
        in_metadata_tags = False
        metadata_text = ""

        # Regex to detect plaintext "Sources:" or "Figures:" lines that the LLM
        # sometimes outputs instead of XML tags.  We match from the keyword to end
        # of buffer so we can capture the IDs even when they trickle in token-by-token.
        _PLAINTEXT_SOURCES_RE = re.compile(
            r'(?:\*\*|__)?Sources?:?\s*(?:\*\*|__)?', re.IGNORECASE
        )
        _PLAINTEXT_FIGURES_RE = re.compile(
            r'(?:\*\*|__)?Figures?:?\s*(?:\*\*|__)?', re.IGNORECASE
        )

        async for token in invoke_llm_stream(prompt, model=STRONG_MODEL, max_tokens=2048):
            full_generated_text += token

            if in_metadata_tags:
                metadata_text += token
                continue

            buffer += token

            # ── XML tag interception (primary) ──
            if "<sources>" in buffer:
                pre, post = buffer.split("<sources>", 1)
                if pre:
                    yield f"data: {json.dumps({'type': 'token', 'content': pre})}\n\n"
                in_metadata_tags = True
                metadata_text = "<sources>" + post
                buffer = ""
                continue

            if "<figures>" in buffer:
                pre, post = buffer.split("<figures>", 1)
                if pre:
                    yield f"data: {json.dumps({'type': 'token', 'content': pre})}\n\n"
                in_metadata_tags = True
                metadata_text = "<figures>" + post
                buffer = ""
                continue

            # ── Plaintext interception (fallback) ──
            # Detect "Sources:" or "**Sources:**" as plaintext — the LLM
            # sometimes uses this format instead of XML tags.
            # We only trigger when we see a newline before "Sources" to avoid
            # matching the word "sources" mid-sentence.
            plaintext_src = re.search(r'\n\s*(?:\*\*|__)?Sources?:?\s*(?:\*\*|__)?', buffer, re.IGNORECASE)
            if plaintext_src:
                pre = buffer[:plaintext_src.start()]
                post = buffer[plaintext_src.start():]
                if pre:
                    yield f"data: {json.dumps({'type': 'token', 'content': pre})}\n\n"
                in_metadata_tags = True
                metadata_text = post
                buffer = ""
                continue

            plaintext_fig = re.search(r'\n\s*(?:\*\*|__)?Figures?:?\s*(?:\*\*|__)?', buffer, re.IGNORECASE)
            if plaintext_fig:
                pre = buffer[:plaintext_fig.start()]
                post = buffer[plaintext_fig.start():]
                if pre:
                    yield f"data: {json.dumps({'type': 'token', 'content': pre})}\n\n"
                in_metadata_tags = True
                metadata_text = post
                buffer = ""
                continue

            # Hold the buffer if we might be in the middle of writing a tag
            if any(buffer.endswith("<sources>"[:i]) for i in range(1, 10)) or any(buffer.endswith("<figures>"[:i]) for i in range(1, 10)):
                continue
            # Also hold if the buffer ends with a partial plaintext keyword
            # (e.g., "\nSourc" or "\nFigur") to avoid premature flush
            elif re.search(r'\n[ \t]*(?:\*+|_+)?(?:S[ources:]*|F[igures:]*)?$', buffer, re.IGNORECASE):
                continue
            else:
                if buffer:
                    yield f"data: {json.dumps({'type': 'token', 'content': buffer})}\n\n"
                    buffer = ""
                    
        if buffer and not in_metadata_tags:
            # Final flush: check if the remaining buffer is a plaintext Sources/Figures tag
            plaintext_end = re.search(r'\n\s*(?:\*\*|__)?(?:Sources?|Figures?):?\s*(?:\*\*|__)?.*$', buffer, re.IGNORECASE | re.DOTALL)
            if plaintext_end:
                pre = buffer[:plaintext_end.start()]
                if pre:
                    yield f"data: {json.dumps({'type': 'token', 'content': pre})}\n\n"
                metadata_text += buffer[plaintext_end.start():]
            else:
                yield f"data: {json.dumps({'type': 'token', 'content': buffer})}\n\n"

        # 7. Now compute real answer-support confidence and send a metadata update
        answer_support_confidence = 0.0
        # Strip metadata tags to get clean answer text for embedding
        clean_answer = re.sub(r'<sources>.*?</sources>', '', full_generated_text, flags=re.DOTALL)
        clean_answer = re.sub(r'<figures>.*?</figures>', '', clean_answer, flags=re.DOTALL)
        # Also strip plaintext Sources/Figures lines
        clean_answer = re.sub(r'\n\s*(?:\*\*|__)?Sources?:?(?:\*\*|__)?.*$', '', clean_answer, flags=re.DOTALL)
        clean_answer = re.sub(r'\n\s*(?:\*\*|__)?Figures?:?(?:\*\*|__)?.*$', '', clean_answer, flags=re.DOTALL)
        clean_answer = clean_answer.strip()
        if clean_answer and docs:
            import asyncio
            loop = asyncio.get_running_loop()
            def _compute_support():
                qa_text = f"{display_question} {clean_answer[:2000]}"
                qa_vec = np.asarray(self.embeddings.embed_query(qa_text), dtype="float32")
                doc_vecs = [
                    np.asarray(doc.metadata["embedding"], dtype="float32")
                    for doc in docs
                ]
                support_scores = [
                    float(
                        np.dot(qa_vec, doc_vec)
                        / (np.linalg.norm(qa_vec) * np.linalg.norm(doc_vec))
                    )
                    for doc_vec in doc_vecs
                ]
                sorted_support = sorted(support_scores, reverse=True)
                top_n = min(2, len(sorted_support))
                return max(0.0, float(np.mean(sorted_support[:top_n])))
            answer_support_confidence = await loop.run_in_executor(None, _compute_support)

        final_confidence = min(
            0.99,
            0.35 * retrieval_confidence + 0.40 * answer_support_confidence + 0.25 * top_score,
        )
        if "I'm sorry, but the provided context does not contain enough information" in full_generated_text:
            final_confidence = 0.1

        # ── Resolve figures from cited chunks (using metadata_text) ──
        cited_chunk_ids: set[str] = set()
        cited_figure_ids: set[str] = set()
        if metadata_text:
            # Try XML format first: <sources>chunk_id_1, chunk_id_2</sources>
            sources_match = re.search(r'<sources>(.*?)</sources>', metadata_text, re.DOTALL)
            if sources_match:
                for chunk in chunks:
                    if chunk.chunk_id and chunk.chunk_id in sources_match.group(1):
                        cited_chunk_ids.add(chunk.chunk_id)
            else:
                # Fallback: plaintext format — "Sources: #chunk_id_1, #chunk_id_2"
                # Just check if any chunk_id appears anywhere in the metadata_text
                for chunk in chunks:
                    if chunk.chunk_id and chunk.chunk_id in metadata_text:
                        cited_chunk_ids.add(chunk.chunk_id)
            
            # Try XML format: <figures>fig_1, fig_2</figures>
            figures_match = re.search(r'<figures>(.*?)</figures>', metadata_text, re.DOTALL)
            if figures_match:
                cited_figure_ids.update({p.strip() for p in figures_match.group(1).split(',')})
            else:
                # Fallback: plaintext format — "Figures: figure_abc123"
                plaintext_fig_ids = re.findall(r'figure_[a-f0-9]+', metadata_text, re.IGNORECASE)
                cited_figure_ids.update(plaintext_fig_ids)

        # Also check for plain text figure references in the full stream output
        plaintext_figures_match = re.search(r'(?:\*\*|__)?Figures?:?(?:\*\*|__)?\s+((?:figure_[a-f0-9]+(?:,\s*)?)+)', full_generated_text, re.IGNORECASE)
        if plaintext_figures_match:
            cited_figure_ids.update({p.strip() for p in plaintext_figures_match.group(1).split(',')})

        # Filter chunks to only contain cited figures before sending final metadata update
        filtered_chunks = []
        for chunk in chunks:
            import copy
            c = copy.deepcopy(chunk)
            c.elements = [el for el in c.elements if el.get('type') not in ('image', 'figure') or el.get('elem_id') in cited_figure_ids]
            filtered_chunks.append(c)

        # Send updated confidence to the UI
        confidence_update = {
            "type": "metadata_update",
            "data": {
                "confidence": round(final_confidence, 3),
                "retrieval_confidence": round(retrieval_confidence, 3),
                "answer_support_confidence": round(answer_support_confidence, 3),
                "sources": [asdict(c) for c in filtered_chunks],
            }
        }
        yield f"data: {json.dumps(confidence_update)}\n\n"

        # Collect and deduplicate figures from the cited chunks AND explicitly requested
        seen_figures: set[str] = set()
        figure_tokens: list[str] = []
        for chunk in chunks:
            # Check all elements, even if the chunk itself wasn't cited in <sources>.
            # If the LLM cited the figure in <figures>, we want to show it.
            for el in chunk.elements:
                if el.get('type') not in ('image', 'figure'):
                    continue
                elem_id = el.get('elem_id', '')
                if not elem_id or elem_id in seen_figures:
                    continue
                
                # If the figure is explicitly cited OR if the chunk itself was cited, yield the figure.
                if img_path := (el.get('relative_file_path') or el.get('file_path')):
                    # We only yield if the LLM explicitly cited the figure's ID
                    if elem_id in cited_figure_ids:
                        seen_figures.add(elem_id)
                        caption = el.get('caption', '').strip() or 'Figure'
                        img_token = f"\n\n![{caption}](/artifact/{chunk.book_slug}/{img_path})\n\n"
                        figure_tokens.append(img_token)


        # Stream figure tokens after the text answer
        for img_token in figure_tokens:
            yield f"data: {json.dumps({'type': 'token', 'content': img_token})}\n\n"

    # ── Chapter-scoped pipeline (self-contained — does NOT modify ASK NCERT) ──

    def _get_chapter_search_space(
        self,
        subject_slug: str,
        class_level: int,
        chapter_slug: str,
    ) -> list:
        """Return preloaded chapter docs from the cached chunk ID mapping."""
        key = f"{subject_slug}/{class_level}/{chapter_slug}"
        return self._chapter_chunks.get(key, [])

    def _build_chapter_indices(self, chapter_docs: list):
        """Build a mini FAISS index + BM25 index over the given chapter docs.

        Returns (faiss_index, bm25, docs_list) where faiss_index is a raw
        faiss.IndexFlatIP (not a LangChain FAISS wrapper — we only need
        .search() for scoring).
        """
        import faiss as _faiss
        from rank_bm25 import BM25Okapi

        vectors = np.vstack([
            np.asarray(doc.metadata["embedding"], dtype="float32")
            for doc in chapter_docs
        ])
        index = _faiss.IndexFlatIP(vectors.shape[1])
        index.add(vectors)

        corpus = [
            (doc.metadata.get("bm25_body") or doc.page_content).lower().split()
            for doc in chapter_docs
        ]
        bm25 = BM25Okapi(corpus)

        return index, bm25, chapter_docs

    def _chapter_hybrid_search(
        self,
        query: str,
        chapter_docs: list,
        chapter_faiss,
        chapter_bm25,
        k: int,
    ) -> list[tuple[Any, float, float, float]]:
        """Hybrid search over a chapter's mini indices.

        Same scoring logic as _hybrid_search but operates on the chapter
        sub-indices instead of the full corpus.
        """
        query_vector = np.asarray(
            self.embeddings.embed_query(query),
            dtype="float32",
        ).reshape(1, -1)

        semantic_top_n = max(k * 4, 12)
        actual_n = min(semantic_top_n, chapter_faiss.ntotal)
        semantic_scores_raw, semantic_indices = chapter_faiss.search(query_vector, actual_n)
        semantic_scores = {
            int(idx): float(score)
            for score, idx in zip(semantic_scores_raw[0], semantic_indices[0])
            if idx >= 0
        }

        lexical_scores_raw = chapter_bm25.get_scores(query.lower().split())
        lexical_candidates = np.argsort(lexical_scores_raw)[::-1][:semantic_top_n]
        lexical_scores = {
            int(idx): float(lexical_scores_raw[idx])
            for idx in lexical_candidates
        }

        semantic_norm = _normalise(semantic_scores)
        lexical_norm = _normalise(lexical_scores)

        merged = []
        for idx in set(semantic_scores) | set(lexical_scores):
            if idx >= len(chapter_docs):
                continue
            doc = chapter_docs[idx]
            heading = _heading_text(doc).lower()
            heading_bonus = 0.0
            query_words = {word for word in re.split(r"\W+", query.lower()) if len(word) > 3}
            if query_words and any(word in heading for word in query_words):
                heading_bonus = 0.05

            semantic_score = semantic_norm.get(idx, 0.0)
            lexical_score = lexical_norm.get(idx, 0.0)
            combined = min(1.0, 0.62 * semantic_score + 0.33 * lexical_score + heading_bonus)
            merged.append((doc, semantic_score, lexical_score, combined))

        merged.sort(key=lambda item: item[3], reverse=True)

        min_chunks = min(5, len(merged))
        num_high_confidence = sum(1 for m in merged if m[3] >= 0.38)
        take_count = max(min_chunks, num_high_confidence)
        take_count = min(take_count, max(k, min_chunks))

        return merged[:take_count]

    def get_chapter_summary(
        self,
        subject_slug: str,
        class_level: int,
        chapter_slug: str,
    ) -> dict[str, Any]:
        """Generate a chapter summary using preloaded chunks.

        Replicates _answer_summary() logic but operates on the cached
        chapter search space. Does NOT call or modify _answer_summary().
        """
        from chapter_index import get_chapter_info

        chapter_info = get_chapter_info(subject_slug, class_level, chapter_slug)
        if not chapter_info:
            return {"error": f"Chapter not found: {subject_slug}/{class_level}/{chapter_slug}"}

        chapter_name = chapter_info["name"]
        chapter_docs = self._get_chapter_search_space(subject_slug, class_level, chapter_slug)

        if not chapter_docs:
            return {"error": f"No textbook content found for '{chapter_name}'. Run generate_keywords.py first."}

        # Use all preloaded docs (up to MAX_SUMMARY_CONTEXT_DOCS) as context
        docs = chapter_docs[:MAX_SUMMARY_CONTEXT_DOCS]
        chunks = [
            self._serialize_chunk(rank + 1, doc, 0.8, 0.8, 0.8)
            for rank, doc in enumerate(docs)
        ]

        question = f"Summarize the chapter: {chapter_name}"
        profile, format_instructions = classify_and_format(question)
        context = build_cited_context(docs, profile.question_type)

        prompt = SUMMARY_ANSWER_PROMPT.format(
            context=context,
            question=question,
            format_instructions=format_instructions,
        )

        answer_text = invoke_llm(prompt, model=STRONG_MODEL, max_tokens=2048).strip()

        # ── Confidence (same calculation as _answer_summary) ──
        if chunks:
            decay = np.array([0.5 ** i for i in range(len(chunks))])
            decay /= decay.sum()
            scores = np.array([chunk.combined_score for chunk in chunks])
            retrieval_confidence = float(np.dot(decay, scores))
        else:
            retrieval_confidence = 0.0

        answer_support_confidence = 0.0
        if answer_text and docs:
            qa_text = f"{question} {answer_text[:2000]}"
            qa_vec = np.asarray(self.embeddings.embed_query(qa_text), dtype="float32")
            doc_vecs = [
                np.asarray(doc.metadata["embedding"], dtype="float32")
                for doc in docs
            ]
            support_scores = [
                float(
                    np.dot(qa_vec, doc_vec)
                    / (np.linalg.norm(qa_vec) * np.linalg.norm(doc_vec))
                )
                for doc_vec in doc_vecs
            ]
            sorted_support = sorted(support_scores, reverse=True)
            top_n = min(2, len(sorted_support))
            answer_support_confidence = max(0.0, float(np.mean(sorted_support[:top_n])))

        top_score = chunks[0].combined_score if chunks else 0.0
        confidence = min(
            0.99,
            0.35 * retrieval_confidence + 0.40 * answer_support_confidence + 0.25 * top_score,
        )

        # ── Strip <sources> and <figures> tags (same as _answer_summary) ──
        cited_chunk_ids: set[str] = set()
        cited_figure_ids: set[str] = set()

        figures_match = re.search(r'<figures>(.*?)</figures>', answer_text, re.DOTALL)
        if figures_match:
            cited_figure_ids.update({p.strip() for p in figures_match.group(1).split(',')})
            answer_text = answer_text[:figures_match.start()].rstrip()

        plaintext_figures_match = re.search(
            r'(?:\*\*|__)?Figures?:?(?:\*\*|__)?\s+((?:figure_[a-f0-9]+(?:,\s*)?)+)',
            answer_text, re.IGNORECASE,
        )
        if plaintext_figures_match:
            cited_figure_ids.update({p.strip() for p in plaintext_figures_match.group(1).split(',')})
            answer_text = answer_text[:plaintext_figures_match.start()].rstrip()

        sources_match = re.search(r'<sources>(.*?)</sources>', answer_text, re.DOTALL)
        if sources_match:
            sources_content = sources_match.group(1)
            answer_text = answer_text[:sources_match.start()].rstrip()
            for chunk in chunks:
                if chunk.chunk_id and chunk.chunk_id in sources_content:
                    cited_chunk_ids.add(chunk.chunk_id)

        # Append cited figures
        added_images: set[str] = set()
        for chunk in chunks:
            # Check all elements, even if the chunk itself wasn't cited in <sources>.
            for el in chunk.elements:
                if el.get('type') in ('image', 'figure'):
                    img_path = el.get('relative_file_path') or el.get('file_path')
                    elem_id = el.get('elem_id', '')
                    if img_path and elem_id and elem_id in cited_figure_ids and elem_id not in added_images:
                        caption = el.get('caption', '').strip() or 'Figure'
                        answer_text += f"\n\n![{caption}](/artifact/{chunk.book_slug}/{img_path})\n\n"
                        added_images.add(elem_id)

        return {
            "query": question,
            "model": STRONG_MODEL,
            "confidence_threshold": CONFIDENCE_THRESHOLD,
            "question_type": profile.question_type,
            "question_type_label": profile.label,
            "word_target": profile.word_target,
            "selected_rewrite": question,
            "confidence": round(confidence, 3),
            "retrieval_confidence": round(retrieval_confidence, 3),
            "answer_support_confidence": round(answer_support_confidence, 3),
            "iterations_used": 1,
            "answer_markdown": answer_text,
            "citations": format_citations(docs),
            "rewrites_considered": [],
            "sources": [asdict(chunk) for chunk in chunks],
        }

    def _chapter_answer_for_rewrite(
        self,
        question: str,
        rewrite: str,
        iteration: int,
        k: int,
        chapter_docs: list,
        chapter_faiss,
        chapter_bm25,
        image_data: str = "",
    ) -> CandidateResult:
        """Chapter-scoped version of _answer_for_rewrite.

        Same logic as _answer_for_rewrite() but uses the chapter's mini
        FAISS/BM25 indices instead of the full corpus.
        """
        retrieved = self._chapter_hybrid_search(
            rewrite, chapter_docs, chapter_faiss, chapter_bm25, k=k,
        )
        effective_max = MAX_CONTEXT_DOCS
        if retrieved and retrieved[0][3] > 0.80:
            effective_max = min(7, MAX_CONTEXT_DOCS)
        docs = [item[0] for item in retrieved[:effective_max]]
        chunks = [
            self._serialize_chunk(rank + 1, doc, semantic, lexical, combined)
            for rank, (doc, semantic, lexical, combined) in enumerate(retrieved[:effective_max])
        ]

        classify_text = image_data if image_data else question
        profile, format_instructions = classify_and_format(classify_text)
        context = build_cited_context(docs, profile.question_type)

        prompt_context = context
        if image_data:
            prompt_context = IMAGE_PREAMBLE.format(image_data=image_data[:8000]) + "\n\n" + prompt_context

        prompt = ANSWER_PROMPT.format(
            context=prompt_context,
            question=question,
            format_instructions=format_instructions,
        )

        answer = invoke_llm(prompt, model=STRONG_MODEL, max_tokens=1024).strip()
        answer = validate_and_correct_math(question, answer)

        # ── Confidence (same as _answer_for_rewrite) ──
        if chunks:
            decay = np.array([0.5 ** i for i in range(len(chunks))])
            decay /= decay.sum()
            scores = np.array([chunk.combined_score for chunk in chunks])
            retrieval_confidence = float(np.dot(decay, scores))
        else:
            retrieval_confidence = 0.0

        answer_support_confidence = 0.0
        if answer and docs:
            qa_text = f"{question} {answer[:2000]}"
            qa_vec = np.asarray(self.embeddings.embed_query(qa_text), dtype="float32")
            doc_vecs = [
                np.asarray(doc.metadata["embedding"], dtype="float32")
                for doc in docs
            ]
            support_scores = [
                float(
                    np.dot(qa_vec, doc_vec)
                    / (np.linalg.norm(qa_vec) * np.linalg.norm(doc_vec))
                )
                for doc_vec in doc_vecs
            ]
            sorted_support = sorted(support_scores, reverse=True)
            top_n = min(2, len(sorted_support))
            answer_support_confidence = max(0.0, float(np.mean(sorted_support[:top_n])))

        top_score = chunks[0].combined_score if chunks else 0.0
        confidence = min(
            0.99,
            0.35 * retrieval_confidence + 0.40 * answer_support_confidence + 0.25 * top_score,
        )

        if "I'm sorry, but the provided context does not contain enough information" in answer:
            confidence = 0.1

        return CandidateResult(
            rewrite=rewrite,
            iteration=iteration,
            answer_markdown=answer,
            confidence=confidence,
            retrieval_confidence=retrieval_confidence,
            answer_support_confidence=answer_support_confidence,
            chunks=chunks,
            citations=format_citations(docs),
        )

    def _chapter_generate_mcq(
        self,
        question: str,
        chapter_docs: list,
        image_data: str = "",
    ) -> dict[str, Any]:
        """Chapter-scoped MCQ generation. Replicates _generate_mcq() logic."""
        # Use all chapter docs as broad context (same as _gather_chapter_chunks)
        docs = chapter_docs[:MAX_SUMMARY_CONTEXT_DOCS]
        chunks = [
            self._serialize_chunk(rank + 1, doc, 0.8, 0.8, 0.8)
            for rank, doc in enumerate(docs)
        ]
        profile, format_instructions = classify_and_format(question)
        context = build_cited_context(docs, profile.question_type)

        prompt = MCQ_GENERATION_PROMPT.format(
            context=context,
            question=question,
            format_instructions=format_instructions,
        )

        answer_text = invoke_llm(prompt, model=STRONG_MODEL, max_tokens=2048).strip()

        # ── Confidence ──
        if chunks:
            decay = np.array([0.5 ** i for i in range(len(chunks))])
            decay /= decay.sum()
            scores = np.array([chunk.combined_score for chunk in chunks])
            retrieval_confidence = float(np.dot(decay, scores))
        else:
            retrieval_confidence = 0.0

        answer_support_confidence = 0.0
        if answer_text and docs:
            qa_text = f"{question} {answer_text[:2000]}"
            qa_vec = np.asarray(self.embeddings.embed_query(qa_text), dtype="float32")
            doc_vecs = [
                np.asarray(doc.metadata["embedding"], dtype="float32")
                for doc in docs
            ]
            support_scores = [
                float(
                    np.dot(qa_vec, doc_vec)
                    / (np.linalg.norm(qa_vec) * np.linalg.norm(doc_vec))
                )
                for doc_vec in doc_vecs
            ]
            sorted_support = sorted(support_scores, reverse=True)
            top_n = min(2, len(sorted_support))
            answer_support_confidence = max(0.0, float(np.mean(sorted_support[:top_n])))

        top_score = chunks[0].combined_score if chunks else 0.0
        confidence = min(
            0.99,
            0.35 * retrieval_confidence + 0.40 * answer_support_confidence + 0.25 * top_score,
        )

        # ── Strip tags (same as _generate_mcq) ──
        cited_chunk_ids: set[str] = set()
        cited_figure_ids: set[str] = set()

        figures_match = re.search(r'<figures>(.*?)</figures>', answer_text, re.DOTALL)
        if figures_match:
            cited_figure_ids.update({p.strip() for p in figures_match.group(1).split(',')})
            answer_text = answer_text[:figures_match.start()].rstrip()

        plaintext_figures_match = re.search(
            r'(?:\*\*|__)?Figures?:?(?:\*\*|__)?\s+((?:figure_[a-f0-9]+(?:,\s*)?)+)',
            answer_text, re.IGNORECASE,
        )
        if plaintext_figures_match:
            cited_figure_ids.update({p.strip() for p in plaintext_figures_match.group(1).split(',')})
            answer_text = answer_text[:plaintext_figures_match.start()].rstrip()

        sources_match = re.search(r'<sources>(.*?)</sources>', answer_text, re.DOTALL)
        if sources_match:
            sources_content = sources_match.group(1)
            answer_text = answer_text[:sources_match.start()].rstrip()
            for chunk in chunks:
                if chunk.chunk_id and chunk.chunk_id in sources_content:
                    cited_chunk_ids.add(chunk.chunk_id)

        added_images: set[str] = set()
        for chunk in chunks:
            if chunk.chunk_id not in cited_chunk_ids:
                continue
            for el in chunk.elements:
                if el.get('type') in ('image', 'figure'):
                    img_path = el.get('relative_file_path') or el.get('file_path')
                    elem_id = el.get('elem_id', '')
                    if img_path and img_path not in added_images and elem_id in cited_figure_ids:
                        caption = el.get('caption', '').strip() or 'Figure'
                        answer_text += f"\n\n![{caption}](/artifact/{chunk.book_slug}/{img_path})\n\n"
                        added_images.add(img_path)

        return {
            "query": question,
            "model": STRONG_MODEL,
            "confidence_threshold": CONFIDENCE_THRESHOLD,
            "question_type": profile.question_type,
            "question_type_label": profile.label,
            "word_target": profile.word_target,
            "selected_rewrite": question,
            "confidence": round(confidence, 3),
            "retrieval_confidence": round(retrieval_confidence, 3),
            "answer_support_confidence": round(answer_support_confidence, 3),
            "iterations_used": 1,
            "answer_markdown": answer_text,
            "citations": format_citations(docs),
            "rewrites_considered": [],
            "sources": [asdict(chunk) for chunk in chunks],
        }

    def answer_chapter_question(
        self,
        subject_slug: str,
        class_level: int,
        chapter_slug: str,
        query: str,
        image_data: str = "",
        conversation_context: str = "",
    ) -> dict[str, Any]:
        """Answer a question using only a chapter's preloaded chunks.

        Replicates the full answer_question() logic — follow-up routing,
        summary/MCQ detection, image OCR, query rewriting, refinement
        loops, confidence scoring — but operates on a mini FAISS+BM25
        index built from the chapter's 50 preloaded chunks.

        Does NOT call or modify answer_question().
        """
        from chapter_index import get_chapter_info

        chapter_info = get_chapter_info(subject_slug, class_level, chapter_slug)
        if not chapter_info:
            return {"error": f"Chapter not found: {subject_slug}/{class_level}/{chapter_slug}"}

        chapter_name = chapter_info["name"]
        chapter_docs = self._get_chapter_search_space(subject_slug, class_level, chapter_slug)

        if not chapter_docs:
            return {"error": f"No textbook content found for '{chapter_name}'. Run generate_keywords.py first."}

        # Server-side context cap (same as answer_question)
        if conversation_context and len(conversation_context) > 2000:
            conversation_context = conversation_context

        # ── Route: follow-up vs. new retrieval (same as answer_question) ──
        if conversation_context and not image_data:
            route_decision = invoke_llm(
                ROUTER_PROMPT.format(
                    conversation_context=conversation_context,
                    question=query,
                ),
                model=FAST_MODEL,
                max_tokens=16,
            ).strip().upper()

            if "ANSWER" in route_decision and "SEARCH" not in route_decision:
                # Build map of figure_id -> markdown string from context
                img_map = {}
                for match in re.finditer(r'(!\[.*?\]\(\/artifact\/.*?(figure_[a-zA-Z0-9_]+)\.(?:png|jpg|jpeg)\))', conversation_context):
                    full_md, fig_id = match.groups()
                    img_map[fig_id] = full_md
                available_figures_str = ", ".join(img_map.keys()) if img_map else "None"

                profile, format_instructions = classify_and_format(query)
                follow_up_answer = invoke_llm(
                    FOLLOW_UP_ANSWER_PROMPT.format(
                        conversation_context=conversation_context,
                        question=query,
                        format_instructions=format_instructions,
                        available_figures=available_figures_str
                    ),
                    model=STRONG_MODEL,
                    max_tokens=1024,
                ).strip()

                # Parse figures tag and append matching images from img_map
                figures_match = re.search(r'<figures>(.*?)</figures>', follow_up_answer, re.DOTALL)
                cited_figure_ids = set()
                if figures_match:
                    cited_figure_ids.update({p.strip() for p in figures_match.group(1).split(',')})
                else:
                    plaintext_fig_ids = re.findall(r'figure_[a-f0-9]+', follow_up_answer, re.IGNORECASE)
                    cited_figure_ids.update(plaintext_fig_ids)
                
                for fig_id in cited_figure_ids:
                    if fig_id in img_map:
                        follow_up_answer += f"\n\n{img_map[fig_id]}\n\n"

                return {
                    "query": query,
                    "model": STRONG_MODEL,
                    "confidence_threshold": CONFIDENCE_THRESHOLD,
                    "question_type": profile.question_type,
                    "question_type_label": profile.label,
                    "word_target": profile.word_target,
                    "selected_rewrite": query,
                    "confidence": 0.99,
                    "retrieval_confidence": 0.99,
                    "answer_support_confidence": 0.99,
                    "iterations_used": 1,
                    "answer_markdown": follow_up_answer,
                    "citations": "",
                    "rewrites_considered": [],
                    "sources": [],
                }

        # ── Check if this is a summary or MCQ request (same as answer_question) ──
        classify_text = image_data if image_data else query
        profile = classify_and_format(classify_text)[0]
        if profile.question_type == "summary":
            return self.get_chapter_summary(subject_slug, class_level, chapter_slug)
        elif profile.question_type == "mcq_generation":
            return self._chapter_generate_mcq(query, chapter_docs, image_data)

        # ── For image inputs: extract a clean retrieval query (same as answer_question) ──
        if image_data:
            if query and query != image_data and len(query.split()) > 5:
                retrieval_query = query
            else:
                retrieval_query = self._extract_retrieval_query(image_data)
        else:
            retrieval_query = query

        if image_data and (not query or len(query.split()) <= 5):
            display_question = image_data
        else:
            display_question = query if query else retrieval_query

        # ── Build chapter mini-indices for hybrid search ──
        chapter_faiss, chapter_bm25, ch_docs = self._build_chapter_indices(chapter_docs)

        # ── Rewrite + refinement loop (same as answer_question) ──
        rewrites = [retrieval_query]
        all_candidates: list[CandidateResult] = []
        best_candidate: CandidateResult | None = None

        for iteration in range(1, MAX_REFINEMENT_ROUNDS + 1):
            k = BASE_RETRIEVAL_K + (iteration - 1) * 2

            with ThreadPoolExecutor(max_workers=QUERY_REWRITE_COUNT) as executor:
                futures = [
                    executor.submit(
                        self._chapter_answer_for_rewrite,
                        display_question,
                        rewrite,
                        iteration,
                        k,
                        ch_docs,
                        chapter_faiss,
                        chapter_bm25,
                        image_data,
                    )
                    for rewrite in rewrites
                ]
                candidates = [future.result() for future in futures]

            all_candidates.extend(candidates)
            iteration_best = max(candidates, key=lambda item: item.confidence)
            if best_candidate is None or iteration_best.confidence > best_candidate.confidence:
                best_candidate = iteration_best

            if best_candidate.confidence >= CONFIDENCE_THRESHOLD:
                break

            if iteration < MAX_REFINEMENT_ROUNDS:
                rewrites = self.refine_queries(retrieval_query, rewrites, best_candidate)

        assert best_candidate is not None

        # ── Strip <sources> and <figures> tags (same as answer_question) ──
        answer_text = best_candidate.answer_markdown
        cited_chunk_ids: set[str] = set()
        cited_figure_ids: set[str] = set()

        figures_match = re.search(r'<figures>(.*?)</figures>', answer_text, re.DOTALL)
        if figures_match:
            cited_figure_ids.update({p.strip() for p in figures_match.group(1).split(',')})
            answer_text = answer_text[:figures_match.start()].rstrip()

        plaintext_figures_match = re.search(
            r'(?:\*\*|__)?Figures?:?(?:\*\*|__)?\s+((?:figure_[a-f0-9]+(?:,\s*)?)+)',
            answer_text, re.IGNORECASE,
        )
        if plaintext_figures_match:
            cited_figure_ids.update({p.strip() for p in plaintext_figures_match.group(1).split(',')})
            answer_text = answer_text[:plaintext_figures_match.start()].rstrip()

        sources_match = re.search(r'<sources>(.*?)</sources>', answer_text, re.DOTALL)
        if sources_match:
            sources_content = sources_match.group(1)
            answer_text = answer_text[:sources_match.start()].rstrip()
            for chunk in best_candidate.chunks:
                if chunk.chunk_id and chunk.chunk_id in sources_content:
                    cited_chunk_ids.add(chunk.chunk_id)

        # Fallback: strip plaintext "Sources: ..." at the end of the answer
        plaintext_src_match = re.search(r'\n\s*(?:\*\*|__)?Sources?:?(?:\*\*|__)?(.*)', answer_text, re.IGNORECASE | re.DOTALL)
        if plaintext_src_match:
            sources_content = plaintext_src_match.group(1)
            for chunk in best_candidate.chunks:
                if chunk.chunk_id and chunk.chunk_id in sources_content:
                    cited_chunk_ids.add(chunk.chunk_id)
            answer_text = answer_text[:plaintext_src_match.start()].rstrip()

        # Fallback: strip plaintext "Figures: None" or "Figures: ..." at end
        plaintext_fig_fallback = re.search(r'\n\s*(?:\*\*|__)?Figures?:?(?:\*\*|__)?(.*)', answer_text, re.IGNORECASE | re.DOTALL)
        if plaintext_fig_fallback:
            fig_content = plaintext_fig_fallback.group(1).strip()
            if fig_content.lower() != 'none':
                plaintext_fig_ids = re.findall(r'figure_[a-f0-9]+', fig_content, re.IGNORECASE)
                cited_figure_ids.update(plaintext_fig_ids)
            answer_text = answer_text[:plaintext_fig_fallback.start()].rstrip()

        # Collect and deduplicate figures from cited chunks
        seen_figures: set[str] = set()
        for chunk in best_candidate.chunks:
            if chunk.chunk_id not in cited_chunk_ids:
                continue
            if _is_ncert_source(chunk.book_slug):
                continue
            for el in chunk.elements:
                if el.get('type') not in ('image', 'figure'):
                    continue
                elem_id = el.get('elem_id', '')
                if elem_id in seen_figures:
                    continue
                seen_figures.add(elem_id)
                img_path = el.get('relative_file_path') or el.get('file_path')
                if img_path and elem_id in cited_figure_ids:
                    caption = el.get('caption', '').strip() or 'Figure'
                    answer_text += f"\n\n![{caption}](/artifact/{chunk.book_slug}/{img_path})"

        best_candidate.answer_markdown = answer_text

        # Classify for metadata
        classify_text = image_data if image_data else display_question
        profile = classify_and_format(classify_text)[0]

        return {
            "query": display_question,
            "model": STRONG_MODEL,
            "confidence_threshold": CONFIDENCE_THRESHOLD,
            "question_type": profile.question_type,
            "question_type_label": profile.label,
            "word_target": profile.word_target,
            "selected_rewrite": best_candidate.rewrite,
            "confidence": round(best_candidate.confidence, 3),
            "retrieval_confidence": round(best_candidate.retrieval_confidence, 3),
            "answer_support_confidence": round(best_candidate.answer_support_confidence, 3),
            "iterations_used": best_candidate.iteration,
            "answer_markdown": best_candidate.answer_markdown,
            "citations": best_candidate.citations,
            "rewrites_considered": [
                {
                    "rewrite": candidate.rewrite,
                    "iteration": candidate.iteration,
                    "confidence": round(candidate.confidence, 3),
                    "retrieval_confidence": round(candidate.retrieval_confidence, 3),
                    "answer_support_confidence": round(candidate.answer_support_confidence, 3),
                    "citations": candidate.citations,
                    "chunks": [asdict(chunk) for chunk in candidate.chunks],
                }
                for candidate in all_candidates
            ],
            "sources": [asdict(chunk) for chunk in best_candidate.chunks],
        }


@lru_cache(maxsize=1)
def get_engine() -> RAGEngine:
    return RAGEngine()

