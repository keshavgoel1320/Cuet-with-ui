# benchmarks.py — Latency benchmarking for the LLM provider
# ──────────────────────────────────────────────────────────
# Measures: TTFT, total latency, tokens/sec, streaming start delay
# Run standalone: python benchmarks.py
# Or call from API: POST /api/benchmark

from __future__ import annotations

import statistics
import time

from config import FAST_MODEL, LLM_PROVIDER, STRONG_MODEL
from llm import get_client, get_recent_metrics, invoke_llm


# ── Test prompts ────────────────────────────────────────

FAST_MODEL_PROMPTS = [
    "Classify: 'What is GDP?' → definition, numerical, or general?",
    "Is this a follow-up question? 'explain step 2' → ANSWER or SEARCH?",
    "Extract a retrieval query from: 'comparative statement of profit and loss'",
    "Rewrite for textbook search: 'What are Fayol principles?'",
    "One word: Is 2+2=5 correct? yes/no",
]

STRONG_MODEL_PROMPTS = [
    "Explain the concept of elasticity of demand in economics in 3 sentences.",
    "Write a journal entry for issuing 1000 shares at ₹12 each (face value ₹10).",
    "Find the inverse of matrix A = [[2, 3], [1, 4]]. Show all steps.",
]


# ── Benchmark runner ────────────────────────────────────

def benchmark_model(
    model: str,
    prompts: list[str],
    max_tokens: int = 256,
) -> dict:
    """Run benchmark prompts against a model and collect latency metrics."""
    latencies: list[float] = []
    tps_values: list[float] = []
    results: list[dict] = []

    for i, prompt in enumerate(prompts, 1):
        t0 = time.perf_counter()
        response = invoke_llm(
            prompt,
            model=model,
            max_tokens=max_tokens,
            temperature=0.0,
            max_retries=1,
        )
        elapsed_ms = (time.perf_counter() - t0) * 1000
        latencies.append(elapsed_ms)

        # Get the metrics from the most recent call
        recent = get_recent_metrics()
        last_metric = recent[-1] if recent else {}

        tps = last_metric.get("tokens_per_sec", 0)
        if tps > 0:
            tps_values.append(tps)

        result = {
            "prompt_index": i,
            "prompt": prompt[:60] + "..." if len(prompt) > 60 else prompt,
            "response_preview": response[:80] + "..." if len(response) > 80 else response,
            "latency_ms": round(elapsed_ms, 1),
            "output_tokens": last_metric.get("output_tokens", 0),
            "input_tokens": last_metric.get("input_tokens", 0),
            "tokens_per_sec": round(tps, 1),
        }
        results.append(result)

    # Aggregate stats
    summary = {
        "model": model,
        "num_prompts": len(prompts),
        "latency_p50_ms": round(statistics.median(latencies), 1) if latencies else 0,
        "latency_p95_ms": round(
            sorted(latencies)[int(len(latencies) * 0.95)] if len(latencies) >= 2 else (latencies[0] if latencies else 0),
            1,
        ),
        "latency_avg_ms": round(statistics.mean(latencies), 1) if latencies else 0,
        "latency_min_ms": round(min(latencies), 1) if latencies else 0,
        "latency_max_ms": round(max(latencies), 1) if latencies else 0,
        "avg_tokens_per_sec": round(statistics.mean(tps_values), 1) if tps_values else 0,
        "results": results,
    }
    return summary


def run_full_benchmark() -> dict:
    """Run the complete benchmark suite: fast model + strong model."""
    print(f"\n{'='*60}")
    print(f"  LLM Benchmark — Provider: {LLM_PROVIDER}")
    print(f"  Fast model:   {FAST_MODEL}")
    print(f"  Strong model: {STRONG_MODEL}")
    print(f"{'='*60}\n")

    # Fast model benchmark
    print(f"[1/2] Benchmarking FAST model: {FAST_MODEL}")
    print(f"      Running {len(FAST_MODEL_PROMPTS)} prompts...")
    fast_results = benchmark_model(FAST_MODEL, FAST_MODEL_PROMPTS, max_tokens=128)
    print(f"      → avg={fast_results['latency_avg_ms']}ms, "
          f"p50={fast_results['latency_p50_ms']}ms, "
          f"tokens/s={fast_results['avg_tokens_per_sec']}")

    # Strong model benchmark
    print(f"\n[2/2] Benchmarking STRONG model: {STRONG_MODEL}")
    print(f"      Running {len(STRONG_MODEL_PROMPTS)} prompts...")
    strong_results = benchmark_model(STRONG_MODEL, STRONG_MODEL_PROMPTS, max_tokens=512)
    print(f"      → avg={strong_results['latency_avg_ms']}ms, "
          f"p50={strong_results['latency_p50_ms']}ms, "
          f"tokens/s={strong_results['avg_tokens_per_sec']}")

    report = {
        "provider": LLM_PROVIDER,
        "fast_model": fast_results,
        "strong_model": strong_results,
    }

    # Pretty print summary
    print(f"\n{'='*60}")
    print("  BENCHMARK SUMMARY")
    print(f"{'='*60}")
    print(f"  Provider:     {LLM_PROVIDER}")
    print(f"")
    print(f"  FAST ({FAST_MODEL}):")
    print(f"    Avg latency:  {fast_results['latency_avg_ms']}ms")
    print(f"    P50 latency:  {fast_results['latency_p50_ms']}ms")
    print(f"    P95 latency:  {fast_results['latency_p95_ms']}ms")
    print(f"    Min / Max:    {fast_results['latency_min_ms']}ms / {fast_results['latency_max_ms']}ms")
    print(f"    Tokens/sec:   {fast_results['avg_tokens_per_sec']}")
    print(f"")
    print(f"  STRONG ({STRONG_MODEL}):")
    print(f"    Avg latency:  {strong_results['latency_avg_ms']}ms")
    print(f"    P50 latency:  {strong_results['latency_p50_ms']}ms")
    print(f"    P95 latency:  {strong_results['latency_p95_ms']}ms")
    print(f"    Min / Max:    {strong_results['latency_min_ms']}ms / {strong_results['latency_max_ms']}ms")
    print(f"    Tokens/sec:   {strong_results['avg_tokens_per_sec']}")
    print(f"{'='*60}\n")

    return report


# ── CLI entry point ─────────────────────────────────────

if __name__ == "__main__":
    import json
    report = run_full_benchmark()
    # Save report to file
    with open("benchmark_report.json", "w") as f:
        json.dump(report, f, indent=2)
    print("Report saved to benchmark_report.json")
