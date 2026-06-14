"""Chapter index: NCERT chapter definitions + AI keyword string generation.

For each chapter, the AI generates a dense string of topics, subtopics, key terms,
formulas, and concepts. These strings are embedded and used for similarity search
to preload relevant chunks per chapter.

Generated strings are cached to `chapter_keywords.json` so they aren't regenerated
on every server start.
"""

from __future__ import annotations

import json
import os
from pathlib import Path
from typing import Any

from config import FAST_MODEL

CACHE_FILE = Path(__file__).parent / "chapter_keywords.json"

# ── NCERT Chapter Definitions ────────────────────────────

CHAPTERS: dict[str, dict[int, list[dict[str, str]]]] = {
    "maths": {
        11: [
            {"name": "Sets", "slug": "sets"},
            {"name": "Relations and Functions", "slug": "relations-and-functions"},
            {"name": "Trigonometric Functions", "slug": "trigonometric-functions"},
            {"name": "Complex Numbers and Quadratic Equations", "slug": "complex-numbers-quadratic-equations"},
            {"name": "Linear Inequalities", "slug": "linear-inequalities"},
            {"name": "Permutations and Combinations", "slug": "permutations-and-combinations"},
            {"name": "Binomial Theorem", "slug": "binomial-theorem"},
            {"name": "Sequences and Series", "slug": "sequences-and-series"},
            {"name": "Straight Lines", "slug": "straight-lines"},
            {"name": "Conic Sections", "slug": "conic-sections"},
            {"name": "Introduction to Three Dimensional Geometry", "slug": "introduction-to-three-dimensional-geometry"},
            {"name": "Limits and Derivatives", "slug": "limits-and-derivatives"},
            {"name": "Statistics", "slug": "statistics"},
            {"name": "Probability", "slug": "probability"},
        ],
        12: [
            {"name": "Relations and Functions", "slug": "relations-and-functions"},
            {"name": "Inverse Trigonometric Functions", "slug": "inverse-trigonometric-functions"},
            {"name": "Matrices", "slug": "matrices"},
            {"name": "Determinants", "slug": "determinants"},
            {"name": "Continuity and Differentiability", "slug": "continuity-and-differentiability"},
            {"name": "Application of Derivatives", "slug": "application-of-derivatives"},
            {"name": "Integrals", "slug": "integrals"},
            {"name": "Application of Integrals", "slug": "application-of-integrals"},
            {"name": "Differential Equations", "slug": "differential-equations"},
            {"name": "Vector Algebra", "slug": "vector-algebra"},
            {"name": "Three Dimensional Geometry", "slug": "three-dimensional-geometry"},
            {"name": "Linear Programming", "slug": "linear-programming"},
            {"name": "Probability", "slug": "probability"},
        ],
    },
    "accounts": {
        11: [
            {"name": "Introduction to Accounting", "slug": "introduction-to-accounting"},
            {"name": "Theory Base of Accounting", "slug": "theory-base-of-accounting"},
            {"name": "Recording of Transactions – I", "slug": "recording-of-transactions-i"},
            {"name": "Recording of Transactions – II", "slug": "recording-of-transactions-ii"},
            {"name": "Bank Reconciliation Statement", "slug": "bank-reconciliation-statement"},
            {"name": "Trial Balance and Rectification of Errors", "slug": "trial-balance-rectification-of-errors"},
            {"name": "Depreciation, Provisions and Reserves", "slug": "depreciation-provisions-and-reserves"},
            {"name": "Bills of Exchange", "slug": "bills-of-exchange"},
            {"name": "Financial Statements – I", "slug": "financial-statements-i"},
            {"name": "Financial Statements – II", "slug": "financial-statements-ii"},
        ],
        12: [
            {"name": "Accounting for Partnership: Basic Concepts", "slug": "accounting-for-partnership-basic-concepts"},
            {"name": "Reconstitution of a Partnership Firm – Admission of a Partner", "slug": "reconstitution-admission-of-partner"},
            {"name": "Reconstitution of a Partnership Firm – Retirement/Death of a Partner", "slug": "reconstitution-retirement-death-of-partner"},
            {"name": "Dissolution of Partnership Firm", "slug": "dissolution-of-partnership-firm"},
            {"name": "Accounting for Share Capital", "slug": "accounting-for-share-capital"},
            {"name": "Issue and Redemption of Debentures", "slug": "issue-and-redemption-of-debentures"},
            {"name": "Financial Statements of a Company", "slug": "financial-statements-of-a-company"},
            {"name": "Analysis of Financial Statements", "slug": "analysis-of-financial-statements"},
            {"name": "Accounting Ratios", "slug": "accounting-ratios"},
            {"name": "Cash Flow Statement", "slug": "cash-flow-statement"},
        ],
    },
    "bst": {
        11: [
            {"name": "Business, Trade and Commerce", "slug": "business-trade-and-commerce"},
            {"name": "Forms of Business Organisation", "slug": "forms-of-business-organisation"},
            {"name": "Private, Public and Global Enterprises", "slug": "private-public-and-global-enterprises"},
            {"name": "Business Services", "slug": "business-services"},
            {"name": "Emerging Modes of Business", "slug": "emerging-modes-of-business"},
            {"name": "Social Responsibilities of Business and Business Ethics", "slug": "social-responsibilities-of-business"},
            {"name": "Formation of a Company", "slug": "formation-of-a-company"},
            {"name": "Sources of Business Finance", "slug": "sources-of-business-finance"},
            {"name": "Small Business and Entrepreneurship", "slug": "small-business-and-entrepreneurship"},
            {"name": "Internal Trade", "slug": "internal-trade"},
            {"name": "International Business", "slug": "international-business"},
        ],
        12: [
            {"name": "Nature and Significance of Management", "slug": "nature-and-significance-of-management"},
            {"name": "Principles of Management", "slug": "principles-of-management"},
            {"name": "Business Environment", "slug": "business-environment"},
            {"name": "Planning", "slug": "planning"},
            {"name": "Organising", "slug": "organising"},
            {"name": "Staffing", "slug": "staffing"},
            {"name": "Directing", "slug": "directing"},
            {"name": "Controlling", "slug": "controlling"},
            {"name": "Financial Management", "slug": "financial-management"},
            {"name": "Financial Markets", "slug": "financial-markets"},
            {"name": "Marketing Management", "slug": "marketing-management"},
            {"name": "Consumer Protection", "slug": "consumer-protection"},
            {"name": "Entrepreneurship Development", "slug": "entrepreneurship-development"},
        ],
    },
    "economics": {
        11: [
            # Book 1: Statistics for Economics
            {"name": "Introduction (Statistics for Economics)", "slug": "introduction-statistics"},
            {"name": "Collection of Data", "slug": "collection-of-data"},
            {"name": "Organisation of Data", "slug": "organisation-of-data"},
            {"name": "Presentation of Data", "slug": "presentation-of-data"},
            {"name": "Measures of Central Tendency", "slug": "measures-of-central-tendency"},
            {"name": "Correlation", "slug": "correlation"},
            {"name": "Index Numbers", "slug": "index-numbers"},
            {"name": "Use of Statistical Tools", "slug": "use-of-statistical-tools"},
            # Book 2: Indian Economic Development
            {"name": "Indian Economy on the Eve of Independence", "slug": "indian-economy-eve-of-independence"},
            {"name": "Indian Economy (1950–1990)", "slug": "indian-economy-1950-1990"},
            {"name": "Liberalisation, Privatisation and Globalisation: An Appraisal", "slug": "liberalisation-privatisation-globalisation"},
            {"name": "Human Capital Formation in India", "slug": "human-capital-formation-in-india"},
            {"name": "Rural Development", "slug": "rural-development"},
            {"name": "Employment: Growth, Informalisation and Other Issues", "slug": "employment-growth-informalisation"},
            {"name": "Environment and Sustainable Development", "slug": "environment-and-sustainable-development"},
            {"name": "Comparative Development Experiences of India and Its Neighbours", "slug": "comparative-development-experiences"},
        ],
        12: [
            # Book 1: Introductory Macroeconomics
            {"name": "National Income and Related Aggregates", "slug": "national-income-related-aggregates"},
            {"name": "Money and Banking", "slug": "money-and-banking"},
            {"name": "Determination of Income and Employment", "slug": "determination-of-income-and-employment"},
            {"name": "Government Budget and the Economy", "slug": "government-budget-and-economy"},
            {"name": "Balance of Payments", "slug": "balance-of-payments"},
            # Book 2: Indian Economic Development
            {"name": "Indian Economy on the Eve of Independence", "slug": "indian-economy-eve-of-independence-12"},
            {"name": "Indian Economy (1950–1990)", "slug": "indian-economy-1950-1990-12"},
            {"name": "Liberalisation, Privatisation and Globalisation: An Appraisal", "slug": "liberalisation-privatisation-globalisation-12"},
            {"name": "Poverty", "slug": "poverty"},
            {"name": "Human Capital Formation in India", "slug": "human-capital-formation-in-india-12"},
            {"name": "Rural Development", "slug": "rural-development-12"},
            {"name": "Employment: Growth, Informalisation and Other Issues", "slug": "employment-growth-informalisation-12"},
            {"name": "Infrastructure", "slug": "infrastructure"},
            {"name": "Environment and Sustainable Development", "slug": "environment-and-sustainable-development-12"},
            {"name": "Comparative Development Experiences of India and its Neighbours", "slug": "comparative-development-experiences-12"},
        ],
    },
}

