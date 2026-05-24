"""Quick connectivity test for the migrated LLM client."""
import sys
import io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')

from llm import invoke_llm, FAST_MODEL, STRONG_MODEL, get_recent_metrics

print(f"Fast model:   {FAST_MODEL}")
print(f"Strong model: {STRONG_MODEL}")
print()

# Test 1: Fast model
print("=== Test 1: FAST model ===")
r1 = invoke_llm("Reply with exactly one word: hello", model=FAST_MODEL, max_tokens=10)
print(f"Response: {r1[:50]}")
m = get_recent_metrics()
if m:
    print(f"Latency:  {m[-1]['total_ms']:.0f}ms")
    print(f"Tokens/s: {m[-1]['tokens_per_sec']}")
print()

# Test 2: Strong model
print("=== Test 2: STRONG model ===")
r2 = invoke_llm("Reply with exactly one word: hello", model=STRONG_MODEL, max_tokens=10)
print(f"Response: {r2[:50]}")
m2 = get_recent_metrics()
if m2:
    print(f"Latency:  {m2[-1]['total_ms']:.0f}ms")
    print(f"Tokens/s: {m2[-1]['tokens_per_sec']}")
print()

# Test 3: Warm-up function
print("=== Test 3: Warm-up ===")
from llm import warm_up
result = warm_up()
print(f"Status:   {result['status']}")
print(f"Warm-up:  {result['warm_up_ms']:.0f}ms")
print()

# Summary
errors = []
if "LLM Service Error" in r1:
    errors.append("Fast model failed")
if "LLM Service Error" in r2:
    errors.append("Strong model failed")

if errors:
    print(f"FAILURES: {', '.join(errors)}")
else:
    print("ALL TESTS PASSED")
