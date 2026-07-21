/* ═══════════════════════════════════════════════════════
   Next.js API Route — Authenticated proxy to Python RAG
   POST /api/rag  →  Python FastAPI :8001/api/ask

   Protection layers (in order):
   1. IP burst rate limit (in-memory)
   2. Auth check (JWT — no DB)
   3. Per-user rate limit (in-memory)
   4. Daily tier limit (in-memory cache — DB on miss)
   5. Multi-account abuse detection (background, cached)
   6. Forward to Python RAG
   7. Log usage (fire-and-forget)
   ═══════════════════════════════════════════════════════ */

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { isNewDayIST, getISTDateKey, getISTMidnight } from '@/lib/ist-date';
import {
  getCachedNonRagMembership,
  bumpCacheQueryCount,
  resetCacheForUser,
} from '@/lib/non-rag-membership-cache';
import {
  freeIpLimiter, proIpLimiter,
  freeUserLimiter, proUserLimiter,
  anonLimiter,
} from '@/lib/rate-limiter';
import { logger } from '@/lib/logger';

const RAG_API_URL = process.env.RAG_API_URL || 'http://127.0.0.1:8001';

// Allow up to 120 seconds for RAG processing (OCR + multi-iteration)
export const maxDuration = 120;

/** Daily question limits per tier for Non-RAG */
const DAILY_LIMITS = {
  FREE: 20,
  PRO: 100,
} as const;

/** Multi-account abuse thresholds */
const MULTI_ACCOUNT_WARN = 3;
const MULTI_ACCOUNT_BLOCK = 5;

/* ── In-memory caches ─────────────────────────────────
   Eliminates blocking DB round-trips to remote Supabase.
   DB is in ap-northeast-1 — each query = 200-800ms overhead
   due to BEGIN/DEALLOCATE/SELECT/COMMIT round-trips.       */

// Cache implementation moved to @/lib/non-rag-membership-cache

// Abuse check cache — checked in background, never blocks requests
interface AbuseCheckResult {
  accountCount: number;
  checkedAt: number;
}

const abuseCache = new Map<string, AbuseCheckResult>();
const ABUSE_CACHE_TTL = 2 * 60 * 1000; // 2 minutes

/** Run abuse check in background (fire-and-forget, cached) */
function backgroundAbuseCheck(clientIP: string, userId: string): AbuseCheckResult {
  const cacheKey = `${clientIP}`;
  const cached = abuseCache.get(cacheKey);
  const now = Date.now();

  if (cached && (now - cached.checkedAt) < ABUSE_CACHE_TTL) {
    return cached;
  }

  // Schedule background DB check — doesn't block the request
  const dateKeyIST = getISTDateKey();
  prisma.usageLog.groupBy({
    by: ['userId'],
    where: {
      ipAddress: clientIP,
      dateKeyIST,
      action: 'rag_query',
      userId: { not: null },
    },
  }).then((distinctUsers) => {
    abuseCache.set(cacheKey, { accountCount: distinctUsers.length, checkedAt: Date.now() });

    // If abuse detected, log it
    if (distinctUsers.length >= MULTI_ACCOUNT_WARN) {
      logger.api.warn('Multi-account abuse detected (background)', {
        ip: clientIP,
        accountCount: String(distinctUsers.length),
        userId,
      });
    }
  }).catch(() => {});

  // Return stale cache or safe default (don't block)
  return cached || { accountCount: 1, checkedAt: now };
}

// Auto-cleanup abuse cache every 10 minutes
const cacheCleanupInterval = setInterval(() => {
  const now = Date.now();
  for (const [key, val] of abuseCache) {
    if (now - val.checkedAt > ABUSE_CACHE_TTL * 3) abuseCache.delete(key);
  }
}, 10 * 60 * 1000);
if (cacheCleanupInterval && typeof cacheCleanupInterval === 'object' && 'unref' in cacheCleanupInterval) {
  cacheCleanupInterval.unref();
}

/** Extract client IP from request headers */
function getClientIP(request: NextRequest): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  );
}

