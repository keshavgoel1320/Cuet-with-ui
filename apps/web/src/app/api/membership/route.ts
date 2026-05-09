/* ═══════════════════════════════════════════════════════
   Membership API — Get current user's membership
   GET /api/membership → returns tier, limits, status
   ═══════════════════════════════════════════════════════ */

import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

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
      // Auto-create if missing (safety net)
      const created = await prisma.membership.create({
        data: { userId: session.user.id },
      });
      return NextResponse.json({ membership: created });
    }

    return NextResponse.json({ membership });
  } catch (error) {
    console.error('Failed to fetch membership:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
