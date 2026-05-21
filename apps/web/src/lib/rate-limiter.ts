/* ═══════════════════════════════════════════════════════
   In-Memory Rate Limiter — Token Bucket + Exponential Backoff
   
   Designed for VPS/persistent Node.js processes.
   NOT suitable for serverless (Vercel) where each
   invocation is a fresh process.
   
   Features:
   - Per-key token bucket (IP or user ID)
   - Exponential backoff on repeated violations
   - Auto-cleanup of stale entries every 5 minutes
   - Thread-safe within Node.js single-threaded model
   ═══════════════════════════════════════════════════════ */

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterMs: number;
  violations: number;
}

interface RateBucket {
  tokens: number;
  lastRefill: number;     // epoch ms
  violations: number;     // consecutive violation count
  blockedUntil: number;   // epoch ms — 0 = not blocked
  lastActivity: number;   // epoch ms — for cleanup
}

interface RateLimiterOptions {
  maxRequests: number;     // tokens per window
  windowMs: number;        // refill window in ms
  backoffBaseMs: number;   // initial backoff delay
  maxBackoffMs: number;    // maximum backoff cap
  violationResetMs: number; // reset violations after inactivity
}

class RateLimiter {
  private buckets = new Map<string, RateBucket>();
  private opts: RateLimiterOptions;
  private cleanupTimer: ReturnType<typeof setInterval> | null = null;

  constructor(opts: RateLimiterOptions) {
    this.opts = opts;
    // Auto-cleanup every 5 minutes
    this.cleanupTimer = setInterval(() => this.cleanup(), 5 * 60 * 1000);
    // Prevent timer from keeping Node.js alive
    if (this.cleanupTimer && typeof this.cleanupTimer === 'object' && 'unref' in this.cleanupTimer) {
      this.cleanupTimer.unref();
    }
  }

  /**
   * Check if a request for this key is allowed.
   * Does NOT consume a token — call consume() separately after allowing.
   */
  check(key: string): RateLimitResult {
    const now = Date.now();
    let bucket = this.buckets.get(key);

    if (!bucket) {
      bucket = {
        tokens: this.opts.maxRequests,
        lastRefill: now,
        violations: 0,
        blockedUntil: 0,
        lastActivity: now,
      };
      this.buckets.set(key, bucket);
    }

    bucket.lastActivity = now;

    // Reset violations after extended inactivity
    if (now - bucket.lastRefill > this.opts.violationResetMs) {
      bucket.violations = 0;
      bucket.blockedUntil = 0;
    }

    // Check if currently in exponential backoff block
    if (bucket.blockedUntil > now) {
      return {
        allowed: false,
        remaining: 0,
        retryAfterMs: bucket.blockedUntil - now,
        violations: bucket.violations,
      };
    }

    // Refill tokens based on elapsed time
    const elapsed = now - bucket.lastRefill;
    const refillRate = this.opts.maxRequests / this.opts.windowMs; // tokens per ms
    const newTokens = elapsed * refillRate;
    bucket.tokens = Math.min(this.opts.maxRequests, bucket.tokens + newTokens);
    bucket.lastRefill = now;

    // Check if tokens available
    if (bucket.tokens < 1) {
      // Violation! Increment and calculate backoff
      bucket.violations++;

      if (bucket.violations >= 2) {
        // Exponential backoff: baseMs × 2^(violations - 2)
        const backoffMs = Math.min(
          this.opts.backoffBaseMs * Math.pow(2, bucket.violations - 2),
          this.opts.maxBackoffMs
        );
        bucket.blockedUntil = now + backoffMs;

        return {
          allowed: false,
          remaining: 0,
          retryAfterMs: backoffMs,
          violations: bucket.violations,
        };
      }

      // First violation — just rate limited, no extra penalty
      const timeUntilToken = (1 - bucket.tokens) / refillRate;
      return {
        allowed: false,
        remaining: 0,
        retryAfterMs: Math.ceil(timeUntilToken),
        violations: bucket.violations,
      };
    }

    return {
      allowed: true,
      remaining: Math.floor(bucket.tokens),
      retryAfterMs: 0,
      violations: bucket.violations,
    };
  }

  /** Consume one token after allowing a request */
  consume(key: string): void {
    const bucket = this.buckets.get(key);
    if (bucket) {
      bucket.tokens = Math.max(0, bucket.tokens - 1);
    }
  }

  /** Remove stale entries to prevent memory leaks */
  private cleanup(): void {
    const now = Date.now();
    const maxAge = this.opts.violationResetMs * 2; // 2 hours
    const maxEntries = 50_000;

    // Remove old entries
    for (const [key, bucket] of this.buckets) {
      if (now - bucket.lastActivity > maxAge) {
        this.buckets.delete(key);
      }
    }

    // Safety cap: if still too many, remove oldest
    if (this.buckets.size > maxEntries) {
      const entries = [...this.buckets.entries()]
        .sort((a, b) => a[1].lastActivity - b[1].lastActivity);
      const toRemove = entries.slice(0, this.buckets.size - maxEntries);
      for (const [key] of toRemove) {
        this.buckets.delete(key);
      }
    }
  }

  /** Get current bucket stats (for debugging/logging) */
  getStats(): { totalKeys: number; blockedKeys: number } {
    const now = Date.now();
    let blockedKeys = 0;
    for (const bucket of this.buckets.values()) {
      if (bucket.blockedUntil > now) blockedKeys++;
    }
    return { totalKeys: this.buckets.size, blockedKeys };
  }
}

/* ── Pre-configured instances ─────────────────────────── */

const ONE_MINUTE = 60_000;
const THIRTY_SECONDS = 30_000;
const ONE_HOUR = 3_600_000;

/**
 * RAG API rate limiter — main protection for the AI endpoint.
 * 
 * Usage: 
 *   check(`ip:${ip}`) for IP-level limiting
 *   check(`user:${userId}`) for user-level limiting
 * 
 * Limits are checked against the key, so you can use different
 * thresholds by using different limiters for FREE vs PRO.
 */
export const freeIpLimiter = new RateLimiter({
  maxRequests: 20,           // 20 req/min for FREE IPs
  windowMs: ONE_MINUTE,
  backoffBaseMs: THIRTY_SECONDS,
  maxBackoffMs: ONE_HOUR,
  violationResetMs: ONE_HOUR,
});

export const proIpLimiter = new RateLimiter({
  maxRequests: 100,          // 100 req/min for PRO IPs
  windowMs: ONE_MINUTE,
  backoffBaseMs: THIRTY_SECONDS,
  maxBackoffMs: ONE_HOUR,
  violationResetMs: ONE_HOUR,
});

export const freeUserLimiter = new RateLimiter({
  maxRequests: 15,           // 15 req/min per FREE user
  windowMs: ONE_MINUTE,
  backoffBaseMs: THIRTY_SECONDS,
  maxBackoffMs: ONE_HOUR,
  violationResetMs: ONE_HOUR,
});

export const proUserLimiter = new RateLimiter({
  maxRequests: 60,           // 60 req/min per PRO user
  windowMs: ONE_MINUTE,
  backoffBaseMs: THIRTY_SECONDS,
  maxBackoffMs: ONE_HOUR,
  violationResetMs: ONE_HOUR,
});

/**
 * Generic strict limiter for unauthenticated/anonymous requests.
 * Very aggressive — 5 req/min.
 */
export const anonLimiter = new RateLimiter({
  maxRequests: 5,
  windowMs: ONE_MINUTE,
  backoffBaseMs: ONE_MINUTE,
  maxBackoffMs: ONE_HOUR,
  violationResetMs: ONE_HOUR,
});
