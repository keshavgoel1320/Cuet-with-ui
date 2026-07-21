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


# ── Regex to detect explicit word-count requests ──────────
# Matches patterns like: "in 100 words", "100 words", "around 50 words",
# "approximately 200 words", "within 150 words", etc.
_WORD_COUNT_RE = re.compile(
    r"(?:in\s+|around\s+|approximately\s+|approx\.?\s+|within\s+|about\s+|under\s+|~\s*)?\b(\d{1,4})\s*words?\b",
    re.IGNORECASE,
)


# ── Regex to detect length-modifier synonyms ──────────────
# "Make it longer / shorter / elaborate / be brief" etc.
_LENGTH_LONGER_RE = re.compile(
    r"\b(?:longer|lengthen|elaborate|elabor(?:ate|ation)\s+(?:more|on|further)"
    r"|expand|expand\s+(?:on|more|further|it)"
    r"|more\s+detail(?:ed|s)?|in\s+(?:more\s+)?detail"
    r"|detailed|in\s+depth|in-depth"
    r"|extend|extended|extensive"
    r"|thorough|comprehensive"
    r"|write\s+more|explain\s+more|say\s+more|tell\s+more"
    r"|go\s+(?:deeper|further)|deep\s*dive"
    r"|make\s+it\s+(?:long|longer|big(?:ger)?|detailed)"
    r"|(?:can|could)\s+you\s+(?:elaborate|expand|explain\s+more|go\s+deeper)"
    r"|(?:thoda|thodi|zyada|aur)\s+(?:detail|lamba|bada|bdi)\b"
    r"|विस्तार\s+से|और\s+(?:बताओ|बताइए|विस्तार))\b",
    re.IGNORECASE,
)

_LENGTH_SHORTER_RE = re.compile(
    r"\b(?:shorter|shorten|brief(?:ly|er)?|concise(?:ly)?|succinct(?:ly)?"
    r"|summarize|summarise|to\s+the\s+point|cut\s+(?:it\s+)?short"
    r"|keep\s+it\s+(?:short|brief|concise|simple|crisp|tight)"
    r"|make\s+it\s+(?:short|shorter|brief|concise|small(?:er)?|crisp|compact|tight)"
    r"|less\s+(?:detail(?:ed|s)?|words|lengthy|verbose)"
    r"|too\s+(?:long|lengthy|verbose|detailed|much)"
    r"|reduce|trim|condense|compress"
    r"|(?:can|could)\s+you\s+(?:shorten|make\s+it\s+(?:short|brief)|keep\s+it\s+short|be\s+brief)"
    r"|(?:thoda|thodi)\s+(?:chhota|chota|short|kam)\b"
    r"|संक्षेप\s+में|छोटा|कम\s+(?:शब्दों|में))\b",
    re.IGNORECASE,
)


def _extract_explicit_word_count(question: str) -> int | None:
    """Return the explicit word count from the query, or None if not specified."""
    match = _WORD_COUNT_RE.search(question)
    if match:
        count = int(match.group(1))
        # Sanity: only honour counts between 10 and 5000
        if 10 <= count <= 5000:
            return count
    return None


def _extract_length_modifier(question: str) -> str | None:
    """Return 'longer' or 'shorter' if the student asks for a length change, else None."""
    if _LENGTH_SHORTER_RE.search(question):
        return "shorter"
    if _LENGTH_LONGER_RE.search(question):
        return "longer"
    return None


@dataclass(frozen=True)
class QuestionProfile:
    """Result of classifying a question."""

    question_type: str
    label: str
    word_target: int
    explicit_word_count: int | None = None  # user-requested word count (if any)
    length_modifier: str | None = None     # 'longer', 'shorter', or None


# ── Question type metadata ──────────────────────────────

