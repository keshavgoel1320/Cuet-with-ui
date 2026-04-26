"""Regex-based MCQ question type classifier for CUET answer formatting.

Classifies questions into types (definition, numerical, match, etc.) and returns
a target word count — all without an LLM call for zero latency.

Designed from analysis of actual CUET question bank papers:
  - Paper_20250728135527 (Economics & Business Economics, 42 MCQs)
  - Paper_20250728140037 (Accountancy, 42 MCQs)
"""

from __future__ import annotations

import re
from dataclasses import dataclass


@dataclass(frozen=True)
class QuestionProfile:
    """Result of classifying a question."""

    question_type: str
    label: str
    word_target: int


# ── Question type metadata ──────────────────────────────

_TYPE_META: dict[str, dict] = {
    "summary": {"word_target": 0, "label": "Chapter / Topic Summary"},  # 0 = no limit
    "definition": {"word_target": 100, "label": "Definition / Identification"},
    "statement": {"word_target": 120, "label": "Statement Correctness"},
    "match": {"word_target": 120, "label": "Match the Columns"},
    "sequence": {"word_target": 120, "label": "Sequencing / Ordering"},
    "numerical": {"word_target": 0, "label": "Numerical / Calculation"},  # 0 = no limit
    "mcq": {"word_target": 120, "label": "MCQ"},
    "case_based": {"word_target": 120, "label": "Case / Passage Based"},
    "assertion": {"word_target": 120, "label": "Assertion-Reason"},
    "multi_correct": {"word_target": 120, "label": "Multi-Correct Selection"},
    "general": {"word_target": 150, "label": "General Inquiry"},
    "mcq_generation": {"word_target": 0, "label": "MCQ Generation"},
}


# ── Regex patterns — ordered by specificity (most specific first) ───

