"""Citation and context formatting for artifact-backed chunks."""

from __future__ import annotations


def _page_label(metadata: dict) -> str:
    start = metadata.get("page_start") or metadata.get("page") or "?"
    end = metadata.get("page_end") or start
    if start == end:
        return f"page {start}"
    return f"pages {start}-{end}"


def _heading_label(metadata: dict) -> str:
    headings = [
        metadata.get("chapter"),
        metadata.get("section"),
        metadata.get("subsection"),
    ]
    return " > ".join(str(part) for part in headings if part)


def _clean_element_text(text: str | None) -> str:
    """Remove garbled Unicode and clean up element content."""
    if not text:
        return ""
    # Replace common corruption patterns from Marker pipeline
    cleaned = text.replace("\ufffd", "").replace("�", "")
    # Collapse excessive whitespace but keep newlines for table structure
    import re
    cleaned = re.sub(r"[ \t]+", " ", cleaned)
    cleaned = re.sub(r"\n{3,}", "\n\n", cleaned)
    return cleaned.strip()


def _element_context(element: dict) -> str:
    elem_type = element.get("type", "element")
    elem_id = element.get("elem_id", "")
    page = element.get("page")
    label = f"{elem_type} {elem_id}".strip()
    if page:
        label = f"{label}, page {page}"

    if elem_type in {"table", "formula"}:
        raw = _clean_element_text(element.get("raw_content"))
        if not raw:
            return f"[{label}] (content unavailable)"
        return f"[{label}]\n{raw}"
    if elem_type == "figure":
        caption = element.get("caption") or ""
        file_path = element.get("file_path") or ""
        return f"[{label}]\ncaption: {caption}\nfigure_path: {file_path}".strip()
    raw = _clean_element_text(element.get("raw_content"))
    return f"[{label}]\n{raw or str(element)}".strip()


def format_doc_for_context(doc) -> str:
    """
    Format one retrieved chunk for answer generation.

    The prose grounding remains ``chunk.text`` while linked elements are appended
    exactly from ``elements.json``.
    """
    metadata = doc.metadata
    book_slug = metadata.get("book_slug") or metadata.get("book") or "Unknown"
    heading = _heading_label(metadata)
    header = f"[{book_slug}, {_page_label(metadata)}"
    if heading:
        header += f" | {heading}"
    header += f" | chunk {metadata.get('chunk_id', '?')}]"

    parts = [header, metadata.get("text") or doc.page_content]
    elements = metadata.get("elements") or []
    if elements:
        parts.append("Linked elements:")
        parts.extend(_element_context(element) for element in elements)
    return "\n".join(part for part in parts if part)


def build_cited_context(docs) -> str:
    """Build answer context with source headers and resolved linked elements."""
    return "\n\n".join(format_doc_for_context(doc) for doc in docs)


def format_citations(docs) -> str:
    """Generate a deduplicated source list from retrieved artifact chunks."""
    seen: set[str] = set()
    lines: list[str] = []

    for doc in docs:
        metadata = doc.metadata
        book_slug = metadata.get("book_slug") or metadata.get("book") or "Unknown"
        label = f"{book_slug}, {_page_label(metadata)}"
        heading = _heading_label(metadata)
        if heading:
            label += f" | {heading}"
        element_ids = metadata.get("associated_elements") or []
        if element_ids:
            label += f" | elements: {', '.join(element_ids)}"
        if label in seen:
            continue
        seen.add(label)
        lines.append(f"  - {label}")

    return "\n".join(lines)
