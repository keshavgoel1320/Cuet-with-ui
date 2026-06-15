"""Answer format templates for CUET MCQ question types.

Each template is injected into the LLM prompt so the model structures its
answer appropriately for the detected question type.
"""

from __future__ import annotations

from answer_length import QuestionProfile, classify_question


# ── Format instructions per question type ───────────────

FORMAT_TEMPLATES: dict[str, str] = {
    "summary": (
        "Answer format instructions:\n"
        "You are producing a **comprehensive chapter/topic summary** for CUET exam preparation.\n\n"
        "Structure your summary using these sections (skip any that don't apply):\n"
        "1. **Overview** — 2-3 sentence introduction to the chapter/topic.\n"
        "2. **Key Concepts** — Bullet-point list of all major concepts covered, "
        "each with a 1-2 sentence explanation.\n"
        "3. **Important Definitions** — List critical terms and their textbook definitions.\n"
        "4. **Formulas & Calculations** (if applicable) — Show key formulas in `formula` "
        "code blocks.\n"
        "5. **Important Distinctions** — Any compare/contrast points the chapter makes.\n"
        "6. **CUET Exam Tips** — What types of questions are typically asked from this topic.\n\n"
        "Rules:\n"
        "- Cover ALL subtopics from the provided context — do not skip sections.\n"
        "- Use NCERT textbook terminology.\n"
        "- There is NO word limit. Be as thorough as needed.\n"
        "- Use markdown headings (##, ###) for clear structure.\n"
        "- Include page references where available.\n"
    ),
    "definition": (
        "Answer format instructions:\n"
        "- **Answer:** State the core definition clearly.\n"
        "- **Detailed Explanation:** Provide a comprehensive explanation of the concept, "
        "its features, or importance, using NCERT terminology. Make sure a student "
        "fully understands the 'why' and 'how'.\n"
        "- Keep total answer under 150 words.\n"
    ),
    "statement": (
        "Answer format instructions:\n"
        "- **Answer:** State the correct option.\n"
        "- **Reasoning:** Provide a detailed explanation of why this statement is correct. "
        "Also thoroughly explain why the alternatives are incorrect to help the student learn.\n"
        "- Keep total answer under 120 words.\n"
    ),
    "match": (
        "Answer format instructions:\n"
        "- **Answer:** State the correct matching.\n"
        "- **Explanation:** Provide a detailed explanation for each of the key pairings, "
        "clarifying the concepts behind them so the student learns the relationships.\n"
        "- Keep total answer under 120 words.\n"
    ),
    "sequence": (
        "Answer format instructions:\n"
        "- **Answer:** State the correct sequence.\n"
        "- **Logic:** Explain the step-by-step logic behind the sequence comprehensively, "
        "so the student understands the entire flow or process.\n"
        "- Keep total answer under 120 words.\n"
    ),
    "numerical": (
        "Answer format instructions:\n"
        "- **Answer:** State the final computed answer or result concisely.\n"
        "- **Formula:** (Skip entirely if no formula is relevant). You MUST show the relevant formula inside a fenced code block tagged `formula`. Example:\n"
        "  ```formula\n"
        "  Total Received = Number of Shares × Issue Price\n"
        "  ```\n"
        "- **Working:** (Skip entirely if no calculations are required). Show step-by-step calculations inside a fenced code block tagged `calculation`. Example:\n"
        "  ```calculation\n"
        "  Issue Price = 10 + 2 = ₹12\n"
        "  1000 × 12 = ₹12,000\n"
        "  ```\n"
        "- **CRITICAL ARITHMETIC RULES:**\n"
        "  - NEVER omit multiplication operators.\n"
        "  - ALWAYS explicitly use '×' or '*' for multiplication (e.g., write '2 × 4' or '2 * 4', NEVER '(2)(4)' or '2(4)').\n"
        "  - Never merge adjacent numbers together (e.g. '1×2' must not become '12').\n"
        "  - Preserve multiple lines for derivations.\n"
        "  - ALWAYS verify your final total by re-adding each component before stating it. For example: if items are ₹50,000 + ₹4,50,000 + ₹25,00,000, compute each addition step explicitly: 50,000 + 4,50,000 = 5,00,000; 5,00,000 + 25,00,000 = 30,00,000. Never skip this verification step.\n"
        "  - NEVER state a total that differs from the sum of the individual components you listed. Double-check every total.\n"
        "- **Journal Entry (if applicable):** If this is an accounting question, provide the related journal entry inside a fenced code block tagged `journal`. Use this EXACT alignment format:\n"
        "  ```journal\n"
        "  Bank A/c                Dr.   ₹12,000\n"
        "      To Share Capital A/c           ₹10,000\n"
        "      To Securities Premium A/c       ₹2,000\n"
        "  ```\n"
        "  CRITICAL rules for journal entries:\n"
        "  - Debit entries: Name on the left, then Dr., then amount. NO indentation.\n"
        "  - Credit entries: Indent with 4 spaces, start with 'To', then account name, then amount aligned right.\n"
        "  - When a company RECEIVES money, Bank/Cash is DEBITED. When it PAYS, Bank/Cash is CREDITED.\n"
        "  - The total of all debit amounts MUST equal the total of all credit amounts. Verify this before finalizing.\n"
        "- Fix any grammar issues from the user's prompt in your explanation (e.g., use 'issued' instead of 'issue').\n"
        "- There is NO strict word limit for numericals. Show ALL steps, ALL intermediate \n"
        "  calculations, and the COMPLETE solution. Completeness is more important than brevity.\n"
    ),
    "math": (
        "Answer format instructions:\n"
        "You are solving a **mathematical problem** for CUET exam preparation.\n\n"
        "Structure your solution as follows:\n"
        "- **Answer:** State the final answer clearly.\n"
        "- **Method / Theorem:** Name the relevant theorem or method. "
        "Show the formula in a `formula` code block using plain text. Example:\n"
        "  ```formula\n"
        "  A^(-1) = (1/|A|) * adj(A)\n"
        "  ```\n"
        "- **Step-by-step Working:** Show ALL intermediate steps. Do NOT skip steps.\n"
        "  - For scalar arithmetic, use a `calculation` code block. Example:\n"
        "    ```calculation\n"
        "    |A| = 2 × 4 - 3 × 1 = 8 - 3 = 5\n"
        "    ```\n"
        "  - For ANY step involving a matrix, you MUST use a $$ LaTeX display block. NEVER put matrices inside a `calculation` block. Example:\n"
        "    $$AB = \\begin{bmatrix} 1 \\times 2 + 2 \\times 0 & 1 \\times 1 + 2 \\times 5 \\\\ 3 \\times 2 + 4 \\times 0 & 3 \\times 1 + 4 \\times 5 \\end{bmatrix}$$\n\n"
        "Rules:\n"
        "- **CRITICAL ARITHMETIC RULES:**\n"
        "  - NEVER omit multiplication operators, even for variables.\n"
        "  - ALWAYS explicitly show '×' or '\\times' for multiplication (e.g., write 'a11 × b11' or 'a_{11} \\times b_{11}', NEVER 'a11b11' or 'a_{11}b_{11}').\n"
        "  - Never merge adjacent numbers or variables together.\n"
        "  - Preserve matrix row/column structure perfectly in multi-line LaTeX matrices.\n"
        "- **For matrices:** ALWAYS use $$ ... $$ with LaTeX \\begin{bmatrix} for ANY matrix. Do NOT output a matrix inline as [a, b; c, d] under any circumstances.\n"
        "- **For inline math:** Use $ ... $ with LaTeX, e.g. $|A| = 5$.\n"
        "- There is NO word limit. Show the COMPLETE solution with ALL steps.\n"
        "- You MUST compute the final numerical/symbolic answer — do not stop at just stating the formula.\n"
        "- Use the textbook context for the METHOD, but you must PERFORM the actual computation yourself.\n"
    ),
    "mcq": (
        "Answer format instructions:\n"
        "- **Answer:** State the correct option letter and its text (e.g., '(c) Cash').\n"
        "- **Explanation:** Explain why this option is correct in 1-2 lines.\n"
        "- **Why not the others:** Briefly state why each wrong option is incorrect.\n"
        "- Keep total answer under 120 words.\n"
    ),
    "case_based": (
        "Answer format instructions:\n"
        "- **Answer:** State the correct option.\n"
        "- **Analysis:** Explain how this answer is derived from the passage and the underlying "
        "concept, providing enough detail for the student to grasp the connection.\n"
        "- Keep total answer under 120 words.\n"
    ),
    "assertion": (
        "Answer format instructions:\n"
        "- **Answer:** State which option is correct.\n"
        "- **Analysis:** Deeply evaluate both the Assertion and the Reason. Explain whether "
        "they are true individually and clearly detail why the Reason does or does not explain the Assertion.\n"
        "- Keep total answer under 120 words.\n"
    ),
    "multi_correct": (
        "Answer format instructions:\n"
        "- **Answer:** State which combination is correct.\n"
        "- **Verification:** Explain in detail why the correct items belong in the set and "
        "why the incorrect items were excluded.\n"
        "- Keep total answer under 120 words.\n"
    ),
    "general": (
        "Answer format instructions:\n"
        "- **Answer:** State the correct answer clearly.\n"
        "- **Detailed Explanation:** Provide a comprehensive, educational explanation "
        "using NCERT concepts. Walk the student through the concept so they fully understand it. "
        "Use bullet points if helpful.\n"
        "- Keep total answer under 300 words.\n"
    ),
    "comparison": (
        "Answer format instructions:\n"
        "- **Answer:** State the core difference or comparison briefly.\n"
        "- **Detailed Comparison:** Provide a comprehensive comparison, using a table format if requested or if it helps clarity.\n"
        "- Use NCERT terminology.\n"
        "- There is NO word limit. Be as thorough as needed to ensure the comparison is complete.\n"
    ),
    "mcq_generation": (
        "Answer format instructions:\n"
        "You are **generating Multiple Choice Question(s) (MCQ)** for CUET exam preparation.\n\n"
        "CRITICAL INSTRUCTION: You MUST use the EXACT headings below for every single question. Do NOT skip the headings. Do NOT use different words.\n\n"
        "**Question:** [Your question text]\n\n"
        "**Options:**\n"
        "(a) [Option A]\n"
        "(b) [Option B]\n"
        "(c) [Option C]\n"
        "(d) [Option D]\n\n"
        "**Answer:** (a)\n\n"
        "**Explanation:** [Brief explanation of why the answer is correct and why others are wrong.]\n\n"
        "---\n\n"
        "Rules:\n"
        "- Generate the number of MCQs the student requested (default to 1 if not specified).\n"
        "- The questions MUST be directly answerable from the provided context.\n"
        "- Start EACH question exactly with '**Question:** '.\n"
        "- Start the options block exactly with '**Options:**'.\n"
        "- Label options strictly with (a), (b), (c), (d).\n"
        "- Start the answer line exactly with '**Answer:** ' followed by the correct label.\n"
        "- Start the explanation exactly with '**Explanation:** '.\n"
        "- Do NOT provide any conversational filler (e.g. 'Here are your MCQs:'). Just output the questions.\n"
    ),
}


