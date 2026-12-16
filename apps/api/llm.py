# llm.py — Provider-agnostic LLM client with latency tracking
# ─────────────────────────────────────────────────────────────
# • Warm singleton OpenAI client (connection-pooled via httpx)
# • invoke_llm()  — unified call with retry, latency tracking
# • Provider switching via LLM_PROVIDER env var
# • Optimised for production low-latency inference
#
# Supports: SambaNova | Groq | any OpenAI-compatible endpoint

from __future__ import annotations

import random
import re
import time
from typing import TYPE_CHECKING

import asyncio
import httpx
from openai import OpenAI, AsyncOpenAI

from config import (
    FALLBACK_API_KEY,
    FALLBACK_BASE_URL,
    FALLBACK_MODEL,
    FALLBACK_PROVIDER,
    FAST_MODEL,
    LLM_API_KEY,
    LLM_BASE_URL,
    LLM_PROVIDER,
    STRONG_MODEL,
)

if TYPE_CHECKING:
    pass

# Re-export for consumer modules
__all__ = [
    "invoke_llm",
    "invoke_llm_stream",
    "get_client",
    "get_async_client",
    "FAST_MODEL",
    "STRONG_MODEL",
    "warm_up",
]


# ── Warm singleton client ───────────────────────────────
# One client instance for the entire process lifetime.
# httpx transport reuses TCP connections (keep-alive) across calls.
_client: OpenAI | None = None


def get_client() -> OpenAI:
    """Return the shared, connection-pooled OpenAI client.

    Lazily initialised on first call; reused thereafter.
    The httpx transport is configured for production:
      - 20 keep-alive connections (avoids TLS handshake per request)
      - connect timeout 5s / read timeout 90s
      - HTTP/2 disabled (more stable with most providers)
    """
    global _client
    if _client is not None:
        return _client

    if not LLM_API_KEY:
        raise ValueError(
            f"Missing API key for provider '{LLM_PROVIDER}'. "
            f"Set LLM_API_KEY or the provider-specific env var in .env"
        )

    _client = OpenAI(
        api_key=LLM_API_KEY,
        base_url=LLM_BASE_URL,
        timeout=httpx.Timeout(
            connect=5.0,    # 5s to establish connection
            read=120.0,     # 120s for generation (fail fast)
            write=10.0,     # 10s to send request
            pool=5.0,       # 5s waiting for a connection from pool
        ),
        max_retries=0,  # we handle retries ourselves with jitter
    )
    return _client


_async_client: AsyncOpenAI | None = None

def get_async_client() -> AsyncOpenAI:
    global _async_client
    if _async_client is not None:
        return _async_client

    if not LLM_API_KEY:
        raise ValueError(
            f"Missing API key for provider '{LLM_PROVIDER}'. "
            f"Set LLM_API_KEY or the provider-specific env var in .env"
        )

    _async_client = AsyncOpenAI(
        api_key=LLM_API_KEY,
        base_url=LLM_BASE_URL,
        timeout=httpx.Timeout(connect=5.0, read=120.0, write=10.0, pool=5.0),
        max_retries=0,
    )
    return _async_client


# Fallback (Groq) clients, used only when the primary provider fails.
_TIMEOUT = httpx.Timeout(connect=5.0, read=120.0, write=10.0, pool=5.0)
_fallback_client: OpenAI | None = None
_fallback_async_client: AsyncOpenAI | None = None


def get_fallback_client() -> OpenAI:
    global _fallback_client
    if _fallback_client is None:
        _fallback_client = OpenAI(api_key=FALLBACK_API_KEY, base_url=FALLBACK_BASE_URL,
                                  timeout=_TIMEOUT, max_retries=0)
    return _fallback_client


def get_fallback_async_client() -> AsyncOpenAI:
    global _fallback_async_client
    if _fallback_async_client is None:
        _fallback_async_client = AsyncOpenAI(api_key=FALLBACK_API_KEY, base_url=FALLBACK_BASE_URL,
                                             timeout=_TIMEOUT, max_retries=0)
    return _fallback_async_client


# Errors that retrying the same provider can't fix (bad key, no credits,
# unknown model): skip straight to the fallback.
_NON_RETRYABLE = {400, 401, 402, 403, 404}

_ERROR_TEXT = (
    "**LLM Service Error:** The AI provider rejected the request "
    "after multiple attempts (Rate Limit or Server Error). "
    "Please wait a moment and try again."
)


