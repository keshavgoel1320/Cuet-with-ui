# reasoning.py — Cognitive engines, multi-hop reasoning, memory
# ──────────────────────────────────────────────────────────────
# All from the priority file.

import re
import time
import textwrap
import numpy as np
import pandas as pd
from langchain_community.vectorstores import FAISS
from langchain_core.prompts import ChatPromptTemplate

from llm import safe_invoke_llm
from retrieval import adaptive_retrieval_depth
from evaluation import clean_text
from citations import build_cited_context, format_citations


# ── Prompt Template ─────────────────────────────────────

ANSWER_PROMPT = ChatPromptTemplate.from_template("""
You are a strict CUET exam preparation assistant for Class 12 Economics (NCERT).

Using the context below, answer the question.

CRITICAL RULES:
- STRICT CONTEXT ADHERENCE: If the provided context does NOT contain the answer to the question, you MUST reply EXACTLY with: "I'm sorry, but the provided context does not contain enough information to answer this question." Do NOT hallucinate, guess, or use outside knowledge.
- Answer ONLY the specific concept asked about. Do NOT merge or confuse it with related/similar concepts.
- CONCEPTUAL INTEGRITY: Distinguish between a 'Set' (the entire area of feasible points) and a 'Frontier/Curve' (the boundary of the set). Use the context to determine which structural nature the concept has.
- SYNTHESIS: If the context describes the properties of the concept but does not use the exact technical term, YOU MUST synthesize a correct definition.
- TERMINOLOGY: Do not introduce unrelated technical terms (e.g. do not call a set a curve if the context doesn't support it).
- Keep it extremely concise: suitable for a 1-2 mark CUET answer (~30 words total).
- Use punchy, one-liner phrasing.
- Use simple Class 12 level language.

<context>
{context}
</context>

Question: {question}
""")


# ── Sub-question Decomposition ──────────────────────────

def decompose_question(query: str, llm) -> list[str]:
    """
    Break a complex question into 2-3 simpler factual sub-questions.
    Falls back to the original query if decomposition fails.
    """
    subq_prompt = f"""
    Decompose the following question into 2–3 clear factual sub-questions.
    Return each sub-question on a new line starting with '- '.
    If the question is simple, just return it unchanged.

    Main Question: {query}
    """
    raw_output = safe_invoke_llm(subq_prompt, llm)

    subqs = re.findall(r"- (.*)", raw_output)
    if not subqs:
        subqs = re.findall(r"[^.?!]*\?", raw_output)

    subqs = [s.strip() for s in subqs if len(s.strip()) > 5]

    if not subqs:
        subqs = [query]

    print(f"[DECOMPOSE] Sub-questions detected: {subqs}")
    return subqs[:3]


# ── Context Summarisation ───────────────────────────────

def summarize_context(context: str, question: str, llm) -> str:
    """Summarise long context before answering."""
    if len(context) < 1500:
        return context
    prompt_text = (
        f"Summarize this context in relation to the question '{question}'.\n"
        f"IMPORTANT: Keep information about the specific concept asked and its core properties. "
        f"Ensure technical distinctions (like Set vs Frontier) are preserved.\n"
        f"Context:\n{context}"
    )
    return safe_invoke_llm(prompt_text, llm)


def with_sources(answer: str, docs: list) -> str:
    """Append a compact source list to the answer."""
    sources = format_citations(docs)
    if not sources:
        return answer.strip()
    return f"{answer.strip()}\n\nSources:\n{sources}"


# ── Confidence Fusion ───────────────────────────────────

