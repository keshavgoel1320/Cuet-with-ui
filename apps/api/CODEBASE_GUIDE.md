# CUET-RAG Codebase Guide

This document provides a simple, bird's-eye view of the codebase. It explains the purpose of each file and lists the main functions they contain so you can quickly navigate the project before making changes.

---

### 1. `main.py`
**Purpose**: The entry point of the application. It brings all the other modules together, running the step-by-step pipeline from loading documents to displaying the final answer.
- **Main Functions**:
  - `main()`: Orchestrates the initialization and the continuous interactive querying loop.

### 2. `config.py`
**Purpose**: The central configuration file for the system.
- **Contents**: Stores environment variables, API keys (Groq), model selections, file paths (where your PDFs are located), and text chunking parameters. It does not contain complex functions. 

### 3. `loader.py`
**Purpose**: Handles reading PDF files, parsing their structure, and splitting the text into manageable chunks so the system can store them.
- **Main Functions**:
  - `load_and_split()`: Main function to process the folder of PDFs.
  - `load_two_column_pdf()`: Specifically parses standard double-column PDFs.
  - Helper functions like `_extract_book_name()`, `_guess_chapter()`, and `_guess_subheading()` to parse document structure.

### 4. `vectorstore.py`
**Purpose**: Responsible for transforming text into numbers (embeddings) and storing them in searchable databases (like FAISS and BM25) for quick information retrieval.
- **Main Functions**:
  - `create_embeddings()`: Sets up the HuggingFace embedding model.
  - `build_faiss_index()`: Creates a dense vector storage database (FAISS).
  - `build_bm25_index()`: Creates a sparse keyword-based index (BM25).
  - `get_retriever()`: Retrieves items from the database.

### 5. `retrieval.py`
**Purpose**: Defines how the system pulls relevant information out of the document database once a user asks a question. It contains advanced techniques to get the *best* results.
- **Main Functions**:
  - `hybrid_retrieve()`: Combines both FAISS (semantic matching) and BM25 (keyword matching) to find documents.
  - `expand_query()`: Uses the LLM to rewrite and expand the user's question for better search results.
  - `dynamic_retrieval()` & `adaptive_retrieval_depth()`: Adjusts how many documents to retrieve based on the complexity of the query.

### 6. `reasoning.py`
**Purpose**: The "brain" or Cognitive Engine of the RAG system. It takes retrieved context and figures out how to answer the question intelligently, including handling conversation memory.
- **Main Functions**:
  - `cognitive_answer()` and `cognitive_answer_with_feedback()`: The core pipelines for answering a query using context.
  - `decompose_question()`: Breaks complex questions into simpler sub-questions.
  - `summarize_context()`: Condenses retrieved information before feeding it to the final step.
  - Memory capabilities via `store_memory()`, `recall_memory()`, and `_init_memory()` to remember past chat interactions.
  - `answer_justification_extractor()`: Justifies *why* the LLM created the answer it did.

### 7. `llm.py`
**Purpose**: Manages the direct connection to the Large Language Model (Groq / Llama). 
- **Main Functions**:
  - `create_llm()`: Initializes the LLM client.
  - `safe_invoke_llm()`: Wraps requests to the LLM in a retry block so the program won't crash if an API call fails temporarily.

### 8. `citations.py`
**Purpose**: Formats the source context so the user can see *where* their answer came from.
- **Main Functions**:
  - `build_cited_context()`: Prepares the context blocks.
  - `format_citations()`: Cleans up metadata so the application can render smooth, human-readable citations at the bottom of the output.

### 9. `evaluation.py`
**Purpose**: Contains tools for judging the quality of the LLM’s answers and experimenting with graph abstractions.
- **Main Functions**:
  - `evaluate_answer_quality()`: Rates an answer’s clarity, accuracy, and justification.
  - Experimental tools: `build_entity_graph()` and `hierarchical_summarize()`.

### 10. `display.py`
**Purpose**: Handles presenting information to the terminal/UI. 
- **Main Functions**:
  - `pretty_output()`: Formats text dynamically (e.g. bolding, line wrapping, custom dividers) to make it easy to read in the console.

---

### Suggested Workflow Start:
If you want to understand **how data gets in**: Look at `loader.py` and `vectorstore.py`.
If you want to understand **how search works**: Look at `retrieval.py`.
If you want to understand **how the model thinks**: Look at `reasoning.py`.
If you just need to **change a setting**: Look at `config.py`.
