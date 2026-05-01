import styles from './tests.module.css';

export const metadata = {
  title: 'Mock Tests — CUET Prep',
  description: 'Create custom CUET mock tests or take daily challenges.',
};

export default function TestsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Mock Tests</h1>
        <p>Create custom tests or take daily challenges to sharpen your preparation</p>
      </div>

      <div className={styles.grid}>
        {/* Daily Challenge */}
        <div className={styles.card}>
          <div className={styles.cardIconWrap} style={{ background: 'var(--warning-soft)' }}>
            <span className={styles.cardIcon}>🔥</span>
          </div>
          <h3>Daily Challenge</h3>
          <p>10 questions curated from your weak areas</p>
          <button className="btn btn-primary" id="start-daily-challenge">
            Start Challenge
          </button>
        </div>

        {/* Custom Test */}
        <div className={styles.card}>
          <div className={styles.cardIconWrap} style={{ background: 'var(--accent-soft)' }}>
            <span className={styles.cardIcon}>⚙️</span>
          </div>
          <h3>Custom Test</h3>
          <p>Pick subjects, chapters, difficulty, and time limit</p>
          <button className="btn btn-secondary" id="create-custom-test">
            Create Test
          </button>
        </div>

        {/* Full Mock */}
        <div className={styles.card}>
          <div className={styles.cardIconWrap} style={{ background: 'var(--success-soft)' }}>
            <span className={styles.cardIcon}>📋</span>
          </div>
          <h3>Full CUET Mock</h3>
          <p>Complete simulation — 50 MCQs, 60 minutes, real marking</p>
          <button className="btn btn-secondary" id="start-full-mock">
            Start Mock
          </button>
        </div>
      </div>

      {/* Recent tests placeholder */}
      <div className={styles.section}>
        <h2>Recent Tests</h2>
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon}>📝</span>
          <p>No tests taken yet. Start with a Daily Challenge!</p>
        </div>
      </div>
    </div>
  );
}