def get_format_instructions(profile: QuestionProfile) -> str:
    """Return the format instruction block for a given question profile.

    If the user explicitly requested a word count, the template's word-limit
    line is replaced (or one is appended) so the LLM targets the right length.
    """
    template = FORMAT_TEMPLATES.get(profile.question_type, FORMAT_TEMPLATES["general"])

    if profile.explicit_word_count:
        wc = profile.explicit_word_count
        user_limit = (
            f"- **CRITICAL — WORD COUNT TARGET:** The student has explicitly "
            f"requested approximately **{wc} words**. You MUST aim for around "
            f"{wc} words (±15%). Do NOT write significantly fewer or more. "
            f"Count your words mentally and ensure the total is close to {wc}.\n"
        )

        # For summaries with a word budget, relax the rigid section structure
        if profile.question_type == "summary":
            user_limit += (
                "- Since there is a word limit, do NOT force all sections "
                "(Overview, Key Concepts, Definitions, Exam Tips, etc.). "
                "Instead, write a single flowing summary that covers the most "
                "important points within the word budget. Use short headings "
                "only if the budget allows.\n"
            )

        # Replace existing word-limit lines (patterns like "Keep total answer under 120 words")
        import re
        replaced = re.sub(
            r"- (?:Keep total answer under|There is NO word limit|There is NO strict word limit)[^\n]*\n",
            user_limit,
            template,
        )
        if replaced != template:
            template = replaced
        else:
            # No existing line found — append before the last newline
            template = template.rstrip("\n") + "\n" + user_limit

    elif profile.length_modifier:
        # Student asked for longer/shorter without a specific word count
        import re
        if profile.length_modifier == "longer":
            length_instruction = (
                "- **LENGTH ADJUSTMENT:** The student has asked for a **more detailed / longer** answer. "
                "You MUST provide a significantly more thorough and elaborate response than usual. "
                "Expand on each point, add more examples, explain the 'why' behind each step, "
                "and cover edge cases. Aim for roughly **double** the normal length.\n"
            )
        else:  # shorter
            length_instruction = (
                "- **LENGTH ADJUSTMENT:** The student has asked for a **shorter / more concise** answer. "
                "You MUST be significantly more brief than usual. Get straight to the point. "
                "State the answer, give the essential reasoning only, and skip elaboration. "
                "Aim for roughly **half** the normal length.\n"
            )
        replaced = re.sub(
            r"- (?:Keep total answer under|There is NO word limit|There is NO strict word limit)[^\n]*\n",
            length_instruction,
            template,
        )
        if replaced != template:
            template = replaced
        else:
            template = template.rstrip("\n") + "\n" + length_instruction

    # Always append math rules — the classifier can't reliably detect math
    # from OCR text, and the token cost is minimal (~200 tokens)
    universal_math_rules = (
        "\n\n**UNIVERSAL MATH & ARITHMETIC RULES (APPLIES TO ALL ANSWERS):**\n"
        "- NEVER omit multiplication operators, even for variables.\n"
        "- ALWAYS explicitly show '×' or '\\times' for multiplication (e.g., write '2 × 4' or 'a_{11} \\times b_{11}'). NEVER use '*' for multiplication because it breaks markdown formatting. NEVER use implicit multiplication like '(2)(4)' or 'a11b11'.\n"
        "- Never merge adjacent numbers or variables together.\n"
        "- **CRITICAL - MATRIX OPERATIONS LOGIC:**\n"
        "  - **Matrix Addition/Subtraction:** Perform ELEMENT-WISE operations ONLY. Example: `$$A + B = \\begin{bmatrix} 1+2 & 3+4 \\end{bmatrix}$$`. DO NOT use row-column dot products for addition!\n"
        "  - **Matrix Multiplication:** Perform row-column dot products. Example: `$$AB = \\begin{bmatrix} 1 \\times 2 + 2 \\times 0 & 1 \\times 1 + 2 \\times 5 \\end{bmatrix}$$`.\n"
        "  - Pay extremely close attention to the operation requested. Do not apply multiplication logic to an addition problem.\n"
        "- For ANY step involving a matrix, you MUST use a $$ LaTeX display block. NEVER put matrices in plain text.\n"
        "- Do NOT output a matrix inline as [a, b; c, d] under any circumstances.\n"
    )
    template = template.rstrip("\n") + universal_math_rules

    return template

def classify_and_format(question: str) -> tuple[QuestionProfile, str]:
    """
    Convenience: classify a question and return both the profile and
    the matching format instructions in one call.
    """
    profile = classify_question(question)
    instructions = get_format_instructions(profile)
    return profile, instructions
