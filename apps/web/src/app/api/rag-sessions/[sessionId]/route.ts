/* ═══════════════════════════════════════════════════════
   RAG Session Detail API — Get, Delete, and Update session
   GET    /api/rag-sessions/:sessionId  → get session with messages
   DELETE /api/rag-sessions/:sessionId  → delete session
   PATCH  /api/rag-sessions/:sessionId  → toggle star
   ═══════════════════════════════════════════════════════ */

import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

/** Starred chat limits per tier */
const STAR_LIMITS = {
  FREE: 3,
  PRO: 10,
} as const;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ sessionId: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { sessionId } = await params;

  try {
    const ragSession = await prisma.ragSession.findFirst({
      where: {
        id: sessionId,
        userId: session.user.id,
      },
      include: {
        messages: {
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    if (!ragSession) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 });
    }

    return NextResponse.json({ session: ragSession });
  } catch (error) {
    console.error('Failed to fetch RAG session:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ sessionId: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { sessionId } = await params;

  try {
    // Verify ownership before deleting
    const ragSession = await prisma.ragSession.findFirst({
      where: {
        id: sessionId,
        userId: session.user.id,
      },
    });

    if (!ragSession) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 });
    }

    await prisma.ragSession.delete({
      where: { id: sessionId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to delete RAG session:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ sessionId: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { sessionId } = await params;

  try {
    const body = await request.json();
    const { isStarred } = body;

    const ragSession = await prisma.ragSession.findFirst({
      where: {
        id: sessionId,
        userId: session.user.id,
      },
    });

    if (!ragSession) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 });
    }

    // Enforce star limits when starring
    if (isStarred) {
      const membership = await prisma.membership.findUnique({
        where: { userId: session.user.id },
      });
      const tier = membership?.tier || 'FREE';
      const maxStarred = STAR_LIMITS[tier];

      const starredCount = await prisma.ragSession.count({
        where: { userId: session.user.id, isStarred: true },
      });

      if (starredCount >= maxStarred) {
        return NextResponse.json(
          { error: `You have reached the maximum of ${maxStarred} starred chats for your ${tier} plan. Please unstar an old chat first.` },
          { status: 429 }
        );
      }
    }

    const updatedSession = await prisma.ragSession.update({
      where: { id: sessionId },
      data: { isStarred },
    });

    return NextResponse.json({ success: true, session: updatedSession });
  } catch (error) {
    console.error('Failed to update RAG session:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
