# llm.py — LLM initialisation + safe invocation with retry
# ─────────────────────────────────────────────────────────
# • create_llm()        — from priority file
# • safe_invoke_llm()   — ★ PULLED FROM SECONDARY FILE ★
#                          (retry + exponential backoff)

import time
from langchain_cerebras import ChatCerebras
from config import CEREBRAS_API_KEY, MODEL_NAME


def create_llm() -> ChatCerebras:
    """
    Instantiate the Cerebras-hosted LLM.

    Uses ChatCerebras from langchain-cerebras.
    ``safe_invoke_llm`` handles extracting the text content
    from the response object.
    """
    if not CEREBRAS_API_KEY:
        raise ValueError(
            "Missing CEREBRAS_API_KEY. Set it in your environment before running CUET-RAG."
        )

    return ChatCerebras(
        model=MODEL_NAME,
        cerebras_api_key=CEREBRAS_API_KEY,
        temperature=0.1,
    )


# ── ★ Feature pulled from secondary file ★ ─────────────

def safe_invoke_llm(prompt_text: str, llm, max_retries: int = 3) -> str:
    """
    Call the LLM with automatic retry and exponential back-off.

    Handles common transient errors (rate-limits, timeouts, 5xx)
    so that multi-step pipelines don't crash mid-way.

    Parameters
    ----------
    prompt_text : str
        The prompt string to send.
    llm : ChatCerebras | Any
        A LangChain-compatible LLM instance.
    max_retries : int
        Maximum number of attempts (default 3 — tuned for interactive
        latency; use a higher value for batch/offline jobs).

    Returns
    -------
    str
        The text content of the LLM response, or ``""`` on
        final failure.
    """
    for attempt in range(1, max_retries + 1):
        try:
            raw = llm.invoke(prompt_text)
            # Handle both ChatCerebras (AIMessage) and string outputs
            import re
            if hasattr(raw, "content"):
                text = raw.content
            elif hasattr(raw, "text"):
                text = raw.text
            else:
                text = str(raw)
            return re.sub(r"<think>.*?</think>", "", text, flags=re.DOTALL).strip()
        except Exception as exc:
            err_name = type(exc).__name__
            if attempt < max_retries:
                wait = 2 * (2 ** (attempt - 1))   # 2 s → 4 s → 8 s
                msg = f"[WARN] {err_name} on attempt {attempt}/{max_retries}. Retrying in {wait}s ..."
                print(msg.encode("ascii", "ignore").decode())
                time.sleep(wait)
            else:
                msg = f"[FAIL] {err_name} after {max_retries} attempts. Returning empty string."
                print(msg.encode("ascii", "ignore").decode())
                return ""
