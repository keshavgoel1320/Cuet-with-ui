export const metadata = {
  title: 'Performance Dashboard — CUET Prep',
  description: 'Track your CUET preparation progress, accuracy, and weak areas.',
};

import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import PerformanceDashboard from './PerformanceDashboard';

export default async function PerformancePage() {
  const session = await auth();

  let initialAttempts: any[] = [];
  
  if (session?.user?.id) {
    const rawAttempts = await prisma.questionAttempt.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: 'desc' },
    });
    // Serialize Date objects to ISO strings for client component
    initialAttempts = rawAttempts.map((a) => ({
      ...a,
      createdAt: a.createdAt.toISOString(),
    }));
  }

  return <PerformanceDashboard initialAttempts={initialAttempts} isLoggedIn={!!session?.user?.id} />;
}