SUBJECT_DISPLAY = {
    "maths": "Mathematics",
    "accounts": "Accountancy",
    "bst": "Business Studies",
    "economics": "Economics",
}

KEYWORD_GENERATION_PROMPT = """\
Given the NCERT chapter "{chapter_name}" from {subject_name} Class {class_level}, \
list ALL important topics, subtopics, key terms, formulas, theorems, definitions, \
and concepts covered in this chapter. Output as a single dense paragraph of \
keywords and phrases separated by commas. Do NOT include any introductory text, \
just the keywords.\
"""


def _chapter_key(subject_slug: str, class_level: int, chapter_slug: str) -> str:
    """Build a unique key for a chapter: 'economics/12/poverty'."""
    return f"{subject_slug}/{class_level}/{chapter_slug}"


def get_all_chapter_keys() -> list[str]:
    """Return all chapter keys across all subjects and classes."""
    keys = []
    for subject_slug, classes in CHAPTERS.items():
        for class_level, chapters in classes.items():
            for ch in chapters:
                keys.append(_chapter_key(subject_slug, class_level, ch["slug"]))
    return keys


def get_chapter_info(subject_slug: str, class_level: int, chapter_slug: str) -> dict[str, str] | None:
    """Look up chapter info by subject, class, and slug."""
    classes = CHAPTERS.get(subject_slug)
    if not classes:
        return None
    chapters = classes.get(class_level)
    if not chapters:
        return None
    for ch in chapters:
        if ch["slug"] == chapter_slug:
            return ch
    return None


