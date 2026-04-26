"""Embedding model, artifact-backed FAISS index, and BM25 corpus."""

from __future__ import annotations

import uuid

import faiss
import numpy as np
from langchain_community.docstore.in_memory import InMemoryDocstore
from langchain_community.vectorstores import FAISS
from langchain_huggingface import HuggingFaceEmbeddings
from rank_bm25 import BM25Okapi

from config import EMBEDDING_MODEL


def create_embeddings() -> HuggingFaceEmbeddings:
    """Return the query embedding model matching the pipeline artifacts."""
    return HuggingFaceEmbeddings(
        model_name=EMBEDDING_MODEL,
        encode_kwargs={"normalize_embeddings": True},
    )


def build_faiss_index(docs, embeddings) -> FAISS:
    """Build FAISS from ``embeddings.npy`` rows attached by the artifact loader."""
    if not docs:
        raise ValueError("Cannot build a FAISS index with no documents")

    vectors = []
    for doc in docs:
        vector = doc.metadata.get("embedding")
        if vector is None:
            raise ValueError(
                f"Document {doc.metadata.get('source', '<unknown>')} has no artifact embedding"
            )
        vectors.append(np.asarray(vector, dtype="float32"))

    matrix = np.vstack(vectors).astype("float32", copy=False)
    if matrix.ndim != 2:
        raise ValueError(f"Expected a 2D embedding matrix, got shape {matrix.shape}")

    index = faiss.IndexFlatIP(matrix.shape[1])
    index.add(matrix)

    docstore_ids = [str(uuid.uuid4()) for _ in docs]
    docstore = InMemoryDocstore(dict(zip(docstore_ids, docs)))
    index_to_docstore_id = {
        row_index: docstore_id for row_index, docstore_id in enumerate(docstore_ids)
    }
    db = FAISS(
        embedding_function=embeddings,
        index=index,
        docstore=docstore,
        index_to_docstore_id=index_to_docstore_id,
    )
    print(f"FAISS index built from artifact embeddings: {db.index.ntotal} vectors")
    return db


def build_bm25_index(docs) -> tuple[BM25Okapi, list]:
    """
    Build one BM25 document per chunk using the handoff's recommended body.

    The returned corpus is tokenized and remains parallel to ``docs``.
    """
    corpus = [
        (doc.metadata.get("bm25_body") or doc.page_content).lower().split()
        for doc in docs
    ]
    bm25 = BM25Okapi(corpus)
    print(f"BM25 index built: {len(corpus)} chunk documents")
    return bm25, corpus


def get_retriever(db: FAISS, k: int = 5):
    """Convenience: FAISS retriever with adjustable k."""
    return db.as_retriever(search_kwargs={"k": k})