def adaptive_confidence_fusion(
    sub_answers: list[str],
    sub_confidences: list[float],
    sub_questions: list[str],
    llm,
) -> tuple[str, float]:
    """Fuse sub-answers proportionally to their confidence."""
    weighted_summary = "\n".join(
        f"[{round(c, 3)}] {q}: {a}"
        for q, a, c in zip(sub_questions, sub_answers, sub_confidences)
    )
    fusion_prompt = f"""You are a CUET exam preparation assistant for Class 12 Economics students.

Combine the sub-answers below into ONE final answer using this exact format:

**Definition:** (1-2 lines — define ONLY the exact concept asked, do NOT merge with related/similar concepts)

**Key Points:** (MAXIMUM 3 bullets — each must describe what the concept IS or DOES, not what causes it)
- (a structural property of the concept)
- (a structural property of the concept)
- (a structural property of the concept)

GOOD key points describe the concept's nature: "bounded by resources", "includes all feasible combinations", "shows trade-offs"
BAD key points just name factors: "resources", "technology", "scarcity"

**Conclusion:** (1 line — state the significance or implication of this concept. Do NOT just rephrase the definition.)
GOOD conclusion: "It shows the trade-offs an economy faces due to scarcity." (adds WHY it matters)
BAD conclusion: "It represents all possible output combinations." (just repeats the definition)

STRICT RULES:
- Answer ONLY the specific concept asked. Do NOT include definitions of related concepts.
- Do NOT include an Example section unless the question explicitly asks for one
- Maximum ~30 words total across all sections.
- Use one-liner bullets and punchy definitions.
- Simple Class 12 level language, NCERT content only
- No repetition across sections

Sub-answers to combine:
{weighted_summary}
"""
    final = safe_invoke_llm(fusion_prompt, llm)
    overall_conf = float(np.mean(sub_confidences))
    return final, overall_conf


# ── Answer Justification ───────────────────────────────

def answer_justification_extractor(
    sub_questions: list[str],
    sub_answers: list[str],
    retriever,
    embeddings,
    k: int = 5,
) -> tuple[str, pd.DataFrame | None]:
    """
    For each sub-answer, re-rank supporting docs and extract
    justification snippets.
    """
    support_entries = []

    for sq, sa in zip(sub_questions, sub_answers):
        docs = retriever.invoke(sq)
        if not docs:
            continue

        sub_emb = embeddings.embed_query(sa)
        doc_embs = [
            embeddings.embed_query(d.page_content[:1000]) for d in docs
        ]
        sims = [
            float(
                np.dot(sub_emb, e)
                / (np.linalg.norm(sub_emb) * np.linalg.norm(e))
            )
            for e in doc_embs
        ]

        top_ids = np.argsort(sims)[::-1][:k]
        for i in top_ids:
            support_entries.append(
                {
                    "Sub-Question": sq,
                    "Top Source": docs[i].metadata.get("source", "Unknown"),
                    "Relevance Score": round(sims[i], 3),
                    "Snippet": textwrap.shorten(
                        docs[i].page_content, width=150, placeholder="…"
                    ),
                }
            )

    if not support_entries:
        return " No supporting documents found for justification.", None

    df = (
        pd.DataFrame(support_entries)
        .sort_values("Relevance Score", ascending=False)
        .reset_index(drop=True)
    )

    summary = "\n".join(
        f"\n Sub-Question: {row['Sub-Question']}\n"
        f" Source: {row['Top Source']}\n"
        f" Relevance: {row['Relevance Score']}\n"
        f" Evidence: {row['Snippet']}"
        for _, row in df.iterrows()
    )
    return summary, df


# ── Memory Helpers ──────────────────────────────────────

_memory_db = None
_memory_history: list[str] = []


def _init_memory(embeddings):
    """Lazy-initialise the global FAISS memory store."""
    global _memory_db
    if _memory_db is not None:
        return
    dummy_vec = embeddings.embed_query("init")
    _memory_db = FAISS.from_embeddings([("init", dummy_vec)], embeddings)
    _memory_db.delete(list(_memory_db.index_to_docstore_id.values()))
    print("[MEMORY] Initialized FAISS memory store.")


def store_memory(query: str, answer: str, confidence: float, embeddings):
    """Save Q-A pair to episodic memory."""
    _init_memory(embeddings)
    entry = (
        f"[{time.strftime('%H:%M:%S')}] Q: {query}\n"
        f"A: {answer}\nConfidence: {confidence:.3f}"
    )
    _memory_db.add_texts([entry])
    _memory_history.append(entry)
    print("[MEMORY] Added to memory.")


def recall_memory(query: str, embeddings, k: int = 2) -> str:
    """Fetch related memories for context enrichment."""
    _init_memory(embeddings)
    if not _memory_history:
        return ""
    results = _memory_db.similarity_search(query, k=k)
    return "\n\n".join(r.page_content for r in results)


def adaptive_feedback_loop(confidence: float, k: int) -> int:
    """
    Adjust retrieval width adaptively:
      Low confidence  → broaden (↑k)
      High confidence → narrow  (↓k)
    """
    if confidence < 0.6:
        new_k = min(k + 2, 10)
    elif confidence > 0.9:
        new_k = max(k - 1, 3)
    else:
        new_k = k
    if new_k != k:
        print(
            f"[FEEDBACK] Adjusting retrieval depth from {k} -> {new_k} "
            f"based on feedback."
        )
    return new_k


