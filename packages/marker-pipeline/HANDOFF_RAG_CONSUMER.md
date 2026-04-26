# NCERT Artifact Handoff For Downstream Retrieval

This repository produces structured ingestion artifacts only. It does not perform RAG, search, retrieval, reranking, or question answering. The downstream RAG system should treat this repo's `output/<book_slug>/` folders as read-only data sources.

## Output Layout

Each processed textbook is stored under:

```text
output/<book_slug>/
  chunks.json
  elements.json
  embeddings.npy
  chunk_id_map.pkl
  figures/
    <figure_elem_id>.png
  marker_output/
```

`marker_output/` is intermediate extraction output and should not be used as the application-facing source. The handoff files are `chunks.json`, `elements.json`, `embeddings.npy`, `chunk_id_map.pkl`, and `figures/`.

## Book Slug

`book_slug` is derived from the PDF filename:

```text
lowercase filename, spaces replaced with underscores, no extension
```

Example:

```text
input_files/leac201.pdf -> output/leac201/
```

## chunks.json

Top-level type: JSON array.

Each chunk is a retrievable prose unit:

```json
{
  "chunk_id": "uuid string",
  "text": "clean prose text only",
  "page_start": 1,
  "page_end": 2,
  "chapter": "string or null",
  "section": "string or null",
  "subsection": "string or null",
  "associated_elements": ["table_ab12cd34", "figure_ef56ab78"],
  "enriched_text": "Gemini summary plus three student-style questions"
}
```

Use `text` for answer grounding and citation snippets. Use `enriched_text` for lexical retrieval and embedding lookup because it contains a concise summary plus likely student queries. `text` intentionally excludes markdown table syntax, LaTeX display blocks, and image references.

## elements.json

Top-level type: JSON object keyed by `elem_id`.

Each `elem_id` referenced by a chunk's `associated_elements` must be resolved through `elements.json`.

Table:

```json
{
  "elem_id": "table_ab12cd34",
  "type": "table",
  "page": 12,
  "chapter": "string or null",
  "section": "string or null",
  "subsection": "string or null",
  "raw_content": "| preserved | markdown | table |",
  "caption": null,
  "file_path": null
}
```

Formula:

```json
{
  "elem_id": "formula_ab12cd34",
  "type": "formula",
  "page": 12,
  "chapter": "string or null",
  "section": "string or null",
  "subsection": "string or null",
  "raw_content": "$$ preserved LaTeX $$",
  "caption": null,
  "file_path": null
}
```

Figure:

```json
{
  "elem_id": "figure_ab12cd34",
  "type": "figure",
  "page": 12,
  "chapter": "string or null",
  "section": "string or null",
  "subsection": "string or null",
  "raw_content": null,
  "caption": "alt text from Marker",
  "file_path": "figures/figure_ab12cd34.png"
}
```

Important: `raw_content` for tables and formulas is intentionally preserved exactly for frontend rendering. Do not summarize or transform it during indexing.

## embeddings.npy And chunk_id_map.pkl

`embeddings.npy` is a NumPy float32 array with shape:

```text
(number_of_chunks, 768)
```

Rows are normalized BGE embeddings generated from:

```python
chunk.get("enriched_text") or chunk["text"]
```

`chunk_id_map.pkl` is a Python pickle list of `chunk_id` values. Its order matches the rows of `embeddings.npy`.

To resolve an embedding row:

```python
chunk_id = chunk_id_map[row_index]
chunk = chunks_by_id[chunk_id]
```

## Recommended Retrieval Contract

For BM25, index one document per chunk.

Recommended indexed fields:

```text
book_slug
chunk_id
text
enriched_text
chapter
section
subsection
page_start
page_end
associated_elements
```

Recommended BM25 document text:

```text
<chapter> <section> <subsection>
<enriched_text>
<text>
```

Weighting guidance:

```text
enriched_text: high weight
text: normal weight
chapter/section/subsection: moderate metadata boost
```

At retrieval time:

1. Retrieve candidate chunks with BM25.
2. Resolve each candidate's `associated_elements` from `elements.json`.
3. Attach tables, formulas, and figures to the candidate context.
4. Preserve table/formula `raw_content` exactly.
5. Convert figure `file_path` to an application-accessible asset URL or local file path.
6. Cite using `book_slug`, `page_start`-`page_end`, and the heading metadata.

## Element Linking Rules

Elements are not separate primary retrieval documents by default. They are display/rendering companions to chunks.

When a retrieved chunk contains `associated_elements`:

```python
linked_elements = [elements[elem_id] for elem_id in chunk["associated_elements"]]
```

For answer generation:

```text
Use chunk.text as prose grounding.
Use table.raw_content when the answer requires tabular data.
Use formula.raw_content when the answer requires mathematical notation.
Use figure.caption and figure.file_path when the answer references a diagram/image.
```

Never drop `associated_elements` during chunk deduplication, reranking, context packing, or citation formatting.

## Citation Format

Recommended citation object:

```json
{
  "book_slug": "leac201",
  "chunk_id": "uuid string",
  "page_start": 12,
  "page_end": 13,
  "chapter": "chapter title or null",
  "section": "section title or null",
  "subsection": "subsection title or null",
  "element_ids": ["table_ab12cd34"]
}
```

For user-facing citations, prefer:

```text
<book_slug>, page <page_start>
<chapter> > <section> > <subsection>
```

Use a page range when `page_start != page_end`.

## Quality Checks Before Loading

Before importing a book into the downstream system, run:

```powershell
wsl -d Ubuntu -- bash -lc "cd /mnt/c/Users/Aryan/Desktop/'Marker Pipeline' && /home/aryanlinux/.venvs/marker-pipeline/bin/python validate.py <book_slug>"
```

Only load books that pass validation.
