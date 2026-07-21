'use client';

import { useState } from 'react';
import styles from './support.module.css';

export default function SupportPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    type: 'suggestion',
    subject: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    setSuccess(false);

    try {
      const res = await fetch('/api/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: formData.type,
          subject: formData.subject,
          message: formData.message,
          metadata: {
            userAgent: navigator.userAgent,
            timestamp: new Date().toISOString(),
          },
        }),
      });

      if (!res.ok) throw new Error('Failed to submit ticket');

      setSuccess(true);
      setFormData({ type: 'suggestion', subject: '', message: '' });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Support & Feedback</h1>
        <p className={styles.subtitle}>Found a bug? Have a suggestion? We&apos;d love to hear from you.</p>
      </header>

      <div className={styles.formCard}>
        {success ? (
          <div style={{ textAlign: 'center', padding: 'var(--space-8) 0' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 'var(--space-4)' }}>✅</div>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: 'var(--space-2)' }}>Thank you!</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: 'var(--space-6)' }}>
              Your feedback has been submitted. We&apos;ll look into it right away.
            </p>
            <button className={styles.submitBtn} onClick={() => setSuccess(false)} style={{ maxWidth: '200px', margin: '0 auto' }}>
              Submit another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {error && <div className={`${styles.message} ${styles.error}`}>{error}</div>}

            <div className={styles.formGroup}>
              <label htmlFor="type" className={styles.label}>What is this regarding?</label>
              <select
                id="type"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className={styles.select}
                required
              >
                <option value="suggestion">Feature Suggestion</option>
                <option value="bug">Bug Report</option>
                <option value="content_issue">Content / Question Error</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="subject" className={styles.label}>Subject</label>
              <input
                id="subject"
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Brief summary of the issue"
                className={styles.input}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="message" className={styles.label}>Description</label>
              <textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Please provide as much detail as possible..."
                className={styles.textarea}
                required
                rows={6}
              />
            </div>

            <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
              {isSubmitting ? (
                <><span className={styles.spinner} />Submitting...</>
              ) : 'Submit Feedback'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
