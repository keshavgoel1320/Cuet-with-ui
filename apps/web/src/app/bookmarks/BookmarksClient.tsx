'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './bookmarks.module.css';

// Simple markdown renderer for the UI
function renderMarkdown(md: string): string {
  return md
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>')
    .replace(/^/, '<p>')
    .replace(/$/, '</p>');
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

export default function BookmarksClient({ initialBookmarks }: { initialBookmarks: any[] }) {
  const [bookmarks, setBookmarks] = useState(initialBookmarks);
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'practice' | 'ai'>('practice');

  const practiceBookmarks = bookmarks.filter(b => b.source !== 'AI Generated');
  const aiBookmarks = bookmarks.filter(b => b.source === 'AI Generated');
  const displayedBookmarks = activeTab === 'practice' ? practiceBookmarks : aiBookmarks;

  const handleRemove = async (id: string, questionId: string | null, questionText: string) => {
    setRemovingId(id);
    try {
      const response = await fetch('/api/bookmarks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId,
          questionText,
        }),
      });

      if (response.ok) {
        setBookmarks((prev) => prev.filter((b) => b.id !== id));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setRemovingId(null);
    }
  };

  if (bookmarks.length === 0) {
    return (
      <div className={styles.page}>
        <div className={styles.header}>
          <h1>Bookmarks</h1>
          <p>Review your saved practice questions</p>
        </div>
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>🔖</div>
          <h2>No bookmarks yet</h2>
          <p>Questions you save during practice or chat will appear here.</p>
          <div style={{ marginTop: '24px', display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <Link href="/practice" className="btn btn-primary">Go to Practice</Link>
            <Link href="/ask" className="btn btn-secondary">Ask NCERT</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Bookmarks ({bookmarks.length})</h1>
        <p>Review your saved practice questions</p>
      </div>

      <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-6)', borderBottom: '1px solid var(--border-primary)', paddingBottom: 'var(--space-2)' }}>
        <button 
          onClick={() => setActiveTab('practice')}
          style={{ 
            background: 'none', border: 'none', padding: 'var(--space-2) var(--space-4)', cursor: 'pointer',
            fontSize: '1.05rem', fontWeight: 600,
            color: activeTab === 'practice' ? 'var(--primary)' : 'var(--text-secondary)',
            borderBottom: activeTab === 'practice' ? '2px solid var(--primary)' : '2px solid transparent',
            marginBottom: '-calc(var(--space-2) + 1px)'
          }}
        >
          Practice Questions ({practiceBookmarks.length})
        </button>
        <button 
          onClick={() => setActiveTab('ai')}
          style={{ 
            background: 'none', border: 'none', padding: 'var(--space-2) var(--space-4)', cursor: 'pointer',
            fontSize: '1.05rem', fontWeight: 600,
            color: activeTab === 'ai' ? 'var(--primary)' : 'var(--text-secondary)',
            borderBottom: activeTab === 'ai' ? '2px solid var(--primary)' : '2px solid transparent',
            marginBottom: '-calc(var(--space-2) + 1px)'
          }}
        >
          AI Generated ({aiBookmarks.length})
        </button>
      </div>

      {displayedBookmarks.length === 0 ? (
        <div className={styles.emptyState} style={{ padding: 'var(--space-6)', marginTop: 'var(--space-4)' }}>
          <p>No bookmarks in this category yet.</p>
        </div>
      ) : (
        <div className={styles.list}>
          {displayedBookmarks.map((b) => (
          <div key={b.id} className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.sourceTag}>{b.source || 'Practice'}</span>
              <button 
                className={`btn btn-ghost btn-sm ${removingId === b.id ? 'loading' : ''}`}
                onClick={() => handleRemove(b.id, b.questionId, b.questionText)}
                disabled={removingId === b.id}
                title="Remove Bookmark"
              >
                ✕ Remove
              </button>
            </div>
            
            <div 
              className={styles.questionText} 
              dangerouslySetInnerHTML={{ __html: renderMarkdown(b.questionText) }} 
            />

            <div className={styles.options}>
              {(b.options as string[]).map((opt, idx) => (
                <div 
                  key={idx} 
                  className={`${styles.option} ${idx === b.correctOption ? styles.correctOption : ''}`}
                >
                  <span className={styles.optionLabel}>{OPTION_LABELS[idx]}</span>
                  <span dangerouslySetInnerHTML={{ __html: renderMarkdown(opt) }} />
                </div>
              ))}
            </div>

            {b.solutionText && (
              <div className={styles.solution}>
                <div className={styles.solutionHeader}>💡 Explanation</div>
                <div dangerouslySetInnerHTML={{ __html: renderMarkdown(b.solutionText) }} />
              </div>
            )}
            
            {b.subjectSlug && (
              <div className={styles.footerLinks}>
                <Link href={`/practice/${b.subjectSlug}/${b.chapterSlug}`} className={styles.link}>
                  Go to Chapter →
                </Link>
              </div>
            )}
          </div>
        ))}
        </div>
      )}
    </div>
  );
}
