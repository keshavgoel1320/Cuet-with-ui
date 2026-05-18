/* ═══════════════════════════════════════════════════════
   Chat Store — Zustand store for persistent conversations
   
   Manages: session list, active conversation, messages,
   and DB synchronization via API routes.
   ═══════════════════════════════════════════════════════ */

'use client';

import { create } from 'zustand';

/* ── Types ── */
export interface SessionSummary {
  id: string;
  title: string | null;
  createdAt: string;
  updatedAt: string;
  isStarred?: boolean;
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
  maxSessions: number;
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
  loadingSessionId: string | null;  // Shows loading state in sidebar
  messages: ChatMessageData[];
  loading: boolean;
  loadingMessage: string;
  error: string | null;

  /* Actions */
  fetchSessions: () => Promise<void>;
  loadSession: (sessionId: string) => Promise<void>;
  startNewChat: () => void;
  setActiveSessionId: (id: string | null) => void;
  addMessage: (msg: ChatMessageData) => void;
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
  refreshSessionInList: (sessionId: string) => Promise<void>;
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

  fetchSessions: async () => {
    try {
      const res = await fetch('/api/rag-sessions');
      if (!res.ok) return;
      const data = await res.json();
      set({ 
        sessions: data.sessions || [], 
        limits: data.limits || null,
        sessionsLoaded: true 
      });
    } catch {
      set({ sessionsLoaded: true });
    }
  },

  loadSession: async (sessionId: string) => {
    // Immediately set loading + active for instant visual feedback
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
          imageUrls: m.role === 'user' && m.metadata && (m.metadata as any).imageUrls
            ? (m.metadata as any).imageUrls
            : undefined,
        })
      );

      set({
        activeSessionId: sessionId,
        loadingSessionId: null,
        messages,
        error: null,
      });
    } catch {
      set({ loadingSessionId: null });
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
        } else {
          return null;
        }
      }

      // Save messages
      if (sessionId) {
        await fetch(`/api/rag-sessions/${sessionId}/messages`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question, answer, metadata, userMetadata }),
        });

        // Refresh session list to show new/updated session
        get().fetchSessions();
      }

      return sessionId;
    } catch {
      return null;
    }
  },

  deleteSession: async (sessionId: string) => {
    try {
      const res = await fetch(`/api/rag-sessions/${sessionId}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        const { activeSessionId } = get();
        set((state) => ({
          sessions: state.sessions.filter((s) => s.id !== sessionId),
          ...(activeSessionId === sessionId
            ? { activeSessionId: null, messages: [] }
            : {}),
        }));
        get().fetchSessions();
      }
    } catch {
      // Silently fail
    }
  },

  toggleStar: async (sessionId: string, currentStatus: boolean) => {
    // Optimistic update
    const previousSessions = get().sessions;
    set((state) => ({
      sessions: state.sessions.map(s => 
        s.id === sessionId ? { ...s, isStarred: !currentStatus } : s
      )
    }));

    try {
      const res = await fetch(`/api/rag-sessions/${sessionId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isStarred: !currentStatus })
      });
      if (res.ok) {
        // Fetch in background to update limits object
        get().fetchSessions();
      } else {
        // Revert on error
        set({ sessions: previousSessions });
        const data = await res.json();
        if (data.error) {
          get().setError(data.error);
        }
      }
    } catch {
      // Revert on network error
      set({ sessions: previousSessions });
    }
  },

  refreshSessionInList: async (sessionId: string) => {
    // Quick refresh of session list after update
    get().fetchSessions();
  },
}));