# ── Latency tracking ────────────────────────────────────

class _CallMetrics:
    """Lightweight per-call latency metrics."""
    __slots__ = ("model", "ttft", "total_ms", "output_tokens", "input_tokens", "tokens_per_sec")

    def __init__(self):
        self.model: str = ""
        self.ttft: float = 0.0
        self.total_ms: float = 0.0
        self.output_tokens: int = 0
        self.input_tokens: int = 0
        self.tokens_per_sec: float = 0.0

    def as_dict(self) -> dict:
        return {
            "model": self.model,
            "ttft_ms": round(self.ttft, 1),
            "total_ms": round(self.total_ms, 1),
            "output_tokens": self.output_tokens,
            "input_tokens": self.input_tokens,
            "tokens_per_sec": round(self.tokens_per_sec, 1),
        }


# Rolling window of recent call metrics (for benchmarking / debugging)
_recent_metrics: list[dict] = []
_METRICS_WINDOW = 100


def get_recent_metrics() -> list[dict]:
    """Return the last N call metrics for latency debugging."""
    return list(_recent_metrics)


def _record_metrics(m: _CallMetrics) -> None:
    _recent_metrics.append(m.as_dict())
    if len(_recent_metrics) > _METRICS_WINDOW:
        _recent_metrics.pop(0)


# ── Core invocation ─────────────────────────────────────

def invoke_llm(
    prompt: str,
    *,
    model: str = "",
    temperature: float = 0.5,
    max_tokens: int = 1024,
    max_retries: int = 3,
    system_prompt: str | None = None,
) -> str:
    """Call the LLM and return the text response.

    This is the ONLY function consumer code should use.
    Handles:
      - Retry with exponential backoff + jitter
      - Latency tracking (TTFT, tokens/sec)
      - <think> tag stripping
      - Error recovery

    Parameters
    ----------
    prompt : str
        The user/task prompt.
    model : str
        Model ID. Defaults to FAST_MODEL if empty.
    temperature : float
        Sampling temperature (0.0-2.0).
    max_tokens : int
        Maximum output tokens. Use 256 for routing, 1024+ for answers.
    max_retries : int
        Number of retry attempts.
    system_prompt : str | None
        Optional system message prepended to the conversation.
    """
    if not model:
        model = FAST_MODEL

    messages: list[dict] = []
    if system_prompt:
        messages.append({"role": "system", "content": system_prompt})
    messages.append({"role": "user", "content": prompt})

    text = _call_with_retries(get_client(), model, messages, temperature, max_tokens, max_retries)
    if text is None and FALLBACK_API_KEY:
        print(f"[LLM] {LLM_PROVIDER} failed; falling back to {FALLBACK_PROVIDER}/{FALLBACK_MODEL}")
        text = _call_with_retries(get_fallback_client(), FALLBACK_MODEL, messages,
                                  temperature, max_tokens, max_retries=2)
    return text if text is not None else _ERROR_TEXT


def _call_with_retries(
    client: OpenAI,
    model: str,
    messages: list[dict],
    temperature: float,
    max_tokens: int,
    max_retries: int,
) -> str | None:
    """One provider, with retries. Returns None if every attempt failed."""
    metrics = _CallMetrics()
    metrics.model = model

    for attempt in range(1, max_retries + 1):
        t0 = time.perf_counter()
        try:
            response = client.chat.completions.create(
                model=model,
                messages=messages,
                temperature=temperature,
                max_tokens=max_tokens,
            )

            elapsed_ms = (time.perf_counter() - t0) * 1000
            metrics.total_ms = elapsed_ms

            # Extract text
            text = response.choices[0].message.content or ""

            # Token counts from response
            usage = response.usage
            if usage:
                metrics.output_tokens = usage.completion_tokens or 0
                metrics.input_tokens = usage.prompt_tokens or 0
                if elapsed_ms > 0 and metrics.output_tokens > 0:
                    metrics.tokens_per_sec = (metrics.output_tokens / elapsed_ms) * 1000

            _record_metrics(metrics)

            # Strip <think>...</think> tags (some models emit them)
            text = re.sub(r"<think>.*?</think>", "", text, flags=re.DOTALL).strip()
            return text

        except Exception as exc:
            err_name = type(exc).__name__
            elapsed_ms = (time.perf_counter() - t0) * 1000

            retryable = getattr(exc, "status_code", None) not in _NON_RETRYABLE
            if retryable and attempt < max_retries:
                # Exponential backoff with jitter: 2s, 4s, 8s + random 0-1s
                base_wait = 2 * (2 ** (attempt - 1))
                jitter = random.uniform(0, 1.0)
                wait = base_wait + jitter
                print(
                    f"[LLM] {err_name} on attempt {attempt}/{max_retries} "
                    f"({elapsed_ms:.0f}ms, model={model}): {exc}. Retrying in {wait:.1f}s ..."
                )
                time.sleep(wait)
            else:
                print(
                    f"[LLM] {err_name} after {attempt} attempt(s) "
                    f"({elapsed_ms:.0f}ms, model={model}): {exc}. Giving up."
                )
                metrics.total_ms = elapsed_ms
                _record_metrics(metrics)
                return None

    return None