_TYPE_META: dict[str, dict] = {
    "summary": {"word_target": 0, "label": "Chapter / Topic Summary"},  # 0 = no limit
    "definition": {"word_target": 150, "label": "Definition / Identification"},
    "statement": {"word_target": 120, "label": "Statement Correctness"},
    "match": {"word_target": 120, "label": "Match the Columns"},
    "sequence": {"word_target": 120, "label": "Sequencing / Ordering"},
    "numerical": {"word_target": 0, "label": "Numerical / Calculation"},  # 0 = no limit
    "math": {"word_target": 0, "label": "Mathematical Problem-Solving"},  # 0 = no limit
    "mcq": {"word_target": 120, "label": "MCQ"},
    "case_based": {"word_target": 120, "label": "Case / Passage Based"},
    "assertion": {"word_target": 120, "label": "Assertion-Reason"},
    "multi_correct": {"word_target": 120, "label": "Multi-Correct Selection"},
    "general": {"word_target": 300, "label": "General Inquiry"},
    "mcq_generation": {"word_target": 0, "label": "MCQ Generation"},
    "comparison": {"word_target": 0, "label": "Comparison / Distinction"},
}


# ── Regex patterns — ordered by specificity (most specific first) ───

_PATTERNS: list[tuple[re.Pattern, str]] = [
    # ── Summary / Chapter Overview (HIGHEST PRIORITY) ──
    (
        re.compile(
            r"summari[sz]e|summary\s+of|give\s+(?:me\s+)?(?:a\s+)?summary"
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
            # verb + optional modifiers + mcq(s)
            r"(?:generate|create|make|frame|give|provide|ask)\s+(?:me\s+)?(?:an?\s+)?(?:some\s+)?(?:\d+\s+)?mcqs?"
            # verb + optional modifiers + multiple-choice/quiz question(s)
            r"|(?:generate|create|make|frame|give|provide|ask)\s+(?:me\s+)?(?:an?\s+)?(?:some\s+)?(?:\d+\s+)?(?:\w+\s+){0,3}(?:multiple[- ]?choice|quiz)\s+questions?"
            # mcq(s) + preposition
            r"|mcqs?\s+(?:from|on|for|about|based)"
            # multiple-choice question(s) + preposition
            r"|multiple[- ]?choice\s+questions?\s+(?:from|on|for|about|based)",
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
    # ── Comparison / Distinction (MUST be before math so comparative math questions don't get trapped as problem-solving) ──
    (
        re.compile(
            r"\bdifferentiate\s+between\b|\bdistinguish\b|\bdiffer\b|\bdifferences?\b|\bcompare\b|\bcomparison\b|\bcomparative\b|\bcomparing\b"
            r"|\bvs\.?\b|\bversus\b"
            r"|अंतर|तुलना",
            re.IGNORECASE,
        ),
        "comparison",
    ),
    # ── Mathematical problem-solving (BEFORE numerical so math isn't caught by accountancy patterns) ──
    (
        re.compile(
            # Matrix & linear algebra
            r"(?:find|compute|obtain|determine|calculate)\s+.*(?:inverse|adjoint|transpose|rank|eigenvalue)"
            r"|A\s*[⁻\^]\s*[\(\{]?\s*-?\s*1\s*[\)\}]?"  # A^(-1), A^{-1}, A⁻¹
            r"|A\s*inverse"
            r"|\bmatrix\b|\bmatrices\b|\bdeterminant\b"
            r"|\badj\s*\(?\s*A\s*\)?"
            # LaTeX fallback patterns (in case OCR outputs LaTeX)
            r"|\\begin\{[bp]?matrix\}|\\end\{[bp]?matrix\}"
            r"|\\frac\b|\\sqrt\b|\\int\b|\\sum\b|\\lim\b"
            r"|\\begin\{array\}|\\begin\{cases\}"
            # Calculus
            r"|\bdifferentiat[ei]|\bintegrat[ei]|\bderivative\b"
            r"|\bdy\s*/\s*dx\b|\bdx\s*/\s*dy\b|d²y\s*/\s*dx²"
            r"|\blimit\b|\blim\b|\bcontinuit(?:y|ous)\b"
            r"|\bmaxima\b|\bminima\b|\brate\s+of\s+change\b"
            r"|\banti[- ]?derivative\b|\bindefinite\s+integrals?\b|\bdefinite\s+integrals?\b"
            # Trigonometry
            r"|\btrigonometr|\bsin\b|\bcos\b|\btan\b|\bcot\b|\bsec\b|\bcosec\b"
            r"|\bsin⁻¹|\bcos⁻¹|\btan⁻¹"
            # Probability & statistics
            r"|\bprobabilit(?:y|ies)\b|\bpermutation|\bcombination"
            r"|\bmean\s+deviation\b|\bstandard\s+deviation\b|\bvariance\b"
            r"|\bbayes\b|\bbernoull"
            # General math
            r"|\bsolve\s+(?:the\s+)?(?:equation|system|inequality)"
            r"|\bprove\s+that\b|\bshow\s+that\b|\bverify\s+that\b"
            r"|\bfind\s+(?:the\s+)?(?:value|area|volume|slope|equation|root|zero)"
            r"|\bL\.?H\.?S\.?\s*=\s*R\.?H\.?S"
            r"|\busing\s+(?:Cramer|cofactor|row\s+reduction|elementary)"
            # Sets, relations, functions
            r"|\bonto\s+function|\bone[- ]?one\s+function|\bbijective\b|\binjective\b|\bsurjective\b"
            r"|\bdomain\b.*\brange\b|\brange\b.*\bdomain\b",
            re.IGNORECASE,
        ),
        "math",
    ),
    # ── Numerical / calculation (accountancy-oriented) ──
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

    # ── Explain / Describe (catch BEFORE definition so "explain what is X" doesn't get truncated) ──
    (
        re.compile(
            r"\bexplain\b|\bdescribe\b|\belaborate\b|\bdiscuss\b"
            r"|\btell\s+me\s+about\b|\btell\s+(?:me\s+)?(?:in\s+detail|more)\b"
            r"|\bwhat\s+do\s+you\s+(?:mean|understand)\s+by\b"
            r"|\bgive\s+(?:a\s+)?(?:detailed|brief)\s+(?:explanation|account|note)\b"
            r"|\bwrite\s+(?:a\s+)?(?:short\s+)?note\s+on\b"
            r"|\bin\s+detail\b"
            r"|\bसमझाइए|\bवर्णन\s+कीजिए|\bविस्तार\s+से",
            re.IGNORECASE,
        ),
        "general",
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


# ── Multipliers for length modifiers ──────────────────────
# When the student says "elaborate" or "make it shorter", we scale the
# default word target by these factors.
_LENGTH_MODIFIER_SCALE = {
    "longer": 2.0,   # double the target
    "shorter": 0.5,  # halve the target
}


def classify_question(question: str) -> QuestionProfile:
    """
    Classify a question into an MCQ type using regex patterns.

    Returns a ``QuestionProfile`` with the detected type, a human-readable
    label, and a target word count for the answer.

    If the user explicitly requests a word count (e.g. "in 100 words"),
    that value is stored in ``explicit_word_count`` and overrides the
    default ``word_target``.

    If the user uses length synonyms (e.g. "make it shorter",
    "elaborate more"), ``length_modifier`` is set and the default word
    target is scaled accordingly.

    Zero LLM calls — pure regex for minimal latency.
    """
    question_clean = question.strip()
    explicit_wc = _extract_explicit_word_count(question_clean)
    length_mod = _extract_length_modifier(question_clean)

    for pattern, question_type in _PATTERNS:
        if pattern.search(question_clean):
            meta = _TYPE_META[question_type]
            base_target = explicit_wc or meta["word_target"]
            # Apply length modifier if no explicit word count
            if length_mod and not explicit_wc and base_target > 0:
                base_target = int(base_target * _LENGTH_MODIFIER_SCALE[length_mod])
            return QuestionProfile(
                question_type=question_type,
                label=meta["label"],
                word_target=base_target,
                explicit_word_count=explicit_wc,
                length_modifier=length_mod,
            )

    # Default fallback
    meta = _TYPE_META["general"]
    base_target = explicit_wc or meta["word_target"]
    if length_mod and not explicit_wc and base_target > 0:
        base_target = int(base_target * _LENGTH_MODIFIER_SCALE[length_mod])
    return QuestionProfile(
        question_type="general",
        label=meta["label"],
        word_target=base_target,
        explicit_word_count=explicit_wc,
        length_modifier=length_mod,
    )
