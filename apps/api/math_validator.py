"""Math validation layer for detecting and correcting matrix operation errors."""

import re
from typing import Optional
from llm import safe_invoke_llm, create_llm, create_router_llm

VALIDATOR_PROMPT = """
You are a Strict Mathematics Verification Engine.
The previous AI attempted to answer a matrix math question but made a fundamental operational error.
Your task is to fix the Generated Answer based on the Error Detected.

Error Detected: {error_reason}

Rules for the rewrite:
1. Addition/Subtraction: MUST be strictly element-wise. DO NOT use row-column multiplication logic!
2. Multiplication: MUST use row-column dot products.
3. Never omit multiplication signs. Always use \\times.
4. Always use $$ \\begin{{bmatrix}} ... \\end{{bmatrix}} $$ for matrices.

Original Question:
{question}

Flawed Generated Answer:
{answer}

Rewrite the ENTIRE answer from scratch, ensuring the matrix operations are 100% mathematically correct and the error is completely eliminated.
"""

LATEX_FORMATTER_PROMPT = """
You are a LaTeX Typesetting Engine.
Your task is to take the following mathematical reasoning and convert all plaintext pseudo-math into perfectly formatted, professional LaTeX.

Formatting Rules:
1. NORMALIZE EXPONENTS: Convert `x^(n+1)` to `x^{{n+1}}`. ALWAYS use curly braces for multi-character exponents.
2. CONVERT FRACTIONS: Convert inline division like `(a+b)/(c+d)` to `\\frac{{a+b}}{{c+d}}`.
3. NORMALIZE INTEGRALS: Convert `∫f(x) dx` into `\\int f(x)\\,dx`. Preserve limits and spacing.
4. DISPLAY MATH: Wrap all important derivations, block equations, and matrices in `\\[` and `\\]` or `$$` and `$$`. Do NOT leave them as plain paragraphs.
5. STANDARDIZE: Convert all ASCII math into proper LaTeX. Never leave things like `3(x^(2+1))/(2+1)` as plain text.

Original Content:
{answer}

Output ONLY the completely reformatted text with perfect LaTeX. Do not change the mathematical reasoning or numbers, only the typesetting.
"""

def detect_operation(question: str) -> str:
    """Detect the requested matrix operation."""
    q_lower = question.lower()
    if re.search(r'\b(add|addition|\+)\b', q_lower):
        return "addition"
    if re.search(r'\b(subtract|subtraction|-)\b', q_lower):
        return "subtraction"
    if re.search(r'\b(multiply|multiplication|product|times)\b', q_lower):
        return "multiplication"
    if re.search(r'\b(transpose)\b', q_lower):
        return "transpose"
    if re.search(r'\b(determinant)\b', q_lower):
        return "determinant"
    if re.search(r'\b(inverse)\b', q_lower):
        return "inverse"
    return "unknown"


def detect_contradictions(operation: str, answer: str) -> Optional[str]:
    """
    Symbolic validation layer. 
    Detects if the reasoning template contradicts the requested operation.
    """
    # Find all matrix blocks in the answer
    matrix_blocks = re.findall(r'\\begin{bmatrix}(.*?)\\end{bmatrix}', answer, flags=re.DOTALL)
    
    if operation in ("addition", "subtraction"):
        for block in matrix_blocks:
            # If we see multiplication symbols inside a matrix during an addition/subtraction problem,
            # it's highly likely the model accidentally applied dot-product row-column logic!
            if re.search(r'(\\times|\*|×)', block):
                return "Contradiction: Found multiplication operations (\\times, ×, *) inside a matrix derivation for an addition/subtraction problem. Matrix addition/subtraction must be purely element-wise."
            
            # Check for explicit row-column reasoning text
            if "row" in answer.lower() and "column" in answer.lower() and "multiply" in answer.lower():
                return "Contradiction: Found row-column multiplication reasoning text for an addition/subtraction problem."
                
    elif operation == "multiplication":
        # Check if the model forgot to use \times or + inside the dot product derivation
        for block in matrix_blocks:
            # A valid dot product matrix usually has multiple terms added together: a*b + c*d
            # If we don't see any plus signs in a multi-element matrix derivation, it might just be element-wise
            pass

    return None


def detect_bad_latex(answer: str) -> bool:
    """Detect if the answer contains plaintext pseudo-math that needs formatting."""
    # Check for un-braced exponents with parentheses: x^(n+1)
    if re.search(r'\^\(.*?\)', answer):
        return True
    # Check for inline fractions with parentheses: (a+b)/(c+d)
    if re.search(r'\).*?/\(', answer) or re.search(r'\]/\[', answer):
        return True
    # Check for raw integral symbols not in LaTeX form
    if '∫' in answer:
        return True
    return False


def validate_and_correct_math(question: str, answer: str) -> str:
    """
    Post-generation validator that symbolically checks the answer for operational
    contradictions, and uses the LLM to rewrite it if a contradiction is found.
    Also normalizes any plaintext math into proper LaTeX.
    """
    # 1. Check for Operational Contradictions (Matrices)
    if "\\begin{bmatrix}" in answer or "matrix" in question.lower():
        operation = detect_operation(question)
        if operation != "unknown":
            error_reason = detect_contradictions(operation, answer)
            if error_reason:
                print(f"[MATH VALIDATOR] Caught error: {error_reason}")
                llm = create_llm()
                prompt = VALIDATOR_PROMPT.format(
                    error_reason=error_reason,
                    question=question,
                    answer=answer
                )
                corrected = safe_invoke_llm(prompt, llm, max_retries=2).strip()
                if corrected:
                    answer = corrected

    # 2. Check for Plaintext Pseudo-Math / LaTeX Normalization
    if detect_bad_latex(answer):
        print("[MATH VALIDATOR] Formatting plaintext math into LaTeX...")
        llm = create_llm()
        prompt = LATEX_FORMATTER_PROMPT.format(answer=answer)
        formatted = safe_invoke_llm(prompt, llm, max_retries=2).strip()
        if formatted:
            answer = formatted
            
    return answer


