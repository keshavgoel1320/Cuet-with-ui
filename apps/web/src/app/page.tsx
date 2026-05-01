'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Bell, Target, TrendingUp, Zap, Award, Calendar, ChevronRight } from 'lucide-react';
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
  english:   'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
  bst:       'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
  gat:       'linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)',
};

/* ── Quick stat data ────────────────────────────────────── */
const STATS = [
  { icon: <Target size={18} />, value: '0', label: 'Questions Solved', bg: 'var(--accent-soft)', color: 'var(--accent)' },
  { icon: <Zap size={18} />,    value: '0',  label: 'Day Streak',       bg: 'var(--warning-soft)', color: 'var(--warning)' },
  { icon: <TrendingUp size={18} />, value: '—', label: 'Accuracy',     bg: 'var(--success-soft)', color: 'var(--success)' },
  { icon: <Award size={18} />,  value: '—',  label: 'Rank',            bg: 'var(--info-soft)',    color: 'var(--info)' },
];

/* ── Upcoming events ────────────────────────────────────── */
const EVENTS = [
  { month: 'May', day: '15', title: 'CUET 2026 Registration Opens', desc: 'NTA portal opens for UG registration', badge: 'Upcoming' },
  { month: 'Jul', day: '10', title: 'Admit Card Release', desc: 'Download from NTA official website', badge: 'Upcoming' },
  { month: 'Aug', day: '01', title: 'CUET UG 2026 Exam', desc: 'Computer-based test across centres', badge: 'Exam Day' },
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

      {/* ─── Continue Where You Left Off ──────────────── */}
      <motion.section variants={fadeUp} initial="hidden" animate="show">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Continue Where You Left Off</h2>
        </div>

        <div className={styles.continueCard} style={{ marginTop: 'var(--space-4)' }}>
          <div className={styles.continueLeft}>
            <div className={styles.continueIcon} style={{ background: 'var(--subject-economics-bg)', color: 'var(--subject-economics)' }}>
              📊
            </div>
            <div className={styles.continueInfo}>
              <h4>Indian Economy 1950-1990</h4>
              <p>Economics • 0 questions completed</p>
            </div>
          </div>
          <Link href="/practice/economics" className={styles.continueBtn}>
            Resume <ArrowRight size={14} />
          </Link>
        </div>
      </motion.section>

      {/* ─── Promo Banner ─────────────────────────────── */}
      <motion.section
        className={styles.banner}
        variants={fadeUp}
        initial="hidden"
        animate="show"
      >
        <div className={styles.bannerContent}>
          <span className={styles.bannerTag}>🔥 New</span>
          <h3 className={styles.bannerTitle}>CUET 2026 Test Series</h3>
          <p className={styles.bannerDesc}>
            Full-length mock tests with NTA-pattern questions, detailed analytics, and All India Rank.
          </p>
        </div>
        <Link href="/tests" className={styles.bannerCta}>
          Start Free Mock <ArrowRight size={14} />
        </Link>
      </motion.section>

      {/* ─── Subject Resources ────────────────────────── */}
      <motion.section variants={fadeUp} initial="hidden" animate="show">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Subject-wise Resources</h2>
          <Link href="/practice" className={styles.sectionLink}>
            Browse All <ChevronRight size={14} />
          </Link>
        </div>

        <div className={styles.scrollRow} style={{ marginTop: 'var(--space-4)' }}>
          {SUBJECTS.map((subject) => (
            <Link
              key={`res-${subject.id}`}
              href={`/practice/${subject.slug}`}
              className={styles.subjectCard}
              style={{
                background: `${SUBJECT_GRADIENTS[subject.slug] || 'var(--accent-gradient)'}`,
                opacity: 0.9,
                minHeight: '150px',
              }}
              id={`home-resource-${subject.slug}`}
            >
              <span className={styles.subjectCardIcon}>{subject.icon}</span>
              <span className={styles.subjectCardName}>{subject.name}</span>
              <span className={styles.subjectCardMeta}>NCERT Notes & PYQs</span>
            </Link>
          ))}
        </div>
      </motion.section>

      {/* ─── Upcoming Events ──────────────────────────── */}
      <motion.section variants={fadeUp} initial="hidden" animate="show">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Upcoming CUET Events</h2>
        </div>

        <div className={styles.eventsGrid} style={{ marginTop: 'var(--space-4)' }}>
          {EVENTS.map((event, i) => (
            <div key={i} className={styles.eventCard}>
              <div className={styles.eventDate}>
                <span className={styles.eventMonth}>{event.month}</span>
                <span className={styles.eventDay}>{event.day}</span>
              </div>
              <div className={styles.eventInfo}>
                <h4>{event.title}</h4>
                <p>{event.desc}</p>
                <span className={styles.eventBadge}>{event.badge}</span>
              </div>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
