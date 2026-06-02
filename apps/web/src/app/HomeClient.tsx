'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Bell, Target, TrendingUp, Zap, ChevronRight } from 'lucide-react';
import { EXAM_INFO } from '@/lib/constants';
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

/* ── Goal milestones ────────────────────────────────────── */
const MILESTONES = ['0', '10', '20', '30'];

function getCountdown(targetYear: number) {
  const CUET_EXAM_DATE = new Date(`${targetYear}-05-15T09:00:00+05:30`);
  const now = new Date();
  const diff = CUET_EXAM_DATE.getTime() - now.getTime();
  if (diff <= 0) return { months: 0, days: 0, hours: 0, minutes: 0, totalDays: 0 };

  const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
  const months = Math.floor(totalDays / 30);
  const days = totalDays % 30;
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  return { months, days, hours, minutes, totalDays };
}

export default function HomeClient({ stats, isLoggedIn, targetYear }: { stats: any, isLoggedIn: boolean, targetYear: number }) {
  const percent = Math.min(Math.round((stats.dailyProgress / 30) * 100), 100);

  /* ── Live countdown state ── */
  const [countdown, setCountdown] = useState(() => getCountdown(targetYear));
  useEffect(() => {
    const timer = setInterval(() => setCountdown(getCountdown(targetYear)), 60_000);
    return () => clearInterval(timer);
  }, [targetYear]);

  const STATS = [
    { icon: <Target size={18} />, value: stats.questionsSolved.toString(), label: 'Questions Solved', bg: 'var(--accent-soft)', color: 'var(--accent)' },
    { icon: <TrendingUp size={18} />, value: `${stats.accuracy}%`, label: 'Accuracy', bg: 'var(--success-soft)', color: 'var(--success)' },
    { icon: <Zap size={18} />, value: '1', label: 'Day Streak', bg: 'var(--warning-soft)', color: 'var(--warning)' }, // Streak logic placeholder
  ];

  return (
    <div className={styles.dashboard}>
      {/* ─── CUET Countdown Bar ───────────────────────── */}
      <motion.div
        className={styles.countdownBar}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={styles.countdownGlow} />
        <div className={styles.countdownContent}>
          <span className={styles.countdownLabel}>⏳ CUET {targetYear} Exam Countdown</span>
          <div className={styles.countdownCenter}>
            <span className={styles.countdownValue}>{countdown.months}</span>
            <span className={styles.countdownUnitLabel}>months left</span>
          </div>
          <div className={styles.countdownTrack}>
            <div
              className={styles.countdownFill}
              style={{ width: `${Math.min(100, Math.max(2, ((12 - countdown.months) / 12) * 100))}%` }}
            />
          </div>
          <div className={styles.countdownRange}>
            <span>Jun {targetYear - 1}</span>
            <span>May {targetYear}</span>
          </div>
        </div>
      </motion.div>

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
            🎓 {EXAM_INFO.name} {targetYear}
          </span>
        </motion.div>
      </motion.section>

      {/* ─── Daily Goal ───────────────────────────────── */}
      <motion.section className={styles.dailyGoal} variants={fadeUp} initial="hidden" animate="show">
        <div className={styles.dailyGoalTop}>
          <div className={styles.dailyGoalLabel}>
            <div className={styles.dailyGoalIcon}>🎯</div>
            <div>
              <div className={styles.dailyGoalTitle}>Your Daily Goal</div>
              <div className={styles.dailyGoalCount}>{stats.dailyProgress}/30 Questions</div>
            </div>
          </div>
          <span className={styles.dailyGoalPercent}>{percent}%</span>
        </div>

        <div className={styles.progressTrack}>
          <div className={styles.progressFill} style={{ width: `${percent}%` }} />
        </div>

        <div className={styles.milestones}>
          {MILESTONES.map((m, i) => (
            <span key={i} className={`${styles.milestone} ${stats.dailyProgress >= Number(m) && Number(m) > 0 ? styles.milestoneDone : ''}`}>
              {Number(m) > 0 && stats.dailyProgress >= Number(m) ? '✓ ' : ''}{m} Qs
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

    </div>
  );
}
