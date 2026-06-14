/* ═══════════════════════════════════════════════════════
   Usage API — Check daily usage stats (IST-based)
   GET  /api/usage  → get current usage stats
   
   NOTE: POST handler removed. Usage tracking is now
   done exclusively in POST /api/rag to prevent
   double-counting bugs.
   ═══════════════════════════════════════════════════════ */

import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { isNewDayIST, getISTDateKey, getISTMidnight } from '@/lib/ist-date';

/** Daily question limits per tier */
const DAILY_LIMITS = {
  FREE: 20,
  PRO: 100,
} as const;

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    let membership = await prisma.membership.findUnique({
      where: { userId: session.user.id },
    });

    if (!membership) {
      // Auto-create if missing (safety net)
      membership = await prisma.membership.create({
        data: { userId: session.user.id },
      });
    }

    let queriesToday = membership.ragQueriesToday;

    // Reset counter if it's a new day in IST
    if (isNewDayIST(membership.ragQueriesResetAt)) {
      await prisma.membership.update({
        where: { userId: session.user.id },
        data: {
          ragQueriesToday: 0,
          ragQueriesResetAt: getISTMidnight(),
        },
      });
      queriesToday = 0;
    }

    const tier = membership.tier;
    const dailyLimit = DAILY_LIMITS[tier];

    return NextResponse.json({
      tier,
      queriesToday,
      dailyLimit,
      remaining: Math.max(0, dailyLimit - queriesToday),
      dateKeyIST: getISTDateKey(),
      subscriptionStatus: membership.subscriptionStatus,
    });
  } catch (error) {
    console.error('Failed to fetch usage:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
