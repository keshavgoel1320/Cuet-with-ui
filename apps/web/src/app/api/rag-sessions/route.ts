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
        isStarred: true,
        _count: { select: { messages: true } },
      },
      take: 50,
    });

    const membership = await prisma.membership.findUnique({
      where: { userId: session.user.id },
    });
    const maxSessions = membership?.tier === 'FREE' ? 10 : 30;
    const maxStarred = membership?.tier === 'FREE' ? 5 : 15;

    return NextResponse.json({ 
      sessions: ragSessions,
      limits: {
        maxSessions,
        maxStarred,
        currentTotal: ragSessions.length,
        currentStarred: ragSessions.filter(s => s.isStarred).length
      }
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

    const maxSessions = membership?.tier === 'FREE' ? 10 : 30;

    const userSessions = await prisma.ragSession.findMany({
      where: { userId: session.user.id },
      orderBy: { updatedAt: 'asc' }, // oldest first
    });

    if (userSessions.length >= maxSessions) {
      const oldestUnstarred = userSessions.find(s => !s.isStarred);
      if (!oldestUnstarred) {
        return NextResponse.json(
          { error: `You have reached the maximum of ${maxSessions} chats, and all of them are starred. Please unstar some chats to start a new one.` },
          { status: 429 }
        );
      }
      
      await prisma.ragSession.delete({
        where: { id: oldestUnstarred.id }
      });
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

