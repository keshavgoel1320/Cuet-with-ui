# Prompt For Fixing The Downstream RAG Consumer

You are modifying an existing RAG/search application. Do not change the PDF ingestion pipeline. The ingestion pipeline already generates structured artifacts under `output/<book_slug>/`; your job is to consume those artifacts correctly.

The pipeline output is not a vector store and not a database. It consists of plain files:

```text
output/<book_slug>/chunks.json
output/<book_slug>/elements.json
output/<book_slug>/embeddings.npy
output/<book_slug>/chunk_id_map.pkl
output/<book_slug>/figures/<figure_elem_id>.png
```

Implement or fix the RAG data loader and retrieval integration with these rules:

1. Load every selected `output/<book_slug>/chunks.json` as a JSON array.
2. Load every selected `output/<book_slug>/elements.json` as a JSON object keyed by `elem_id`.
3. Load `embeddings.npy` as a float32 NumPy array of shape `(N, 768)`.
4. Load `chunk_id_map.pkl` as a list of chunk IDs whose order exactly matches the embedding rows.
5. Build `chunks_by_id = {chunk["chunk_id"]: chunk}`.
6. Validate that every `chunk_id_map` entry exists in `chunks_by_id`.
7. Validate that every `elem_id` in `chunk["associated_elements"]` exists in `elements`.

For BM25 indexing, create one searchable document per chunk. The indexed document must include:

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

Use this BM25 body:

```text
{chapter or ""}
{section or ""}
{subsection or ""}
{enriched_text or ""}
{text}
```

Prefer `enriched_text` for retrieval matching because it contains a Gemini-generated one-sentence summary plus student-style questions. Use `text` as the answer grounding source. If `enriched_text` is missing, fall back to `text`.

When BM25 returns chunks, do all of the following before answer generation:

1. Deduplicate by `chunk_id`.
2. Resolve `associated_elements` from `elements.json`.
3. Attach resolved elements to the chunk context.
4. Preserve table `raw_content` exactly.
5. Preserve formula `raw_content` exactly.
6. Convert figure `file_path` into an application-readable path or URL using the book output directory as the base.
7. Keep `page_start`, `page_end`, `chapter`, `section`, and `subsection` with every context item.

Context object shape to pass to the answer generator:

```json
{
  "book_slug": "leac201",
  "chunk_id": "uuid",
  "text": "clean prose",
  "enriched_text": "summary and questions",
  "page_start": 1,
  "page_end": 2,
  "chapter": "string or null",
  "section": "string or null",
  "subsection": "string or null",
  "elements": [
    {
      "elem_id": "table_ab12cd34",
      "type": "table",
      "page": 2,
      "raw_content": "| exact markdown table |",
      "caption": null,
      "file_path": null
    }
  ]
}
```

Answer generation rules:

1. Answer only from retrieved chunk text and linked elements.
2. Use tables and formulas from `raw_content` when they are relevant.
3. Include figure captions and figure paths when a diagram is relevant.
4. Cite each answer with `book_slug`, page or page range, and heading metadata.
5. Never cite `marker_output`.
6. Never treat elements as orphan documents unless they are linked back to their parent chunk.
7. Never discard `associated_elements` during reranking or context packing.

If the existing implementation already has BM25, keep it. Replace only the document loader, metadata mapping, context assembly, and citation/element-linking logic needed to consume these artifacts. Do not introduce LangChain, FAISS, ChromaDB, or any vector database unless the existing system already requires them. For these files, plain JSON, pickle, NumPy, and the existing BM25 are enough.

Expected acceptance checks:

1. A query can return a chunk and display its source page and section.
2. If a returned chunk has `associated_elements`, the response context includes the resolved table/formula/figure objects.
3. Table and formula rendering uses exact `raw_content`.
4. Figure rendering uses `output/<book_slug>/<file_path>`.
5. Embedding row lookup through `chunk_id_map.pkl` returns the same chunk as `chunks_by_id`.
6. The system can load multiple book slugs without chunk ID collisions or losing book-level metadata.
