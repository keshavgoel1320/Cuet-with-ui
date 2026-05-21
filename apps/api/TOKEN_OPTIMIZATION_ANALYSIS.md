# Token Optimization Analysis — CUET RAG Pipeline

## Current Architecture: Token Audit

### Per-Request LLM Call Map

Here's every LLM call that can happen for a single user question, with estimated input token counts:

| # | Call | Model | When | Est. Input Tokens |
|---|------|-------|------|-------------------|
| 1 | **Router** | 8b-instant | conversation_context exists | ~200 prompt + context (up to ~3,750) |
| 2 | **Follow-up Answer** | 70b | router says ANSWER | ~200 prompt + context (up to ~3,750) |
| 3 | **Rewrite Queries** | 70b | always (if not follow-up) | ~200 prompt + context (up to ~3,750) |
| 4 | **Answer Generation** | 70b | per rewrite × per iteration | ~800 prompt + ~3,000 context = **~3,800** |
| 5 | **Refinement Queries** | 70b | confidence < 0.68 | ~200 prompt |
| 6 | **Math Validator** | 70b | matrix contradiction detected | ~200 prompt + full answer |
| 7 | **LaTeX Formatter** | 70b | bad LaTeX detected | ~200 prompt + full answer |
| 8 | **Image Query Extract** | 70b | image input | ~200 prompt + OCR text |
| 9 | **OCR** | 11b-vision | image input | ~400 prompt + image |

### Worst-Case Token Budget (Normal Text Question with History)

```
Router call:           ~200 + 3,750 (context)     = ~3,950 tokens
Rewrite call:          ~200 + 3,750 (context)     = ~3,950 tokens
Answer gen (iter 1):   ~800 (prompt+format) + 3,000 (chunks) = ~3,800 tokens
Refinement call:       ~200                       = ~200 tokens  
Answer gen (iter 2):   ~800 (prompt+format) + 3,000 (chunks) = ~3,800 tokens
                                                    ─────────
TOTAL INPUT (70b):                                  ~11,750 tokens
TOTAL INPUT (8b):                                   ~3,950 tokens
```

### Where the 3,800 Tokens Per Answer Call Come From

This is the real problem. Let me break down what the 70b model sees for **every single answer generation call**:

```
ANSWER_PROMPT base instructions:        ~450 words  ≈ ~600 tokens
├── Role + strict context adherence     ~100 words
├── Math exception rule                 ~50 words
├── Pedagogical freedom                 ~60 words
├── formula/calculation/journal rules   ~200 words  ← DUPLICATED in format_instructions
└── context adherence fallback phrase   ~40 words

+ FORMAT_INSTRUCTIONS (type-specific):  50–350 words ≈ ~70–470 tokens
├── e.g. "definition" template          ~50 words
├── e.g. "numerical" template           ~350 words  ← includes journal rules AGAIN
└── e.g. "math" template                ~350 words  ← includes arithmetic rules AGAIN

+ UNIVERSAL_MATH_RULES (always):        ~200 words  ≈ ~270 tokens
├── Arithmetic rules                    ← DUPLICATED from numerical/math templates
├── Matrix operation logic              ← DUPLICATED from math template
└── LaTeX formatting rules              ← DUPLICATED from math template

+ CONTEXT (chunks):                     up to 12,000 chars ≈ ~3,000 tokens
+ QUESTION:                             ~20-50 tokens
                                        ─────────────────
TOTAL PER ANSWER CALL:                  ~3,500–4,300 tokens input
```

---

## The 9 Sources of Token Waste

### 🔴 HIGH IMPACT

#### 1. Universal Math Rules on Every Question (~270 tokens wasted on ~70% of questions)

