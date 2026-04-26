"""Rich console rendering for the modern CUET RAG pipeline."""

from __future__ import annotations

from rich import box
from rich.console import Console
from rich.markdown import Markdown
from rich.panel import Panel
from rich.table import Table

console = Console()


def pretty_result(result: dict) -> None:
    """Render a structured RAG response in the terminal."""
    console.rule("[bold cyan]CUET RAG[/bold cyan]")
    console.print(
        Panel.fit(
            result["query"],
            title="Query",
            border_style="bright_blue",
        )
    )

    answer_block = result["answer_markdown"].strip()
    if result.get("citations"):
        answer_block += f"\n\nSources:\n{result['citations']}"
    console.print(
        Panel(
            Markdown(answer_block),
            title=f"Answer · confidence {result['confidence']:.3f}",
            border_style="green",
        )
    )

    rewrite_table = Table(
        title="Rewrite Candidates",
        box=box.ROUNDED,
        border_style="cyan",
    )
    rewrite_table.add_column("Iteration")
    rewrite_table.add_column("Rewrite")
    rewrite_table.add_column("Confidence")
    rewrite_table.add_column("Retrieval")
    rewrite_table.add_column("Support")
    for item in result["rewrites_considered"]:
        rewrite_table.add_row(
            str(item["iteration"]),
            item["rewrite"],
            f"{item['confidence']:.3f}",
            f"{item['retrieval_confidence']:.3f}",
            f"{item['answer_support_confidence']:.3f}",
        )
    console.print(rewrite_table)

    source_table = Table(
        title="Selected Sources",
        box=box.SIMPLE_HEAVY,
        border_style="magenta",
    )
    source_table.add_column("Rank")
    source_table.add_column("Book / Page")
    source_table.add_column("Heading")
    source_table.add_column("Score")
    source_table.add_column("Elements")
    for source in result["sources"]:
        source_table.add_row(
            str(source["rank"]),
            f"{source['book_slug']} · {source['page_label']}",
            source["heading"] or "-",
            f"{source['combined_score']:.3f}",
            ", ".join(element["type"] for element in source["elements"]) or "-",
        )
    console.print(source_table)
    console.rule("[bold bright_black]End[/bold bright_black]")
