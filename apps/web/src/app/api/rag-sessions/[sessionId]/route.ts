/* ═══════════════════════════════════════════════════════
   RAG Session Detail API — Get messages & Delete session
   GET    /api/rag-sessions/:sessionId  → get session with messages
   DELETE /api/rag-sessions/:sessionId  → delete session
   ═══════════════════════════════════════════════════════ */

import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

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
