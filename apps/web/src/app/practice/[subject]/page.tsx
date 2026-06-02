import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SUBJECTS } from '@/lib/constants';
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
  if (!subject) return { title: 'Not Found — CUET Prep' };
  return {
    title: `${subject.name} Practice Questions — CUET Prep`,
    description: `Practice ${subject.name} chapter-wise previous year questions for CUET UG exam preparation.`,
  };
}

export default async function SubjectPage({ params }: PageProps) {
  const { subject: subjectSlug } = await params;
  const subject = SUBJECTS.find((s) => s.slug === subjectSlug);
  if (!subject) notFound();

  const totalChapters = subject.chapters.length;

  // Mock question counts for demo - in production these come from DB
  const mockYearCounts: Record<string, { [year: string]: number }> = {};
  subject.chapters.forEach((ch) => {
    mockYearCounts[ch.id] = {
      '2025': Math.floor(Math.random() * 8) + 2,
      '2024': Math.floor(Math.random() * 6) + 1,
    };
  });

  if (subjectSlug === 'maths') {
    return (
      <div className={styles.chapterPage}>
        <div className={styles.subjectSidebar}>
          <div className={styles.subjectSidebarHeader}>
            <h3>CUET UG</h3>
            <p>{SUBJECTS.length} Subjects</p>
          </div>
          {SUBJECTS.map((s) => (
            <Link
              key={s.slug}
              href={`/practice/${s.slug}`}
              className={`${styles.subjectTab} ${
                s.slug === subjectSlug ? styles.subjectTabActive : ''
              }`}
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
        
        <div className={styles.chapterContent} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', minHeight: '60vh', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-8)' }}>
          <div style={{ fontSize: '4rem', marginBottom: 'var(--space-4)' }}>{subject.icon}</div>
          <h1 style={{ fontSize: '2rem', marginBottom: 'var(--space-3)' }}>Mathematics</h1>
          <div style={{ padding: 'var(--space-2) var(--space-4)', background: 'var(--accent-soft)', color: 'var(--accent)', borderRadius: 'var(--radius-full)', fontWeight: 'bold', letterSpacing: '0.05em', marginBottom: 'var(--space-6)' }}>
            COMING SOON
          </div>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', lineHeight: 1.6, marginBottom: 'var(--space-6)' }}>
            We are currently working hard to compile and format the best practice questions for Mathematics. Stay tuned for updates!
          </p>
          <Link href="/practice" className="btn btn-primary">
            Explore Other Subjects
          </Link>
        </div>
      </div>
    );
  }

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

        {/* Filters bar (like Marks) */}
        <div className={styles.filters} id="chapter-filters">
          <button className={`${styles.filterBtn} ${styles.filterBtnActive}`}>
            🔍 Filter
          </button>
          <button className={styles.filterBtn}>All Chapters</button>
          <button className={styles.filterBtn}>All Units</button>
          <button className={styles.filterBtn}>Not Rated</button>
          <button className={styles.filterBtn}>Weak Chapters</button>
          <button className={styles.sortBtn}>↕ Sort</button>
        </div>

        <div className={styles.chapterCount}>
          Showing all chapters ({totalChapters})
        </div>

        {/* Chapter list */}
        <div className={`${styles.chapterList} stagger-children`} id="chapter-list">
          {subject.chapters.map((chapter, idx) => {
            const counts = mockYearCounts[chapter.id] || {};
            const totalQ = Object.values(counts).reduce((a, b) => a + b, 0);
            return (
              <div
                key={chapter.id}
                className={styles.chapterRow}
                id={`chapter-row-${chapter.slug}`}
                style={{ paddingRight: '16px', paddingLeft: 0, paddingBottom: 0, paddingTop: 0, overflow: 'hidden' }}
              >
                <Link
                  href={`/practice/${subjectSlug}/${chapter.slug}`}
                  style={{ display: 'flex', alignItems: 'center', flex: 1, minWidth: 0, textDecoration: 'none', color: 'inherit', padding: 'var(--space-4) var(--space-4)', gap: 'var(--space-4)' }}
                >
                  <div
                    className={styles.chapterRowIcon}
                    style={{ background: subject.bgColor }}
                  >
                    {CHAPTER_ICONS[idx % CHAPTER_ICONS.length]}
                  </div>
                  <span className={styles.chapterRowName}>{chapter.name}</span>
                  <div className={styles.chapterRowStats}>
                    {Object.entries(counts).map(([year, count]) => (
                      <span key={year} className={styles.chapterRowStat}>
                        <span className={styles.chapterRowStatYear}>{year}:</span>{' '}
                        <span className={styles.chapterRowStatCount}>{count} Qs</span>
                        <span className={styles.chapterRowStatSep}>|</span>
                      </span>
                    ))}
                  </div>
                  <span className={styles.chapterRowTotal}>
                    &gt;{totalQ} Qs
                  </span>
                </Link>
                <Link
                  href={`/practice/${subjectSlug}/${chapter.slug}?study=true`}
                  className="btn btn-secondary btn-sm"
                  style={{ flexShrink: 0, marginLeft: '8px', marginRight: '16px', zIndex: 2, whiteSpace: 'nowrap' }}
                  title="Study with AI before practicing"
                >
                  📚 Study with AI
                </Link>
                <Link
                  href={`/practice/${subjectSlug}/${chapter.slug}`}
                  className={styles.chapterRowArrow}
                  style={{ textDecoration: 'none', flexShrink: 0 }}
                >
                  ›
                </Link>
              </div>
            );
          })}
        </div>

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