# ── Adaptive Answer (Multi-Hop) ─────────────────────────

def adaptive_answer(query: str, db, llm, embeddings):
    """
    Full adaptive RAG reasoning pipeline:
    1. Determine adaptive retrieval depth
    2. Multi-hop decomposition
    3. Per-sub-question retrieval + summarisation + answering
    4. Weighted synthesis
    """
    from retrieval import filter_chunks, extract_core_concept
    from display import pretty_output

    print("\n[PIPELINE] Running Adaptive Multi-Hop Retrieval...\n")

    core_concepts = extract_core_concept(query, llm)
    print(f"[CONCEPTS] Core Concepts Detected: {core_concepts}")

    k = adaptive_retrieval_depth(query)
    retriever = db.as_retriever(search_kwargs={"k": k})
    print(f"[DEPTH] Adaptive retrieval depth set to k={k}")

    sub_questions = decompose_question(query, llm)
    print(f"[DECOMPOSE] Decomposed into sub-questions: {sub_questions}")

    collected_answers: list[str] = []
    all_docs: list = []

    for subq in sub_questions:
        docs = retriever.invoke(subq)
        
        # Apply pre-LLM concept filter
        docs = filter_chunks(docs, core_concepts)
        
        all_docs.extend(docs)
        context = build_cited_context(docs)
        summarized_context = summarize_context(context, subq, llm)
        response = safe_invoke_llm(
            ANSWER_PROMPT.format(context=summarized_context, question=subq),
            llm,
        )
        collected_answers.append(response)

    fusion_prompt = f"""
You are a CUET exam preparation assistant for Class 12 Economics students.

Combine these sub-answers into ONE final answer using EXACTLY this format:

**Definition:** (1-2 lines — define ONLY the exact concept asked, do NOT merge with related/similar concepts)

**Key Points:** (MAXIMUM 3 bullets — each must describe what the concept IS or DOES, not what causes it)
- (a structural property of the concept)
- (a structural property of the concept)
- (a structural property of the concept)

GOOD key points: "bounded by resources", "includes all feasible combinations"
BAD key points: "resources", "technology" (these just name factors)

**Conclusion:** (1 line — state significance or implication, NOT a rephrased definition)
GOOD: "It shows the trade-offs an economy faces due to scarcity."
BAD: "It represents all possible combinations." (just repeats definition)

STRICT RULES:
- Answer ONLY the specific concept asked. Do NOT blend definitions of related concepts.
- VOCABULARY STRICTNESS: You must rely entirely on the provided sub-answers. Do not introduce technical synonyms.
- Do NOT include an Example section unless the question explicitly asks for one
- Maximum ~50 words total
- Simple Class 12 NCERT language, no repetition

Sub-questions: {sub_questions}
Sub-answers: {collected_answers}
"""
    final_answer = safe_invoke_llm(fusion_prompt, llm)


    # Confidence
    embeddings_list = [
        embeddings.embed_query(d.page_content) for d in all_docs
    ]
    centroid = np.mean(embeddings_list, axis=0)
    similarities = [
        np.dot(e, centroid) / (np.linalg.norm(e) * np.linalg.norm(centroid))
        for e in embeddings_list
    ]
    confidence = float(np.mean(similarities))

    final_answer_with_sources = with_sources(
        final_answer, all_docs[: min(len(all_docs), 7)]
    )

    pretty_output(
        query,
        final_answer_with_sources,
        all_docs[: min(len(all_docs), 7)],
        similarities,
        confidence,
    )
    return final_answer_with_sources, confidence


# ── Cognitive Answer (RAG-3.0) ──────────────────────────

