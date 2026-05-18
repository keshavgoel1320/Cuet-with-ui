"""Modern artifact-backed RAG pipeline with query rewriting and refinement."""

from __future__ import annotations

import json
import re
from concurrent.futures import ThreadPoolExecutor
from dataclasses import asdict, dataclass
from functools import lru_cache
from typing import Any

import numpy as np

from answer_format import classify_and_format
from citations import build_cited_context, format_citations
from config import (
    BASE_RETRIEVAL_K,
    CONFIDENCE_THRESHOLD,
    MAX_CONTEXT_DOCS,
    MAX_REFINEMENT_ROUNDS,
    MODEL_NAME,
    QUERY_REWRITE_COUNT,
)
from llm import create_llm, create_router_llm, safe_invoke_llm
from loader import load_and_split
from vectorstore import build_bm25_index, build_faiss_index, create_embeddings
from math_validator import validate_and_correct_math


ANSWER_PROMPT = """
You are a high-precision CUET exam preparation assistant for Class 11 and 12 NCERT subjects
including Economics, Accountancy, Mathematics, and Business Studies.

Answer the question using ONLY the supplied context.

{format_instructions}

Rules:
- STRICT CONTEXT ADHERENCE: If the provided context does NOT contain the answer to the question, you MUST reply EXACTLY with: "I'm sorry, but the provided context does not contain enough information to answer this question." Do NOT hallucinate, guess, or use outside knowledge.
- **Mathematics Exception:** For mathematical computation questions (matrix operations, calculus, probability, etc.), the context will contain the relevant METHOD, FORMULA, or THEOREM. You MUST use that method to COMPUTE the full solution step-by-step. The final numerical/symbolic answer will NOT be in the context — you must derive it.
- Prefer the textbook's own terminology.
- Be direct and well structured.
- If the answer depends on a table, formula, or figure, say so explicitly.
- **Exception to word limits:** If a markdown table or journal entry is absolutely necessary to explain the answer (especially for Accountancy), you may include it and exceed the word target. Keep tables concise.
- **Pedagogical Freedom:** You MUST ground the core concepts, facts, and formulas in the provided context. However, you have the liberty to "fill in the gaps" by explaining step-by-step logic, performing calculations, and demonstrating how to reach the solution for the specific question asked. You act as a tutor connecting the textbook theory to the student's exact problem.

**Formatting rules for formulas, calculations, and journal entries:**
- Wrap any formula in a fenced code block tagged `formula`. Example:
  ```formula
  Total = Number of Shares × Issue Price
  ```
- Wrap step-by-step calculations in a fenced code block tagged `calculation`. Example:
  ```calculation
  Issue Price = 10 + 2 = ₹12
  1000 × 12 = ₹12,000
  ```
- Wrap journal entries in a fenced code block tagged `journal`. Use this EXACT alignment:
  ```journal
  Bank A/c                Dr.   ₹12,000
      To Share Capital A/c           ₹10,000
      To Securities Premium A/c       ₹2,000
  ```
  - Debit entries: Account name on the left, then Dr., then ₹Amount. NO indentation.
  - Credit entries: Indented with 4 spaces, start with 'To', then account name, then ₹Amount.
  - CRITICAL ACCOUNTING RULE: When a company RECEIVES money, Bank/Cash A/c is DEBITED. When it PAYS money, Bank/Cash A/c is CREDITED. Never reverse this.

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
- Reply exactly with ANSWER if the student's question is a follow-up, clarification, or continuation of the immediate previous turns (e.g., "explain step 2", "how did you multiply the second row", "can you clarify the formula you just used"). If the core topic and context are already established in the history, choose ANSWER.
- Reply exactly with SEARCH if the question introduces a completely new standalone topic, asks for new factual knowledge, or shifts the subject entirely (e.g., "now explain supply and demand", "what is a bond?").
"""


FOLLOW_UP_ANSWER_PROMPT = """
You are a high-precision CUET exam preparation assistant.
Answer the student's follow-up question based on the conversation history provided below.

Rules for follow-up questions:
1. ALWAYS use the EXACT numbers, matrices, and data from the student's original problem in the conversation history.
2. DO NOT introduce new values, generate random examples, or use textbook examples to explain a step unless explicitly asked.
3. If explaining a calculation step (like matrix multiplication), use the exact rows and columns from the matrices the student previously provided.
4. Keep the explanation focused on the specific numbers the student is working with.

Conversation History:
{conversation_context}

New Question:
{question}
"""


