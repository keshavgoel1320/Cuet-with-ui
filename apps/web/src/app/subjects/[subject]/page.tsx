'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import styles from './subject-chapters.module.css';

/* ── Chapter data (mirrors backend chapter_index.py) ── */
const CHAPTER_DATA: Record<string, { name: string; icon: string; classes: Record<number, { name: string; slug: string }[]> }> = {
  maths: {
    name: 'Mathematics',
    icon: '📐',
    classes: {
      11: [
        { name: 'Sets', slug: 'sets' },
        { name: 'Relations and Functions', slug: 'relations-and-functions' },
        { name: 'Trigonometric Functions', slug: 'trigonometric-functions' },
        { name: 'Complex Numbers and Quadratic Equations', slug: 'complex-numbers-quadratic-equations' },
        { name: 'Linear Inequalities', slug: 'linear-inequalities' },
        { name: 'Permutations and Combinations', slug: 'permutations-and-combinations' },
        { name: 'Binomial Theorem', slug: 'binomial-theorem' },
        { name: 'Sequences and Series', slug: 'sequences-and-series' },
        { name: 'Straight Lines', slug: 'straight-lines' },
        { name: 'Conic Sections', slug: 'conic-sections' },
        { name: 'Introduction to Three Dimensional Geometry', slug: 'introduction-to-three-dimensional-geometry' },
        { name: 'Limits and Derivatives', slug: 'limits-and-derivatives' },
        { name: 'Statistics', slug: 'statistics' },
        { name: 'Probability', slug: 'probability' },
      ],
      12: [
        { name: 'Relations and Functions', slug: 'relations-and-functions' },
        { name: 'Inverse Trigonometric Functions', slug: 'inverse-trigonometric-functions' },
        { name: 'Matrices', slug: 'matrices' },
        { name: 'Determinants', slug: 'determinants' },
        { name: 'Continuity and Differentiability', slug: 'continuity-and-differentiability' },
        { name: 'Application of Derivatives', slug: 'application-of-derivatives' },
        { name: 'Integrals', slug: 'integrals' },
        { name: 'Application of Integrals', slug: 'application-of-integrals' },
        { name: 'Differential Equations', slug: 'differential-equations' },
        { name: 'Vector Algebra', slug: 'vector-algebra' },
        { name: 'Three Dimensional Geometry', slug: 'three-dimensional-geometry' },
        { name: 'Linear Programming', slug: 'linear-programming' },
        { name: 'Probability', slug: 'probability' },
      ],
    },
  },
  accounts: {
    name: 'Accountancy',
    icon: '📒',
    classes: {
      11: [
        { name: 'Introduction to Accounting', slug: 'introduction-to-accounting' },
        { name: 'Theory Base of Accounting', slug: 'theory-base-of-accounting' },
        { name: 'Recording of Transactions – I', slug: 'recording-of-transactions-i' },
        { name: 'Recording of Transactions – II', slug: 'recording-of-transactions-ii' },
        { name: 'Bank Reconciliation Statement', slug: 'bank-reconciliation-statement' },
        { name: 'Trial Balance and Rectification of Errors', slug: 'trial-balance-rectification-of-errors' },
        { name: 'Depreciation, Provisions and Reserves', slug: 'depreciation-provisions-and-reserves' },
        { name: 'Bills of Exchange', slug: 'bills-of-exchange' },
        { name: 'Financial Statements – I', slug: 'financial-statements-i' },
        { name: 'Financial Statements – II', slug: 'financial-statements-ii' },
      ],
      12: [
        { name: 'Accounting for Partnership: Basic Concepts', slug: 'accounting-for-partnership-basic-concepts' },
        { name: 'Reconstitution – Admission of a Partner', slug: 'reconstitution-admission-of-partner' },
        { name: 'Reconstitution – Retirement/Death of a Partner', slug: 'reconstitution-retirement-death-of-partner' },
        { name: 'Dissolution of Partnership Firm', slug: 'dissolution-of-partnership-firm' },
        { name: 'Accounting for Share Capital', slug: 'accounting-for-share-capital' },
        { name: 'Issue and Redemption of Debentures', slug: 'issue-and-redemption-of-debentures' },
        { name: 'Financial Statements of a Company', slug: 'financial-statements-of-a-company' },
        { name: 'Analysis of Financial Statements', slug: 'analysis-of-financial-statements' },
        { name: 'Accounting Ratios', slug: 'accounting-ratios' },
        { name: 'Cash Flow Statement', slug: 'cash-flow-statement' },
      ],
    },
  },
  bst: {
    name: 'Business Studies',
    icon: '💼',
    classes: {
      11: [
        { name: 'Business, Trade and Commerce', slug: 'business-trade-and-commerce' },
        { name: 'Forms of Business Organisation', slug: 'forms-of-business-organisation' },
        { name: 'Private, Public and Global Enterprises', slug: 'private-public-and-global-enterprises' },
        { name: 'Business Services', slug: 'business-services' },
        { name: 'Emerging Modes of Business', slug: 'emerging-modes-of-business' },
        { name: 'Social Responsibilities of Business', slug: 'social-responsibilities-of-business' },
        { name: 'Formation of a Company', slug: 'formation-of-a-company' },
        { name: 'Sources of Business Finance', slug: 'sources-of-business-finance' },
        { name: 'Small Business and Entrepreneurship', slug: 'small-business-and-entrepreneurship' },
        { name: 'Internal Trade', slug: 'internal-trade' },
        { name: 'International Business', slug: 'international-business' },
      ],
      12: [
        { name: 'Nature and Significance of Management', slug: 'nature-and-significance-of-management' },
        { name: 'Principles of Management', slug: 'principles-of-management' },
        { name: 'Business Environment', slug: 'business-environment' },
        { name: 'Planning', slug: 'planning' },
        { name: 'Organising', slug: 'organising' },
        { name: 'Staffing', slug: 'staffing' },
        { name: 'Directing', slug: 'directing' },
        { name: 'Controlling', slug: 'controlling' },
        { name: 'Financial Management', slug: 'financial-management' },
        { name: 'Financial Markets', slug: 'financial-markets' },
        { name: 'Marketing Management', slug: 'marketing-management' },
        { name: 'Consumer Protection', slug: 'consumer-protection' },
        { name: 'Entrepreneurship Development', slug: 'entrepreneurship-development' },
      ],
    },
  },
  economics: {
    name: 'Economics',
    icon: '📊',
    classes: {
      11: [
        { name: 'Introduction (Statistics for Economics)', slug: 'introduction-statistics' },
        { name: 'Collection of Data', slug: 'collection-of-data' },
        { name: 'Organisation of Data', slug: 'organisation-of-data' },
        { name: 'Presentation of Data', slug: 'presentation-of-data' },
        { name: 'Measures of Central Tendency', slug: 'measures-of-central-tendency' },
        { name: 'Correlation', slug: 'correlation' },
        { name: 'Index Numbers', slug: 'index-numbers' },
        { name: 'Use of Statistical Tools', slug: 'use-of-statistical-tools' },
        { name: 'Indian Economy on the Eve of Independence', slug: 'indian-economy-eve-of-independence' },
        { name: 'Indian Economy (1950–1990)', slug: 'indian-economy-1950-1990' },
        { name: 'Liberalisation, Privatisation and Globalisation', slug: 'liberalisation-privatisation-globalisation' },
        { name: 'Human Capital Formation in India', slug: 'human-capital-formation-in-india' },
        { name: 'Rural Development', slug: 'rural-development' },
        { name: 'Employment: Growth, Informalisation', slug: 'employment-growth-informalisation' },
        { name: 'Environment and Sustainable Development', slug: 'environment-and-sustainable-development' },
        { name: 'Comparative Development Experiences', slug: 'comparative-development-experiences' },
      ],
      12: [
        { name: 'National Income and Related Aggregates', slug: 'national-income-related-aggregates' },
        { name: 'Money and Banking', slug: 'money-and-banking' },
        { name: 'Determination of Income and Employment', slug: 'determination-of-income-and-employment' },
        { name: 'Government Budget and the Economy', slug: 'government-budget-and-economy' },
        { name: 'Balance of Payments', slug: 'balance-of-payments' },
        { name: 'Indian Economy on the Eve of Independence', slug: 'indian-economy-eve-of-independence-12' },
        { name: 'Indian Economy (1950–1990)', slug: 'indian-economy-1950-1990-12' },
        { name: 'Liberalisation, Privatisation and Globalisation', slug: 'liberalisation-privatisation-globalisation-12' },
        { name: 'Poverty', slug: 'poverty' },
        { name: 'Human Capital Formation in India', slug: 'human-capital-formation-in-india-12' },
        { name: 'Rural Development', slug: 'rural-development-12' },
        { name: 'Employment: Growth, Informalisation', slug: 'employment-growth-informalisation-12' },
        { name: 'Infrastructure', slug: 'infrastructure' },
        { name: 'Environment and Sustainable Development', slug: 'environment-and-sustainable-development-12' },
        { name: 'Comparative Development Experiences', slug: 'comparative-development-experiences-12' },
      ],
    },
  },
};

