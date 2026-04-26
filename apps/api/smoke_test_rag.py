"""Quick end-to-end smoke tests for the rebuilt CUET RAG engine."""

from rag_pipeline import get_engine


QUERIES = [
    "How should debentures issued as collateral security for a bank loan be shown and journalised?",
    "Classify cash equivalents and money received against share warrants under Schedule III current and non-current headings.",
    "What journal entries are passed when shares are forfeited and later reissued at discount, including transfer to capital reserve?",
]


def main() -> None:
    engine = get_engine()
    for query in QUERIES:
        result = engine.answer_question(query)
        print("\n" + "=" * 80)
        print(f"QUERY: {query}")
        print(f"MODEL: {result['model']}")
        print(f"SELECTED REWRITE: {result['selected_rewrite']}")
        print(f"CONFIDENCE: {result['confidence']}")
        print(result["answer_markdown"])
        print("SOURCES:")
        print(result["citations"])


if __name__ == "__main__":
    main()
