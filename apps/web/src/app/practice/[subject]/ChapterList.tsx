'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Chapter } from '@/lib/constants';
import styles from './subject.module.css';

const CHAPTER_ICONS = [
  '📐', '📏', '🔬', '📊', '💡', '🧮', '📈', '⚡', '🌿', '🌍',
  '🏛️', '📋', '🏗️', '📌', '🎯', '📝', '💰', '🏭', '🧾', '🔧',
];

interface ChapterListProps {
  chapters: Chapter[];
  subjectSlug: string;
  subjectBgColor: string;
}

type ClassFilter = 'all' | 11 | 12;

export default function ChapterList({
  chapters,
  subjectSlug,
  subjectBgColor,
}: ChapterListProps) {
  const [filter, setFilter] = useState<ClassFilter>('all');

  const filteredChapters = filter === 'all'
    ? chapters
    : chapters.filter(ch => ch.classLevel === filter);

  const hasClass11 = chapters.some(ch => ch.classLevel === 11);
  const hasClass12 = chapters.some(ch => ch.classLevel === 12);
  const showFilters = hasClass11 && hasClass12;

  return (
    <>
      {showFilters && (
        <div className={styles.filters} id="chapter-filters">
          <button
            className={`${styles.filterBtn} ${filter === 'all' ? styles.filterBtnActive : ''}`}
            onClick={() => setFilter('all')}
          >
            All Chapters
          </button>
          <button
            className={`${styles.filterBtn} ${filter === 11 ? styles.filterBtnActive : ''}`}
            onClick={() => setFilter(11)}
          >
            Class 11th
          </button>
          <button
            className={`${styles.filterBtn} ${filter === 12 ? styles.filterBtnActive : ''}`}
            onClick={() => setFilter(12)}
          >
            Class 12th
          </button>
        </div>
      )}

      {showFilters && (
        <div className={styles.chapterCount}>
          {filter === 'all'
            ? `Showing all chapters (${filteredChapters.length})`
            : `Showing Class ${filter} chapters (${filteredChapters.length})`}
        </div>
      )}

      <div className={`${styles.chapterList} stagger-children`} id="chapter-list">
        {filteredChapters.map((chapter, idx) => (
          <Link
            key={chapter.id}
            href={`/practice/${subjectSlug}/${chapter.slug}`}
            className={styles.chapterRow}
            id={`chapter-row-${chapter.slug}`}
          >
            <div
              className={styles.chapterRowIcon}
              style={{ background: subjectBgColor }}
            >
              {CHAPTER_ICONS[idx % CHAPTER_ICONS.length]}
            </div>
            <span className={styles.chapterRowName}>{chapter.name}</span>
            <span className={styles.chapterRowArrow}>›</span>
          </Link>
        ))}
      </div>
    </>
  );
}
