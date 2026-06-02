import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { SUBJECTS } from '@/lib/constants';
import ChapterPractice from './ChapterPractice';

interface PageProps {
  params: Promise<{ subject: string; chapter: string }>;
}

export async function generateStaticParams() {
  const params: { subject: string; chapter: string }[] = [];
  for (const subject of SUBJECTS) {
    for (const chapter of subject.chapters) {
      params.push({ subject: subject.slug, chapter: chapter.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: PageProps) {
  const { subject: subjectSlug, chapter: chapterSlug } = await params;
  const subject = SUBJECTS.find((s) => s.slug === subjectSlug);
  const chapter = subject?.chapters.find((c) => c.slug === chapterSlug);
  if (!subject || !chapter) return { title: 'Not Found — CUET Prep' };
  return {
    title: `${chapter.name} — ${subject.name} Practice Questions — CUET Prep`,
    description: `Practice ${chapter.name} questions from ${subject.name} for CUET UG.`,
  };
}

export default async function ChapterPage({ params }: PageProps) {
  const { subject: subjectSlug, chapter: chapterSlug } = await params;
  const subject = SUBJECTS.find((s) => s.slug === subjectSlug);
  if (!subject) notFound();
  const chapter = subject.chapters.find((c) => c.slug === chapterSlug);
  if (!chapter) notFound();

  return (
    <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center' }}>Loading practice...</div>}>
      <ChapterPractice subject={subject} chapter={chapter} />
    </Suspense>
  );
}