_PATTERNS: list[tuple[re.Pattern, str]] = [
    # ── Summary / Chapter Overview (HIGHEST PRIORITY) ──
    (
        re.compile(
            r"summari[sz]e|summary\s+of|give\s+(?:a\s+)?summary"
            r"|overview\s+of|chapter\s+(?:summary|overview|revision|recap)"
            r"|revise\s+(?:chapter|topic|unit)"
            r"|explain\s+(?:the\s+)?(?:whole|entire|complete|full)\s+(?:chapter|topic|unit)"
            r"|(?:whole|entire|complete|full)\s+(?:chapter|topic|unit)"
            r"|important\s+(?:topics?|points?|concepts?)\s+(?:of|from|in)\s+(?:chapter|unit)"
            r"|key\s+(?:topics?|points?|concepts?)\s+(?:of|from|in)"
            r"|all\s+(?:topics?|concepts?)\s+(?:of|from|in)\s+(?:chapter|unit)"
            r"|chapter\s+\d+\s+(?:notes?|summary|revision)"
            r"|notes?\s+(?:of|on|for)\s+(?:chapter|unit)"
            r"|सार|सारांश|अध्याय\s+(?:सारांश|सार)",
            re.IGNORECASE,
        ),
        "summary",
    ),
    # ── MCQ Generation ──
    (
        re.compile(
            r"(?:generate|create|make|frame|give|provide|ask)\s+(?:me\s+)?(?:an?\s+)?(?:some\s+)?(?:\d+\s+)?mcqs?"
            r"|mcqs?\s+(?:from|on|for|about|based)",
            re.IGNORECASE,
        ),
        "mcq_generation",
    ),
    # ── Assertion-Reason ──
    (
        re.compile(
            r"assertion.*reason|reason.*assertion"
            r"|statement\s*[\(\[]?\s*[iI1]\s*[\)\]]?.*statement\s*[\(\[]?\s*[iI]{2,}",
            re.IGNORECASE,
        ),
        "assertion",
    ),
    # ── Match columns (English + Hindi) ──
    (
        re.compile(
            r"match.*(list|column|pair|सूची)"
            r"|सूची.*मिलान|मिलाइए|मिलान\s+कीजिए",
            re.IGNORECASE,
        ),
        "match",
    ),
    # ── Sequencing / ordering ──
    (
        re.compile(
            r"arrange.*(order|sequence|sequential)"
            r"|correct\s+order|sequential\s+order"
            r"|क्रम\s*में\s*(व्यवस्थित|लगाइए|लिखिए)",
            re.IGNORECASE,
        ),
        "sequence",
    ),
    # ── Numerical / calculation ──
    (
        re.compile(
            r"what\s+(amount|value|will\s+be)"
            r"|calculate|computation"
            r"|(?:rs\.?|₹)\s*[\d,]+"
            r"|how\s+much\s+(?:amount|money|will)"
            r"|(?:credited|debited)\s+to\s+.*account"
            r"|journal\s+entry"
            r"|(?:rs\.?|₹).*per\s+(?:share|debenture|unit)"
            # ── Image / OCR patterns for numerical problems ──
            r"|prepare\s+(?:a\s+)?(?:comparative|common[- ]?size|cash\s+flow|fund\s+flow)"
            r"|prepare\s+(?:a\s+)?(?:trading|profit\s+and\s+loss|balance\s+sheet|income\s+statement)"
            r"|(?:profit\s+and\s+loss|balance\s+sheet|statement)\s+.*(?:year|march|ended)"
            r"|tax\s+rate\s+\d+"
            r"|\d{1,2},\d{2},\d{3}"      # Indian number format: 16,00,000
            r"|\d{1,2},\d{2}\.\d{3}"      # variant: 16,00.000
            r"|(?:revenue|expenses?|particulars)\s+.*\d{2,}"
            r"|ratio\s+analysis|current\s+ratio|debt[- ]equity\s+ratio"
            r"|working\s+capital|operating\s+profit",
            re.IGNORECASE,
        ),
        "numerical",
    ),
    # ── Case / passage based ──
    (
        re.compile(
            r"read\s+the\s*(following\s+)?(passage|case|extract|paragraph)"
            r"|based\s+on\s*(the\s+)?above"
            r"|sub[\s-]?question"
            r"|case\s+study",
            re.IGNORECASE,
        ),
        "case_based",
    ),
    # ── MCQ (explicit options like (a), (b), (c), (d)) ──
    (
        re.compile(
            r"(?:.*\(\s*[aA]\s*\).*\(\s*[bB]\s*\))"
            r"|(?:.*\(\s*[iI1]\s*\).*\(\s*[iI]{2}\s*\))",
            re.DOTALL,
        ),
        "mcq",
    ),
    # ── Multi-correct ──
    (
        re.compile(
            r"which\s+of\s+the\s+following\s+are\b"
            r"|which\s+are\s+the\s+\w+"
            r"|choose\s+the\s+correct\s+(combination|set)"
            r"|select\s+the\s+correct\s+(combination|set)"
            r"|how\s+many\s+of\s+the\s+(above|following)"
            r"|कौन\s+से\b.*हैं"
            r"|में\s+से\s+कौन\s+से",
            re.IGNORECASE,
        ),
        "multi_correct",
    ),
    # ── Fill-in / definition / identification ──
    (
        re.compile(
            r"_{2,}|_\s+is\b"
            r"|is\s+called|is\s+known\s+as|is\s+defined\s+as|known\s+as\s+by\s+which"
            r"|what\s+is\b|what\s+are\b|define\b|meaning\s+of"
            r"|which\s+of\s+the\s+following\s+(?:is\s+(?:a\s+)?)?(?:type|kind|form|feature|function|example)"
            r"|is\s+which\s+of\s+the\s+following"
            r"|(?:कहते|कहा\s+जाता)\s+है",
            re.IGNORECASE,
        ),
        "definition",
    ),
    # ── Statement correctness ──
    (
        re.compile(
            r"which.*(is|are)\s+(correct|true|false|incorrect|not\s+correct|not\s+true)"
            r"|which\s+of\s+the\s+following\s+(?:indicate|show|describe|represent)"
            r"|identify.*correct"
            r"|(?:कौन\s+सा|कौन\s+सी).*(?:सही|सत्य|असत्य)"
            r"|(?:सही|गलत)\s+है",
            re.IGNORECASE,
        ),
        "statement",
    ),
]


def classify_question(question: str) -> QuestionProfile:
    """
    Classify a question into an MCQ type using regex patterns.

    Returns a ``QuestionProfile`` with the detected type, a human-readable
    label, and a target word count for the answer.

    Zero LLM calls — pure regex for minimal latency.
    """
    question_clean = question.strip()

    for pattern, question_type in _PATTERNS:
        if pattern.search(question_clean):
            meta = _TYPE_META[question_type]
            return QuestionProfile(
                question_type=question_type,
                label=meta["label"],
                word_target=meta["word_target"],
            )

    # Default fallback
    meta = _TYPE_META["general"]
    return QuestionProfile(
        question_type="general",
        label=meta["label"],
        word_target=meta["word_target"],
    )
