'use client';

import styles from '../ask.module.css';

interface TypingIndicatorProps {
  message?: string;
}

export default function TypingIndicator({ message }: TypingIndicatorProps) {
  return (
    <div className={styles.messageRow} id="typing-indicator">
      <div className={styles.avatarAssistant}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      </div>
      <div className={styles.assistantBubble}>
        <div className={styles.typingDots}>
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </div>
        {message && (
          <div className={styles.typingText}>{message}</div>
        )}
      </div>
    </div>
  );
}
