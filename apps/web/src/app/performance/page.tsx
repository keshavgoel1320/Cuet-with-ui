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
    initialAttempts = await prisma.questionAttempt.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: 'desc' },
    });
  }

  return <PerformanceDashboard initialAttempts={initialAttempts} isLoggedIn={!!session?.user?.id} />;
}
