/* ═══════════════════════════════════════════════════════
   Chat Store — Zustand store for persistent conversations
   
   Manages: session list, active conversation, messages,
   and DB synchronization via API routes.
   
   Design principles:
   - Optimistic UI: all actions update state BEFORE API calls
   - No duplicate fetches: uses fetch lock to prevent races
   - Rollback on failure: reverts state if API call fails
   - Minimal re-renders: targeted state updates only
   ═══════════════════════════════════════════════════════ */

'use client';

import { create } from 'zustand';

/* ── Types ── */
export interface SessionSummary {
  id: string;
  title: string | null;
  isStarred?: boolean;
  lastActiveAt: string;
  createdAt: string;
  updatedAt: string;
  _count: { messages: number };
}

export interface DbMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  metadata: Record<string, unknown> | null;
  createdAt: string;
}

export interface ChatMessageData {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  imageUrls?: string[];  // data: URLs for uploaded image thumbnails
  metadata?: {
    confidence?: number;
    model?: string;
    question_type_label?: string;
    input_type?: string;
    iterations_used?: number;
    retrieval_confidence?: number;
    answer_support_confidence?: number;
    word_target?: number;
    selected_rewrite?: string;
  };
  sources?: unknown[];
  citations?: string;
  rewrites_considered?: unknown[];
  ocr_extracted_text?: string;
}

export interface SessionLimits {
  maxThreads: number;
  maxVisible: number;
  maxStarred: number;
  currentTotal: number;
  currentStarred: number;
}

interface ChatStore {
  /* Session list (sidebar) */
  sessions: SessionSummary[];
  limits: SessionLimits | null;
  sessionsLoaded: boolean;
  
  /* Active conversation */
  activeSessionId: string | null;
  loadingSessionId: string | null;
  messages: ChatMessageData[];
  loading: boolean;
  loadingMessage: string;
  error: string | null;

  /* Internal: prevent duplicate fetches and protect optimistic state */
  _fetchingLock: boolean;
  _deletingIds: Set<string>;
  _optimisticLock: number;  // >0 means optimistic updates are in-flight, block fetches

  /* Actions */
  fetchSessions: () => Promise<void>;
  loadSession: (sessionId: string) => Promise<void>;
  startNewChat: () => void;
  setActiveSessionId: (id: string | null) => void;
  addMessage: (msg: ChatMessageData) => void;
  updateMessage: (id: string, partial: Partial<ChatMessageData>) => void;
  setLoading: (loading: boolean, message?: string) => void;
  setError: (error: string | null) => void;
  persistMessages: (
    question: string,
    answer: string,
    metadata?: Record<string, unknown>,
    userMetadata?: Record<string, unknown>,
    customTitle?: string
  ) => Promise<string | null>;
  deleteSession: (sessionId: string) => Promise<void>;
  toggleStar: (sessionId: string, currentStatus: boolean) => Promise<void>;
}

