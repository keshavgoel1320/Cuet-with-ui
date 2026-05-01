import styles from './bookmarks.module.css';

export const metadata = {
  title: 'Bookmarks — CUET Prep',
  description: 'View your saved questions and custom notebooks.',
};

export default function BookmarksPage() {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Bookmarks</h1>
        <p>Your saved questions and custom notebooks for revision</p>
      </div>

      {/* Notebook tabs */}
      <div className={styles.tabs}>
        <button className={`${styles.tab} ${styles.tabActive}`} id="tab-all">
          All Bookmarks
        </button>
        <button className={styles.tab} id="tab-default">
          📁 Default
        </button>
        <button className={styles.tabAdd} id="tab-add">
          + New Notebook
        </button>
      </div>

      {/* Empty state */}
      <div className={styles.emptyState}>
        <span className={styles.emptyIcon}>🔖</span>
        <h3>No Bookmarks Yet</h3>
        <p>
          Bookmark questions while practicing to save them here for revision.
          Use the 🔖 button on any question.
        </p>
      </div>
    </div>
  );
}
