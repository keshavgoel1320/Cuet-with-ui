/* ═══════════════════════════════════════════════════════
   MCQ Stats API — Aggregated analytics for user
   GET /api/mcq-attempts/stats → user performance analytics
   ═══════════════════════════════════════════════════════ */

import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const attempts = await prisma.mcqAttempt.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: 'desc' },
      select: {
        topic: true,
        difficulty: true,
        score: true,
        totalQuestions: true,
        createdAt: true,
      },
    });

    // Aggregate stats
    const totalAttempts = attempts.length;
    const totalQuestions = attempts.reduce((s, a) => s + a.totalQuestions, 0);
    const totalCorrect = attempts.reduce((s, a) => s + a.score, 0);
    const overallAccuracy = totalQuestions > 0
      ? Math.round((totalCorrect / totalQuestions) * 100)
      : 0;

    // Per-topic breakdown
    const topicMap = new Map<string, { attempts: number; correct: number; total: number }>();
    for (const a of attempts) {
      const existing = topicMap.get(a.topic) || { attempts: 0, correct: 0, total: 0 };
      existing.attempts++;
      existing.correct += a.score;
      existing.total += a.totalQuestions;
      topicMap.set(a.topic, existing);
    }

    const topicStats = Array.from(topicMap.entries()).map(([topic, data]) => ({
      topic,
      attempts: data.attempts,
      correct: data.correct,
      total: data.total,
      accuracy: data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0,
    }));

    // Sort by weakest topic (lowest accuracy)
    topicStats.sort((a, b) => a.accuracy - b.accuracy);

    // Recent attempts (last 10)
    const recentAttempts = attempts.slice(0, 10);

    return NextResponse.json({
      totalAttempts,
      totalQuestions,
      totalCorrect,
      overallAccuracy,
      topicStats,
      weakTopics: topicStats.filter((t) => t.accuracy < 60).slice(0, 5),
      recentAttempts,
    });
  } catch (error) {
    console.error('Failed to compute MCQ stats:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