async def invoke_llm_stream(
    prompt: str,
    *,
    model: str = "",
    temperature: float = 0.5,
    max_tokens: int = 2048,
    system_prompt: str | None = None,
):
    """Call the LLM and yield tokens asynchronously as they are generated."""
    if not model:
        model = STRONG_MODEL

    messages: list[dict] = []
    if system_prompt:
        messages.append({"role": "system", "content": system_prompt})
    messages.append({"role": "user", "content": prompt})

    attempts = [(get_async_client(), model, LLM_PROVIDER)]
    if FALLBACK_API_KEY:
        attempts.append((get_fallback_async_client(), FALLBACK_MODEL, FALLBACK_PROVIDER))

    for i, (client, attempt_model, provider) in enumerate(attempts):
        sent_any = False
        try:
            response = await client.chat.completions.create(
                model=attempt_model,
                messages=messages,
                temperature=temperature,
                max_tokens=max_tokens,
                stream=True
            )

            async for chunk in response:
                if chunk.choices and chunk.choices[0].delta.content:
                    sent_any = True
                    yield chunk.choices[0].delta.content
            return

        except asyncio.CancelledError:
            print("[LLM] Stream cancelled by client disconnection.")
            raise
        except Exception as exc:
            err_name = type(exc).__name__
            print(f"[LLM] Stream error ({provider}/{attempt_model}): {err_name} - {exc}")
            # Fall back only if nothing reached the user yet; a half-written
            # answer can't be restarted on another model.
            if not sent_any and i + 1 < len(attempts):
                print(f"[LLM] Falling back to {FALLBACK_PROVIDER}/{FALLBACK_MODEL}")
                continue
            yield f"\\n\\n**Error:** The AI service encountered an issue ({err_name})."
            return



# ── Warm-up ─────────────────────────────────────────────

def warm_up() -> dict:
    """Send a tiny request to warm up the connection + model.

    Call this at server startup to eliminate cold-start latency
    on the first real user request. Returns latency metrics.
    """
    t0 = time.perf_counter()
    try:
        text = invoke_llm(
            "Hi",
            model=FAST_MODEL,
            max_tokens=4,
            temperature=0.0,
            max_retries=1,
        )
        elapsed = (time.perf_counter() - t0) * 1000
        return {
            "status": "ok",
            "warm_up_ms": round(elapsed, 1),
            "response": text[:50],
            "provider": LLM_PROVIDER,
            "fast_model": FAST_MODEL,
            "strong_model": STRONG_MODEL,
        }
    except Exception as exc:
        elapsed = (time.perf_counter() - t0) * 1000
        return {
            "status": "error",
            "warm_up_ms": round(elapsed, 1),
            "error": str(exc),
            "provider": LLM_PROVIDER,
        }


# ── Legacy compatibility shims ──────────────────────────
# These exist so old imports don't break during migration.
# They will be removed in a future cleanup.

def create_llm():
    """DEPRECATED — use invoke_llm() directly."""
    return get_client()


def create_router_llm():
    """DEPRECATED — use invoke_llm(model=FAST_MODEL) directly."""
    return get_client()


def safe_invoke_llm(prompt_text: str, llm=None, max_retries: int = 3) -> str:
    """DEPRECATED — use invoke_llm() directly.

    This shim exists for backward compatibility with code that still
    passes an llm instance. The llm parameter is ignored.
    """
    return invoke_llm(prompt_text, model=STRONG_MODEL, max_retries=max_retries)
