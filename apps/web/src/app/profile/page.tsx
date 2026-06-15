'use client';

import { useState, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import styles from './profile.module.css';

export default function ProfilePage() {
  const { data: session, status, update } = useSession();
  const router = useRouter();

  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [cuetTargetYear, setCuetTargetYear] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  const userId = session?.user?.id;
  useEffect(() => {
    if (userId) {
      // Fetch full profile details
      fetch('/api/user/profile')
        .then((res) => res.json())
        .then((data) => {
          if (data.user) {
            setName(data.user.name || session?.user?.name || '');
            if (data.user.dob) {
              const d = new Date(data.user.dob);
              // Format for input type="date"
              setDob(d.toISOString().split('T')[0]);
            }
            if (data.user.cuetTargetYear) {
              setCuetTargetYear(data.user.cuetTargetYear.toString());
            }
          }
          setIsInitialLoad(false);
        })
        .catch(() => setIsInitialLoad(false));
    } else if (session === null) {
      router.push('/login');
    }
  }, [userId, session, router]);

  const handleSave = async () => {
    setIsSaving(true);
    setMessage(null);
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, dob, cuetTargetYear }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage({ type: 'success', text: 'Profile updated successfully!' });
        await update({ name: data.user.name }); // Update session in NextAuth
      } else {
        setMessage({ type: 'error', text: data.error || 'Failed to update profile' });
      }
    } catch {
      setMessage({ type: 'error', text: 'An unexpected error occurred' });
    } finally {
      setIsSaving(false);
    }
  };

  if (status === 'loading') {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', color: 'var(--text-muted)' }}>
        Loading...
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const user = session.user;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Your Profile</h1>
        <p className={styles.subtitle}>Manage your account settings and preferences.</p>
      </div>

      <div className={styles.premiumBanner}>
        <div className={styles.premiumInfo}>
          <h3>
            Upgrade to Premium
            <span className={styles.premiumBadge}>Coming Soon</span>
          </h3>
          <p>Get unlimited practice questions, detailed analytics, and full access to our AI tutor.</p>
        </div>
        <button className={styles.btn} style={{ background: 'white', color: 'var(--primary)' }} disabled>
          View Plans
        </button>
      </div>

      {message && (
        <div className={`${styles.message} ${message.type === 'success' ? styles.messageSuccess : styles.messageError}`}>
          {message.text}
        </div>
      )}

      <div className={styles.content}>
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Personal Information</h2>
          
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="name">Display Name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={styles.input}
              placeholder="Enter your name"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="dob">Date of Birth</label>
            <input
              id="dob"
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className={styles.input}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="cuetTargetYear">CUET Target Year</label>
            <select
              id="cuetTargetYear"
              value={cuetTargetYear}
              onChange={(e) => setCuetTargetYear(e.target.value)}
              className={styles.input}
            >
              <option value="">Select Target Year</option>
              <option value="2024">2024</option>
              <option value="2025">2025</option>
              <option value="2026">2026</option>
              <option value="2027">2027</option>
              <option value="2028">2028</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              value={user?.email || ''}
              className={styles.input}
              disabled
            />
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              Your email address cannot be changed.
            </span>
          </div>

          <div className={styles.btnGroup}>
            <button
              className={`${styles.btn} ${styles.btnPrimary}`}
              onClick={handleSave}
              disabled={isSaving || isInitialLoad}
            >
              {isSaving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>

        <div className={styles.card}>
          <h2 className={styles.cardTitle} style={{ color: '#ef4444' }}>Account Actions</h2>
          <button
            className={`${styles.btn} ${styles.btnDanger}`}
            onClick={() => signOut({ callbackUrl: '/login' })}
          >
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
}