IMAGE_ANSWER_PROMPT = """
You are a high-precision CUET exam preparation assistant for Class 11 and 12 NCERT subjects
including Economics, Accountancy, Mathematics, and Business Studies.

A student has uploaded an image containing a problem. The text extracted from the
image is shown below as "Problem Data". Use the retrieved textbook context to
understand the METHOD and PROCEDURE, then SOLVE THE COMPLETE PROBLEM using the
student's actual data.

{format_instructions}

Rules:
- You MUST solve the problem COMPLETELY. Do NOT stop at listing the given data.
- For numerical problems: show ALL intermediate calculations (totals, subtotals,
  profit/loss, tax, ratios, etc.) — not just the line items given in the image.
- For mathematical problems (matrices, calculus, etc.): use the textbook METHOD/FORMULA
  from context, and COMPUTE the full solution using the student's specific values.
- For comparative statements: compute EVERY row including Profit Before Tax,
  Tax, Profit After Tax, absolute change AND percentage change.
- For journal entries: write the COMPLETE set of entries, not just the first one.
- Use the textbook context for the correct METHOD/FORMAT, but apply it to the
  student's specific numbers.
- **Pedagogical Freedom:** Show step-by-step working so the student learns HOW
  to solve similar problems.
- **Exception to word limits:** You may exceed word targets when tables,
  calculations, or journal entries are needed.

**Formatting rules for formulas, calculations, and journal entries:**
- Wrap any formula in a fenced code block tagged `formula`.
- Wrap step-by-step calculations in a fenced code block tagged `calculation`.
- Wrap journal entries in a fenced code block tagged `journal`.
  - Debit entries: Account name on the left, then Dr., then ₹Amount. NO indentation.
  - Credit entries: Indented with 4 spaces, start with 'To', then account name, then ₹Amount.
  - CRITICAL ACCOUNTING RULE: When a company RECEIVES money, Bank/Cash A/c is DEBITED. When it PAYS money, Bank/Cash A/c is CREDITED. Never reverse this.

Textbook Context (for method/procedure reference):
{context}

Problem Data (from student's uploaded image):
{image_data}

Student's Question:
{question}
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
You are a high-precision CUET exam preparation assistant for Class 11 and 12 NCERT subjects
including Economics, Accountancy, Mathematics, and Business Studies.

The student has asked for a **chapter or topic summary**. You have been given a
large amount of textbook context covering the requested topic.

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

Textbook Context:
{context}

Student's Request:
{question}
"""


