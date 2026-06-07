'use client';

import { signIn } from 'next-auth/react';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import styles from './login.module.css';

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
    </svg>
  );
}

function LoginContent() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/';

  return (
    <div className={styles.page}>
      {/* Animated background */}
      <div className={styles.bgOrbs}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
        <div className={styles.orb3} />
      </div>

      <div className={styles.container}>
        {/* Left: Hero / Marketing */}
        <div className={styles.hero}>
          <div className={styles.heroContent}>
            <div className={styles.examBadge}>🎓 CUET UG 2026</div>
            <h1 className={styles.heroTitle}>
              Your AI-Powered
              <br />
              <span className={styles.gradient}>CUET Companion</span>
            </h1>
            <p className={styles.heroSub}>
              Practice with previous year questions, get AI-powered NCERT
              explanations, and track your progress — all in one place.
            </p>

            <div className={styles.features}>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>📚</span>
                <div>
                  <strong>Ask NCERT</strong>
                  <p>AI explains any topic from your textbooks</p>
                </div>
              </div>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>📝</span>
                <div>
                  <strong>Practice Questions</strong>
                  <p>Chapter-wise previous year questions</p>
                </div>
              </div>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>📊</span>
                <div>
                  <strong>Smart Analytics</strong>
                  <p>Track your strengths and weak areas</p>
                </div>
              </div>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>📷</span>
                <div>
                  <strong>Image OCR</strong>
                  <p>Snap a photo of any question for instant answers</p>
                </div>
              </div>
            </div>

            <div className={styles.stats}>
              <div className={styles.stat}>
                <span className={styles.statNum}>4</span>
                <span className={styles.statLabel}>Subjects</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNum}>500+</span>
                <span className={styles.statLabel}>Questions</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNum}>AI</span>
                <span className={styles.statLabel}>Powered</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Login Card */}
        <div className={styles.loginPanel}>
          <div className={styles.loginCard}>
            <div className={styles.loginBrand}>
              <div className={styles.loginLogo}>🎓</div>
              <h2>Welcome to CUET Prep</h2>
              <p>Sign in to start your preparation journey</p>
            </div>

            <button
              className={styles.googleBtn}
              onClick={() => signIn('google', { callbackUrl })}
              id="google-sign-in-btn"
            >
              <GoogleIcon />
              Continue with Google
            </button>

            <div className={styles.divider}>
              <span>Free to get started</span>
            </div>

            <ul className={styles.perks}>
              <li>✓ 10 AI queries per day</li>
              <li>✓ All practice questions</li>
              <li>✓ Progress tracking & analytics</li>
              <li>✓ Works offline as a PWA</li>
            </ul>

            <p className={styles.terms}>
              By continuing, you agree to our{' '}
              <a href="/terms">Terms of Service</a> and{' '}
              <a href="/privacy">Privacy Policy</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginContent />
    </Suspense>
  );
}
