"""CLI entry point for the modern artifact-backed CUET RAG app."""

from __future__ import annotations

from display import pretty_result
from rag_pipeline import get_engine


def main() -> None:
    print("=" * 72)
    print("CUET RAG · Artifact-backed retrieval with rewrite fan-out")
    print("=" * 72)
    print("Type a question, or 'quit' to exit.\n")

    engine = get_engine()

    while True:
        query = input("Ask a question: ").strip()
        if not query or query.lower() in {"q", "quit", "exit"}:
            print("\nGoodbye.")
            return

        result = engine.answer_question(query)
        pretty_result(result)


if __name__ == "__main__":
    main()