MCQ_GENERATION_PROMPT = """
You are a high-precision CUET exam preparation assistant for Class 11 and 12 NCERT subjects
including Economics, Accountancy, Mathematics, and Business Studies.

The student has asked you to **generate Multiple Choice Question(s) (MCQs)**.
Use the provided textbook context to create high-quality MCQ(s).

{format_instructions}

Rules:
- The question(s) MUST be based entirely on the provided context.
- Do NOT hallucinate facts outside the context.
- If the context does not contain enough information to generate a good MCQ about the requested topic, generate a question from the closest available topic in the context.
- For Mathematics MCQs, ensure the options include plausible but incorrect computational results.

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

    def _llm(self):
        return create_llm()

    def rewrite_queries(self, question: str, conversation_context: str = "") -> list[str]:
        raw = safe_invoke_llm(
            REWRITE_PROMPT.format(question=question, conversation_context=conversation_context),
            self._llm()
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
        raw = safe_invoke_llm(
            REFINEMENT_PROMPT.format(
                question=question,
                previous_rewrites=previous_rewrites,
                headings=heading_summary,
                confidence=round(best_candidate.confidence, 3),
            ),
            self._llm(),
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

    def _hybrid_search(self, query: str, k: int) -> list[tuple[Any, float, float, float]]:
        query_vector = np.asarray(
            self.embeddings.embed_query(query),
            dtype="float32",
        ).reshape(1, -1)

        semantic_top_n = max(k * 4, 12)
        semantic_scores_raw, semantic_indices = self.db.index.search(query_vector, semantic_top_n)
        semantic_scores = {
            int(idx): float(score)
            for score, idx in zip(semantic_scores_raw[0], semantic_indices[0])
            if idx >= 0
        }

        lexical_scores_raw = self.bm25.get_scores(query.lower().split())
        lexical_candidates = np.argsort(lexical_scores_raw)[::-1][:semantic_top_n]
        lexical_scores = {
            int(idx): float(lexical_scores_raw[idx])
            for idx in lexical_candidates
        }

        semantic_norm = _normalise(semantic_scores)
        lexical_norm = _normalise(lexical_scores)

        merged = []
        for idx in set(semantic_scores) | set(lexical_scores):
            doc = self.docs[idx]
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
        return merged[:k]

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
        docs = [item[0] for item in retrieved[:MAX_CONTEXT_DOCS]]
        chunks = [
            self._serialize_chunk(rank + 1, doc, semantic, lexical, combined)
            for rank, (doc, semantic, lexical, combined) in enumerate(retrieved[:MAX_CONTEXT_DOCS])
        ]
        context = build_cited_context(docs)

        # Classify question type and get format instructions (zero LLM calls)
        # For image inputs, classify based on OCR text which has the actual problem
        classify_text = image_data if image_data else question
        profile, format_instructions = classify_and_format(classify_text)

        # Choose prompt: image-aware vs. standard
        if image_data:
            prompt = IMAGE_ANSWER_PROMPT.format(
                context=context[:12000],
                question=question,
                image_data=image_data[:8000],
                format_instructions=format_instructions,
            )
        else:
            prompt = ANSWER_PROMPT.format(
                context=context[:12000],
                question=question,
                format_instructions=format_instructions,
            )

        answer = safe_invoke_llm(prompt, self._llm()).strip()
        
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
        raw = safe_invoke_llm(
            IMAGE_QUERY_EXTRACT_PROMPT.format(ocr_text=ocr_text[:3000]),
            self._llm(),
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
            for idx, doc in enumerate(self.docs):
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
        context = build_cited_context(docs)

        profile, format_instructions = classify_and_format(question)

        prompt = SUMMARY_ANSWER_PROMPT.format(
            context=context[:24000],  # much larger context window for summaries
            question=question,
            format_instructions=format_instructions,
        )

        answer = safe_invoke_llm(prompt, self._llm()).strip()

        # Simplified confidence for summaries (coverage-based)
        confidence = min(0.95, 0.5 + len(docs) * 0.025)

        return {
            "query": question,
            "model": MODEL_NAME,
            "confidence_threshold": CONFIDENCE_THRESHOLD,
            "question_type": profile.question_type,
            "question_type_label": profile.label,
            "word_target": profile.word_target,
            "selected_rewrite": question,
            "confidence": round(confidence, 3),
            "retrieval_confidence": round(confidence, 3),
            "answer_support_confidence": round(confidence, 3),
            "iterations_used": 1,
            "answer_markdown": answer,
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
        # Use gather_chapter_chunks to get a broad context base for generating questions
        retrieved = self._gather_chapter_chunks(search_query)
        docs = [item[0] for item in retrieved]
        chunks = [
            self._serialize_chunk(rank + 1, doc, semantic, lexical, combined)
            for rank, (doc, semantic, lexical, combined) in enumerate(retrieved)
        ]
        context = build_cited_context(docs)

        profile, format_instructions = classify_and_format(question)

        prompt = MCQ_GENERATION_PROMPT.format(
            context=context[:24000],  # large context window to source good questions
            question=question,
            format_instructions=format_instructions,
        )

        answer = safe_invoke_llm(prompt, self._llm()).strip()

        # Simplified confidence for generation tasks
        confidence = min(0.95, 0.5 + len(docs) * 0.025)

        return {
            "query": question,
            "model": MODEL_NAME,
            "confidence_threshold": CONFIDENCE_THRESHOLD,
            "question_type": profile.question_type,
            "question_type_label": profile.label,
            "word_target": profile.word_target,
            "selected_rewrite": question,
            "confidence": round(confidence, 3),
            "retrieval_confidence": round(confidence, 3),
            "answer_support_confidence": round(confidence, 3),
            "iterations_used": 1,
            "answer_markdown": answer,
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
        # ── Check if this is a follow-up query ──
        if conversation_context:
            route_decision = safe_invoke_llm(
                ROUTER_PROMPT.format(
                    conversation_context=conversation_context,
                    question=question
                ),
                create_router_llm()
            ).strip().upper()
            
            if "ANSWER" in route_decision and "SEARCH" not in route_decision:
                # Direct follow-up answer
                follow_up_answer = safe_invoke_llm(
                    FOLLOW_UP_ANSWER_PROMPT.format(
                        conversation_context=conversation_context,
                        question=question
                    ),
                    self._llm()
                ).strip()
                
                profile = classify_and_format(question)[0]
                
                return {
                    "query": question,
                    "model": MODEL_NAME,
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
            retrieval_query = self._extract_retrieval_query(image_data)
            # If user also typed a question, use that for retrieval instead
            if question and question != image_data:
                retrieval_query = question
        else:
            retrieval_query = question

        rewrites = self.rewrite_queries(retrieval_query, conversation_context)
        all_candidates: list[CandidateResult] = []
        best_candidate: CandidateResult | None = None

        # Build the full question for the LLM answer prompt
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

            rewrites = self.refine_queries(retrieval_query, rewrites, best_candidate)

        assert best_candidate is not None

        # Classify question type for metadata (reuses cached result if same question)
        classify_text = image_data if image_data else display_question
        profile = classify_and_format(classify_text)[0]

        return {
            "query": display_question,
            "model": MODEL_NAME,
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
