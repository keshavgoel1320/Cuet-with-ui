/* ═══════════════════════════════════════════════════════
   Sidebar — Main navigation component
   ═══════════════════════════════════════════════════════ */

'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { NAV_ITEMS, SUBJECTS } from '@/lib/constants';
import { useSidebarStore, useThemeStore } from '@/lib/store';
import { useUser } from '@/hooks/useUser';
import styles from './Sidebar.module.css';

export default function Sidebar() {
  const pathname = usePathname();
  const { isOpen, isMobile, toggle, setOpen, setMobile } = useSidebarStore();
  const { theme, toggleTheme } = useThemeStore();
  const { data: session, status } = useSession();
  const user = useUser();

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth <= 1024;
      setMobile(mobile);
      if (!mobile) setOpen(true);
      if (mobile) setOpen(false);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, [setMobile, setOpen]);

  const handleLinkClick = () => {
    if (isMobile) setOpen(false);
  };

  return (
    <>
      {/* Mobile header */}
      <div className={styles.mobileHeader}>
        <button
          className={styles.hamburger}
          onClick={toggle}
          aria-label="Toggle sidebar"
          id="sidebar-toggle"
        >
          ☰
        </button>
        <span className={styles.mobileTitle}>CUET Prep</span>
      </div>

      {/* Overlay for mobile */}
      <div
        className={`${styles.overlay} ${isMobile && isOpen ? styles.overlayVisible : ''}`}
        onClick={() => setOpen(false)}
      />

      {/* Sidebar */}
      <aside
        className={`${styles.sidebar} ${
          isMobile ? (isOpen ? styles.sidebarVisible : '') : ''
        } ${!isMobile && !isOpen ? styles.sidebarHidden : ''}`}
        id="main-sidebar"
      >
        {/* Brand */}
        <div className={styles.brand}>
          <div className={styles.brandLogo}>🎓</div>
          <div className={styles.brandText}>
            <span className={styles.brandName}>CUET Prep</span>
            <span className={styles.brandSub}>PYQ • AI • Analytics</span>
          </div>
          <span className={styles.examTag}>UG 2026</span>
        </div>

        {/* Navigation */}
        <nav className={styles.nav}>
          {/* Main nav links */}
          <div className={styles.navSection}>
            <div className={styles.navSectionLabel}>Menu</div>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${
                  (item.href === '/' ? pathname === '/' : pathname.startsWith(item.href))
                    ? styles.navLinkActive : ''
                }`}
                onClick={handleLinkClick}
                id={`nav-${item.label.toLowerCase().replace(/\s/g, '-')}`}
              >
                <span className={styles.navIcon}>{item.icon}</span>
                {item.label}
                {item.label === 'Ask NCERT' && (
                  <span className={styles.navBadge}>AI</span>
                )}
              </Link>
            ))}
          </div>

          {/* Subject quick-links */}
          <div className={styles.navSection}>
            <div className={styles.navSectionLabel}>Subjects</div>
            {SUBJECTS.map((subject) => (
              <Link
                key={subject.slug}
                href={`/practice/${subject.slug}`}
                className={`${styles.subjectItem} ${
                  pathname.includes(`/practice/${subject.slug}`)
                    ? styles.subjectItemActive
                    : ''
                }`}
                onClick={handleLinkClick}
                id={`nav-subject-${subject.slug}`}
              >
                <span
                  className={styles.subjectDot}
                  style={{ background: subject.color }}
                />
                {subject.name}
                <span className={styles.subjectChevron}>›</span>
              </Link>
            ))}
          </div>

          {/* Install App */}
          <div className={styles.navSection}>
            <button
              className={styles.navLink}
              onClick={() => {
                if ('serviceWorker' in navigator && 'BeforeInstallPromptEvent' in window) {
                  // PWA install prompt handled by browser
                }
              }}
              id="nav-install-app"
            >
              <span className={styles.navIcon}>📲</span>
              Install App
              <span className={styles.installArrow}>↗</span>
            </button>
          </div>
        </nav>

        {/* Bottom: user + theme toggle */}
        <div className={styles.sidebarBottom}>
          {/* User section */}
          {status === 'authenticated' && session?.user ? (
            <div className={styles.userSection}>
              <div className={styles.userInfo}>
                {session.user.image ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={session.user.image}
                    alt={session.user.name || 'User'}
                    className={styles.userAvatar}
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className={styles.userAvatarFallback}>
                    {(session.user.name || 'U')[0].toUpperCase()}
                  </div>
                )}
                <div className={styles.userMeta}>
                  <span className={styles.userName}>
                    {session.user.name || 'Student'}
                  </span>
                  <span className={styles.userTier}>
                    {user.membership?.tier || 'Free'} Plan
                  </span>
                </div>
              </div>
              <button
                className={styles.signOutBtn}
                onClick={() => signOut({ callbackUrl: '/login' })}
                title="Sign out"
                id="sign-out-btn"
              >
                ↗
              </button>
            </div>
          ) : status === 'unauthenticated' ? (
            <Link href="/login" className={styles.loginBtn} id="sidebar-login-btn">
              Sign in
            </Link>
          ) : (
            <div className={styles.streakBadge}>Loading...</div>
          )}
          <button
            className={styles.themeToggle}
            onClick={toggleTheme}
            aria-label="Toggle theme"
            id="theme-toggle"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </aside>
    </>
  );
}
