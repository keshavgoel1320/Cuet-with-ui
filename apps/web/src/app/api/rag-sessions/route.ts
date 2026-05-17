/* ═══════════════════════════════════════════════════════
   RAG Sessions API — List & Create sessions
   GET  /api/rag-sessions  → list user's sessions
   POST /api/rag-sessions  → create a new session
   ═══════════════════════════════════════════════════════ */

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const ragSessions = await prisma.ragSession.findMany({
      where: { userId: session.user.id },
      orderBy: { updatedAt: 'desc' },
      select: {
        id: true,
        title: true,
        createdAt: true,
        updatedAt: true,
        _count: { select: { messages: true } },
      },
      take: 50,
    });

    return NextResponse.json({ sessions: ragSessions });
  } catch (error) {
    console.error('Failed to fetch RAG sessions:', error);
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
    const title = body.title || 'New conversation';

    // Check membership limits for saved sessions
    const membership = await prisma.membership.findUnique({
      where: { userId: session.user.id },
    });

    if (membership?.tier === 'FREE') {
      const sessionCount = await prisma.ragSession.count({
        where: { userId: session.user.id },
      });
      if (sessionCount >= 10) {
        return NextResponse.json(
          { error: 'Free plan limit: maximum 10 saved sessions. Upgrade for unlimited.' },
          { status: 429 }
        );
      }
    }

    const ragSession = await prisma.ragSession.create({
      data: {
        userId: session.user.id,
        title,
      },
    });

    return NextResponse.json({ session: ragSession }, { status: 201 });
  } catch (error) {
    console.error('Failed to create RAG session:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
