'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { SUBJECTS } from '@/lib/constants';
import styles from './performance.module.css';

/** Format a Date to IST "YYYY-MM-DD" */
function toISTDateKey(date: Date): string {
  return date.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }); // YYYY-MM-DD
}

/** Format date for display, e.g. "Sat, 7 Jun" */
function formatDisplayDate(dateKey: string): string {
  const d = new Date(dateKey + 'T00:00:00+05:30');
  return d.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'Asia/Kolkata',
  });
}

/** Check if a dateKey is today in IST */
function isToday(dateKey: string): boolean {
  return dateKey === toISTDateKey(new Date());
}

/** Check if a dateKey is yesterday in IST */
function isYesterday(dateKey: string): boolean {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return dateKey === toISTDateKey(yesterday);
}

/** Get a human-friendly label for the date */
function getDateLabel(dateKey: string): string {
  if (isToday(dateKey)) return 'Today';
  if (isYesterday(dateKey)) return 'Yesterday';
  return formatDisplayDate(dateKey);
}

interface DayStat {
  dateKey: string;
  total: number;
  correct: number;
  incorrect: number;
  accuracy: number;
  subjects: string[];
}

export default function PerformanceDashboard({ initialAttempts, isLoggedIn }: { initialAttempts: any[], isLoggedIn: boolean }) {
  const attempts = initialAttempts;
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);
  const [expandedDays, setExpandedDays] = useState(false);

  const stats = useMemo(() => {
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

  // ── Day-wise stats ────────────────────────────
  const dailyStats = useMemo<DayStat[]>(() => {
    if (attempts.length === 0) return [];

    const dayMap = new Map<string, { total: number; correct: number; subjects: Set<string> }>();

    attempts.forEach((a) => {
      const dateKey = toISTDateKey(new Date(a.createdAt));
      const existing = dayMap.get(dateKey) || { total: 0, correct: 0, subjects: new Set<string>() };
      existing.total += 1;
      if (a.isCorrect) existing.correct += 1;
      if (a.subjectSlug) existing.subjects.add(a.subjectSlug);
      dayMap.set(dateKey, existing);
    });

    // Build sorted array (newest first)
    const days: DayStat[] = Array.from(dayMap.entries())
      .map(([dateKey, data]) => ({
        dateKey,
        total: data.total,
        correct: data.correct,
        incorrect: data.total - data.correct,
        accuracy: data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0,
        subjects: Array.from(data.subjects),
      }))
      .sort((a, b) => b.dateKey.localeCompare(a.dateKey));

    return days;
  }, [attempts]);

  // For the bar chart — last 14 days (fill missing days with 0)
  const chartData = useMemo(() => {
    const days: DayStat[] = [];
    const dayLookup = new Map(dailyStats.map(d => [d.dateKey, d]));
    
    for (let i = 13; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = toISTDateKey(d);
      const existing = dayLookup.get(key);
      days.push(existing || {
        dateKey: key,
        total: 0,
        correct: 0,
        incorrect: 0,
        accuracy: 0,
        subjects: [],
      });
    }
    return days;
  }, [dailyStats]);

  const maxDayTotal = useMemo(() => Math.max(...chartData.map(d => d.total), 1), [chartData]);

  // How many days to show in the table by default
  const VISIBLE_DAYS = 7;
  const visibleDailyStats = expandedDays ? dailyStats : dailyStats.slice(0, VISIBLE_DAYS);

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
          <p style={{ marginBottom: '16px' }}>Once you start practising, this page will show you:</p>
          <ul className={styles.emptyPreviewList}>
            <li>📅 A day-by-day chart of how much you practised and how well</li>
            <li>🎯 Your overall accuracy, split into correct and incorrect</li>
            <li>📚 A subject-wise breakdown so you can see which subject is lagging</li>
            <li>🔍 Chapter-level accuracy — your weakest chapters, ranked</li>
          </ul>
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

  const getBarColor = (acc: number) => {
    if (acc >= 75) return 'var(--success)';
    if (acc >= 50) return 'var(--warning)';
    if (acc > 0) return 'var(--error)';
    return 'var(--bg-elevated)';
  };

  // Find subject name from slug
  const getSubjectName = (slug: string) => {
    const s = SUBJECTS.find(sub => sub.slug === slug);
    return s ? s.name : slug;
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

      {/* ── Day-wise Performance Section ── */}
      <div className={styles.section}>
        <h2>📅 Daily Performance</h2>
        <p className={styles.sectionSubtitle}>Last 14 days activity</p>

        {/* Bar chart */}
        <div className={styles.chartContainer}>
          <div className={styles.chartBars}>
            {chartData.map((day) => {
              const heightPct = day.total > 0 ? Math.max((day.total / maxDayTotal) * 100, 8) : 4;
              const isHovered = hoveredDay === day.dateKey;
              const dayLabel = new Date(day.dateKey + 'T00:00:00+05:30')
                .toLocaleDateString('en-IN', { day: 'numeric', timeZone: 'Asia/Kolkata' });
              const weekDay = new Date(day.dateKey + 'T00:00:00+05:30')
                .toLocaleDateString('en-IN', { weekday: 'narrow', timeZone: 'Asia/Kolkata' });

              return (
                <div
                  key={day.dateKey}
                  className={`${styles.chartBarGroup} ${isHovered ? styles.chartBarGroupHovered : ''}`}
                  onMouseEnter={() => setHoveredDay(day.dateKey)}
                  onMouseLeave={() => setHoveredDay(null)}
                >
                  {/* Tooltip */}
                  {isHovered && day.total > 0 && (
                    <div className={styles.chartTooltip}>
                      <strong>{getDateLabel(day.dateKey)}</strong>
                      <span>{day.total} Q · {day.accuracy}% acc</span>
                      <span style={{ color: 'var(--success)', fontSize: '0.7rem' }}>✓ {day.correct}</span>
                      <span style={{ color: 'var(--error)', fontSize: '0.7rem' }}>✗ {day.incorrect}</span>
                    </div>
                  )}
                  {/* Bar */}
                  <div className={styles.chartBarTrack}>
                    <div
                      className={styles.chartBar}
                      style={{
                        height: `${heightPct}%`,
                        background: day.total > 0
                          ? getBarColor(day.accuracy)
                          : 'var(--bg-tertiary)',
                        opacity: day.total === 0 ? 0.3 : 1,
                      }}
                    />
                  </div>
                  {/* Labels */}
                  <span className={styles.chartDayLabel}>{dayLabel}</span>
                  <span className={styles.chartWeekdayLabel}>{weekDay}</span>
                </div>
              );
            })}
          </div>
          {/* Y axis label */}
          <div className={styles.chartYAxis}>
            <span>{maxDayTotal}</span>
            <span>{Math.round(maxDayTotal / 2)}</span>
            <span>0</span>
          </div>
        </div>

        {/* Day-wise table */}
        <div className={styles.dailyTable}>
          <div className={styles.dailyTableHeader}>
            <span className={styles.dailyColDate}>Date</span>
            <span className={styles.dailyColStat}>Attempted</span>
            <span className={styles.dailyColStat}>Correct</span>
            <span className={styles.dailyColStat}>Incorrect</span>
            <span className={styles.dailyColStat}>Accuracy</span>
            <span className={styles.dailyColSubjects}>Subjects</span>
          </div>
          {visibleDailyStats.map((day) => (
            <div
              key={day.dateKey}
              className={`${styles.dailyRow} ${isToday(day.dateKey) ? styles.dailyRowToday : ''}`}
            >
              <span className={styles.dailyColDate}>
                <span className={styles.dailyDateLabel}>{getDateLabel(day.dateKey)}</span>
                {isToday(day.dateKey) && <span className={styles.todayBadge}>Today</span>}
              </span>
              <span className={styles.dailyColStat}>
                <span className={styles.dailyStatValue}>{day.total}</span>
              </span>
              <span className={styles.dailyColStat}>
                <span className={styles.dailyStatValue} style={{ color: 'var(--success)' }}>{day.correct}</span>
              </span>
              <span className={styles.dailyColStat}>
                <span className={styles.dailyStatValue} style={{ color: 'var(--error)' }}>{day.incorrect}</span>
              </span>
              <span className={styles.dailyColStat}>
                <span className={`${styles.dailyAccuracy} ${getAccuracyClass(day.accuracy)}`}>
                  {day.accuracy}%
                </span>
              </span>
              <span className={styles.dailyColSubjects}>
                {day.subjects.map(slug => (
                  <span key={slug} className={styles.dailySubjectChip}>{getSubjectName(slug)}</span>
                ))}
              </span>
            </div>
          ))}
        </div>

        {dailyStats.length > VISIBLE_DAYS && (
          <button
            className={styles.showMoreBtn}
            onClick={() => setExpandedDays(!expandedDays)}
            id="toggle-daily-stats"
          >
            {expandedDays ? '▲ Show Less' : `▼ Show All ${dailyStats.length} Days`}
          </button>
        )}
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
