import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import BookmarksClient from './BookmarksClient';

export const metadata = {
  title: 'Bookmarks — Book Buddy',
  description: 'Review your saved practice questions and AI-generated questions.',
};

export default async function BookmarksPage() {
  const session = await auth();

  if (!session?.user?.id) {
    return (
      <div style={{ padding: 'var(--space-8)', textAlign: 'center' }}>
        <h1>Please log in to view bookmarks</h1>
      </div>
    );
  }

  // Fetch bookmarks from database
  const bookmarks = await prisma.bookmark.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: 'desc' },
  });

  return <BookmarksClient initialBookmarks={bookmarks} />;
}
