'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Bell, Target, TrendingUp, Zap, Award, ChevronRight } from 'lucide-react';
import { SUBJECTS, EXAM_INFO } from '@/lib/constants';
import styles from './page.module.css';

/* ── Animation Helpers ──────────────────────────────────── */
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const } },
};

/* ── Subject card gradient map ──────────────────────────── */
const SUBJECT_GRADIENTS: Record<string, string> = {
  economics: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
  maths:     'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
  bst:       'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
  accounts:  'linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)',
};

/* ── Quick stat data ────────────────────────────────────── */
const STATS = [
  { icon: <Target size={18} />, value: '0', label: 'Questions Solved', bg: 'var(--accent-soft)', color: 'var(--accent)' },
  { icon: <Zap size={18} />,    value: '0',  label: 'Day Streak',       bg: 'var(--warning-soft)', color: 'var(--warning)' },
  { icon: <TrendingUp size={18} />, value: '—', label: 'Accuracy',     bg: 'var(--success-soft)', color: 'var(--success)' },
  { icon: <Award size={18} />,  value: '—',  label: 'Rank',            bg: 'var(--info-soft)',    color: 'var(--info)' },
];



/* ── Goal milestones ────────────────────────────────────── */
const MILESTONES = ['0', '10', '20', '30'];

export default function Home() {
  const [dailyProgress] = useState(0); // out of 30

  const percent = Math.round((dailyProgress / 30) * 100);

  return (
    <div className={styles.dashboard}>
      {/* ─── Greeting ─────────────────────────────────── */}
      <motion.section
        className={styles.greeting}
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <motion.div className={styles.greetingLeft} variants={fadeUp}>
          <h1 className={styles.greetingTitle}>Hey, Student! 👋</h1>
          <p className={styles.greetingSubtitle}>Let&apos;s crush your CUET prep today</p>
        </motion.div>

        <motion.div className={styles.greetingRight} variants={fadeUp}>
          <span className={styles.examBadge}>
            🎓 {EXAM_INFO.name} 2026
          </span>
          <button className={styles.notifBtn} aria-label="Notifications" id="home-notifications">
            <Bell size={18} />
            <span className={styles.notifDot} />
          </button>
        </motion.div>
      </motion.section>

      {/* ─── Daily Goal ───────────────────────────────── */}
      <motion.section className={styles.dailyGoal} variants={fadeUp} initial="hidden" animate="show">
        <div className={styles.dailyGoalTop}>
          <div className={styles.dailyGoalLabel}>
            <div className={styles.dailyGoalIcon}>🎯</div>
            <div>
              <div className={styles.dailyGoalTitle}>Your Daily Goal</div>
              <div className={styles.dailyGoalCount}>{dailyProgress}/30 Questions</div>
            </div>
          </div>
          <span className={styles.dailyGoalPercent}>{percent}%</span>
        </div>

        <div className={styles.progressTrack}>
          <div className={styles.progressFill} style={{ width: `${percent}%` }} />
        </div>

        <div className={styles.milestones}>
          {MILESTONES.map((m, i) => (
            <span key={i} className={`${styles.milestone} ${dailyProgress >= Number(m) && Number(m) > 0 ? styles.milestoneDone : ''}`}>
              {Number(m) > 0 && dailyProgress >= Number(m) ? '✓ ' : ''}{m} Qs
            </span>
          ))}
        </div>
      </motion.section>

      {/* ─── Quick Stats ──────────────────────────────── */}
      <motion.section
        className={styles.statsGrid}
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        {STATS.map((stat, i) => (
          <motion.div key={i} className={styles.statCard} variants={fadeUp}>
            <div className={styles.statIcon} style={{ background: stat.bg, color: stat.color }}>
              {stat.icon}
            </div>
            <div className={styles.statValue}>{stat.value}</div>
            <div className={styles.statLabel}>{stat.label}</div>
          </motion.div>
        ))}
      </motion.section>

      {/* ─── PYQ Bank ─────────────────────────────────── */}
      <motion.section variants={fadeUp} initial="hidden" animate="show">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Chapter-wise PYQ Bank</h2>
          <Link href="/practice" className={styles.sectionLink}>
            View All <ChevronRight size={14} />
          </Link>
        </div>

        <div className={styles.scrollRow} style={{ marginTop: 'var(--space-4)' }}>
          {SUBJECTS.map((subject) => (
            <Link
              key={subject.id}
              href={`/practice/${subject.slug}`}
              className={styles.subjectCard}
              style={{ background: SUBJECT_GRADIENTS[subject.slug] || 'var(--accent-gradient)' }}
              id={`home-subject-${subject.slug}`}
            >
              <span className={styles.subjectCardIcon}>{subject.icon}</span>
              <span className={styles.subjectCardName}>{subject.name}</span>
              <span className={styles.subjectCardMeta}>{subject.chapters.length} chapters</span>
              <span className={styles.subjectCardArrow}>→</span>
            </Link>
          ))}
        </div>
      </motion.section>

    </div>
  );
}
