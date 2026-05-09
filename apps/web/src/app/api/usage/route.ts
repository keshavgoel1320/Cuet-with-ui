/* ═══════════════════════════════════════════════════════
   Usage API — Track actions & check/enforce rate limits
   GET  /api/usage  → get current usage stats
   POST /api/usage  → log an action + increment counters
   ═══════════════════════════════════════════════════════ */

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

/** Rate limits per tier (daily) */
const RATE_LIMITS = {
  FREE: { rag_queries: 10, image_queries: 3 },
  PRO: { rag_queries: 100, image_queries: 50 },
  PREMIUM: { rag_queries: 999999, image_queries: 999999 },
} as const;

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const membership = await prisma.membership.findUnique({
      where: { userId: session.user.id },
    });

    if (!membership) {
      return NextResponse.json({ error: 'Membership not found' }, { status: 404 });
    }

    // Reset counter if the date has changed
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const resetDate = new Date(membership.ragQueriesResetAt);
    resetDate.setHours(0, 0, 0, 0);

    let queriesToday = membership.ragQueriesToday;

    if (resetDate < today) {
      // Reset the counter — it's a new day
      await prisma.membership.update({
        where: { userId: session.user.id },
        data: {
          ragQueriesToday: 0,
          ragQueriesResetAt: today,
        },
      });
      queriesToday = 0;
    }

    const tier = membership.tier;
    const limits = RATE_LIMITS[tier];

    return NextResponse.json({
      tier,
      queriesToday,
      dailyLimit: limits.rag_queries,
      imageLimit: limits.image_queries,
      remaining: Math.max(0, limits.rag_queries - queriesToday),
      subscriptionStatus: membership.subscriptionStatus,
    });
  } catch (error) {
    console.error('Failed to fetch usage:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { action, metadata } = body;

    if (!action) {
      return NextResponse.json({ error: 'Action is required' }, { status: 400 });
    }

    // Log the usage event
    await prisma.usageLog.create({
      data: {
        userId: session.user.id,
        action,
        metadata: metadata || null,
      },
    });

    // If it's a RAG query, also increment the daily counter & enforce rate limit
    if (action === 'rag_query') {
      const membership = await prisma.membership.findUnique({
        where: { userId: session.user.id },
      });

      if (!membership) {
        return NextResponse.json({ error: 'Membership not found' }, { status: 404 });
      }

      // Reset counter if new day
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const resetDate = new Date(membership.ragQueriesResetAt);
      resetDate.setHours(0, 0, 0, 0);

      if (resetDate < today) {
        await prisma.membership.update({
          where: { userId: session.user.id },
          data: {
            ragQueriesToday: 1, // This is the first query of the day
            ragQueriesResetAt: today,
          },
        });
        return NextResponse.json({ logged: true, queriesToday: 1 });
      }

      const limits = RATE_LIMITS[membership.tier];

      if (membership.ragQueriesToday >= limits.rag_queries) {
        return NextResponse.json(
          {
            error: 'Daily limit reached',
            detail: `Your ${membership.tier} plan allows ${limits.rag_queries} queries/day. Upgrade for more.`,
            queriesToday: membership.ragQueriesToday,
            dailyLimit: limits.rag_queries,
          },
          { status: 429 }
        );
      }

      // Increment counter
      const updated = await prisma.membership.update({
        where: { userId: session.user.id },
        data: {
          ragQueriesToday: { increment: 1 },
        },
      });

      return NextResponse.json({
        logged: true,
        queriesToday: updated.ragQueriesToday,
        dailyLimit: limits.rag_queries,
        remaining: Math.max(0, limits.rag_queries - updated.ragQueriesToday),
      });
    }

    return NextResponse.json({ logged: true });
  } catch (error) {
    console.error('Failed to log usage:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
