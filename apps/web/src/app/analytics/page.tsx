import styles from './analytics.module.css';

export const metadata = {
  title: 'Analytics — CUET Prep',
  description: 'Track your preparation progress, accuracy, and identify weak areas.',
};

export default function AnalyticsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Analytics Dashboard</h1>
        <p>Track your preparation and identify areas for improvement</p>
      </div>

      {/* Overview stats */}
      <div className={styles.statsRow}>
        <div className={styles.stat}>
          <div className={styles.statValue}>0</div>
          <div className={styles.statLabel}>Total Questions</div>
          <div className={styles.statDelta}>
            <span className="text-success">+0 today</span>
          </div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statValue}>—</div>
          <div className={styles.statLabel}>Overall Accuracy</div>
          <div className={styles.statDelta}>
            <span className="text-muted">No data yet</span>
          </div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statValue}>0</div>
          <div className={styles.statLabel}>Tests Taken</div>
          <div className={styles.statDelta}>
            <span className="text-muted">—</span>
          </div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statValue}>—</div>
          <div className={styles.statLabel}>Avg. Time / Question</div>
          <div className={styles.statDelta}>
            <span className="text-muted">—</span>
          </div>
        </div>
      </div>

      {/* Subject breakdown */}
      <div className={styles.section}>
        <h2>Subject-wise Performance</h2>
        <div className={styles.subjectBreakdown}>
          {[
            { name: 'Economics', icon: '📊', color: 'var(--subject-economics)', accuracy: 0, total: 0 },
            { name: 'English', icon: '📖', color: 'var(--subject-english)', accuracy: 0, total: 0 },
            { name: 'Business Studies', icon: '💼', color: 'var(--subject-bst)', accuracy: 0, total: 0 },
            { name: 'General Aptitude', icon: '🧠', color: 'var(--subject-gat)', accuracy: 0, total: 0 },
          ].map((s) => (
            <div key={s.name} className={styles.subjectRow}>
              <div className={styles.subjectLeft}>
                <span className={styles.subjectIcon}>{s.icon}</span>
                <span className={styles.subjectName}>{s.name}</span>
              </div>
              <div className={styles.subjectRight}>
                <div className={styles.subjectBar}>
                  <div
                    className={styles.subjectBarFill}
                    style={{ width: `${s.accuracy}%`, background: s.color }}
                  />
                </div>
                <span className={styles.subjectAccuracy}>
                  {s.total > 0 ? `${s.accuracy}%` : '—'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Activity heatmap placeholder */}
      <div className={styles.section}>
        <h2>Practice Activity</h2>
        <div className={styles.emptyChart}>
          <span className={styles.emptyIcon}>📅</span>
          <p>Start practicing to see your activity heatmap here</p>
        </div>
      </div>

      {/* Weak chapters placeholder */}
      <div className={styles.section}>
        <h2>Chapters to Focus On</h2>
        <div className={styles.emptyChart}>
          <span className={styles.emptyIcon}>🎯</span>
          <p>Complete at least 5 questions per chapter to get personalized recommendations</p>
        </div>
      </div>
    </div>
  );
}
