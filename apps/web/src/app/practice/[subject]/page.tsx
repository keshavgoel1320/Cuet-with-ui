import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SUBJECTS } from '@/lib/constants';
import ChapterList from './ChapterList';
import styles from './subject.module.css';

// Generate chapter icons dynamically
const CHAPTER_ICONS = [
  '📐', '📏', '🔬', '📊', '💡', '🧮', '📈', '⚡', '🌿', '🌍',
  '🏛️', '📋', '🏗️', '📌', '🎯', '📝', '💰', '🏭', '🧾', '🔧',
];

interface PageProps {
  params: Promise<{ subject: string }>;
}

export async function generateStaticParams() {
  return SUBJECTS.map((s) => ({ subject: s.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { subject: subjectSlug } = await params;
  const subject = SUBJECTS.find((s) => s.slug === subjectSlug);
  if (!subject) return { title: 'Not Found — Book Buddy' };
  return {
    title: `${subject.name} Practice Questions — Book Buddy`,
    description: `Practice ${subject.name} chapter-wise previous year questions for exam preparation.`,
  };
}

export default async function SubjectPage({ params }: PageProps) {
  const { subject: subjectSlug } = await params;
  const subject = SUBJECTS.find((s) => s.slug === subjectSlug);
  if (!subject) notFound();

  const totalChapters = subject.chapters.length;
  const mockYearCounts: Record<string, { [year: string]: number }> = {};

  return (
    <div className={styles.chapterPage}>
      {/* Subject sidebar (like Marks) */}
      <div className={styles.subjectSidebar}>
        <div className={styles.subjectSidebarHeader}>
          <h3>CUET UG</h3>
          <p>
            {SUBJECTS.length} Subjects
          </p>
        </div>
        {SUBJECTS.map((s) => (
          <Link
            key={s.slug}
            href={`/practice/${s.slug}`}
            className={`${styles.subjectTab} ${
              s.slug === subjectSlug ? styles.subjectTabActive : ''
            }`}
            id={`subject-tab-${s.slug}`}
          >
            <span
              className={styles.subjectTabDot}
              style={{ background: s.color }}
            />
            {s.name}
            <span className={styles.subjectTabChevron}>›</span>
          </Link>
        ))}
      </div>

      {/* Chapter list content */}
      <div className={styles.chapterContent}>
        {/* Header */}
        <div className={styles.chapterHeader}>
          <Link href="/practice" className={styles.backLink}>
            ← Back to subjects
          </Link>
          <div className={styles.chapterHeaderTitle}>
            <div
              className={styles.chapterHeaderIcon}
              style={{ background: subject.bgColor }}
            >
              {subject.icon}
            </div>
            <h1>{subject.name} Practice Questions</h1>
          </div>
          <div className={styles.chapterMeta}>
            <span>CUET UG</span>
            <span className={styles.chapterMetaDot} />
            <span>{totalChapters} Chapters</span>
            <span className={styles.chapterMetaDot} />
            <span>Practice Collection</span>
          </div>
        </div>



        <ChapterList
          chapters={subject.chapters}
          subjectSlug={subjectSlug}
          subjectBgColor={subject.bgColor}
          mockYearCounts={mockYearCounts}
        />

        {/* Bottom actions */}
        <div className={styles.bottomActions}>
          <Link
            href={`/tests?subject=${subjectSlug}`}
            className="btn btn-primary"
            id="start-subject-test"
          >
            📝 {subject.name} Bookmarks
          </Link>
          <Link
            href={`/analytics?subject=${subjectSlug}`}
            className="btn btn-secondary"
            id="subject-analytics"
          >
            📈 {subject.name} Analysis
          </Link>
        </div>
      </div>
    </div>
  );
}
