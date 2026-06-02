/* ═══════════════════════════════════════════════════════
   Sidebar — Main navigation + Chat History
   ═══════════════════════════════════════════════════════ */

'use client';

import { useEffect, useState, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { NAV_ITEMS, SUBJECTS } from '@/lib/constants';
import { useSidebarStore, useThemeStore } from '@/lib/store';
import { useChatStore } from '@/lib/chat-store';
import { useUser } from '@/hooks/useUser';
import styles from './Sidebar.module.css';

/** Format relative time like "2h ago", "Yesterday", etc. */
function formatRelativeTime(dateStr: string): string {
  const now = Date.now();
  const date = new Date(dateStr).getTime();
  const diffMs = now - date;
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHrs = Math.floor(diffMin / 60);
  if (diffHrs < 24) return `${diffHrs}h ago`;
  const diffDays = Math.floor(diffHrs / 24);
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  });
}

export default function Sidebar() {
  const pathname = usePathname();
  const { isOpen, isMobile, toggle, setOpen, setMobile } = useSidebarStore();
  const { theme, toggleTheme } = useThemeStore();
  const { data: session, status } = useSession();
  const user = useUser();

  // Chat store — select only what we need
  const sessions = useChatStore(s => s.sessions);
  const limits = useChatStore(s => s.limits);
  const sessionsLoaded = useChatStore(s => s.sessionsLoaded);
  const activeSessionId = useChatStore(s => s.activeSessionId);
  const loadingSessionId = useChatStore(s => s.loadingSessionId);
  const fetchSessions = useChatStore(s => s.fetchSessions);
  const loadSession = useChatStore(s => s.loadSession);
  const startNewChat = useChatStore(s => s.startNewChat);
  const deleteSession = useChatStore(s => s.deleteSession);
  const toggleStar = useChatStore(s => s.toggleStar);

  const [hoveredSession, setHoveredSession] = useState<string | null>(null);

  const isAskPage = pathname === '/ask';

  // Memoized: split sessions into starred + visible recent
  const starredChats = useMemo(() => sessions.filter(s => s.isStarred), [sessions]);
  const recentChats = useMemo(() => {
    const unstarred = sessions.filter(s => !s.isStarred);
    const maxVisible = limits?.maxVisible ?? 5;
    return unstarred.slice(0, maxVisible);
  }, [sessions, limits?.maxVisible]);

  // Fetch sessions on mount if authenticated and on ask page
  useEffect(() => {
    if (status === 'authenticated' && !sessionsLoaded) {
      fetchSessions();
    }
  }, [status, sessionsLoaded, fetchSessions]);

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

  const handleLinkClick = useCallback(() => {
    if (isMobile) setOpen(false);
  }, [isMobile, setOpen]);

  const handleChatClick = useCallback((sessionId: string) => {
    loadSession(sessionId);
    if (isMobile) setOpen(false);
  }, [loadSession, isMobile, setOpen]);

  const handleDeleteChat = useCallback((e: React.MouseEvent, sessionId: string) => {
    e.stopPropagation();
    deleteSession(sessionId);
  }, [deleteSession]);

  const handleStarToggle = useCallback((e: React.MouseEvent, sessionId: string, currentStatus: boolean) => {
    e.stopPropagation();
    toggleStar(sessionId, currentStatus);
  }, [toggleStar]);

  const handleNewChat = useCallback(() => {
    startNewChat();
    if (isMobile) setOpen(false);
  }, [startNewChat, isMobile, setOpen]);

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
        <Link href="/" className={styles.brand} onClick={handleLinkClick}>
          <div className={styles.brandLogo}>🎓</div>
          <div className={styles.brandText}>
            <span className={styles.brandName}>CUET Prep</span>
            <span className={styles.brandSub}>Practice • AI • Analytics</span>
          </div>
          <span className={styles.examTag}>UG 2026</span>
        </Link>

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

          {/* Chat History — shown when on /ask and authenticated */}
          {isAskPage && status === 'authenticated' && (
            <div className={styles.navSection}>
              <div className={styles.navSectionLabel}>
                Recent Chats
                <button
                  className={styles.newChatSidebarBtn}
                  onClick={handleNewChat}
                  title="New Chat"
                  id="sidebar-new-chat"
                >
                  +
                </button>
              </div>

              {limits && (
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '6px', padding: '0 12px' }}>
                  {limits.currentTotal}/{limits.maxThreads} chats
                  {' · '}★ {limits.currentStarred}/{limits.maxStarred}
                </div>
              )}

              {sessions.length === 0 && sessionsLoaded && (
                <div className={styles.chatEmpty}>
                  No conversations yet
                </div>
              )}

              <div className={styles.chatList}>
                {/* ── Starred Section ── */}
                {starredChats.length > 0 && (
                  <div className={styles.chatSectionHeader} style={{ color: '#fbbf24' }}>★ Starred</div>
                )}
                {starredChats.map((s) => (
                  <div
                    key={s.id}
                    className={`${styles.chatItem} ${
                      activeSessionId === s.id ? styles.chatItemActive : ''
                    } ${loadingSessionId === s.id ? styles.chatItemLoading : ''}`}
                    onClick={() => handleChatClick(s.id)}
                    onMouseEnter={() => setHoveredSession(s.id)}
                    onMouseLeave={() => setHoveredSession(null)}
                    role="button"
                    tabIndex={0}
                    id={`chat-${s.id}`}
                  >
                    {loadingSessionId === s.id ? (
                      <span className={styles.chatItemSpinner} />
                    ) : (
                      <span className={styles.chatItemIcon}>💬</span>
                    )}
                    <div className={styles.chatItemContent} style={{ paddingRight: '45px' }}>
                      <span className={styles.chatItemTitle}>{s.title || 'Untitled'}</span>
                      <span className={styles.chatItemTime}>
                        {loadingSessionId === s.id ? 'Loading…' : formatRelativeTime(s.lastActiveAt || s.updatedAt)}
                      </span>
                    </div>
                    <button
                      className={styles.chatStarBtn}
                      onClick={(e) => handleStarToggle(e, s.id, true)}
                      title="Unstar"
                      style={{ opacity: 1, background: 'none', border: 'none', cursor: 'pointer', color: '#fbbf24', padding: '0', fontSize: '1rem', position: 'absolute', right: (hoveredSession === s.id && loadingSessionId !== s.id) ? '32px' : '8px', top: '50%', transform: 'translateY(-50%)', transition: 'all 0.15s', zIndex: 2 }}
                    >★</button>
                    {hoveredSession === s.id && loadingSessionId !== s.id && (
                      <button className={styles.chatDeleteBtn} onClick={(e) => handleDeleteChat(e, s.id)} title="Delete">×</button>
                    )}
                  </div>
                ))}

                {/* ── Recent Section ── */}
                {recentChats.length > 0 && starredChats.length > 0 && (
                  <div className={styles.chatSectionHeader}>Recent</div>
                )}
                {recentChats.map((s) => (
                  <div
                    key={s.id}
                    className={`${styles.chatItem} ${
                      activeSessionId === s.id ? styles.chatItemActive : ''
                    } ${loadingSessionId === s.id ? styles.chatItemLoading : ''}`}
                    onClick={() => handleChatClick(s.id)}
                    onMouseEnter={() => setHoveredSession(s.id)}
                    onMouseLeave={() => setHoveredSession(null)}
                    role="button"
                    tabIndex={0}
                    id={`chat-${s.id}`}
                  >
                    {loadingSessionId === s.id ? (
                      <span className={styles.chatItemSpinner} />
                    ) : (
                      <span className={styles.chatItemIcon}>💬</span>
                    )}
                    <div className={styles.chatItemContent} style={{ paddingRight: '45px' }}>
                      <span className={styles.chatItemTitle}>{s.title || 'Untitled'}</span>
                      <span className={styles.chatItemTime}>
                        {loadingSessionId === s.id ? 'Loading…' : formatRelativeTime(s.lastActiveAt || s.updatedAt)}
                      </span>
                    </div>
                    <button
                      className={styles.chatStarBtn}
                      onClick={(e) => handleStarToggle(e, s.id, false)}
                      title="Star"
                      style={{ opacity: hoveredSession === s.id ? 0.5 : 0, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '0', fontSize: '1rem', position: 'absolute', right: (hoveredSession === s.id && loadingSessionId !== s.id) ? '32px' : '8px', top: '50%', transform: 'translateY(-50%)', transition: 'all 0.15s', zIndex: 2 }}
                    >☆</button>
                    {hoveredSession === s.id && loadingSessionId !== s.id && (
                      <button className={styles.chatDeleteBtn} onClick={(e) => handleDeleteChat(e, s.id)} title="Delete">×</button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Subject quick-links */}
          <div className={styles.navSection}>
            <div className={styles.navSectionLabel}>Subjects</div>
            {[...SUBJECTS].sort((a, b) => a.name.localeCompare(b.name)).map((subject) => (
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
