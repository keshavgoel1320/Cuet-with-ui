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
    page = _page_label(metadata)
    chunk_id = metadata.get('chunk_id', '?')
    header = f"[{book_slug}, {page} | {heading} | #{chunk_id}]" if heading else f"[{book_slug}, {page} | #{chunk_id}]"

    parts = [header, metadata.get("text") or doc.page_content]
    elements = metadata.get("elements") or []
    if elements:
        parts.append("Linked elements:")
        parts.extend(_element_context(element) for element in elements)
    return "\n".join(part for part in parts if part)


def build_cited_context(docs, question_type: str = "general") -> str:
    """Build answer context with source headers and resolved linked elements.

    Deduplicates linked elements across chunks and optionally skips elements
    for non-math/numerical question types to save tokens.
    """
    seen_elements: set[str] = set()
    parts: list[str] = []

    # For non-math types we skip heavy table/formula elements to save tokens,
    # but we ALWAYS include figure references so the LLM can cite chunks with diagrams.
    skip_tables_formulas = question_type not in (
        "math", "numerical", "comparison", "summary", "mcq_generation",
    )

    for doc in docs:
        metadata = doc.metadata
        book_slug = metadata.get("book_slug") or metadata.get("book") or "Unknown"
        heading = _heading_label(metadata)
        page = _page_label(metadata)
        chunk_id = metadata.get('chunk_id', '?')
        header = f"[{book_slug}, {page} | {heading} | #{chunk_id}]" if heading else f"[{book_slug}, {page} | #{chunk_id}]"
        
        chunk_parts = [header, metadata.get("text") or doc.page_content]
        
        elements = metadata.get("elements") or []
        new_elements = []
        for elem in elements:
            elem_type = elem.get("type", "")
            # Skip tables/formulas for non-math types, but always keep figures
            if skip_tables_formulas and elem_type in ("table", "formula"):
                continue
            elem_key = elem.get("elem_id", "") or str(elem.get("raw_content", ""))[:50]
            if elem_key and elem_key not in seen_elements:
                seen_elements.add(elem_key)
                new_elements.append(elem)
        if new_elements:
            chunk_parts.append("Linked elements:")
            chunk_parts.extend(_element_context(element) for element in new_elements)
        
        parts.append("\n".join(part for part in chunk_parts if part))
    
    return "\n\n".join(parts)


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