const CHAPTER_ICONS = [
  '📐', '📏', '🔬', '📊', '💡', '🧮', '📈', '⚡', '🌿', '🌍',
  '🏛️', '📋', '🏗️', '📌', '🎯', '📝', '💰', '🏭', '🧾', '🔧',
];

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as any } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
};

type ClassFilter = 'all' | 11 | 12;

export default function SubjectChaptersPage() {
  const params = useParams();
  const subjectSlug = params.subject as string;
  const subject = CHAPTER_DATA[subjectSlug];
  const [filter, setFilter] = useState<ClassFilter>('all');

  if (!subject) {
    return (
      <div className={styles.container}>
        <div className={styles.notFound}>
          <h1>Subject not found</h1>
          <Link href="/" className="btn btn-primary">Go Home</Link>
        </div>
      </div>
    );
  }

  const allChapters: { name: string; slug: string; classLevel: number }[] = [];
  for (const [cls, chapters] of Object.entries(subject.classes)) {
    for (const ch of chapters) {
      allChapters.push({ ...ch, classLevel: parseInt(cls) });
    }
  }

  const filtered = filter === 'all'
    ? allChapters
    : allChapters.filter(ch => ch.classLevel === filter);

  const has11 = allChapters.some(ch => ch.classLevel === 11);
  const has12 = allChapters.some(ch => ch.classLevel === 12);

  return (
    <div className={styles.container}>
      <motion.div
        className={styles.header}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className={styles.headerIcon}>{subject.icon}</div>
        <div>
          <h1 className={styles.headerTitle}>{subject.name}</h1>
          <p className={styles.headerSub}>NCERT Chapters • Summary & AI Help</p>
        </div>
      </motion.div>

      {has11 && has12 && (
        <div className={styles.filters}>
          <button
            className={`${styles.filterBtn} ${filter === 'all' ? styles.filterBtnActive : ''}`}
            onClick={() => setFilter('all')}
          >All Chapters</button>
          <button
            className={`${styles.filterBtn} ${filter === 11 ? styles.filterBtnActive : ''}`}
            onClick={() => setFilter(11)}
          >Class 11</button>
          <button
            className={`${styles.filterBtn} ${filter === 12 ? styles.filterBtnActive : ''}`}
            onClick={() => setFilter(12)}
          >Class 12</button>
        </div>
      )}

      <p className={styles.chapterCount}>
        {filter === 'all'
          ? `Showing all chapters (${filtered.length})`
          : `Class ${filter} chapters (${filtered.length})`}
      </p>

      <motion.div className={styles.chapterGrid} variants={stagger} initial="hidden" animate="show">
        {filtered.map((ch, idx) => (
          <motion.div key={`${ch.classLevel}-${ch.slug}`} variants={fadeUp}>
            <Link
              href={`/subjects/${subjectSlug}/${ch.classLevel}/${ch.slug}`}
              className={styles.chapterCard}
            >
              <span className={styles.chapterIcon}>
                {CHAPTER_ICONS[idx % CHAPTER_ICONS.length]}
              </span>
              <div className={styles.chapterInfo}>
                <span className={styles.chapterName}>{ch.name}</span>
                <span className={styles.chapterMeta}>Class {ch.classLevel} • NCERT</span>
              </div>
              <div className={styles.chapterActions}>
                <span className={styles.badge}>Summary</span>
                <span className={styles.badge}>Ask AI</span>
              </div>
              <span className={styles.chapterArrow}>›</span>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
