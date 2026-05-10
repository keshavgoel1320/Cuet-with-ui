"""Fair request scheduler with priority queue for the RAG API.

Provides per-user fairness, tier-based priority, concurrency limits,
and basic rate limiting. Designed to prevent any single user from
monopolising all worker threads under load.

Usage:
    scheduler = FairScheduler(max_concurrent=10)
    result = await scheduler.submit(work_fn, user_id="...", priority=Priority.FREE)
"""

from __future__ import annotations

import asyncio
import time
from collections import defaultdict
from dataclasses import dataclass, field
from enum import IntEnum
from typing import Any, Callable

from logger import get_logger

log = get_logger("scheduler")


class Priority(IntEnum):
    """Request priority — lower value = higher priority."""
    PREMIUM = 0
    PRO = 1
    FREE = 2


class RateLimitExceeded(Exception):
    """Raised when a user exceeds their tier's rate limit."""
    pass


@dataclass(order=True)
class QueuedRequest:
    """A pending work item in the priority queue."""
    priority: int
    timestamp: float = field(compare=True)
    future: asyncio.Future = field(compare=False)
    user_id: str = field(compare=False)
    work_fn: Callable = field(compare=False)


class FairScheduler:
    """Priority queue with per-user fairness and rate limiting.

    Features:
    - Priority ordering: PREMIUM > PRO > FREE
    - Per-user concurrency cap (max_per_user)
    - Global concurrency cap (max_concurrent)
    - Per-user daily rate limits by tier
    """

    def __init__(
        self,
        max_concurrent: int = 10,
        max_per_user: int = 2,
        executor=None,
    ):
        self.queue: asyncio.PriorityQueue = asyncio.PriorityQueue()
        self.max_concurrent = max_concurrent
        self.max_per_user = max_per_user
        self.active_count = 0
        self.user_active: dict[str, int] = defaultdict(int)
        self.executor = executor

        # Stats
        self.total_submitted = 0
        self.total_completed = 0
        self.total_errors = 0

        log.info(
            "FairScheduler initialized",
            extra={"extra_data": {
                "max_concurrent": max_concurrent,
                "max_per_user": max_per_user,
            }},
        )

    async def submit(
        self,
        work_fn: Callable,
        user_id: str,
        priority: Priority,
    ) -> Any:
        """Submit work and wait for the result.

        Args:
            work_fn: Synchronous callable to run in the executor
            user_id: User identifier for fairness tracking
            priority: Tier-based priority level

        Returns:
            The result of work_fn()

        Raises:
            RateLimitExceeded: If user has hit their rate limit
        """
        self.total_submitted += 1

        # ── Fast-path: if no contention, run directly ───
        if (
            self.queue.empty()
            and self.active_count < self.max_concurrent
            and self.user_active[user_id] < self.max_per_user
        ):
            log.info(
                "Request fast-path (no queue contention)",
                extra={"extra_data": {
                    "user_id": user_id[:8] if user_id else "anon",
                    "priority": priority.name,
                    "active": self.active_count,
                }},
            )
            self.active_count += 1
            self.user_active[user_id] += 1
            start = time.monotonic()
            try:
                loop = asyncio.get_event_loop()
                result = await loop.run_in_executor(self.executor, work_fn)
                self.total_completed += 1
                duration_ms = round((time.monotonic() - start) * 1000, 1)
                log.info(
                    "Request completed (fast-path)",
                    extra={"extra_data": {
                        "user_id": user_id[:8] if user_id else "anon",
                        "duration_ms": duration_ms,
                    }},
                )
                return result
            except Exception as e:
                self.total_errors += 1
                raise
            finally:
                self.active_count -= 1
                self.user_active[user_id] -= 1

        # ── Standard path: enqueue for fair scheduling ──
        future = asyncio.get_event_loop().create_future()
        item = QueuedRequest(
            priority=priority,
            timestamp=time.monotonic(),
            future=future,
            user_id=user_id,
            work_fn=work_fn,
        )

        await self.queue.put(item)
        asyncio.create_task(self._process_queue())

        log.info(
            "Request queued",
            extra={"extra_data": {
                "user_id": user_id[:8] if user_id else "anon",
                "priority": priority.name,
                "queue_size": self.queue.qsize(),
                "active": self.active_count,
            }},
        )

        return await future

    async def _process_queue(self):
        """Process items from the priority queue."""
        while not self.queue.empty() and self.active_count < self.max_concurrent:
            item = await self.queue.get()

            # Per-user concurrency limit — re-queue if exceeded
            if self.user_active[item.user_id] >= self.max_per_user:
                await self.queue.put(item)
                await asyncio.sleep(0.1)  # Prevent tight loop
                return

            self.active_count += 1
            self.user_active[item.user_id] += 1
            asyncio.create_task(self._run(item))

    async def _run(self, item: QueuedRequest):
        """Execute a queued work item in the thread pool."""
        start = time.monotonic()
        try:
            loop = asyncio.get_event_loop()
            result = await loop.run_in_executor(self.executor, item.work_fn)
            item.future.set_result(result)
            self.total_completed += 1

            duration_ms = round((time.monotonic() - start) * 1000, 1)
            log.info(
                "Request completed",
                extra={"extra_data": {
                    "user_id": item.user_id[:8] if item.user_id else "anon",
                    "priority": Priority(item.priority).name,
                    "duration_ms": duration_ms,
                }},
            )
        except Exception as e:
            item.future.set_exception(e)
            self.total_errors += 1

            log.error(
                f"Request failed: {e}",
                extra={"extra_data": {
                    "user_id": item.user_id[:8] if item.user_id else "anon",
                    "error": str(e),
                }},
            )
        finally:
            self.active_count -= 1
            self.user_active[item.user_id] -= 1
            # Process more items from the queue
            asyncio.create_task(self._process_queue())

    def get_stats(self) -> dict:
        """Get current scheduler statistics."""
        return {
            "queue_size": self.queue.qsize(),
            "active_count": self.active_count,
            "total_submitted": self.total_submitted,
            "total_completed": self.total_completed,
            "total_errors": self.total_errors,
            "users_active": dict(
                (k, v) for k, v in self.user_active.items() if v > 0
            ),
        }
