/* ═══════════════════════════════════════════════════════
   RAG Messages API — Add messages to a session
   POST /api/rag-sessions/:sessionId/messages
   
   Saves both the user question and assistant answer as a
   pair of messages. Also updates session title from the
   first question if needed.
   ═══════════════════════════════════════════════════════ */

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ sessionId: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { sessionId } = await params;

  try {
    // Verify ownership
    const ragSession = await prisma.ragSession.findFirst({
      where: {
        id: sessionId,
        userId: session.user.id,
      },
      include: {
        _count: { select: { messages: true } },
      },
    });

    if (!ragSession) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 });
    }

    const body = await request.json();
    const { question, answer, metadata, userMetadata } = body;

    if (!question && !answer) {
      return NextResponse.json(
        { error: 'Question or answer is required' },
        { status: 400 }
      );
    }

    // Create messages in a transaction
    const messages = await prisma.$transaction(async (tx) => {
      const created = [];

      if (question) {
        const userMsg = await tx.ragMessage.create({
          data: {
            sessionId,
            role: 'user',
            content: question,
            metadata: userMetadata || null,
          },
        });
        created.push(userMsg);
      }

      if (answer) {
        const assistantMsg = await tx.ragMessage.create({
          data: {
            sessionId,
            role: 'assistant',
            content: answer,
            metadata: metadata || null,
          },
        });
        created.push(assistantMsg);
      }

      // Auto-title from first question
      if (ragSession._count.messages === 0 && question) {
        const autoTitle =
          question.length > 60
            ? question.substring(0, 57) + '…'
            : question;
        await tx.ragSession.update({
          where: { id: sessionId },
          data: { title: autoTitle },
        });
      }

      // Touch session lastActiveAt + updatedAt
      await tx.ragSession.update({
        where: { id: sessionId },
        data: {
          lastActiveAt: new Date(),
          updatedAt: new Date(),
        },
      });

      return created;
    });

    return NextResponse.json({ messages }, { status: 201 });
  } catch (error) {
    console.error('Failed to save RAG messages:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
