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
export function renderMarkdown(md: string): string {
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

  // Markdown images: ![alt](url) -> Group consecutive images into a carousel
  html = html.replace(/(?:!\[[^\]]*\]\([^)]+\)\s*)+/g, (match) => {
    const imageRegex = /!\[([^\]]*)\]\(([^)]+)\)/g;
    let imgMatch;
    const images: {alt: string, url: string}[] = [];
    while ((imgMatch = imageRegex.exec(match)) !== null) {
      images.push({ alt: imgMatch[1], url: imgMatch[2] });
    }
    
    const hostname = typeof window !== 'undefined' ? window.location.hostname : 'localhost';
    
    if (images.length === 1) {
      const fullUrl = images[0].url.startsWith('/') ? `http://${hostname}:8001${images[0].url}` : images[0].url;
      return `<img src="${fullUrl}" alt="${escapeHtml(images[0].alt || 'Figure')}" class="${styles.elementImage}" style="max-width:100%;border-radius:8px;margin:12px 0;display:block;" />\n`;
    }
    
    // Multiple images -> CSS scroll-snap carousel
    let carouselHtml = `<div class="image-carousel-container" style="position: relative; margin: 16px 0;">`;
    carouselHtml += `<div style="font-size: 0.75rem; color: #888; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">Figures Carousel (${images.length} items) - Swipe or Scroll</div>`;
    carouselHtml += `<div class="image-carousel" style="display: flex; overflow-x: auto; scroll-snap-type: x mandatory; gap: 16px; padding-bottom: 8px; scrollbar-width: thin; -webkit-overflow-scrolling: touch;">`;
    
    for (const img of images) {
      const fullUrl = img.url.startsWith('/') ? `http://${hostname}:8001${img.url}` : img.url;
      carouselHtml += `
        <div style="flex: 0 0 85%; scroll-snap-align: center; border-radius: 8px; overflow: hidden; background: #fff; border: 1px solid rgba(0,0,0,0.1); box-shadow: 0 4px 12px rgba(0,0,0,0.05); display: flex; flex-direction: column;">
          <div style="padding: 8px 12px; border-bottom: 1px solid rgba(0,0,0,0.05); font-size: 0.85rem; color: #444; font-weight: 600; background: #fafafa; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
            ${escapeHtml(img.alt || 'Figure')}
          </div>
          <div style="flex: 1; display: flex; align-items: center; justify-content: center; padding: 12px; background: #fdfdfd;">
            <img src="${fullUrl}" alt="${escapeHtml(img.alt || 'Figure')}" style="max-width: 100%; max-height: 250px; object-fit: contain; display: block;" />
          </div>
        </div>
      `;
    }
    carouselHtml += `</div></div>\n`;
    return carouselHtml;
  });

  html = html.replace(/^(\|.+\|)\n(\|[-:| ]+\|)\n((?:\|.+\|\n?)+)/gm, (_match, header: string, _sep: string, body: string) => {
    const headerCells = header.split('|').filter((c: string) => c.trim());
    const rows = body.trim().split('\n');
    let table = `<div class="${styles.mdTableWrap}"><table class="${styles.mdTable}"><thead><tr>`;
    headerCells.forEach((cell: string) => { table += `<th>${cell.trim()}</th>`; });
    table += '</tr></thead><tbody>';
    rows.forEach((row: string) => {
      const cells = row.split('|').filter((c: string) => c.trim());
      table += '<tr>';
      cells.forEach((cell: string) => { table += `<td>${cell.trim()}</td>`; });
      table += '</tr>';
    });
    table += '</tbody></table></div>';
    return table;
  });

  // Strip out plain text figure references generated by LLM (e.g., "**Figures:** figure_xyz")
  html = html.replace(/(?:\*\*|__)?Figures?:?(?:\*\*|__)?\s+(?:figure_[a-f0-9]+(?:,\s*)?)+/gi, '');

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
    updateMessage,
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
  const userScrolledUp = useRef(false);

  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    // Check if user is near the bottom (within 100px)
    const isAtBottom = target.scrollHeight - target.scrollTop - target.clientHeight < 100;
    userScrolledUp.current = !isAtBottom;
  }, []);

  /* ── Auto-scroll to bottom ── */
  const scrollToBottom = useCallback((force = false) => {
    if (!force && userScrolledUp.current) return;
    requestAnimationFrame(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    });
  }, []);

  // Only auto-scroll when explicitly called, NOT on every message update
  // useEffect(() => { scrollToBottom(); }, [messages, loading, scrollToBottom]);

  /* ── Fetch sessions on mount (only if not already loaded) ── */
  const sessionsLoaded = useChatStore(s => s.sessionsLoaded);
  useEffect(() => {
    if (status === 'authenticated' && !sessionsLoaded) {
      fetchSessions();
    }
  }, [status, sessionsLoaded, fetchSessions]);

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
    scrollToBottom(true);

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

      // ── Call RAG API Stream ──
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 180_000);

      const assistantId = `assistant-${Date.now()}`;
      const assistantMessage: ChatMessageData = {
        id: assistantId,
        role: 'assistant',
        content: '',
        timestamp: new Date(),
      };
      addMessage(assistantMessage);

      let fullAnswer = '';
      let displayAnswer = '';
      let metadataObj: any = null;
      let typingInterval: NodeJS.Timeout | null = null;
      let isStreamComplete = false;

      const startTyping = () => {
        if (typingInterval) return;
        typingInterval = setInterval(() => {
          if (displayAnswer.length < fullAnswer.length) {
            const diff = fullAnswer.length - displayAnswer.length;
            // Adaptive speed: faster if we are falling behind
            const step = Math.max(1, Math.ceil(diff / 5));
            displayAnswer += fullAnswer.substring(displayAnswer.length, displayAnswer.length + step);
            
            // Auto-close LaTeX block math to prevent alignment jumps while streaming
            let renderText = displayAnswer;
            const dollarsCount = (renderText.match(/\$\$/g) || []).length;
            if (dollarsCount % 2 !== 0) {
                renderText += '\n$$';
            }
            
            updateMessage(assistantId, { content: renderText });
            scrollToBottom();
          } else if (isStreamComplete) {
            updateMessage(assistantId, { content: fullAnswer });
            if (typingInterval) clearInterval(typingInterval);
            typingInterval = null;
          }
        }, 30);
      };

      try {
        const response = await fetch('/api/rag/stream', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
        
        if (!response.ok) {
          const responseData = await response.json().catch(() => ({}));
          if (response.status === 429) {
            const retryAfter = parseInt(response.headers.get('Retry-After') || responseData.retryAfter || '30', 10);
            const errorMsg = responseData.detail || responseData.error || 'Rate limited';
            let remaining = retryAfter;
            setError(`${errorMsg} (retry in ${remaining}s)`);
            setLoading(false);
            clearInterval(stageTimer);
            const countdownTimer = setInterval(() => {
              remaining--;
              if (remaining <= 0) {
                clearInterval(countdownTimer);
                setError(null);
              } else {
                setError(`${errorMsg} (retry in ${remaining}s)`);
              }
            }, 1000);
            return;
          }
          if (response.status === 403) throw new Error(responseData.error || 'Access denied. Suspicious activity detected.');
          throw new Error(responseData.detail || responseData.error || 'Request failed');
        }

        if (response.body) {
          const reader = response.body.getReader();
          const decoder = new TextDecoder();
          let done = false;
          let buffer = '';

          while (!done) {
            const { value, done: doneReading } = await reader.read();
            done = doneReading;
            if (value) {
              buffer += decoder.decode(value, { stream: true });
              const lines = buffer.split('\n\n');
              buffer = lines.pop() || '';
              
              for (const line of lines) {
                if (line.startsWith('data: ')) {
                  const dataStr = line.substring(6);
                  if (dataStr === '[DONE]') break;
                  
                  try {
                    const parsed = JSON.parse(dataStr);
                    if (parsed.type === 'metadata') {
                      metadataObj = parsed.data;
                      updateMessage(assistantId, {
                        metadata: {
                          confidence: metadataObj.confidence,
                          model: metadataObj.model,
                          question_type_label: metadataObj.question_type_label,
                          input_type: metadataObj.input_type,
                          iterations_used: metadataObj.iterations_used,
                          retrieval_confidence: metadataObj.retrieval_confidence,
                          answer_support_confidence: metadataObj.answer_support_confidence,
                          word_target: metadataObj.word_target,
                          selected_rewrite: metadataObj.selected_rewrite,
                        },
                        sources: metadataObj.sources,
                        citations: metadataObj.citations,
                        rewrites_considered: metadataObj.rewrites_considered,
                        ocr_extracted_text: metadataObj.ocr_extracted_text,
                      });
                      
                      // Clear loading when metadata arrives
                      setLoading(false);
                      clearInterval(stageTimer);
                    } else if (parsed.type === 'metadata_update') {
                      if (metadataObj) {
                        metadataObj = { ...metadataObj, ...parsed.data };
                        updateMessage(assistantId, {
                          metadata: {
                            confidence: metadataObj.confidence,
                            model: metadataObj.model,
                            question_type_label: metadataObj.question_type_label,
                            input_type: metadataObj.input_type,
                            iterations_used: metadataObj.iterations_used,
                            retrieval_confidence: metadataObj.retrieval_confidence,
                            answer_support_confidence: metadataObj.answer_support_confidence,
                            word_target: metadataObj.word_target,
                            selected_rewrite: metadataObj.selected_rewrite,
                          },
                          sources: metadataObj.sources,
                        });
                      }
                    } else if (parsed.type === 'token') {
                      fullAnswer += parsed.content;
                      startTyping();
                    }
                  } catch (e) {
                    console.error('Failed to parse SSE', e);
                  }
                }
              }
            }
          }
          isStreamComplete = true;
          // Ensure final state if loop didn't catch it
          if (!typingInterval) {
             updateMessage(assistantId, { content: fullAnswer });
          }
        }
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
      setLoading(false);

      if (status === 'authenticated') {
        let sessionTitle = displayContent;
        if (!sessionTitle || sessionTitle.length < 4) {
          if (metadataObj?.selected_rewrite && metadataObj.selected_rewrite.length >= 4 && !metadataObj.selected_rewrite.includes('LLM Service Error')) {
            sessionTitle = metadataObj.selected_rewrite;
          } else if (metadataObj?.ocr_extracted_text && !metadataObj.ocr_extracted_text.includes('LLM Service Error')) {
            const ocrLines = metadataObj.ocr_extracted_text.split('\n').map((l: any) => l.trim()).filter((l: any) => l.length >= 4);
            sessionTitle = ocrLines.length > 0 ? ocrLines[0] : 'Image query';
          } else {
            sessionTitle = 'Image query';
          }
          sessionTitle = '📷 ' + sessionTitle;
        }

        if (sessionTitle.length > 65) {
          sessionTitle = sessionTitle.substring(0, 62) + '…';
        }

        persistMessages(
          trimmedQuery,
          fullAnswer,
          metadataObj ? {
            confidence: metadataObj.confidence,
            model: metadataObj.model,
            question_type_label: metadataObj.question_type_label,
            input_type: metadataObj.input_type,
            iterations_used: metadataObj.iterations_used,
            retrieval_confidence: metadataObj.retrieval_confidence,
            answer_support_confidence: metadataObj.answer_support_confidence,
            word_target: metadataObj.word_target,
            selected_rewrite: metadataObj.selected_rewrite,
          } : undefined,
          { imageUrls: imageDataUrls },
          sessionTitle
        );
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
      <div className={styles.messagesContainer} onScroll={handleScroll}>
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
            {messages.map((msg, idx) => {
              // Hide empty assistant message while loading to prevent double loading indicators
              if (msg.role === 'assistant' && !msg.content && !msg.metadata && loading) return null;
              return <ChatMessage key={msg.id} message={msg} renderMarkdown={renderMarkdown} allMessages={messages} messageIndex={idx} />;
            })}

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
