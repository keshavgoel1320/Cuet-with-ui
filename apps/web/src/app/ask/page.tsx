'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import styles from './ask.module.css';

import ChatMessage from './components/ChatMessage';
import ChatWelcome from './components/ChatWelcome';
import ChatInput from './components/ChatInput';
import TypingIndicator from './components/TypingIndicator';
import { useChatStore } from '@/lib/chat-store';
import type { ChatMessageData } from '@/lib/chat-store';
import { buildContextWindow, formatContextForPrompt } from '@/lib/context-manager';

/* ── Types matching webapp.py / api_server.py response ── */
interface ImageFile {
  file: File;
  preview: string;
}

interface RAGResponse {
  answer_markdown: string;
  model: string;
  selected_rewrite: string;
  confidence: number;
  retrieval_confidence: number;
  answer_support_confidence: number;
  iterations_used: number;
  question_type?: string;
  question_type_label?: string;
  word_target?: number;
  citations?: string;
  rewrites_considered?: unknown[];
  sources?: unknown[];
  ocr_extracted_text?: string;
  input_type?: string;
  _usage?: {
    queriesToday: number;
    dailyLimit: number;
    remaining: number;
    tier: string;
  };
}

/* ── Markdown rendering (matches webapp.py) ── */
function renderMarkdown(md: string): string {
  if (!md) return '';
  let html = md;

  html = html.replace(/([0-9a-zA-Z]+)\s*\*\s*([0-9a-zA-Z]+)/g, '$1 × $2');

  const mathBlocks: string[] = [];
  html = html.replace(/(\$\$|\\\[)([\s\S]*?)(\$\$|\\\])/g, (_match, _open, content: string) => {
    const idx = mathBlocks.length;
    mathBlocks.push(content);
    return `MATHBLOCK_${idx}_PLACEHOLDER`;
  });

  const inlineMath: string[] = [];
  html = html.replace(/(?:(?<!\$)\$(?!\$)|\\\()([^\$\n]+?)(?:(?<!\$)\$(?!\$)|\\\))/g, (_match, content: string) => {
    const idx = inlineMath.length;
    inlineMath.push(content);
    return `INLINEMATH_${idx}_PLACEHOLDER`;
  });

  const codeBlocks: string[] = [];
  html = html.replace(/```([\s\S]*?)```/g, (match) => {
    const idx = codeBlocks.length;
    codeBlocks.push(match);
    return `CODEBLOCK_${idx}_PLACEHOLDER`;
  });

  html = html.replace(/^#### (.+)$/gm, '<h4 class="' + styles.aiH4 + '">$1</h4>');
  html = html.replace(/^### (.+)$/gm, '<h3 class="' + styles.aiH3 + '">$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h3 class="' + styles.aiH3 + '">$1</h3>');
  html = html.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
  html = html.replace(/`([^`]+)`/g, '<code class="' + styles.aiInlineCode + '">$1</code>');

  html = html.replace(/^(\|.+\|)\n(\|[-:| ]+\|)\n((?:\|.+\|\n?)+)/gm, (_match, header: string, _sep: string, body: string) => {
    const headerCells = header.split('|').filter((c: string) => c.trim());
    const rows = body.trim().split('\n');
    let table = `<table class="${styles.mdTable}"><thead><tr>`;
    headerCells.forEach((cell: string) => { table += `<th>${cell.trim()}</th>`; });
    table += '</tr></thead><tbody>';
    rows.forEach((row: string) => {
      const cells = row.split('|').filter((c: string) => c.trim());
      table += '<tr>';
      cells.forEach((cell: string) => { table += `<td>${cell.trim()}</td>`; });
      table += '</tr>';
    });
    table += '</tbody></table>';
    return table;
  });

  html = html.replace(/^[-*] (.+)$/gm, `<li>$1</li>`);
  html = html.replace(/((?:<li>.*<\/li>\n?)+)/g, `<ul class="${styles.aiList}">$1</ul>`);
  html = html.replace(/^\d+\. (.+)$/gm, `<li>$1</li>`);
  html = html.replace(/^(?!<[hludtio]|<\/|<div|<table|<span|<button)(.+)$/gm, '<p>$1</p>');
  html = html.replace(/\n{2,}/g, '');

  html = html.replace(/MATHBLOCK_(\d+)_PLACEHOLDER/g, (_match, idx: string) => {
    try {
      return katex.renderToString(mathBlocks[parseInt(idx)], { displayMode: true, throwOnError: false });
    } catch { return `$$${mathBlocks[parseInt(idx)]}$$`; }
  });

  html = html.replace(/INLINEMATH_(\d+)_PLACEHOLDER/g, (_match, idx: string) => {
    try {
      return katex.renderToString(inlineMath[parseInt(idx)], { displayMode: false, throwOnError: false });
    } catch { return `$${inlineMath[parseInt(idx)]}$`; }
  });

  html = html.replace(/CODEBLOCK_(\d+)_PLACEHOLDER/g, (_match, idx: string) => {
    let block = codeBlocks[parseInt(idx)];
    const blockTypes: Record<string, { label: string; cls: string }> = {
      formula: { label: 'Formula', cls: styles.formulaBox },
      calculation: { label: 'Calculation', cls: styles.calculationBox },
      journal: { label: 'Journal Entry', cls: styles.journalBox },
    };
    let rendered = block;
    let matched = false;
    for (const [lang, { label, cls }] of Object.entries(blockTypes)) {
      const regex = new RegExp('^```' + lang + '\\n([\\s\\S]*?)```$');
      if (regex.test(block)) {
        rendered = block.replace(regex, (_m, content: string) =>
          `<div class="${styles.styledBlock} ${cls}"><span class="${styles.blockLabel}">${label}</span><button class="${styles.copyBtn}" onclick="(function(btn){const t=btn.closest('.${styles.styledBlock}').querySelector('.${styles.blockContent}').textContent;navigator.clipboard.writeText(t).then(()=>{btn.textContent='✓';setTimeout(()=>{btn.textContent='⎘'},1500)})})(this)" title="Copy">⎘</button><div class="${styles.blockContent}">${escapeHtml(content)}</div></div>`
        );
        matched = true;
        break;
      }
    }
    if (!matched) {
      rendered = block.replace(/^```(\w*)\n([\s\S]*?)```$/, (_m, _lang: string, content: string) =>
        `<div class="${styles.styledBlock} ${styles.genericBox}"><span class="${styles.blockLabel}">Code</span><button class="${styles.copyBtn}" onclick="(function(btn){const t=btn.closest('.${styles.styledBlock}').querySelector('.${styles.blockContent}').textContent;navigator.clipboard.writeText(t).then(()=>{btn.textContent='✓';setTimeout(()=>{btn.textContent='⎘'},1500)})})(this)" title="Copy">⎘</button><div class="${styles.blockContent}">${escapeHtml(content)}</div></div>`
      );
    }
    return rendered;
  });

  return html;
}

function escapeHtml(text: string): string {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ── Component ── */
export default function AskPage() {
  /* ── Chat store (persistent) ── */
  const {
    messages,
    activeSessionId,
    loadingSessionId,
    loading,
    loadingMessage: storeLoadingMessage,
    error,
    fetchSessions,
    addMessage,
    setLoading,
    setError,
    persistMessages,
    startNewChat,
  } = useChatStore();

  /* ── Local state ── */
  const [query, setQuery] = useState('');
  const [images, setImages] = useState<ImageFile[]>([]);
  const [loadingMessage, setLocalLoadingMessage] = useState('');

  /* ── Auth + Usage ── */
  const { status } = useSession();
  const [usageInfo, setUsageInfo] = useState<{ queriesToday: number; dailyLimit: number; remaining: number; tier: string } | null>(null);

  /* ── Refs ── */
  const messagesEndRef = useRef<HTMLDivElement>(null);

  /* ── Auto-scroll to bottom ── */
  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    });
  }, []);

  useEffect(() => { scrollToBottom(); }, [messages, loading, scrollToBottom]);

  /* ── Fetch sessions on mount ── */
  useEffect(() => {
    if (status === 'authenticated') {
      fetchSessions();
    }
  }, [status, fetchSessions]);

  /* ── Image handlers ── */
  const handleImageAdd = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const newImages = files.map(file => ({ file, preview: URL.createObjectURL(file) }));
    setImages(prev => [...prev, ...newImages]);
  }, []);

  const removeImage = useCallback((index: number) => {
    setImages(prev => {
      const updated = [...prev];
      URL.revokeObjectURL(updated[index].preview);
      updated.splice(index, 1);
      return updated;
    });
  }, []);

  const handleSuggestionClick = useCallback((text: string) => { setQuery(text); }, []);

  /* ── Stage-aware loading messages ── */
  const STAGE_SEQUENCE = [
    '📚 Searching NCERT textbooks for relevant passages…',
    '✍️ Generating answer with confidence scoring…',
    '🔍 Refining and verifying answer quality…',
  ];

  /* ── Submit handler ── */
  const handleSubmit = useCallback(async () => {
    const trimmedQuery = query.trim();
    const hasImages = images.length > 0;
    if (!trimmedQuery && !hasImages) return;

    if (usageInfo && usageInfo.remaining <= 0) {
      setError(`Daily limit reached (${usageInfo.dailyLimit} queries). Upgrade your plan for more.`);
      return;
    }

    // 1. Convert image previews to data URLs (persist beyond blob revocation)
    let imageDataUrls: string[] = [];
    if (hasImages) {
      imageDataUrls = await Promise.all(
        images.map(
          (img) =>
            new Promise<string>((resolve) => {
              const reader = new FileReader();
              reader.onloadend = () => resolve(reader.result as string);
              reader.readAsDataURL(img.file);
            })
        )
      );
    }

    // 2. Add user message to store (with image thumbnails)
    const displayContent = trimmedQuery || '';
    const userMessage: ChatMessageData = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: displayContent,
      timestamp: new Date(),
      ...(imageDataUrls.length > 0 ? { imageUrls: imageDataUrls } : {}),
    };
    addMessage(userMessage);
    setQuery('');

    // 2. Start loading
    setLoading(true, hasImages ? '🔍 Extracting text from images via OCR…' : STAGE_SEQUENCE[0]);
    setLocalLoadingMessage(hasImages ? '🔍 Extracting text from images via OCR…' : STAGE_SEQUENCE[0]);
    setError(null);

    let stageIdx = hasImages ? 0 : 1;
    const stageTimer = setInterval(() => {
      if (stageIdx < STAGE_SEQUENCE.length) {
        setLocalLoadingMessage(STAGE_SEQUENCE[stageIdx]);
        stageIdx++;
      }
    }, 3000);

    try {
      // Build payload
      let payload: Record<string, unknown>;
      if (hasImages) {
        const imageDataArray = await Promise.all(
          images.map(async (img) => {
            const arrayBuf = await img.file.arrayBuffer();
            const bytes = new Uint8Array(arrayBuf);
            let binary = '';
            for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
            return { name: img.file.name, data: btoa(binary), type: img.file.type };
          })
        );
        payload = { query: trimmedQuery || '', images: imageDataArray };
      } else {
        payload = { query: trimmedQuery };
      }

      // Build rolling context window from existing messages
      const currentMessages = useChatStore.getState().messages;
      if (currentMessages.length > 1) {
        const context = buildContextWindow(currentMessages);
        const contextStr = formatContextForPrompt(context);
        if (contextStr) {
          payload.conversation_context = contextStr;
        }
      }

      // Add session_id if we have one
      const sessionId = useChatStore.getState().activeSessionId;
      if (sessionId) {
        payload.session_id = sessionId;
      }

      // ── Call RAG API ──
      const ragApiUrl = process.env.NEXT_PUBLIC_RAG_API_URL || '';
      const isLocalAccess = typeof window !== 'undefined' &&
        (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
      const useDirectApi = isLocalAccess && ragApiUrl;

      let data: RAGResponse;
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 180_000);

      try {
        const url = useDirectApi ? `${ragApiUrl}/api/ask` : '/api/rag';
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
        const responseData = await response.json();
        if (!response.ok) {
          if (response.status === 429) throw new Error('Daily query limit reached. Please try again tomorrow.');
          throw new Error(responseData.detail || responseData.error || 'Request failed');
        }
        data = responseData;
      } catch (fetchErr) {
        clearTimeout(timeout);
        if (fetchErr instanceof DOMException && fetchErr.name === 'AbortError')
          throw new Error('Request timed out. Please try again.');
        if (fetchErr instanceof TypeError && fetchErr.message.includes('fetch'))
          throw new Error('AI service unavailable. Make sure the RAG backend is running.');
        throw fetchErr;
      } finally {
        clearTimeout(timeout);
      }

      clearInterval(stageTimer);

      // 3. Add assistant message to store
      const assistantMessage: ChatMessageData = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.answer_markdown,
        timestamp: new Date(),
        metadata: {
          confidence: data.confidence,
          model: data.model,
          question_type_label: data.question_type_label,
          input_type: data.input_type,
          iterations_used: data.iterations_used,
          retrieval_confidence: data.retrieval_confidence,
          answer_support_confidence: data.answer_support_confidence,
          word_target: data.word_target,
          selected_rewrite: data.selected_rewrite,
        },
        sources: data.sources,
        citations: data.citations,
        rewrites_considered: data.rewrites_considered,
        ocr_extracted_text: data.ocr_extracted_text,
      };
      addMessage(assistantMessage);
      setLoading(false);

      if (data._usage) setUsageInfo(data._usage);

      // 4. Persist to database (fire-and-forget)
      if (status === 'authenticated') {
        // Derive a meaningful title with smart fallback chain:
        // 1. User's query text (if substantial)
        // 2. AI's rewrite of the query (selected_rewrite — best for image queries)
        // 3. First line from OCR text
        // 4. "Uploaded image" fallback
        let sessionTitle = displayContent;

        if (!sessionTitle || sessionTitle.length < 4) {
          // No/short query — use AI's interpretation
          if (data.selected_rewrite && data.selected_rewrite.length > 4) {
            sessionTitle = data.selected_rewrite;
          } else if (data.ocr_extracted_text) {
            const ocrLines = data.ocr_extracted_text
              .split('\n')
              .map((l: string) => l.trim())
              .filter((l: string) => l.length > 5);
            sessionTitle = ocrLines.length > 0 ? ocrLines[0] : 'Image query';
          } else {
            sessionTitle = 'Image query';
          }
          sessionTitle = '📷 ' + sessionTitle;
        }

        // Truncate long titles
        if (sessionTitle.length > 65) {
          sessionTitle = sessionTitle.substring(0, 62) + '…';
        }

        persistMessages(
          sessionTitle,
          data.answer_markdown,
          {
            confidence: data.confidence,
            model: data.model,
            iterations: data.iterations_used,
            input_type: data.input_type,
          }
        );

        // Track usage
        fetch('/api/usage', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'rag_query',
            metadata: {
              query: trimmedQuery.substring(0, 100),
              confidence: data.confidence,
              model: data.model,
              input_type: data.input_type || 'text',
              iterations: data.iterations_used,
            },
          }),
        }).then(res => res.ok ? res.json() : null).then(usageData => {
          if (usageData?.queriesToday !== undefined) {
            setUsageInfo(prev => prev ? { ...prev, queriesToday: usageData.queriesToday, remaining: usageData.remaining ?? prev.remaining } : prev);
          }
        }).catch(() => {});
      }

      images.forEach(img => URL.revokeObjectURL(img.preview));
      setImages([]);
    } catch (err) {
      clearInterval(stageTimer);
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
      setLoading(false);
    }
  }, [query, images, status, usageInfo, addMessage, setLoading, setError, persistMessages, scrollToBottom]);

  // Fetch initial usage info
  useEffect(() => {
    if (status === 'authenticated' && !usageInfo) {
      fetch('/api/usage')
        .then(r => r.ok ? r.json() : null)
        .then(data => {
          if (data) setUsageInfo({ queriesToday: data.queriesToday, dailyLimit: data.dailyLimit, remaining: data.remaining, tier: data.tier });
        })
        .catch(() => {});
    }
  }, [status, usageInfo]);

  /* ── Render ── */
  return (
    <div className={styles.chatPage}>
      {/* Header */}
      <div className={styles.chatHeader}>
        <div className={styles.headerLeft}>
          <div className={styles.headerIconWrap}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <div>
            <h1 className={styles.headerTitle}>Ask NCERT</h1>
            <p className={styles.headerSub}>AI-powered NCERT explanations</p>
          </div>
        </div>
        <div className={styles.headerRight}>
          {usageInfo && (
            <div className={styles.usagePill}>
              <span className={styles.usageTier}>{usageInfo.tier}</span>
              <span className={styles.usageCount}>{usageInfo.queriesToday}/{usageInfo.dailyLimit}</span>
              {usageInfo.remaining <= 3 && usageInfo.remaining > 0 && (
                <span className={styles.usageWarning}>⚠️ {usageInfo.remaining} left</span>
              )}
              {usageInfo.remaining <= 0 && (
                <span className={styles.usageDepleted}>Limit reached</span>
              )}
            </div>
          )}
          {messages.length > 0 && (
            <button className={styles.newChatBtn} onClick={startNewChat} title="New conversation" id="new-chat-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              <span>New Chat</span>
            </button>
          )}
        </div>
      </div>

      {/* Messages area */}
      <div className={styles.messagesContainer}>
        {loadingSessionId ? (
          <div className={styles.welcomeContainer}>
            <div className={styles.welcomeInner}>
              <div className={styles.sessionLoadingSpinner} />
              <p style={{ color: 'var(--text-muted)', marginTop: 'var(--space-4)', fontSize: '0.88rem' }}>Loading conversation…</p>
            </div>
          </div>
        ) : messages.length === 0 && !loading ? (
          <ChatWelcome onSuggestionClick={handleSuggestionClick} />
        ) : (
          <div className={styles.messagesInner}>
            {messages.map(msg => (
              <ChatMessage key={msg.id} message={msg} renderMarkdown={renderMarkdown} />
            ))}

            {error && !loading && (
              <div className={`${styles.messageRow} ${styles.messageRowAssistant}`}>
                <div className={styles.avatarAssistant}><span>⚠️</span></div>
                <div className={styles.errorBubble}>
                  <strong>Something went wrong</strong>
                  <p>{error}</p>
                  <button className={styles.retryBtn} onClick={handleSubmit} id="retry-btn">Retry</button>
                </div>
              </div>
            )}

            {loading && <TypingIndicator message={loadingMessage || storeLoadingMessage} />}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Fixed input bar */}
      <ChatInput
        query={query}
        setQuery={setQuery}
        images={images}
        onImageAdd={handleImageAdd}
        onImageRemove={removeImage}
        onSubmit={handleSubmit}
        loading={loading}
      />
    </div>
  );
}