export const useChatStore = create<ChatStore>((set, get) => ({
  sessions: [],
  limits: null,
  sessionsLoaded: false,
  activeSessionId: null,
  loadingSessionId: null,
  messages: [],
  loading: false,
  loadingMessage: '',
  error: null,
  _fetchingLock: false,
  _deletingIds: new Set(),
  _optimisticLock: 0,

  fetchSessions: async () => {
    // Prevent duplicate concurrent fetches
    if (get()._fetchingLock) return;
    // Don't overwrite state while optimistic updates are in-flight
    if (get()._optimisticLock > 0) return;
    set({ _fetchingLock: true });

    try {
      const res = await fetch('/api/rag-sessions');
      if (!res.ok) return;
      // Re-check optimistic lock after await — an action might have started during the fetch
      if (get()._optimisticLock > 0) return;
      const data = await res.json();
      if (get()._optimisticLock > 0) return;
      set({ 
        sessions: data.sessions || [], 
        limits: data.limits || null,
        sessionsLoaded: true,
      });
    } catch {
      set({ sessionsLoaded: true });
    } finally {
      set({ _fetchingLock: false });
    }
  },

  loadSession: async (sessionId: string) => {
    // Guard: don't reload the same session
    const { activeSessionId, loadingSessionId } = get();
    if (loadingSessionId === sessionId) return;
    if (activeSessionId === sessionId && get().messages.length > 0) return;

    // Instant visual feedback
    set({ loadingSessionId: sessionId, activeSessionId: sessionId, messages: [], error: null });

    try {
      const res = await fetch(`/api/rag-sessions/${sessionId}`);
      if (!res.ok) {
        set({ loadingSessionId: null });
        return;
      }
      const data = await res.json();
      const session = data.session;
      if (!session) {
        set({ loadingSessionId: null });
        return;
      }

      const messages: ChatMessageData[] = (session.messages || []).map(
        (m: DbMessage) => ({
          id: m.id,
          role: m.role as 'user' | 'assistant',
          content: m.content,
          timestamp: new Date(m.createdAt),
          metadata: m.role === 'assistant' && m.metadata
            ? (m.metadata as ChatMessageData['metadata'])
            : undefined,
          imageUrls: m.role === 'user' && m.metadata && (m.metadata as Record<string, unknown>).imageUrls
            ? (m.metadata as Record<string, unknown>).imageUrls as string[]
            : undefined,
        })
      );

      // Only update if this session is still the intended target
      if (get().activeSessionId === sessionId) {
        set({
          loadingSessionId: null,
          messages,
          error: null,
        });
      }
    } catch {
      if (get().activeSessionId === sessionId) {
        set({ loadingSessionId: null });
      }
    }
  },

  startNewChat: () => {
    set({
      activeSessionId: null,
      messages: [],
      error: null,
      loading: false,
    });
  },

  setActiveSessionId: (id) => set({ activeSessionId: id }),
  
  addMessage: (msg) =>
    set((state) => ({ messages: [...state.messages, msg] })),

  updateMessage: (id, partial) =>
    set((state) => ({
      messages: state.messages.map((m) =>
        m.id === id ? { ...m, ...partial } : m
      ),
    })),

  setLoading: (loading, message) =>
    set({ loading, loadingMessage: message || '' }),

  setError: (error) => set({ error }),

  persistMessages: async (question, answer, metadata, userMetadata, customTitle) => {
    const { activeSessionId } = get();
    let sessionId = activeSessionId;

    try {
      // Create session if needed
      if (!sessionId) {
        const createRes = await fetch('/api/rag-sessions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: customTitle || (question.length > 60
              ? question.substring(0, 57) + '…'
              : question),
          }),
        });
        if (createRes.ok) {
          const createData = await createRes.json();
          sessionId = createData.session.id;
          set({ activeSessionId: sessionId });

          // Optimistic: add new session to top of list immediately
          const newSession: SessionSummary = {
            id: sessionId!,
            title: customTitle || (question.length > 60 ? question.substring(0, 57) + '…' : question),
            isStarred: false,
            lastActiveAt: new Date().toISOString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            _count: { messages: 0 },
          };
          set((state) => ({
            sessions: [newSession, ...state.sessions],
            limits: state.limits ? {
              ...state.limits,
              currentTotal: state.limits.currentTotal + 1,
            } : state.limits,
          }));
        } else {
          return null;
        }
      } else {
        // Optimistic: move existing session to top of list
        set((state) => ({
          sessions: state.sessions.map(s =>
            s.id === sessionId
              ? { ...s, lastActiveAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
              : s
          ),
        }));
      }

      // Save messages
      if (sessionId) {
        await fetch(`/api/rag-sessions/${sessionId}/messages`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question, answer, metadata, userMetadata }),
        });

        // Background sync to get accurate limits
        // Use a delay and respect the optimistic lock so star/unstar isn't overwritten
        setTimeout(() => {
          if (get()._optimisticLock === 0) {
            get().fetchSessions();
          }
        }, 800);
      }

      return sessionId;
    } catch {
      return null;
    }
  },

  deleteSession: async (sessionId: string) => {
    // Prevent double-delete
    const deleting = get()._deletingIds;
    if (deleting.has(sessionId)) return;

    // Lock: prevent fetchSessions from overwriting our optimistic state
    set((state) => ({ _optimisticLock: state._optimisticLock + 1 }));

    // Optimistic: remove from sidebar instantly
    const previousSessions = get().sessions;
    const previousLimits = get().limits;
    const wasActive = get().activeSessionId === sessionId;

    set((state) => {
      const newDeleting = new Set(state._deletingIds);
      newDeleting.add(sessionId);
      return {
        _deletingIds: newDeleting,
        sessions: state.sessions.filter((s) => s.id !== sessionId),
        limits: state.limits ? {
          ...state.limits,
          currentTotal: Math.max(0, state.limits.currentTotal - 1),
          currentStarred: previousSessions.find(s => s.id === sessionId)?.isStarred
            ? Math.max(0, state.limits.currentStarred - 1)
            : state.limits.currentStarred,
        } : state.limits,
        ...(wasActive ? { activeSessionId: null, messages: [] } : {}),
      };
    });

    try {
      const res = await fetch(`/api/rag-sessions/${sessionId}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        // Rollback on failure
        set({ sessions: previousSessions, limits: previousLimits });
        if (wasActive) {
          set({ activeSessionId: sessionId });
        }
      }
    } catch {
      // Rollback on network error
      set({ sessions: previousSessions, limits: previousLimits });
      if (wasActive) {
        set({ activeSessionId: sessionId });
      }
    } finally {
      set((state) => {
        const newDeleting = new Set(state._deletingIds);
        newDeleting.delete(sessionId);
        return {
          _deletingIds: newDeleting,
          _optimisticLock: Math.max(0, state._optimisticLock - 1),
        };
      });
    }
  },

  toggleStar: async (sessionId: string, currentStatus: boolean) => {
    // Lock: prevent fetchSessions from overwriting our optimistic state
    set((state) => ({ _optimisticLock: state._optimisticLock + 1 }));

    // Optimistic update: toggle immediately
    const previousSessions = get().sessions;
    const previousLimits = get().limits;

    set((state) => ({
      sessions: state.sessions.map(s => 
        s.id === sessionId ? { ...s, isStarred: !currentStatus } : s
      ),
      limits: state.limits ? {
        ...state.limits,
        currentStarred: currentStatus
          ? Math.max(0, state.limits.currentStarred - 1)
          : state.limits.currentStarred + 1,
      } : state.limits,
    }));

    try {
      const res = await fetch(`/api/rag-sessions/${sessionId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isStarred: !currentStatus }),
      });
      if (!res.ok) {
        // Revert on error
        set({ sessions: previousSessions, limits: previousLimits });
        const data = await res.json().catch(() => ({}));
        if (data.error) {
          set({ error: data.error });
          // Auto-clear error after 3 seconds
          setTimeout(() => {
            if (get().error === data.error) set({ error: null });
          }, 3000);
        }
      }
      // No background fetchSessions — optimistic state is accurate enough
    } catch {
      // Revert on network error
      set({ sessions: previousSessions, limits: previousLimits });
    } finally {
      // Release the lock after a short delay to protect against
      // any fetchSessions that might fire right after this completes
      setTimeout(() => {
        set((state) => ({ _optimisticLock: Math.max(0, state._optimisticLock - 1) }));
      }, 300);
    }
  },
}));
