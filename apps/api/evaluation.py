# evaluation.py — Confidence scoring, entity graph, hierarchical summarisation
# ──────────────────────────────────────────────────────────────────────────────
# All from the priority file.

import re
import numpy as np
import matplotlib.pyplot as plt
from tabulate import tabulate
from llm import invoke_llm
from config import FAST_MODEL, STRONG_MODEL


# ── Text Cleaning ───────────────────────────────────────

def clean_text(text: str) -> str:
    """Remove LangChain wrappers, context tags, and excess whitespace."""
    text = re.sub(r"Human:\s*", "", text)
    text = re.sub(r"<context>.*?</context>", "", text, flags=re.DOTALL)
    text = re.sub(r"Use the information.*?concise\.", "", text)
    text = re.sub(r"Summarize this context.*?:", "", text)
    text = re.sub(r"Question:.*?Answer:", "", text, flags=re.DOTALL)
    text = re.sub(r"\s+", " ", text).strip()
    return text


# ── Confidence Scoring ──────────────────────────────────

def evaluate_answer_quality(
    query: str,
    answer: str,
    docs: list,
    embeddings,
) -> float:
    """
    Compute a confidence score based on semantic agreement
    among retrieved documents, and display a source-relevance
    bar chart.

    Returns the confidence score (0-1).
    """
    if not docs:
        print("[WARN] No documents to evaluate.")
        return 0.0

    print("\n" + "=" * 70)
    print(f"\n❓ Question:\n{query}")

    # Get answer text
    if hasattr(answer, "content"):
        answer_text = answer.content
    else:
        answer_text = str(answer)

    print(f"\n[ANSWER]\n{answer_text}")

    # Compute cosine similarities
    embeddings_list = [embeddings.embed_query(d.page_content) for d in docs]
    centroid = np.mean(embeddings_list, axis=0)
    similarities = [
        float(
            np.dot(e, centroid)
            / (np.linalg.norm(e) * np.linalg.norm(centroid))
        )
        for e in embeddings_list
    ]
    confidence = float(np.mean(similarities))

    # Source relevance table
    table_data = [
        [
            f"doc_{i + 1}",
            d.metadata.get("source", "Unknown"),
            f"{similarities[i]:.3f}",
        ]
        for i, d in enumerate(docs)
    ]
    print("\n[SOURCES] Source Relevance Table:")
    print(
        tabulate(
            table_data,
            headers=["Source ID", "File", "Semantic Relevance"],
            tablefmt="pipe",
        )
    )

    print(f"\n[SCORE] Confidence Score: {confidence:.3f}")
    print(
        "\n[NOTE] Explanation:\n"
        "This score represents the semantic agreement among the top "
        "retrieved documents. Higher scores indicate that the supporting "
        "documents are closely related in meaning, implying higher factual "
        "reliability of the answer."
    )

    # Bar chart
    fig, ax = plt.subplots(figsize=(7, 4))
    labels = [f"doc_{i + 1}" for i in range(len(docs))]
    colours = [
        "#2ecc71" if s > 0.8 else "#f39c12" if s > 0.6 else "#e74c3c"
        for s in similarities
    ]
    ax.bar(labels, similarities, color=colours)
    ax.set_title("Document Relevance Scores")
    ax.set_ylabel("Cosine Similarity")
    ax.set_ylim(0, 1)
    plt.tight_layout()
    plt.show()

    print("=" * 70)
    print("[OK] Enhanced RAG analysis complete.\n")
    return confidence


# ── Entity Graph Building ───────────────────────────────

def build_entity_graph(docs: list) -> dict:
    """
    Extract an entity-relationship graph from the retrieved documents.

    Returns a dict of ``{entity: [related entities …]}``.
    """
    all_text = "\n".join(d.page_content[:500] for d in docs[:5])
    prompt = f"""
    Extract a list of key entities and their relationships from this text.
    Format each line as: Entity1 -> Relationship -> Entity2

    Text:
    {all_text}
    """
    result = invoke_llm(prompt, model=FAST_MODEL, max_tokens=512)
    graph: dict[str, list[str]] = {}

    for line in result.split("\n"):
        parts = [p.strip() for p in line.split("->")]
        if len(parts) >= 3:
            entity1, relationship, entity2 = parts[0], parts[1], parts[2]
            graph.setdefault(entity1, []).append(
                f"{relationship} → {entity2}"
            )
            graph.setdefault(entity2, []).append(
                f"{relationship} ← {entity1}"
            )

    print(f"[GRAPH] Entity graph: {len(graph)} nodes")
    return graph


# ── Hierarchical Summarisation ──────────────────────────

def hierarchical_summarize(docs: list) -> str:
    """
    Multi-level summarisation:
    1. Summarise each document individually.
    2. Combine individual summaries into a final summary.
    """
    # Level 1 — per-document summaries
    level1: list[str] = []
    for i, doc in enumerate(docs[:5]):
        summary = invoke_llm(
            f"Summarize this in 2-3 sentences:\n{doc.page_content}",
            model=FAST_MODEL,
            max_tokens=256,
        )
        level1.append(summary)

    # Level 2 — combined summary
    combined = "\n\n".join(level1)
    final_summary = invoke_llm(
        f"Combine these summaries into one coherent paragraph:\n{combined}",
        model=FAST_MODEL,
        max_tokens=512,
    )
    return final_summary
