import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import HomeClient from './HomeClient';

export default async function HomePage() {
  const session = await auth();
  
  let stats = {
    questionsSolved: 0,
    accuracy: 0,
    dailyProgress: 0, // questions solved today
  };

  const now = new Date();
  let targetYear = now.getMonth() >= 4 ? now.getFullYear() + 1 : now.getFullYear(); // After May → next year

  if (session?.user?.id) {
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { cuetTargetYear: true },
    });
    if (user?.cuetTargetYear) {
      targetYear = user.cuetTargetYear;
    }

    const attempts = await prisma.questionAttempt.findMany({
      where: { userId: session.user.id },
      select: { isCorrect: true, createdAt: true },
    });

    const total = attempts.length;
    const correct = attempts.filter((a) => a.isCorrect).length;
    
    // Calculate today's progress
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayAttempts = attempts.filter((a) => a.createdAt >= today).length;

    stats = {
      questionsSolved: total,
      accuracy: total > 0 ? Math.round((correct / total) * 100) : 0,
      dailyProgress: todayAttempts,
    };
  }

  return <HomeClient stats={stats} isLoggedIn={!!session?.user?.id} targetYear={targetYear} userName={session?.user?.name || null} />;
}