def cognitive_answer(query: str, db, llm, embeddings):
    """
    RAG-3.0: memory-aware, adaptive, confidence-weighted reasoning.
    """
    print("\n[COGNITIVE] Launching RAG-3.0 Cognitive Engine...\n")

    memory_context = recall_memory(query, embeddings)
    if memory_context:
        print("[MEMORY] Related session memory retrieved.\n")

    sub_questions = decompose_question(query, llm)
    sub_answers: list[str] = []
    sub_confidences: list[float] = []
    all_docs: list = []

    for subq in sub_questions:
        k = adaptive_retrieval_depth(subq)
        retriever = db.as_retriever(search_kwargs={"k": k})
        docs = retriever.invoke(subq)
        all_docs.extend(docs)

        context = build_cited_context(docs)
        summarized_context = summarize_context(context, subq, llm)
        response = safe_invoke_llm(
            ANSWER_PROMPT.format(
                context=summarized_context, question=subq
            ),
            llm,
        )

        embeds = [embeddings.embed_query(d.page_content) for d in docs]
        centroid = np.mean(embeds, axis=0)
        sims = [
            np.dot(e, centroid)
            / (np.linalg.norm(e) * np.linalg.norm(centroid))
            for e in embeds
        ]
        sub_conf = float(np.mean(sims))

        sub_answers.append(response)
        sub_confidences.append(sub_conf)

        print(f"  Sub-question: {subq}")
        print(f"  Sub-answer (conf {sub_conf:.3f}): {response[:180]}…\n")

    # Justification
    justification_text, support_df = answer_justification_extractor(
        sub_questions, sub_answers, retriever, embeddings
    )

    if support_df is not None:
        print("\n\n[REPORT] ANSWER JUSTIFICATION REPORT")
        print(justification_text)
        print(support_df.to_string())
    else:
        print(justification_text)

    # Weighted synthesis
    final_answer, overall_conf = adaptive_confidence_fusion(
        sub_answers, sub_confidences, sub_questions, llm
    )

    final_answer_clean = clean_text(final_answer)
    final_answer_with_sources = with_sources(final_answer_clean, all_docs)
    store_memory(query, final_answer_clean, overall_conf, embeddings)

    print("\n[RESULT] FINAL SYNTHESIZED ANSWER")
    print("─" * 80)
    print(final_answer_with_sources)
    print("─" * 80)
    print(f"[SCORE] Overall Confidence: {overall_conf:.3f}")
    print(f"[MEMORY] Memory items stored: {len(_memory_history)}")

    return final_answer_with_sources, overall_conf


# ── Cognitive Answer with Feedback Loop ─────────────────

def cognitive_answer_with_feedback(query: str, db, llm, embeddings):
    """
    RAG-3.0 end-to-end reasoning with memory + adaptive feedback.
    """
    print("\n[COGNITIVE] Launching Cognitive Memory-Augmented Retrieval...\n")

    memory_context = recall_memory(query, embeddings)
    initial_answer, confidence = adaptive_answer(query, db, llm, embeddings)

    refine_prompt = f"""You are a CUET exam preparation assistant for Class 12 Economics (NCERT).

Refine the draft answer below using past memory ONLY if it improves accuracy.
Keep the EXACT same format: **Definition:** / **Key Points:** / **Conclusion:**
Do NOT remove or weaken any section. Only improve factual precision.

Past memory:
{memory_context if memory_context else "(none)"}

Draft answer:
{initial_answer}
"""
    refined_answer = safe_invoke_llm(refine_prompt, llm)

    current_k = adaptive_retrieval_depth(query)
    new_k = adaptive_feedback_loop(confidence, current_k)
    docs_for_sources = []

    if new_k != current_k:
        retriever = db.as_retriever(search_kwargs={"k": new_k})
        docs = retriever.invoke(query)
        docs_for_sources = docs
        context = build_cited_context(docs)
        response = safe_invoke_llm(
            ANSWER_PROMPT.format(context=context, question=query), llm
        )
        final_answer = safe_invoke_llm(
            f"Combine these two answers into ONE final answer.\n"
            f"Keep the format: **Definition:** / **Key Points:** / **Conclusion:**\n"
            f"Pick the more accurate content from each. Do NOT drop sections.\n"
            f"CRITICAL: Do not introduce vocabulary synonyms not found in the original texts.\n\n"
            f"Answer A:\n{refined_answer}\n\nAnswer B:\n{response}",
            llm,
        )
    else:
        final_answer = refined_answer
        docs_for_sources = db.as_retriever(search_kwargs={"k": current_k}).invoke(query)

    store_memory(query, final_answer, confidence, embeddings)
    final_answer_with_sources = with_sources(final_answer, docs_for_sources)

    print("\n[TRACE] Cognitive Reasoning Trace:")
    print(f"    Memory used: {len(_memory_history)} items")
    print(f"    Final confidence: {confidence:.3f}")
    print(f"    Retrieval depth adjusted to: {new_k}\n")

    return final_answer_with_sources, confidence
