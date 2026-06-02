import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { messageId, vote, note, questionText, answerText, sessionId } = body;

    if (!vote || !['up', 'down'].includes(vote)) {
      return NextResponse.json({ error: 'Vote must be "up" or "down"' }, { status: 400 });
    }

    if (!questionText || !answerText) {
      return NextResponse.json({ error: 'questionText and answerText are required' }, { status: 400 });
    }

    // Upsert: if user already voted on this message, update it
    if (messageId) {
      const existing = await prisma.ragFeedback.findFirst({
        where: {
          userId: session.user.id,
          messageId,
        },
      });

      if (existing) {
        // If same vote, remove it (toggle off)
        if (existing.vote === vote && !note) {
          await prisma.ragFeedback.delete({ where: { id: existing.id } });
          return NextResponse.json({ feedback: null, action: 'removed' });
        }

        // Update vote (or add note to existing down)
        const updated = await prisma.ragFeedback.update({
          where: { id: existing.id },
          data: { vote, note: vote === 'down' ? note : null },
        });
        return NextResponse.json({ feedback: updated, action: 'updated' });
      }
    }

    // Create new feedback
    const feedback = await prisma.ragFeedback.create({
      data: {
        userId: session.user.id,
        messageId,
        vote,
        note: vote === 'down' ? note : null,
        questionText: questionText.slice(0, 2000), // Truncate for safety
        answerText: answerText.slice(0, 5000),
        sessionId,
      },
    });

    return NextResponse.json({ feedback, action: 'created' }, { status: 201 });
  } catch (error) {
    console.error('Failed to save feedback:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
