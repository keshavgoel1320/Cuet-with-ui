'use client';

import React, { useState, useRef } from 'react';
import styles from './support.module.css';
import { useSession } from 'next-auth/react';

export default function SupportForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const { data: session } = useSession();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      const formData = new FormData(formRef.current);
      const data = Object.fromEntries(formData.entries());

      const res = await fetch('/api/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error('Failed to create support ticket');
      }

      setStatusMessage({ 
        type: 'success', 
        text: 'Your request has been sent successfully! We will get back to you soon.' 
      });
      formRef.current.reset();
      
      // Auto-hide success message after 5 seconds
      setTimeout(() => setStatusMessage(null), 5000);
      
    } catch (error) {
      console.error('FAILED...', error);
      setStatusMessage({ 
        type: 'error', 
        text: 'Failed to send your request. Please try again later.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.formCard}>
      <form ref={formRef} onSubmit={handleSubmit}>
        
        {/* Hidden field for user's Name if they are logged in. 
            Also allowing them to override it. */}
        <div className={styles.formGroup}>
          <label htmlFor="user_name" className={styles.label}>Name</label>
          <input 
            type="text" 
            id="user_name" 
            name="user_name" 
            className={styles.input} 
            placeholder="Your Name" 
            defaultValue={session?.user?.name || ''}
            required 
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="user_email" className={styles.label}>Email</label>
          <input 
            type="email" 
            id="user_email" 
            name="user_email" 
            className={styles.input} 
            placeholder="you@example.com" 
            defaultValue={session?.user?.email || ''}
            required 
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="issue_type" className={styles.label}>What can we help you with?</label>
          <select id="issue_type" name="issue_type" className={styles.select} defaultValue="" required>
            <option value="" disabled>Select an option</option>
            <option value="General Question">General Question</option>
            <option value="Bug Report">Report a Bug</option>
            <option value="Feedback">Provide Feedback</option>
            <option value="Billing">Billing Issue</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="subject" className={styles.label}>Subject</label>
          <input 
            type="text" 
            id="subject" 
            name="subject" 
            className={styles.input} 
            placeholder="Brief summary of your request" 
            required 
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="message" className={styles.label}>Message</label>
          <textarea 
            id="message" 
            name="message" 
            className={styles.textarea} 
            placeholder="Please describe your issue or feedback in detail..." 
            required 
          />
        </div>

        <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <span className={styles.spinner}></span>
              Sending...
            </>
          ) : (
            'Send Message'
          )}
        </button>

        {statusMessage && (
          <div className={`${styles.message} ${styles[statusMessage.type]}`}>
            {statusMessage.text}
          </div>
        )}
      </form>
    </div>
  );
}