def get_chapters_for_subject(subject_slug: str) -> dict[int, list[dict[str, str]]]:
    """Return {11: [...], 12: [...]} for a subject."""
    return CHAPTERS.get(subject_slug, {})


def _load_cache() -> dict[str, str]:
    """Load cached keyword strings from disk."""
    if CACHE_FILE.exists():
        try:
            with open(CACHE_FILE, "r", encoding="utf-8") as f:
                return json.load(f)
        except (json.JSONDecodeError, OSError):
            pass
    return {}


def _save_cache(cache: dict[str, str]) -> None:
    """Save keyword strings to disk."""
    with open(CACHE_FILE, "w", encoding="utf-8") as f:
        json.dump(cache, f, indent=2, ensure_ascii=False)


def generate_all_keyword_strings(force: bool = False) -> dict[str, str]:
    """Generate AI keyword strings for all chapters.

    Uses cached values when available. Only calls the LLM for chapters
    that don't have a cached string yet (unless force=True).

    Returns a dict mapping chapter_key -> keyword_string.
    """
    from llm import invoke_llm

    cache = {} if force else _load_cache()
    generated_count = 0

    for subject_slug, classes in CHAPTERS.items():
        subject_name = SUBJECT_DISPLAY[subject_slug]
        for class_level, chapters in classes.items():
            for ch in chapters:
                key = _chapter_key(subject_slug, class_level, ch["slug"])
                if key in cache:
                    continue

                # Generate keyword string via LLM
                prompt = KEYWORD_GENERATION_PROMPT.format(
                    chapter_name=ch["name"],
                    subject_name=subject_name,
                    class_level=class_level,
                )
                try:
                    result = invoke_llm(prompt, model=FAST_MODEL, max_tokens=512).strip()
                    cache[key] = result
                    generated_count += 1
                    print(f"  Generated keywords for {key}")
                except Exception as exc:
                    # Fallback: use chapter name as the keyword string
                    cache[key] = f"{ch['name']} {subject_name} Class {class_level} NCERT"
                    print(f"  Fallback keywords for {key}: {exc}")

    _save_cache(cache)
    print(f"Chapter keywords ready: {len(cache)} total, {generated_count} newly generated")
    return cache