/** Build a 429 response with Retry-After header */
function rateLimitResponse(
  message: string,
  retryAfterMs: number,
  extra?: Record<string, unknown>
) {
  const retryAfterSec = Math.ceil(retryAfterMs / 1000);
  return NextResponse.json(
    {
      error: message,
      retryAfter: retryAfterSec,
      ...extra,
    },
    {
      status: 429,
      headers: {
        'Retry-After': String(retryAfterSec),
        'X-RateLimit-Reset': String(Date.now() + retryAfterMs),
      },
    }
  );
}

const QUERY_COST = 5;

export async function POST(request: NextRequest) {
  try {
    // Parse body and auth in parallel — zero data dependency
    const clientIP = getClientIP(request);
    const [body, session] = await Promise.all([
      request.json(),
      auth(),
    ]);

    // ═══ LAYER 1: IP burst rate limit (in-memory — microseconds) ═
    const ipCheck = freeIpLimiter.check(`ip:${clientIP}`);
    if (!ipCheck.allowed) {
      logger.api.warn('IP rate limit hit (pre-auth)', {
        ip: clientIP,
        violations: String(ipCheck.violations),
        retryAfterMs: String(ipCheck.retryAfterMs),
      });

      prisma.usageLog.create({
        data: {
          action: 'rate_limit_hit',
          ipAddress: clientIP,
          dateKeyIST: getISTDateKey(),
          metadata: { layer: 'ip_burst', violations: ipCheck.violations },
        },
      }).catch(() => {});

      return rateLimitResponse(
        'Too many requests. Please slow down.',
        ipCheck.retryAfterMs,
        { violations: ipCheck.violations }
      );
    }

    // ═══ LAYER 2: Auth — extract user identity (JWT decode, no DB) ═
    const userId = session?.user?.id || null;
    let tier: 'FREE' | 'PRO' = 'FREE';
    let currentQueries = 0;

    if (!userId) {
      const anonCheck = anonLimiter.check(`anon:${clientIP}`);
      if (!anonCheck.allowed) {
        return rateLimitResponse(
          'Please sign in to continue asking questions.',
          anonCheck.retryAfterMs
        );
      }
      anonLimiter.consume(`anon:${clientIP}`);
    }

    // ═══ LAYERS 3-5: User checks (mostly in-memory) ══════════════
    if (userId) {
      // Get membership from cache (instant) or DB (slow, only on miss)
      const membership = await getCachedNonRagMembership(userId);
      tier = membership.tier;
      currentQueries = membership.nonRagQueriesToday;

      // Handle daily reset (IST midnight boundary)
      if (isNewDayIST(membership.nonRagQueriesResetAt)) {
        currentQueries = 0;
        resetCacheForUser(userId);
        // Fire-and-forget DB update
        prisma.membership.update({
          where: { userId },
          data: { nonRagQueriesToday: 0, nonRagQueriesResetAt: getISTMidnight() },
        }).catch(() => {});
      }

      // LAYER 3: Per-user rate limit (in-memory — microseconds)
      const userLimiter = tier === 'PRO' ? proUserLimiter : freeUserLimiter;
      const userCheck = userLimiter.check(`user:${userId}`);

      if (!userCheck.allowed) {
        logger.api.warn('User rate limit hit', {
          userId, ip: clientIP, tier,
          violations: String(userCheck.violations),
        });

        prisma.usageLog.create({
          data: {
            userId, action: 'rate_limit_hit',
            ipAddress: clientIP, dateKeyIST: getISTDateKey(),
            metadata: { layer: 'user_burst', tier, violations: userCheck.violations },
          },
        }).catch(() => {});

        return rateLimitResponse(
          'You are sending requests too quickly. Please wait.',
          userCheck.retryAfterMs,
          { violations: userCheck.violations }
        );
      }

      // PRO IP upgrade check (in-memory)
      if (tier === 'PRO') {
        const proIpCheck = proIpLimiter.check(`ip-pro:${clientIP}`);
        if (!proIpCheck.allowed) {
          return rateLimitResponse(
            'Too many requests from your network.',
            proIpCheck.retryAfterMs
          );
        }
        proIpLimiter.consume(`ip-pro:${clientIP}`);
      }

      // LAYER 4: Multi-account abuse (cached, background — never blocks)
      const abuseResult = backgroundAbuseCheck(clientIP, userId);
      if (abuseResult.accountCount >= MULTI_ACCOUNT_BLOCK) {
        logger.api.error('Multi-account abuse BLOCKED', {
          ip: clientIP,
          accountCount: String(abuseResult.accountCount),
          userId,
        });

        prisma.usageLog.create({
          data: {
            userId, action: 'abuse_blocked',
            ipAddress: clientIP, dateKeyIST: getISTDateKey(),
            metadata: { accountCount: abuseResult.accountCount, reason: 'multi_account_abuse' },
          },
        }).catch(() => {});

        return NextResponse.json(
          {
            error: 'Suspicious activity detected from your network. Multiple accounts are being used from the same connection. Please contact support if this is a mistake.',
          },
          { status: 403 }
        );
      }

      // LAYER 5: Daily tier limit (in-memory from cache)
      const limit = DAILY_LIMITS[tier];
      if (currentQueries + QUERY_COST > limit) {
        return NextResponse.json({
            error: 'Daily limit reached',
            detail: `Your ${tier} plan allows ${limit} questions/day. Upgrade to PRO for more. This request requires ${QUERY_COST} units.`,

            queriesToday: currentQueries,
            dailyLimit: limit,
          },
          { status: 429 }
        );
      }

      // Consume rate limit tokens (only after all checks pass)
      userLimiter.consume(`user:${userId}`);
    }

    // Consume IP token
    freeIpLimiter.consume(`ip:${clientIP}`);

    // ═══ Forward to Python Ask Question Chat ════════════════════════════
    const query = (body.query || body.question || '').trim();
    const conversation_context = body.conversation_context || '';
    const question_context = body.question_context || '';

    if (!query && !conversation_context) {
      return NextResponse.json(
        { error: 'Query is required' },
        { status: 400 }
      );
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 110_000);

    try {
      const payload: Record<string, unknown> = {
        query,
        conversation_context,
        question_context,
      };

      const ragResponse = await fetch(`${RAG_API_URL}/api/ask-question-chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-User-ID': userId || 'anonymous',
          'X-User-Tier': tier,
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
        cache: 'no-store',
      });

      clearTimeout(timeout);

      if (!ragResponse.ok) {
        const errorData = await ragResponse.json().catch(() => ({}));
        return NextResponse.json(
          { error: errorData.detail || 'Ask AI service error' },
          { status: ragResponse.status }
        );
      }

      const data = await ragResponse.json();

      // ═══ Post-success: increment usage + log (FIRE-AND-FORGET) ══
      // Don't make the user wait for DB writes — send the response immediately
      if (userId) {
        const newCount = currentQueries + 1;
        const dailyLimit = DAILY_LIMITS[tier];

        // Keep in-memory cache in sync
        bumpCacheQueryCount(userId);

        data._usage = {
          queriesToday: newCount,
          dailyLimit,
          remaining: Math.max(0, dailyLimit - newCount),
          tier,
        };

        const dateKeyIST = getISTDateKey();
        Promise.all([
          prisma.membership.update({
            where: { userId },
            data: { nonRagQueriesToday: { increment: QUERY_COST } },
          }),
          prisma.usageLog.create({
            data: {
              userId,
              action: 'non_rag_query',
              ipAddress: clientIP,
              dateKeyIST,
              metadata: {
                query: query.substring(0, 100),
                confidence: data.confidence,
                model: data.model,
                input_type: data.input_type || 'text',
                iterations: data.iterations_used,
              },
            },
          }),
        ]).catch((err) => {
          logger.api.error('Failed to log usage', { error: String(err) });
        });
      }

      return NextResponse.json(data);
    } catch (fetchError: unknown) {
      clearTimeout(timeout);

      if (fetchError instanceof DOMException && fetchError.name === 'AbortError') {
        return NextResponse.json(
          { error: 'RAG request timed out. The AI backend took too long to respond.' },
          { status: 504 }
        );
      }

      throw fetchError;
    }
  } catch (error: unknown) {
    if (
      error instanceof TypeError &&
      (error.message.includes('fetch') || error.message.includes('ECONNREFUSED'))
    ) {
      return NextResponse.json(
        {
          error: 'RAG service unavailable',
          detail: 'The AI backend is not running. Start it with: cd apps/api && uv run uvicorn api_server:app --host 0.0.0.0 --port 8001',
        },
        { status: 503 }
      );
    }
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
