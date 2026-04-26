# retrieval.py — All retrieval strategies
# ──────────────────────────────────────────
# From the priority file:
#   • expand_query           — LLM-based query expansion
#   • dynamic_retrieval      — expansion + CrossEncoder reranking
#   • adaptive_retrieval_depth — choose k by query complexity
#   • hybrid_retrieve        — FAISS + BM25 fusion

import re
import numpy as np
from sentence_transformers import CrossEncoder
from llm import safe_invoke_llm


def extract_core_concept(query: str, llm) -> list[str]:
    """Extract core concept and related terminology for filtering."""
    prompt = f"Extract the primary economic concept from this question: '{query}'. Also include common synonyms or abbreviations. Return ONLY a comma-separated list of 2-4 terms in lowercase."
    raw = safe_invoke_llm(prompt, llm).strip().lower()
    return [c.strip() for c in raw.split(",") if len(c.strip()) > 2]


def filter_chunks(docs: list, keywords: list[str]) -> list:
    """
    Filter chunks to ensure they are relevant to the requested concept(s).
    A chunk is kept if it matches ANY of the core phrases OR has high word overlap.
    """
    if not keywords:
        return docs
    
    # Flatten all keyword words for overlap checking
    all_kw_words = set()
    for kw in keywords:
        all_kw_words.update([w for w in re.split(r"\s+", kw) if len(w) > 3])

    filtered = []
    for d in docs:
        content = " ".join(
            [
                d.page_content,
                d.metadata.get("enriched_text") or "",
                d.metadata.get("chapter") or "",
                d.metadata.get("section") or "",
                d.metadata.get("subsection") or "",
            ]
        ).lower()
        
        # 1. Direct phrase match
        if any(kw in content for kw in keywords):
            filtered.append(d)
            continue
            
        # 2. Significant word overlap (at least 2 major words)
        overlap = [w for w in all_kw_words if w in content]
        if len(overlap) >= 2:
            filtered.append(d)
    
    # Fallback to original results if filter is too aggressive
    if len(filtered) < 2 and len(docs) > 0:
        return docs
        
    return filtered


# ── Query Expansion ─────────────────────────────────────

def expand_query(query: str, llm) -> list[str]:
    """
    Use the LLM to generate 3 alternative phrasings of *query*
    for multi-query retrieval.  Returns [original, v1, v2, v3].
    """
    expansion_prompt = f"""
    Generate 3 alternative search queries for the following question.
    Return ONLY the queries, one per line.

    Original question: {query}
    """
    result = safe_invoke_llm(expansion_prompt, llm)
    variants = [
        q.strip()
        for q in re.split(r"[\n;•\-]+", result)
        if len(q.strip()) > 5
    ]
    return [query] + variants[:3]


# ── Adaptive Retrieval Depth ────────────────────────────

def adaptive_retrieval_depth(query: str) -> int:
    """
    Dynamically choose *k* (number of docs to retrieve)
    based on query complexity signals.
    """
    word_count = len(query.split())
    if any(w in query.lower() for w in
           ["explain", "compare", "relationship", "how", "why"]):
        return 7
    elif word_count > 20:
        return 6
    elif word_count > 10:
        return 5
    else:
        return 3


# ── Dynamic Retrieval (Expansion + Reranking) ───────────

def dynamic_retrieval(
    query: str,
    db,
    llm,
    top_k_initial: int = 6,
    top_k_rerank: int = 3,
) -> list:
    """
    High-quality retrieval pipeline:

    1. Expand query into variants via ``expand_query``.
    2. Retrieve candidates from FAISS for each variant.
    3. Deduplicate.
    4. Rerank with a cross-encoder.
    5. Return top-k reranked documents.
    """
    print("\n[SEARCH] Performing Dynamic Retrieval Strategy...\n")

    # Step 1 — Query Expansion
    expansion_list = expand_query(query, llm)
    print(f"[REWRITE] Query Variants: {expansion_list}")

    # Step 2 — Retrieve candidates
    retriever = db.as_retriever(search_kwargs={"k": top_k_initial})
    candidate_docs = []
    for variant in expansion_list:
        candidate_docs.extend(retriever.invoke(variant))

    # Step 3 — Deduplicate
    seen: set[str] = set()
    unique_docs = []
    for d in candidate_docs:
        book_slug = d.metadata.get("book_slug")
        chunk_id = d.metadata.get("chunk_id")
        dedupe_key = f"{book_slug}:{chunk_id}" if book_slug and chunk_id else d.page_content
        if dedupe_key not in seen:
            unique_docs.append(d)
            seen.add(dedupe_key)
    print(f" Retrieved {len(unique_docs)} unique candidate docs.")

    # Step 4 — Rerank with CrossEncoder
    reranker = CrossEncoder("cross-encoder/ms-marco-MiniLM-L-6-v2")
    pairs = [
        [query, (d.metadata.get("bm25_body") or d.page_content)[:512]]
        for d in unique_docs
    ]
    scores = reranker.predict(pairs)

    sorted_docs = [
        doc
        for _, doc in sorted(
            zip(scores, unique_docs), key=lambda x: x[0], reverse=True
        )
    ]

    # Step 5 — Top-k
    final_docs = sorted_docs[:top_k_rerank]
    print(f" Selected top {top_k_rerank} reranked documents for synthesis.")
    return final_docs


# ── Hybrid Retrieval (FAISS + BM25) ────────────────────

def hybrid_retrieve(
    query: str,
    db,
    bm25,
    bm25_corpus: list,
    docs: list,
    k: int = 5,
) -> list:
    """
    Combine FAISS semantic search with BM25 keyword search.

    Returns a merged, deduplicated list of Documents.
    """
    # FAISS
    faiss_results = db.as_retriever(
        search_kwargs={"k": k}
    ).invoke(query)

    # BM25
    tokenised_query = query.lower().split()
    bm25_scores = bm25.get_scores(tokenised_query)
    top_bm25_idxs = np.argsort(bm25_scores)[::-1][:k]
    bm25_results = [docs[i] for i in top_bm25_idxs]

    # Merge + deduplicate by chunk identity so linked elements stay attached.
    seen: set[str] = set()
    merged = []
    for d in faiss_results + bm25_results:
        book_slug = d.metadata.get("book_slug")
        chunk_id = d.metadata.get("chunk_id")
        dedupe_key = f"{book_slug}:{chunk_id}" if book_slug and chunk_id else d.page_content
        if dedupe_key not in seen:
            merged.append(d)
            seen.add(dedupe_key)

    return merged
