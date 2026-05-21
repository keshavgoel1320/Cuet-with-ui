'''stress_test.py – Simple concurrency stress test for the FastAPI RAG endpoint
Run with: python -m stress_test (ensure dependencies: httpx, asyncio)
'''

import asyncio
import time
from typing import List

import httpx

API_URL = "http://127.0.0.1:8001/api/ask"

# Number of total requests and concurrent workers
TOTAL_REQUESTS = 50
CONCURRENCY = 10

# Dummy payload similar to what the frontend sends
PAYLOAD = {
    "query": "Explain the theory of relativity in simple terms.",
    "images": [],
    "image_data": "",
}

# Optional: Provide a bearer token for a premium user if you have one.
# For this test, we'll use anonymous (free) users.
HEADERS = {
    # "Authorization": "Bearer <YOUR_PREMIUM_JWT>"
}

async def make_request(client: httpx.AsyncClient, idx: int) -> float:
    start = time.time()
    try:
        resp = await client.post(API_URL, json=PAYLOAD, headers=HEADERS, timeout=30.0)
        resp.raise_for_status()
    except Exception as e:
        print(f"[Request {idx}] Error: {e}")
    finally:
        return time.time() - start

async def worker(task_ids: List[int]):
    async with httpx.AsyncClient() as client:
        results = []
        for idx in task_ids:
            dur = await make_request(client, idx)
            results.append(dur)
        return results

async def main():
    # Split request IDs into chunks for each worker
    chunks = [list(range(i, TOTAL_REQUESTS, CONCURRENCY)) for i in range(CONCURRENCY)]
    tasks = [worker(chunk) for chunk in chunks]
    all_results = await asyncio.gather(*tasks)
    flat = [d for sublist in all_results for d in sublist]
    print("=== Stress Test Summary ===")
    print(f"Total requests: {len(flat)}")
    print(f"Average latency: {sum(flat)/len(flat):.2f}s")
    print(f"Max latency: {max(flat):.2f}s")
    print(f"Min latency: {min(flat):.2f}s")

if __name__ == "__main__":
    asyncio.run(main())
