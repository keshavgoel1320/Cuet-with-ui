import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const attempts = await prisma.questionAttempt.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ attempts });
  } catch (error) {
    console.error('Failed to fetch progress:', error);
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
    const { questionId, subjectSlug, chapterSlug, isCorrect, selectedOption } = body;

    if (!questionId || !subjectSlug || !chapterSlug || isCorrect === undefined || selectedOption === undefined) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Delete previous attempt for this question to override
    await prisma.questionAttempt.deleteMany({
      where: {
        userId: session.user.id,
        questionId: questionId,
      },
    });

    // Create new attempt
    const attempt = await prisma.questionAttempt.create({
      data: {
        userId: session.user.id,
        questionId,
        subjectSlug,
        chapterSlug,
        isCorrect,
        selectedOption,
      },
    });

    return NextResponse.json({ attempt }, { status: 201 });
  } catch (error) {
    console.error('Failed to save progress:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
