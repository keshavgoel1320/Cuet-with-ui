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
        "- Keep total answer under 100 words.\n"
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
        "- **Answer:** State the correct numerical answer concisely.\n"
        "- **Formula:** You MUST show the relevant formula inside a fenced code block tagged `formula`. Example:\n"
        "  ```formula\n"
        "  Total Received = Number of Shares × Issue Price\n"
        "  ```\n"
        "- **Working:** Show step-by-step calculations inside a fenced code block tagged `calculation`. Example:\n"
        "  ```calculation\n"
        "  Issue Price = 10 + 2 = ₹12\n"
        "  1000 × 12 = ₹12,000\n"
        "  ```\n"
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
        "- Fix any grammar issues from the user's prompt in your explanation (e.g., use 'issued' instead of 'issue').\n"
        "- There is NO strict word limit for numericals. Show ALL steps, ALL intermediate \n"
        "  calculations, and the COMPLETE solution. Completeness is more important than brevity.\n"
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
        "- Keep total answer under 150 words.\n"
    ),
    "mcq_generation": (
        "Answer format instructions:\n"
        "You are **generating Multiple Choice Question(s) (MCQ)** for CUET exam preparation based on the provided context.\n\n"
        "For EACH question you generate, format your output EXACTLY like this:\n"
        "**Question:** [Your generated question here]\n\n"
        "**Options:**\n"
        "(a) [Option A]\n"
        "(b) [Option B]\n"
        "(c) [Option C]\n"
        "(d) [Option D]\n\n"
        "**Correct Answer:** [Correct Option, e.g., (b) Option B]\n\n"
        "**Explanation:** [Brief 2-3 line explanation of why the answer is correct and why others are wrong, grounded in the context.]\n\n"
        "---\n\n"
        "Rules:\n"
        "- Generate the number of MCQs the student requested (default to 1 if not specified).\n"
        "- The questions MUST be directly answerable from the provided textbook context.\n"
        "- Ensure there is only ONE unambiguously correct option per question.\n"
        "- Use NCERT terminology.\n"
        "- Make the distractors (wrong options) plausible but incorrect.\n"
        "- Do NOT provide any other conversational text before or after the MCQs.\n"
    ),
}


def get_format_instructions(profile: QuestionProfile) -> str:
    """Return the format instruction block for a given question profile."""
    return FORMAT_TEMPLATES.get(profile.question_type, FORMAT_TEMPLATES["general"])


def classify_and_format(question: str) -> tuple[QuestionProfile, str]:
    """
    Convenience: classify a question and return both the profile and
    the matching format instructions in one call.
    """
    profile = classify_question(question)
    instructions = get_format_instructions(profile)
    return profile, instructions
