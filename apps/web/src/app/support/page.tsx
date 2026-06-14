import { Metadata } from 'next';
import SupportForm from './SupportForm';
import styles from './support.module.css';

export const metadata: Metadata = {
  title: 'Support & Feedback | Book Buddy',
  description: 'Need help or want to share feedback? Contact the Book Buddy team.',
};

export default function SupportPage() {
  return (
    <main className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>How can we help?</h1>
        <p className={styles.subtitle}>
          Whether you found a bug, have a suggestion, or just need some help with the platform, we&apos;d love to hear from you.
        </p>
      </div>
      
      <SupportForm />
    </main>
  );
}
