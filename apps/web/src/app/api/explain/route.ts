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

// Allow up to 120 seconds
export const maxDuration = 120;

/** Daily question limits per tier for Non-RAG */
const DAILY_LIMITS = {
  FREE: 10,
  PRO: 100,
} as const;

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

export async function POST(request: NextRequest) {
  try {
    const clientIP = getClientIP(request);
    const [body, session] = await Promise.all([
      request.json(),
      auth(),
    ]);

    // ═══ LAYER 1: IP burst rate limit ═
    const ipCheck = freeIpLimiter.check(`ip:${clientIP}`);
    if (!ipCheck.allowed) {
      logger.api.warn('IP rate limit hit (pre-auth) on explain', {
        ip: clientIP,
      });
      return rateLimitResponse('Too many requests. Please slow down.', ipCheck.retryAfterMs);
    }

    // ═══ LAYER 2: Auth ═
    const userId = session?.user?.id || null;
    let tier: 'FREE' | 'PRO' = 'FREE';
    let currentQueries = 0;

    if (!userId) {
      const anonCheck = anonLimiter.check(`anon:${clientIP}`);
      if (!anonCheck.allowed) {
        return rateLimitResponse('Please sign in to continue asking questions.', anonCheck.retryAfterMs);
      }
      anonLimiter.consume(`anon:${clientIP}`);
    }

    // ═══ LAYERS 3-5: User checks ══════════════
    if (userId) {
      const membership = await getCachedNonRagMembership(userId);
      tier = membership.tier;
      currentQueries = membership.nonRagQueriesToday;

      if (isNewDayIST(membership.nonRagQueriesResetAt)) {
        currentQueries = 0;
        resetCacheForUser(userId);
        prisma.membership.update({
          where: { userId },
          data: { nonRagQueriesToday: 0, nonRagQueriesResetAt: getISTMidnight() },
        }).catch(() => {});
      }

      const userLimiter = tier === 'PRO' ? proUserLimiter : freeUserLimiter;
      const userCheck = userLimiter.check(`user:${userId}`);

      if (!userCheck.allowed) {
        return rateLimitResponse('You are sending requests too quickly. Please wait.', userCheck.retryAfterMs);
      }

      if (tier === 'PRO') {
        const proIpCheck = proIpLimiter.check(`ip-pro:${clientIP}`);
        if (!proIpCheck.allowed) {
          return rateLimitResponse('Too many requests from your network.', proIpCheck.retryAfterMs);
        }
        proIpLimiter.consume(`ip-pro:${clientIP}`);
      }

      const limit = DAILY_LIMITS[tier];
      if (currentQueries >= limit) {
        return NextResponse.json(
          {
            error: 'Daily limit reached',
            detail: `Your ${tier} plan allows ${limit} questions/day. Upgrade to PRO for more.`,
            queriesToday: currentQueries,
            dailyLimit: limit,
          },
          { status: 429 }
        );
      }

      userLimiter.consume(`user:${userId}`);
    }

    freeIpLimiter.consume(`ip:${clientIP}`);

    // ═══ Forward to Python Explain ════════════════════════════
    const { question, correctAnswer, studentAnswer, reasoning } = body;

    if (!question || !correctAnswer) {
      return NextResponse.json({ error: 'Missing question or correct answer' }, { status: 400 });
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 110_000);

    try {
      const response = await fetch(`${RAG_API_URL}/api/explain`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-User-ID': userId || 'anonymous',
          'X-User-Tier': tier,
        },
        body: JSON.stringify({
          question,
          correctAnswer,
          studentAnswer,
          reasoning
        }),
        signal: controller.signal,
        cache: 'no-store',
      });

      clearTimeout(timeout);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('Backend Explain API Error:', errorData);
        return NextResponse.json({ 
          explanation: `*Note: AI explanation is currently unavailable. Please refer to the official reasoning below.*\n\n${reasoning}` 
        });
      }

      const data = await response.json();
      const explanation = data.choices?.[0]?.message?.content || reasoning;

      // Post-success logic
      if (userId) {
        bumpCacheQueryCount(userId);
        const dateKeyIST = getISTDateKey();
        Promise.all([
          prisma.membership.update({
            where: { userId },
            data: { nonRagQueriesToday: { increment: 1 } },
          }),
          prisma.usageLog.create({
            data: {
              userId,
              action: 'non_rag_explain',
              ipAddress: clientIP,
              dateKeyIST,
              metadata: {
                question: question.substring(0, 100),
              },
            },
          }),
        ]).catch(() => {});
      }

      return NextResponse.json({ explanation });
    } catch (fetchError: unknown) {
      clearTimeout(timeout);
      return NextResponse.json({ 
        explanation: `*Note: AI explanation is currently unavailable. Please refer to the official reasoning below.*\n\n${reasoning}` 
      });
    }
  } catch (error: unknown) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
