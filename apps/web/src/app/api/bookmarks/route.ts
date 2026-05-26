import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const bookmarks = await prisma.bookmark.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ bookmarks });
  } catch (error) {
    console.error('Failed to fetch bookmarks:', error);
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
    const { questionId, questionText, options, correctOption, solutionText, source, subjectSlug, chapterSlug } = body;

    // Toggle bookmark
    const existing = await prisma.bookmark.findFirst({
      where: {
        userId: session.user.id,
        // Match by questionId if available, else by exact questionText
        ...(questionId ? { questionId } : { questionText }),
      },
    });

    if (existing) {
      await prisma.bookmark.delete({ where: { id: existing.id } });
      return NextResponse.json({ bookmarked: false });
    }

    const bookmark = await prisma.bookmark.create({
      data: {
        userId: session.user.id,
        questionId,
        questionText,
        options,
        correctOption,
        solutionText,
        source,
        subjectSlug,
        chapterSlug,
      },
    });

    return NextResponse.json({ bookmarked: true, bookmark }, { status: 201 });
  } catch (error) {
    console.error('Failed to toggle bookmark:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
