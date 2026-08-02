'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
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

export default function HomeClient({ stats, isLoggedIn, targetYear, userName }: { stats: any, isLoggedIn: boolean, targetYear: number, userName: string | null }) {
  const percent = Math.min(Math.round((stats.dailyProgress / 30) * 100), 100);

  /* ── Live countdown state ── */
  const [countdown, setCountdown] = useState(() => getCountdown(targetYear));
  useEffect(() => {
    const timer = setInterval(() => setCountdown(getCountdown(targetYear)), 60_000);
    return () => clearInterval(timer);
  }, [targetYear]);

  /* ── Tooltip state for feature cards ── */
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  /* ── Display name: use logged-in user's name or fallback ── */
  const displayName = userName || 'Student';

  const STATS = [
    { icon: <Target size={18} />, value: stats.questionsSolved.toString(), label: 'Questions Solved', bg: 'var(--accent-soft)', color: 'var(--accent)' },
    { icon: <TrendingUp size={18} />, value: `${stats.accuracy}%`, label: 'Accuracy', bg: 'var(--success-soft)', color: 'var(--success)' },
    { icon: <Zap size={18} />, value: '1', label: 'Day Streak', bg: 'var(--warning-soft)', color: 'var(--warning)' }, // Streak logic placeholder
  ];

  return (
    <div className={styles.dashboard}>
      {/* ─── Greeting (moved to top) ──────────────────── */}
      <motion.section
        className={styles.greeting}
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <motion.div className={styles.greetingLeft} variants={fadeUp}>
          <h1 className={styles.greetingTitle}>Hey, {displayName}! 👋</h1>
          <p className={styles.greetingSubtitle}>Let&apos;s crush your preparation today</p>
        </motion.div>

        <motion.div className={styles.greetingRight} variants={fadeUp}>
          <span className={styles.examBadge}>
            🎓 Book Buddy
          </span>
        </motion.div>
      </motion.section>

      {/* ─── CUET Countdown Bar (moved below greeting) ── */}
      <motion.div
        className={styles.countdownBar}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={styles.countdownGlow} />
        <div className={styles.countdownContent}>
          <span className={styles.countdownLabel}>⏳ {targetYear} Exam Countdown</span>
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

      {/* ─── How Book Buddy Works — Showcase ──────────── */}
      <motion.section className={styles.showcaseSection} variants={fadeUp} initial="hidden" animate="show">
        <div className={styles.showcaseHeading}>
          <span className={styles.showcaseTag}>Getting Started</span>
          <h2 className={styles.showcaseTitle}>How Book Buddy works</h2>
          <p className={styles.showcaseSubtitle}>Your steps from a blank page to knowing exactly what to revise</p>
        </div>

        <div className={styles.showcaseGrid}>
          {/* Step 1 — Chapter Summary */}
          <motion.div className={styles.showcaseCard} variants={fadeUp}>
            <div className={styles.showcaseStep}>1</div>
            <div className={styles.showcaseCardContent}>
              <h3 className={styles.showcaseCardTitle}>📖 Read AI Chapter Summaries</h3>
              <p className={styles.showcaseCardDesc}>
                Pick any chapter and get an AI-generated summary — key concepts, definitions, formulas, and what CUET loves to test, all in one page.
              </p>
              {/* Mini preview mockup */}
              <div className={styles.showcasePreview}>
                <div className={styles.previewHeader}>
                  <span className={styles.previewDot} style={{background: '#ef4444'}} />
                  <span className={styles.previewDot} style={{background: '#f59e0b'}} />
                  <span className={styles.previewDot} style={{background: '#22c55e'}} />
                  <span className={styles.previewTab}>Chapter Summary</span>
                </div>
                <div className={styles.previewBody}>
                  <div className={styles.previewTitle}>Sets</div>
                  <div className={styles.previewMeta}>Class 11 · NCERT</div>
                  <div className={styles.previewSection}>Overview</div>
                  <div className={styles.previewLine} style={{width: '100%'}} />
                  <div className={styles.previewLine} style={{width: '85%'}} />
                  <div className={styles.previewSection}>Key Concepts</div>
                  <div className={styles.previewBullet}>A set is a collection of unique objects…</div>
                  <div className={styles.previewBullet}>Set operations: union, intersection…</div>
                  <div className={styles.previewBullet}>Types: finite, infinite, empty sets</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Step 2 — Ask AI to generate MCQs */}
          <motion.div className={styles.showcaseCard} variants={fadeUp}>
            <div className={styles.showcaseStep}>2</div>
            <div className={styles.showcaseCardContent}>
              <h3 className={styles.showcaseCardTitle}>🤖 Ask AI to Generate MCQs</h3>
              <p className={styles.showcaseCardDesc}>
                Type any topic — &quot;generate MCQs on bonds&quot; — and instantly get CUET-style questions with 4 options. Practice on demand, any time.
              </p>
              {/* Mini preview mockup */}
              <div className={styles.showcasePreview}>
                <div className={styles.previewHeader}>
                  <span className={styles.previewDot} style={{background: '#ef4444'}} />
                  <span className={styles.previewDot} style={{background: '#f59e0b'}} />
                  <span className={styles.previewDot} style={{background: '#22c55e'}} />
                  <span className={styles.previewTab}>Ask NCERT · AI</span>
                </div>
                <div className={styles.previewBody}>
                  <div className={styles.previewChatBubble}>generate a mcq on the topic of bond</div>
                  <div className={styles.previewQuestion}>
                    <strong>Q1.</strong> What is the term for a bond issued at a discount and redeemed at par?
                  </div>
                  <div className={styles.previewOptions}>
                    <span className={styles.previewOption}><span className={styles.previewOptLabel}>A</span> Zero Coupon Bond</span>
                    <span className={styles.previewOption}><span className={styles.previewOptLabel}>B</span> Coupon Rate Bond</span>
                    <span className={styles.previewOption}><span className={styles.previewOptLabel}>C</span> Registered Bond</span>
                    <span className={styles.previewOption}><span className={styles.previewOptLabel}>D</span> Bearer Bond</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Step 3 — Check Answer & AI Explanation */}
          <motion.div className={styles.showcaseCard} variants={fadeUp}>
            <div className={styles.showcaseStep}>3</div>
            <div className={styles.showcaseCardContent}>
              <h3 className={styles.showcaseCardTitle}>✅ Get AI Explanations Instantly</h3>
              <p className={styles.showcaseCardDesc}>
                Check your answer and see exactly why it&apos;s right or wrong. AI explains the concept step-by-step — ask follow-ups until you truly get it.
              </p>
              {/* Mini preview mockup */}
              <div className={styles.showcasePreview}>
                <div className={styles.previewHeader}>
                  <span className={styles.previewDot} style={{background: '#ef4444'}} />
                  <span className={styles.previewDot} style={{background: '#f59e0b'}} />
                  <span className={styles.previewDot} style={{background: '#22c55e'}} />
                  <span className={styles.previewTab}>Answer Result</span>
                </div>
                <div className={styles.previewBody}>
                  <div className={styles.previewResultRow}>
                    <span className={styles.previewCorrect}>✓ Correct: A — Zero Coupon Bond</span>
                  </div>
                  <div className={styles.previewResultRow}>
                    <span className={styles.previewWrong}>✗ You marked: C — Registered Bond</span>
                  </div>
                  <div className={styles.previewExplanation}>
                    <div className={styles.previewExplLabel}>💡 Explanation</div>
                    <div className={styles.previewExplText}>A Zero Coupon Bond is issued at a discount and redeemed at par, with no interest payments before maturity…</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Step 4 — Track & Bookmark */}
          <motion.div className={styles.showcaseCard} variants={fadeUp}>
            <div className={styles.showcaseStep}>4</div>
            <div className={styles.showcaseCardContent}>
              <h3 className={styles.showcaseCardTitle}>📊 Track Progress & Bookmark</h3>
              <p className={styles.showcaseCardDesc}>
                See your accuracy chapter-by-chapter, bookmark tough questions for revision, and focus on your weak areas with data-driven insights.
              </p>
              {/* Mini preview mockup */}
              <div className={styles.showcasePreview}>
                <div className={styles.previewHeader}>
                  <span className={styles.previewDot} style={{background: '#ef4444'}} />
                  <span className={styles.previewDot} style={{background: '#f59e0b'}} />
                  <span className={styles.previewDot} style={{background: '#22c55e'}} />
                  <span className={styles.previewTab}>Performance</span>
                </div>
                <div className={styles.previewBody}>
                  <div className={styles.previewStatRow}>
                    <span>Economics</span>
                    <div className={styles.previewBarTrack}><div className={styles.previewBarFill} style={{width: '78%', background: 'var(--success)'}} /></div>
                    <span className={styles.previewPercent}>78%</span>
                  </div>
                  <div className={styles.previewStatRow}>
                    <span>Accounts</span>
                    <div className={styles.previewBarTrack}><div className={styles.previewBarFill} style={{width: '62%', background: 'var(--warning)'}} /></div>
                    <span className={styles.previewPercent}>62%</span>
                  </div>
                  <div className={styles.previewStatRow}>
                    <span>BST</span>
                    <div className={styles.previewBarTrack}><div className={styles.previewBarFill} style={{width: '85%', background: 'var(--accent)'}} /></div>
                    <span className={styles.previewPercent}>85%</span>
                  </div>
                  <div className={styles.previewBookmark}>🔖 12 bookmarked questions for revision</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* ─── Features ─────────────────────────────────── */}
      <motion.section className={styles.featuresSection} variants={fadeUp} initial="hidden" animate="show">
        <div className={styles.featuresHeading}>
          <div className={styles.featuresTitle}>AI-powered CUET prep, built different</div>
          <div className={styles.featuresSubtitle}>Not just questions — understand every concept deeply with AI at every step</div>
        </div>
        <div className={styles.featuresGrid}>
          {[
            { icon: '🧠', bg: 'var(--accent-soft)', color: 'var(--accent)', title: 'AI Explanation on Every Question', desc: 'Stuck on a question? Get a detailed, step-by-step AI explanation instantly — no more guessing why you got it wrong.', tooltip: 'Every question comes with an AI-generated step-by-step breakdown. Tap the "Explain" button after answering to see why the correct answer is right, why yours was wrong, and the underlying concept — all in simple language.' },
            { icon: '💬', bg: 'var(--success-soft)', color: 'var(--success)', title: 'Follow-up Until You Get It', desc: 'Ask follow-up questions on any explanation. The AI keeps going until you actually understand the concept.', tooltip: 'Don\'t just read the explanation — ask follow-up questions! The AI will re-explain using analogies, examples, or simpler terms until the concept clicks. It\'s like having a personal tutor available 24/7.' },
            { icon: '📖', bg: 'var(--warning-soft)', color: 'var(--warning)', title: 'Chapter Summaries', desc: 'Before you practice, read an AI-generated summary of the entire chapter — key concepts, formulas, and what CUET loves to ask.', tooltip: 'Each chapter has a concise AI summary covering all key definitions, formulas, important dates, and frequently tested concepts. Read it before practising to build a strong foundation.' },
            { icon: '🔍', bg: 'var(--accent-soft)', color: 'var(--accent)', title: 'Ask AI Anything', desc: 'Ask any CUET topic question and get answers grounded in your actual NCERT textbooks, with sources cited.', tooltip: 'Type any doubt — "What is the difference between GDP and GNP?" or "Explain Photoelectric Effect" — and get a clear, NCERT-aligned answer with the exact chapter and page reference so you can verify it yourself.' },
            { icon: '📚', bg: 'var(--success-soft)', color: 'var(--success)', title: 'Chapter-wise Practice', desc: 'Solve previous year CUET questions organised by chapter, so you can focus on exactly what needs work.', tooltip: 'All previous year CUET questions are sorted chapter-by-chapter across subjects. Pick any chapter, solve questions, and track your progress. No need to hunt through papers — everything is organised for you.' },
            { icon: '📊', bg: 'var(--warning-soft)', color: 'var(--warning)', title: 'Track What You\'re Weak At', desc: 'See your accuracy chapter-by-chapter and question-by-question so you know exactly where to focus.', tooltip: 'Your dashboard shows accuracy for each chapter and subject. Identify weak areas instantly, revisit those chapters, and watch your scores improve over time. Data-driven preparation = smarter results.' },
          ].map((f, i) => (
            <div
              key={i}
              className={styles.featureCard}
              onMouseEnter={() => setHoveredFeature(i)}
              onMouseLeave={() => setHoveredFeature(null)}
            >
              <div className={styles.featureIcon} style={{ background: f.bg, color: f.color }}>{f.icon}</div>
              <div className={styles.featureTitle}>{f.title}</div>
              <div className={styles.featureDesc}>{f.desc}</div>
              <AnimatePresence>
                {hoveredFeature === i && (
                  <motion.div
                    className={styles.featureTooltip}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                  >
                    {f.tooltip}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </motion.section>

    </div>
  );
}
