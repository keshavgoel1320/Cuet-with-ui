import Link from 'next/link';
import { SUBJECTS } from '@/lib/constants';
import styles from './practice.module.css';

export const metadata = {
  title: 'Practice — CUET Prep',
  description: 'Browse CUET subjects and chapters to practice previous year questions.',
};

export default function PracticePage() {
  return (
    <div className={styles.practice}>
      <div className={styles.header}>
        <h1>Practice Questions</h1>
        <p>Select a subject to start chapter-wise practice</p>
      </div>

      <div className={styles.subjectList}>
        {[...SUBJECTS].sort((a, b) => a.name.localeCompare(b.name)).map((subject) => (
          <Link
            key={subject.slug}
            href={`/practice/${subject.slug}`}
            className={styles.subjectRow}
            id={`practice-subject-${subject.slug}`}
          >
            <div className={styles.subjectLeft}>
              <div
                className={styles.subjectIcon}
                style={{ background: subject.bgColor }}
              >
                {subject.icon}
              </div>
              <div className={styles.subjectInfo}>
                <h3>{subject.name}</h3>
                <p>{subject.chapters.length} chapters</p>
              </div>
            </div>
            <div className={styles.subjectRight}>
              <span className="badge badge-muted">CUET UG</span>
              <span className={styles.arrow}>›</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
