'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { SUBJECTS } from '@/lib/constants';
import styles from './performance.module.css';

export default function PerformanceDashboard({ initialAttempts, isLoggedIn }: { initialAttempts: any[], isLoggedIn: boolean }) {
  const attempts = initialAttempts;

  const stats = useMemo(() => {
    // We want to calculate progress uniquely per question, so a user answering the same question twice
    // doesn't artificially inflate their progress count beyond the total available.
    // However, since we override attempts in the DB now, attempts.length is the unique count!
    const totalQuestions = attempts.length;
    const correctAnswers = attempts.filter((a) => a.isCorrect).length;
    const accuracy = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;

    const subjectStats = SUBJECTS.map((subject) => {
      const subjectAttempts = attempts.filter((a) => a.subjectSlug === subject.slug);
      const subjectCorrect = subjectAttempts.filter((a) => a.isCorrect).length;
      
      const chapters = subject.chapters.map((chapter) => {
        const chapterAttempts = subjectAttempts.filter((a) => a.chapterSlug === chapter.slug);
        const chapterCorrect = chapterAttempts.filter((a) => a.isCorrect).length;
        return {
          ...chapter,
          attempts: chapterAttempts.length,
          correct: chapterCorrect,
          accuracy: chapterAttempts.length > 0 ? Math.round((chapterCorrect / chapterAttempts.length) * 100) : 0,
        };
      }).filter(c => c.attempts > 0);

      return {
        ...subject,
        attempts: subjectAttempts.length,
        correct: subjectCorrect,
        accuracy: subjectAttempts.length > 0 ? Math.round((subjectCorrect / subjectAttempts.length) * 100) : 0,
        chapters,
      };
    }).filter(s => s.attempts > 0);

    return { totalQuestions, correctAnswers, accuracy, subjectStats };
  }, [attempts]);

  if (!isLoggedIn) {
    return (
      <div className={styles.page}>
        <div className={styles.header}>
          <h1>Performance Dashboard</h1>
          <p>Track your practice progress over time</p>
        </div>
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>🔒</div>
          <h2>Login Required</h2>
          <p style={{ marginBottom: '16px' }}>Please log in to track your detailed analytics and progress.</p>
          <Link href="/login" className="btn btn-primary">
            Login
          </Link>
        </div>
      </div>
    );
  }

  if (attempts.length === 0) {
    return (
      <div className={styles.page}>
        <div className={styles.header}>
          <h1>Performance Dashboard</h1>
          <p>Track your practice progress over time</p>
        </div>
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📊</div>
          <h2>No data yet</h2>
          <p style={{ marginBottom: '16px' }}>Start practicing to see your analytics here.</p>
          <Link href="/practice" className="btn btn-primary">
            Start Practicing
          </Link>
        </div>
      </div>
    );
  }

  const getAccuracyClass = (acc: number) => {
    if (acc >= 75) return styles.good;
    if (acc >= 50) return styles.ok;
    return styles.poor;
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Performance Dashboard</h1>
        <p>Your practice analytics and weak areas</p>
      </div>

      <div className={styles.summaryGrid}>
        <div className={styles.card}>
          <span className={styles.cardTitle}>Questions Attempted</span>
          <span className={styles.cardValue}>{stats.totalQuestions}</span>
        </div>
        <div className={styles.card}>
          <span className={styles.cardTitle}>Overall Accuracy</span>
          <span className={styles.cardValue}>{stats.accuracy}%</span>
        </div>
        <div className={styles.card}>
          <span className={styles.cardTitle}>Total Correct</span>
          <span className={styles.cardValue} style={{ color: 'var(--success)' }}>
            {stats.correctAnswers}
          </span>
        </div>
        <div className={styles.card}>
          <span className={styles.cardTitle}>Total Incorrect</span>
          <span className={styles.cardValue} style={{ color: 'var(--error)' }}>
            {stats.totalQuestions - stats.correctAnswers}
          </span>
        </div>
      </div>

      <div className={styles.section}>
        <h2>Subject Breakdown</h2>
        <div className={styles.subjectGrid}>
          {stats.subjectStats.map((subject) => (
            <div key={subject.slug} className={styles.subjectCard}>
              <div className={styles.subjectHeader}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ background: subject.bgColor, padding: '4px', borderRadius: '4px' }}>
                    {subject.icon}
                  </div>
                  <span className={styles.subjectName}>{subject.name}</span>
                </div>
                <div className={styles.subjectStats}>
                  {subject.correct}/{subject.attempts} (<span className={getAccuracyClass(subject.accuracy)}>{subject.accuracy}%</span>)
                </div>
              </div>
              
              <div className="progress" style={{ marginBottom: '16px' }}>
                <div 
                  className={`progress-bar ${subject.accuracy >= 75 ? 'bg-success' : subject.accuracy >= 50 ? 'bg-warning' : 'bg-error'}`} 
                  style={{ width: `${subject.accuracy}%` }} 
                />
              </div>

              <div className={styles.chapterList}>
                {subject.chapters.map(chapter => (
                  <div key={chapter.slug} className={styles.chapterRow}>
                    <span className={styles.chapterName}>{chapter.name}</span>
                    <span className={`${styles.chapterAccuracy} ${getAccuracyClass(chapter.accuracy)}`}>
                      {chapter.accuracy}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
