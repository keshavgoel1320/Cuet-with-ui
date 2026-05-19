/* ═══════════════════════════════════════════════════════
   RAG Sessions API — List & Create sessions
   GET  /api/rag-sessions  → list user's recent sessions
   POST /api/rag-sessions  → create a new session

   Rolling window: When a user hits their chat thread limit,
   the oldest non-starred chat is DELETED to make room.
   ═══════════════════════════════════════════════════════ */

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

/** Chat thread limits per tier */
const CHAT_LIMITS = {
  FREE: { maxThreads: 10, maxVisible: 5, maxStarred: 3 },
  PRO: { maxThreads: 30, maxVisible: 15, maxStarred: 10 },
} as const;

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    // Fetch sessions: starred first, then by lastActiveAt desc
    const ragSessions = await prisma.ragSession.findMany({
      where: { userId: session.user.id },
      orderBy: [
        { isStarred: 'desc' },
        { lastActiveAt: 'desc' },
      ],
      select: {
        id: true,
        title: true,
        isStarred: true,
        lastActiveAt: true,
        createdAt: true,
        updatedAt: true,
        _count: { select: { messages: true } },
      },
      take: 50, // Safety cap
    });

    const membership = await prisma.membership.findUnique({
      where: { userId: session.user.id },
    });
    const tier = membership?.tier || 'FREE';
    const limits = CHAT_LIMITS[tier];

    return NextResponse.json({
      sessions: ragSessions,
      limits: {
        maxThreads: limits.maxThreads,
        maxVisible: limits.maxVisible,
        maxStarred: limits.maxStarred,
        currentTotal: ragSessions.length,
        currentStarred: ragSessions.filter(s => s.isStarred).length,
      },
    });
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

    const membership = await prisma.membership.findUnique({
      where: { userId: session.user.id },
    });
    const tier = membership?.tier || 'FREE';
    const { maxThreads } = CHAT_LIMITS[tier];

    // Count current sessions
    const totalSessions = await prisma.ragSession.count({
      where: { userId: session.user.id },
    });

    // Rolling window: if at limit, delete oldest non-starred chat
    if (totalSessions >= maxThreads) {
      const oldestUnstarred = await prisma.ragSession.findFirst({
        where: {
          userId: session.user.id,
          isStarred: false,
        },
        orderBy: { lastActiveAt: 'asc' },
        select: { id: true },
      });

      if (!oldestUnstarred) {
        return NextResponse.json(
          {
            error: `You have reached the maximum of ${maxThreads} chats, and all are starred. Please unstar or delete a chat to start a new one.`,
          },
          { status: 429 }
        );
      }

      // Delete the oldest non-starred chat (cascade deletes messages)
      await prisma.ragSession.delete({
        where: { id: oldestUnstarred.id },
      });
    }

    const ragSession = await prisma.ragSession.create({
      data: {
        userId: session.user.id,
        title,
        lastActiveAt: new Date(),
      },
    });

    return NextResponse.json({ session: ragSession }, { status: 201 });
  } catch (error) {
    console.error('Failed to create RAG session:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
