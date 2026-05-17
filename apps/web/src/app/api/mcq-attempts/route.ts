/* ═══════════════════════════════════════════════════════
   MCQ Attempts API — CRUD for MCQ tracking
   GET  /api/mcq-attempts       → list user's attempts
   POST /api/mcq-attempts       → save an attempt
   ═══════════════════════════════════════════════════════ */

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const topic = searchParams.get('topic');
  const limit = Math.min(parseInt(searchParams.get('limit') || '20'), 50);

  try {
    const attempts = await prisma.mcqAttempt.findMany({
      where: {
        userId: session.user.id,
        ...(topic ? { topic } : {}),
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
    });

    return NextResponse.json({ attempts });
  } catch (error) {
    console.error('Failed to fetch MCQ attempts:', error);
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
    const { topic, difficulty, score, totalQuestions, answers, generatedMcqs } = body;

    if (!topic || score === undefined || !totalQuestions) {
      return NextResponse.json(
        { error: 'topic, score, and totalQuestions are required' },
        { status: 400 }
      );
    }

    const attempt = await prisma.mcqAttempt.create({
      data: {
        userId: session.user.id,
        topic,
        difficulty: difficulty || null,
        score,
        totalQuestions,
        answers: answers || [],
        generatedMcqs: generatedMcqs || null,
      },
    });

    return NextResponse.json({ attempt }, { status: 201 });
  } catch (error) {
    console.error('Failed to save MCQ attempt:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
