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
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={styles.welcomeIconSvg}>
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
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
