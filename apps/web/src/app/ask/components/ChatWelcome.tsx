'use client';

import styles from '../ask.module.css';

const SUGGESTIONS = [
  'Explain the concept of debentures',
  'What is Schedule III classification?',
  'Describe the process of share forfeiture',
  'Explain comparative statements in accounting',
  'What are the types of market structures?',
  'Describe the LPG reforms of 1991',
];

interface ChatWelcomeProps {
  onSuggestionClick: (text: string) => void;
}

export default function ChatWelcome({ onSuggestionClick }: ChatWelcomeProps) {
  return (
    <div className={styles.welcomeContainer}>
      <div className={styles.welcomeInner}>
        {/* AI Icon */}
        <div className={styles.welcomeIconWrap}>
          <div className={styles.welcomeIconGlow} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/book-buddy-logo.png" alt="Book Buddy" width={48} height={48} style={{ borderRadius: '10px' }} className={styles.welcomeIconSvg} />
        </div>

        <h2 className={styles.welcomeTitle}>What would you like to learn?</h2>
        <p className={styles.welcomeSubtitle}>
          Ask about any topic from your NCERT books, or attach images of textbook pages for AI analysis.
        </p>

        <div className={styles.suggestionsGrid}>
          {SUGGESTIONS.map((s, i) => (
            <button
              key={i}
              className={styles.suggestionChip}
              onClick={() => onSuggestionClick(s)}
              id={`suggestion-${i}`}
            >
              <span className={styles.suggestionIcon}>
                {i % 3 === 0 ? '📖' : i % 3 === 1 ? '💡' : '📊'}
              </span>
              <span>{s}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