[get_format_instructions()](file:///c:/Users/Aryan/Desktop/with%20ui/Cuet-with-ui/apps/api/answer_format.py#L230-L244) appends **~200 words of matrix/arithmetic rules to EVERY answer**, even pure Economics definitions, Business Studies MCQs, and Accountancy theory questions.

**Current behavior**: A question like "What is GDP?" gets:
- Definition template (~50 words)
- Universal math rules (~200 words of matrix operations, LaTeX formatting, ×/\\times rules)

**Estimated waste**: ~270 tokens × every non-math question ≈ **70% of all queries waste 270 tokens on the answer call**

**Fix**: Only inject math rules when `profile.question_type in ("math", "numerical")`.

---

#### 2. Triple-Duplicated Formatting Instructions (~200-400 tokens wasted per math question)

Three sources independently define the same rules:

| Rule | Location 1 | Location 2 | Location 3 |
|------|-----------|-----------|-----------|
| Journal entry format | [ANSWER_PROMPT L57-65](file:///c:/Users/Aryan/Desktop/with%20ui/Cuet-with-ui/apps/api/rag_pipeline.py#L57-L65) | [numerical template L80-92](file:///c:/Users/Aryan/Desktop/with%20ui/Cuet-with-ui/apps/api/answer_format.py#L80-L92) | [IMAGE_ANSWER_PROMPT L140-143](file:///c:/Users/Aryan/Desktop/with%20ui/Cuet-with-ui/apps/api/rag_pipeline.py#L140-L143) |
| Arithmetic rules (×, \\times) | [ANSWER_PROMPT L47-56](file:///c:/Users/Aryan/Desktop/with%20ui/Cuet-with-ui/apps/api/rag_pipeline.py#L47-L56) | [numerical template L75-79](file:///c:/Users/Aryan/Desktop/with%20ui/Cuet-with-ui/apps/api/answer_format.py#L75-L79) | [universal math L232-243](file:///c:/Users/Aryan/Desktop/with%20ui/Cuet-with-ui/apps/api/answer_format.py#L232-L243) |
| Matrix LaTeX rules | [math template L109-121](file:///c:/Users/Aryan/Desktop/with%20ui/Cuet-with-ui/apps/api/answer_format.py#L109-L121) | [universal math L237-242](file:///c:/Users/Aryan/Desktop/with%20ui/Cuet-with-ui/apps/api/answer_format.py#L237-L242) | — |

For a math question, the 70b model sees the same "never omit multiplication operators" rule **3 times** in a single prompt.

**Fix**: Move ALL formatting rules into `FORMAT_TEMPLATES` only. Strip formatting instructions from [ANSWER_PROMPT](file:///c:/Users/Aryan/Desktop/with%20ui/Cuet-with-ui/apps/api/rag_pipeline.py#L30-L72) and [IMAGE_ANSWER_PROMPT](file:///c:/Users/Aryan/Desktop/with%20ui/Cuet-with-ui/apps/api/rag_pipeline.py#L110-L153). The base prompt should be role + rules + context + question. Period.

---

#### 3. ANSWER_PROMPT and IMAGE_ANSWER_PROMPT Are ~90% Identical (~400 tokens duplicated)

[IMAGE_ANSWER_PROMPT](file:///c:/Users/Aryan/Desktop/with%20ui/Cuet-with-ui/apps/api/rag_pipeline.py#L110-L153) copies the full role definition, formatting rules, and journal entry rules from ANSWER_PROMPT verbatim. The only unique content is:
- "A student has uploaded an image" (1 sentence)
- "solve the problem COMPLETELY" (3 extra rules)
- `{image_data}` placeholder

**Fix**: Use a single ANSWER_PROMPT with a conditional image preamble injected at runtime. ~5 lines of Python saves ~400 tokens every image query.

---

#### 4. Rewrite Uses 70b When 8b Would Suffice (~3,950 tokens at 70b cost)

[rewrite_queries()](file:///c:/Users/Aryan/Desktop/with%20ui/Cuet-with-ui/apps/api/rag_pipeline.py#L354-L367) calls `self._llm()` (70b) to generate 2 retrieval queries. This is a **structured output task** (returns JSON with 2 strings). The 8b-instant model can easily handle this — the Router already uses 8b for a harder classification task.

Same for [refine_queries()](file:///c:/Users/Aryan/Desktop/with%20ui/Cuet-with-ui/apps/api/rag_pipeline.py#L369-L395) — purely reformulating queries, trivial for 8b.

And [_extract_retrieval_query()](file:///c:/Users/Aryan/Desktop/with%20ui/Cuet-with-ui/apps/api/rag_pipeline.py#L564-L573) — extracting topic keywords from OCR text, also trivial for 8b.

**Fix**: Use `create_router_llm()` (8b) for all three. This moves ~4,000-8,000 input tokens per request from 70b pricing to 8b pricing (and faster!).

---

### 🟡 MEDIUM IMPACT

#### 5. Conversation Context Sent Raw and Unbounded

[context-manager.ts](file:///c:/Users/Aryan/Desktop/with%20ui/Cuet-with-ui/apps/web/src/lib/context-manager.ts) sends last 5 exchange pairs × 1,500 chars each = **up to 15,000 chars (~3,750 tokens)** of conversation history. This goes into:
- Router prompt (8b) — full context
- Rewrite prompt (70b currently) — full context  
- Follow-up answer prompt (70b) — full context

**Problems**:
1. **No server-side control**: The server blindly accepts whatever the client sends
2. **Previous RAG chunks are baked into assistant messages**: When the assistant gives a long answer grounded in 10 retrieved chunks, that entire answer (up to 1,500 chars) is sent back as context. This means old chunk content implicitly re-enters the pipeline.
3. **No topic-shift awareness**: After a topic shift (router says SEARCH), the old context is still sent to the rewrite prompt, adding noise.
4. **Linear growth**: Even after router confirms a new topic, the 5-turn window keeps stale history.

**Fixes** (layered):
- **A. Server-side truncation**: Cap `conversation_context` at the API level (e.g., 2,000 chars / ~500 tokens). The frontend already truncates, but the server should enforce.
- **B. Topic-aware context pruning**: After the router says SEARCH, strip conversation_context before passing to rewrite_queries. The rewrite prompt only needs context for follow-ups.
- **C. Summarize-then-send**: Use 8b to condense the last 5 turns into a 200-word summary before sending it. Cost: ~500 tokens at 8b prices. Savings: ~3,000 tokens at 70b prices on the rewrite call.
- **D. Reduce window**: 5 exchange pairs is generous. 3 pairs (6 messages) would cover 95% of follow-up scenarios and halve the context size.

---

#### 6. Context Chunks Include Metadata Bloat

[build_cited_context()](file:///c:/Users/Aryan/Desktop/with%20ui/Cuet-with-ui/apps/api/citations.py#L57-L77) formats each chunk with:
```
[ts-grewal-part-1, page 234 | Chapter 3 > Issue of Shares > Pro-rata Allotment | chunk 47]
<chunk text>
Linked elements:
[table T-234, page 234]
<full raw table content>
[formula F-112, page 234]
<full formula content>
```

With 10 chunks, the metadata headers + linked elements can consume **20-30% of the 12,000-char context budget** on non-informational text.

**Fixes**:
- **A. Compact headers**: `[C3:Issue of Shares:Pro-rata, p234, #47]` instead of the verbose format. Saves ~30 chars per chunk × 10 = ~300 chars.
- **B. Deduplicate elements**: If 3 chunks reference the same table, the table content appears 3 times. Deduplicate linked elements across chunks.
- **C. Selective element inclusion**: Only include `table` and `formula` elements for numerical/math questions. For definition/statement questions, linked elements rarely help and waste tokens.

---

#### 7. Math Validator Uses 70b for Formatting (~500+ tokens)

[validate_and_correct_math()](file:///c:/Users/Aryan/Desktop/with%20ui/Cuet-with-ui/apps/api/math_validator.py#L107-L139) has two conditional 70b calls:
1. **VALIDATOR_PROMPT** — rewrites the entire answer when a matrix contradiction is found
2. **LATEX_FORMATTER_PROMPT** — reformats plaintext math to LaTeX

The LaTeX formatter is **purely syntactic** — it doesn't require reasoning, just pattern transformation. This is a perfect 8b task.

The validator also doesn't need 70b — it's given the exact error and told to rewrite. 8b can follow instructions like "use element-wise operations instead of dot products."

**Fix**: Use 8b for both. The validator prompt is also relatively bloated — the 4-rule instruction block could be a 2-sentence instruction.

---

### 🟢 LOWER IMPACT (but worthwhile)

#### 8. No Response Cache

[config.py](file:///c:/Users/Aryan/Desktop/with%20ui/Cuet-with-ui/apps/api/config.py#L35) defines `RESPONSE_CACHE_SIZE = 500` but it's **never used**. Identical or near-identical questions trigger the full pipeline every time.

**Fix**: Add an LRU cache keyed on normalized question text. Even a simple exact-match cache would help for common CUET questions. For near-duplicate detection, you could hash the rewrite queries and cache at that level.

---

#### 9. `create_llm()` Instantiated Per Call (No Singleton)

[self._llm()](file:///c:/Users/Aryan/Desktop/with%20ui/Cuet-with-ui/apps/api/rag_pipeline.py#L351-L352) creates a new `ChatGroq` instance every time. While this doesn't waste LLM tokens, it wastes HTTP connection setup time and adds latency.

**Fix**: Cache the instance on the RAGEngine class (just set `self._cached_llm = create_llm()` in `__init__`).

---

## Proposed Optimization Summary

### Tier 1: Prompt Surgery (Est. savings: 30-50% of prompt tokens, zero quality risk)

| Change | Savings per call | Applies to |
|--------|-----------------|------------|
| Remove universal math rules from non-math questions | ~270 tokens | ~70% of queries |
| Deduplicate formatting rules (single source of truth in FORMAT_TEMPLATES) | ~200-400 tokens | math/numerical queries |
| Merge IMAGE_ANSWER_PROMPT into ANSWER_PROMPT | ~400 tokens | image queries |
| Compact chunk metadata headers | ~75-100 tokens | all queries |

### Tier 2: Model Downgrade (Est. savings: 60-80% cost on downgraded calls, zero quality risk)

| Call | Current Model | Proposed Model | Rationale |
|------|--------------|----------------|-----------|
| Rewrite Queries | 70b | 8b-instant | Structured JSON output, simple task |
| Refine Queries | 70b | 8b-instant | Same as above |
| Image Query Extract | 70b | 8b-instant | Extract topic keywords, trivial |
| LaTeX Formatter | 70b | 8b-instant | Pure syntactic transformation |
| Math Validator | 70b | 8b-instant | Error + instructions = clear enough for 8b |

### Tier 3: Context Management (Est. savings: 1,000-3,000 tokens per multi-turn query)

| Change | Savings | Trade-off |
|--------|---------|-----------|
| Reduce rolling window from 5 to 3 pairs | ~1,500 tokens | Rare edge cases with 4-5 turn chains |
| Server-side context cap (2,000 chars) | Variable | Safety net |
| Strip context from rewrite prompt after SEARCH decision | ~3,750 tokens on rewrite call | None — context isn't needed for new topics |
| Summarize old context with 8b before passing to 70b | ~2,500 tokens saved, ~500 tokens 8b cost | Adds ~200ms latency |

### Tier 4: Smart Chunk Handling (Est. savings: 500-2,000 tokens per query)

| Change | Savings | Trade-off |
|--------|---------|-----------|
| Deduplicate linked elements across chunks | ~200-500 tokens | None |
| Skip linked elements for non-math/numerical questions | ~300-800 tokens | Might miss a rare table reference |
| Reduce MAX_CONTEXT_DOCS from 10 to 7 for high-confidence retrievals | ~900 tokens | Very slight retrieval coverage drop |

---

## Estimated Total Impact

### Before Optimization (Normal question with conversation history)
```
Router (8b):            ~3,950 tokens input
Rewrite (70b):          ~3,950 tokens input
Answer (70b):           ~3,800 tokens input
Refinement (70b):       ~200 tokens input  (if needed)
Answer iter 2 (70b):    ~3,800 tokens input (if needed)
─────────────────────────────────────────
Best case (70b):        ~7,750 tokens      (rewrite + answer)
Worst case (70b):       ~11,750 tokens     (rewrite + answer + refine + answer)
```

### After Optimization (same question)
```
Router (8b):            ~2,200 tokens input  (reduced window)
Rewrite (8b → moved!):  ~2,200 tokens input  (reduced window, moved to 8b)
Answer (70b):           ~2,400 tokens input  (deduplicated prompts, smart chunks)
Refinement (8b):        ~200 tokens input    (moved to 8b)
Answer iter 2 (70b):    ~2,400 tokens input  (if needed)
─────────────────────────────────────────
Best case (70b):        ~2,400 tokens        (answer only!)
Worst case (70b):       ~4,800 tokens        (answer + answer iter 2)
70b reduction:          ~69% best case, ~59% worst case
```

---

## Open Questions for You

1. **Is `reasoning.py` still in use?** It has a completely separate answer pipeline (`adaptive_answer`, `cognitive_answer_with_feedback`) with its own FAISS memory, own ANSWER_PROMPT (Economics-only scope), and its own multi-hop decomposition that multiplies LLM calls 5-8x. If it's not being called from `api_server.py` or `webapp.py`, it's dead code. If it IS used, it's a massive token sink that needs its own optimization pass.

2. **How often does refinement trigger?** If confidence < 0.68 is rare (say <10% of queries), the refinement round is a minor concern. If it's common (>30%), then the double-answer-generation loop is a priority target.

3. **What's your Groq pricing model?** Are you on free tier (rate-limited) or paid? This changes whether we should optimize for *token count* (paid) or *requests per minute* (free tier rate limits).

4. **Do you want to maintain the current conversation context approach?** The current design sends raw truncated message text. An alternative is to have the server maintain a lightweight session state (topic tag + key entities) instead of sending full message text. This would be a larger refactor but could reduce multi-turn context to <200 tokens.

5. **Are the `retrieval.py` LLM calls (`expand_query`, `extract_core_concept`) actively used?** They appear to be part of a legacy retrieval system separate from rag_pipeline.py's hybrid search. If they're not called, they're dead code. If they are, they're additional unnecessary 70b calls.

6. **Would you accept a 2-phase rollout?** Phase 1 (prompt surgery + model downgrades) is zero-risk and could ship immediately. Phase 2 (context management + smart chunks) needs testing to verify answer quality is preserved.
