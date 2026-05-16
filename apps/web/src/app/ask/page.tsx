'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useUser } from '@/hooks/useUser';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import styles from './ask.module.css';

/* ── Types matching webapp.py / api_server.py response ── */
interface ImageFile {
  file: File;
  preview: string;
}

interface SourceElement {
  type: string;
  elem_id?: string;
  relative_file_path?: string;
  caption?: string;
  raw_content?: string;
}

interface Source {
  book_slug: string;
  page_label: string;
  heading?: string;
  combined_score: number;
  semantic_score: number;
  lexical_score: number;
  text: string;
  elements?: SourceElement[];
}

interface RewriteChunk {
  book_slug: string;
  page_label: string;
  heading?: string;
  combined_score: number;
  semantic_score: number;
  lexical_score: number;
}

interface RewriteTrace {
  rewrite: string;
  iteration: number;
  confidence: number;
  retrieval_confidence: number;
  answer_support_confidence: number;
  citations?: string;
  chunks?: RewriteChunk[];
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
  rewrites_considered?: RewriteTrace[];
  sources?: Source[];
  ocr_extracted_text?: string;
  input_type?: string;
  _usage?: {
    queriesToday: number;
    dailyLimit: number;
    remaining: number;
    tier: string;
  };
}

/* ── Suggested questions ── */
const SUGGESTIONS = [
  'Explain the concept of debentures',
  'What is Schedule III classification?',
  'Describe the process of share forfeiture',
  'Explain comparative statements in accounting',
  'What are the types of market structures?',
  'Describe the LPG reforms of 1991',
];

/* ── Markdown rendering (matches webapp.py) ── */
function renderMarkdown(md: string): string {
  if (!md) return '';

  let html = md;

  // Pre-process: Protect multiplication asterisks from being parsed as italics
  // Matches "number/variable * number/variable" (e.g. "1 * 2" or "a * b")
  html = html.replace(/([0-9a-zA-Z]+)\s*\*\s*([0-9a-zA-Z]+)/g, '$1 × $2');

  // ── Protect math expressions from markdown parsing (matches webapp.py) ──
  // Display math: $$...$$ or \[...\] → placeholder
  const mathBlocks: string[] = [];
  html = html.replace(/(\$\$|\\\[)([\s\S]*?)(\$\$|\\\])/g, (_match, _open, content: string, _close) => {
    const idx = mathBlocks.length;
    mathBlocks.push(content);
    return `MATHBLOCK_${idx}_PLACEHOLDER`;
  });

  // Inline math: $...$ or \(...\) → placeholder (but not $$ which is already handled)
  const inlineMath: string[] = [];
  html = html.replace(/(?:(?<!\$)\$(?!\$)|\\\()([^\$\n]+?)(?:(?<!\$)\$(?!\$)|\\\))/g, (_match, content: string) => {
    const idx = inlineMath.length;
    inlineMath.push(content);
    return `INLINEMATH_${idx}_PLACEHOLDER`;
  });

  // Code blocks: extract to protect from markdown formatting (like * being turned into italic)
  const codeBlocks: string[] = [];
  html = html.replace(/```([\s\S]*?)```/g, (match) => {
    const idx = codeBlocks.length;
    codeBlocks.push(match);
    return `CODEBLOCK_${idx}_PLACEHOLDER`;
  });

  // Headers
  html = html.replace(/^#### (.+)$/gm, '<h4 class="' + styles.aiH4 + '">$1</h4>');
  html = html.replace(/^### (.+)$/gm, '<h3 class="' + styles.aiH3 + '">$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h3 class="' + styles.aiH3 + '">$1</h3>');

  // Bold and italic
  html = html.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');

  // Inline code (but NOT math placeholders)
  html = html.replace(/`([^`]+)`/g, '<code class="' + styles.aiInlineCode + '">$1</code>');

  // Tables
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

  // Unordered lists
  html = html.replace(/^[-*] (.+)$/gm, `<li>$1</li>`);
  html = html.replace(/((?:<li>.*<\/li>\n?)+)/g, `<ul class="${styles.aiList}">$1</ul>`);

  // Ordered lists
  html = html.replace(/^\d+\. (.+)$/gm, `<li>$1</li>`);

  // Paragraphs (lines that aren't already wrapped)
  html = html.replace(/^(?!<[hludtio]|<\/|<div|<table|<span|<button)(.+)$/gm, '<p>$1</p>');

  // Line breaks
  html = html.replace(/\n{2,}/g, '');

  // ── Restore math expressions (matches webapp.py) ──
  // Display math: render $$ blocks with KaTeX
  html = html.replace(/MATHBLOCK_(\d+)_PLACEHOLDER/g, (_match, idx: string) => {
    try {
      return katex.renderToString(mathBlocks[parseInt(idx)], { displayMode: true, throwOnError: false });
    } catch (e) {
      return `$$${mathBlocks[parseInt(idx)]}$$`;
    }
  });

  // Inline math: render $ blocks with KaTeX
  html = html.replace(/INLINEMATH_(\d+)_PLACEHOLDER/g, (_match, idx: string) => {
    try {
      return katex.renderToString(inlineMath[parseInt(idx)], { displayMode: false, throwOnError: false });
    } catch (e) {
      return `$${inlineMath[parseInt(idx)]}$`;
    }
  });

  // ── Restore protected code blocks ──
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
        rendered = block.replace(regex, (_m, content: string) => {
          return `<div class="${styles.styledBlock} ${cls}">` +
            `<span class="${styles.blockLabel}">${label}</span>` +
            `<button class="${styles.copyBtn}" onclick="(function(btn){const t=btn.closest('.${styles.styledBlock}').querySelector('.${styles.blockContent}').textContent;navigator.clipboard.writeText(t).then(()=>{btn.textContent='✓';setTimeout(()=>{btn.textContent='⎘'},1500)})})(this)" title="Copy">⎘</button>` +
            `<div class="${styles.blockContent}">${escapeHtml(content)}</div>` +
            `</div>`;
        });
        matched = true;
        break;
      }
    }

    if (!matched) {
      rendered = block.replace(/^```(\w*)\n([\s\S]*?)```$/, (_m, _lang: string, content: string) => {
        return `<div class="${styles.styledBlock} ${styles.genericBox}">` +
          `<span class="${styles.blockLabel}">Code</span>` +
          `<button class="${styles.copyBtn}" onclick="(function(btn){const t=btn.closest('.${styles.styledBlock}').querySelector('.${styles.blockContent}').textContent;navigator.clipboard.writeText(t).then(()=>{btn.textContent='✓';setTimeout(()=>{btn.textContent='⎘'},1500)})})(this)" title="Copy">⎘</button>` +
          `<div class="${styles.blockContent}">${escapeHtml(content)}</div>` +
          `</div>`;
      });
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
  const [query, setQuery] = useState('');
  const [images, setImages] = useState<ImageFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<RAGResponse | null>(null);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    citations: false,
    rewrites: false,
    sources: false,
  });

  // ── Auth + Usage tracking ──────────────────────────
  const { status } = useSession();
  const user = useUser();
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [usageInfo, setUsageInfo] = useState<{ queriesToday: number; dailyLimit: number; remaining: number; tier: string } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 200) + 'px';
    }
  }, [query]);

  const handleImageAdd = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const newImages = files.map(file => ({
      file,
      preview: URL.createObjectURL(file),
    }));
    setImages(prev => [...prev, ...newImages]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  }, []);

  const removeImage = useCallback((index: number) => {
    setImages(prev => {
      const updated = [...prev];
      URL.revokeObjectURL(updated[index].preview);
      updated.splice(index, 1);
      return updated;
    });
  }, []);

  const toggleSection = useCallback((section: string) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  }, []);

  const handleSuggestionClick = useCallback((text: string) => {
    setQuery(text);
    textareaRef.current?.focus();
  }, []);

  // Stage-aware loading messages — timer-based for perceived progress
  const STAGE_SEQUENCE = [
    '📚 Searching NCERT textbooks for relevant passages…',
    '✍️ Generating answer with confidence scoring…',
    '🔍 Refining and verifying answer quality…',
  ];

  const handleSubmit = useCallback(async () => {
    const trimmedQuery = query.trim();
    const hasImages = images.length > 0;

    if (!trimmedQuery && !hasImages) return;

    // Check usage limits before sending (client-side guard)
    if (usageInfo && usageInfo.remaining <= 0) {
      setError(`Daily limit reached (${usageInfo.dailyLimit} queries). Upgrade your plan for more.`);
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);
    setLoadingMessage(
      hasImages
        ? '🔍 Extracting text from images via OCR…'
        : '📚 Searching NCERT textbooks for relevant passages…'
    );

    // Timer-based stage progression for perceived responsiveness
    let stageIdx = hasImages ? 0 : 1;
    const stageTimer = setInterval(() => {
      if (stageIdx < STAGE_SEQUENCE.length) {
        setLoadingMessage(STAGE_SEQUENCE[stageIdx]);
        stageIdx++;
      }
    }, 3000);

    try {
      let payload: Record<string, unknown>;

      if (hasImages) {
        const imageDataArray = await Promise.all(
          images.map(async (img) => {
            const arrayBuf = await img.file.arrayBuffer();
            const bytes = new Uint8Array(arrayBuf);
            let binary = '';
            for (let i = 0; i < bytes.length; i++) {
              binary += String.fromCharCode(bytes[i]);
            }
            return {
              name: img.file.name,
              data: btoa(binary),
              type: img.file.type,
            };
          })
        );
        payload = { query: trimmedQuery || '', images: imageDataArray };
      } else {
        payload = { query: trimmedQuery };
      }

      // ── Speed path: call FastAPI directly when reachable ──
      // Bypasses Next.js proxy (auth, DB lookups, relay) for ~4s savings.
      // Falls back to /api/rag proxy for non-local access (e.g. ngrok).
      const ragApiUrl = process.env.NEXT_PUBLIC_RAG_API_URL || '';
      const isLocalAccess = typeof window !== 'undefined' &&
        (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
      const useDirectApi = isLocalAccess && ragApiUrl;

      let data: RAGResponse;

      // Abort controller with 180s timeout for OCR + RAG processing
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 180_000);

      try {
        if (useDirectApi) {
          // Direct call to FastAPI — same as webapp.py, no proxy overhead
          const response = await fetch(`${ragApiUrl}/api/ask`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
            signal: controller.signal,
          });

          const responseData = await response.json();

          if (!response.ok) {
            if (response.status === 429) {
              throw new Error('Daily query limit reached. Please try again tomorrow or upgrade your plan.');
            }
            throw new Error(responseData.detail || responseData.error || 'RAG request failed');
          }

          data = responseData;
        } else {
          // Fallback: proxy through Next.js /api/rag
          const response = await fetch('/api/rag', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
            signal: controller.signal,
          });

          const responseData = await response.json();

          if (!response.ok) {
            if (response.status === 429) {
              throw new Error('Daily query limit reached. Please try again tomorrow or upgrade your plan.');
            }
            throw new Error(responseData.error || responseData.detail || 'Request failed');
          }

          data = responseData;
        }
      } catch (fetchErr) {
        clearTimeout(timeout);
        // Provide user-friendly messages for common network errors
        if (fetchErr instanceof DOMException && fetchErr.name === 'AbortError') {
          throw new Error('Request timed out. The AI backend took too long to respond. Please try again.');
        }
        if (fetchErr instanceof TypeError && fetchErr.message.includes('fetch')) {
          throw new Error('AI service unavailable. Please make sure the RAG backend server is running on port 8001.');
        }
        throw fetchErr; // re-throw other errors (including our own Error() above)
      } finally {
        clearTimeout(timeout);
      }

      clearInterval(stageTimer);
      setResult(data);
      setLoading(false); // Show result IMMEDIATELY

      // Update usage info from response
      if (data._usage) {
        setUsageInfo(data._usage);
      }

      // ── Background: track usage + persist session (fire-and-forget) ──
      if (status === 'authenticated') {
        // Track usage via lightweight endpoint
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
        }).then(res => {
          if (res.ok) return res.json();
        }).then(usageData => {
          if (usageData?.queriesToday !== undefined) {
            setUsageInfo(prev => prev ? {
              ...prev,
              queriesToday: usageData.queriesToday,
              remaining: usageData.remaining ?? prev.remaining,
            } : prev);
          }
        }).catch(() => {});

        // Session persistence (fire-and-forget)
        (async () => {
          try {
            let sessionId = currentSessionId;

            if (!sessionId) {
              const sessionRes = await fetch('/api/rag-sessions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title: trimmedQuery || 'Image query' }),
              });
              if (sessionRes.ok) {
                const sessionData = await sessionRes.json();
                sessionId = sessionData.session.id;
                setCurrentSessionId(sessionId);
              }
            }

            if (sessionId) {
              await fetch(`/api/rag-sessions/${sessionId}/messages`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  question: trimmedQuery || '[Image query]',
                  answer: data.answer_markdown,
                  metadata: {
                    confidence: data.confidence,
                    model: data.model,
                    iterations: data.iterations_used,
                    input_type: data.input_type,
                  },
                }),
              });
            }
          } catch {
            // Don't fail the UX if persistence fails
          }
        })();
      }

      // Clear images after success
      images.forEach(img => URL.revokeObjectURL(img.preview));
      setImages([]);
    } catch (err) {
      clearInterval(stageTimer);
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
      setLoading(false);
    }
  }, [query, images, status, currentSessionId, usageInfo]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  }, [handleSubmit]);

  const resetState = useCallback(() => {
    setResult(null);
    setError(null);
    setQuery('');
    setCurrentSessionId(null); // Start fresh session
    setExpandedSections({ citations: false, rewrites: false, sources: false });
    textareaRef.current?.focus();
  }, []);

  const getConfidenceClass = (value: number): string => {
    if (value >= 0.75) return styles.confHigh;
    if (value >= 0.5) return styles.confMedium;
    return styles.confLow;
  };

  // Fetch initial usage info
  useEffect(() => {
    if (status === 'authenticated' && !usageInfo) {
      fetch('/api/usage')
        .then(r => r.ok ? r.json() : null)
        .then(data => {
          if (data) {
            setUsageInfo({
              queriesToday: data.queriesToday,
              dailyLimit: data.dailyLimit,
              remaining: data.remaining,
              tier: data.tier,
            });
          }
        })
        .catch(() => {});
    }
  }, [status, usageInfo]);

  /* ── Render ── */
  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerIcon}>🤖</div>
        <h1>Ask NCERT</h1>
        <p className={styles.headerSub}>
          AI-powered explanations backed by your NCERT textbooks. 
          Ask questions or upload images of textbook pages.
        </p>
      </div>

      {/* Usage banner */}
      {usageInfo && (
        <div className={styles.usageBanner}>
          <span className={styles.usageTier}>{usageInfo.tier}</span>
          <span className={styles.usageText}>
            {usageInfo.queriesToday}/{usageInfo.dailyLimit} queries used today
          </span>
          <div className={styles.usageBar}>
            <div
              className={styles.usageBarFill}
              style={{ width: `${Math.min(100, (usageInfo.queriesToday / usageInfo.dailyLimit) * 100)}%` }}
            />
          </div>
          {usageInfo.remaining <= 3 && usageInfo.remaining > 0 && (
            <span className={styles.usageWarning}>⚠️ {usageInfo.remaining} remaining</span>
          )}
          {usageInfo.remaining <= 0 && (
            <span className={styles.usageDepleted}>🚫 Daily limit reached</span>
          )}
        </div>
      )}

      <div className={styles.chatContainer}>
        {/* ── Welcome / Input State ── */}
        {!result && !loading && !error && (
          <div className={styles.welcomeMessage}>
            <div className={styles.welcomeIcon}>📚</div>
            <h3>What would you like to learn?</h3>
            <p>
              Ask about any topic from your NCERT books, or attach images of 
              textbook pages or handwritten questions for AI analysis.
            </p>
            <div className={styles.suggestions}>
              {SUGGESTIONS.map((s, i) => (
                <button
                  key={i}
                  className={styles.suggestion}
                  onClick={() => handleSuggestionClick(s)}
                  id={`suggestion-${i}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── Loading ── */}
        {loading && (
          <div className={styles.loadingPanel}>
            <div className={styles.loadingSpinner} />
            <div className={styles.loadingText}>Thinking…</div>
            <div className={styles.loadingSubtext}>{loadingMessage}</div>
          </div>
        )}

        {/* ── Error ── */}
        {error && !loading && (
          <div className={styles.errorPanel}>
            <span className={styles.errorIcon}>⚠️</span>
            <div className={styles.errorContent}>
              <strong>Something went wrong</strong>
              <div className={styles.errorText}>{error}</div>
            </div>
            <button className={styles.retryBtn} onClick={handleSubmit} id="retry-btn">
              Retry
            </button>
          </div>
        )}

        {/* ── Result ── */}
        {result && !loading && (
          <div className={styles.responsePanel}>
            {/* Response header */}
            <div className={styles.responseHeader}>
              <div className={styles.responseTitle}>
                <span className={styles.responseIcon}>✨</span>
                <span>Answer</span>
                {result.question_type_label && (
                  <span className={styles.typeBadge}>{result.question_type_label}</span>
                )}
                {result.input_type === 'image' && (
                  <span className={styles.imageBadge}>📷 Image input</span>
                )}
              </div>
              <div className={styles.responseMeta}>
                <span className={`${styles.confBadge} ${getConfidenceClass(result.confidence)}`}>
                  {(result.confidence * 100).toFixed(0)}% confident
                </span>
                <span className={styles.responseModel}>{result.model}</span>
              </div>
            </div>

            {/* OCR extracted text */}
            {result.ocr_extracted_text && (
              <details className={styles.ocrBlock}>
                <summary>🔍 OCR Extracted Text (click to expand)</summary>
                <pre className={styles.ocrText}>{result.ocr_extracted_text}</pre>
              </details>
            )}

            {/* Answer body (rendered markdown) */}
            <div
              className={styles.responseBody}
              dangerouslySetInnerHTML={{ __html: renderMarkdown(result.answer_markdown) }}
            />

            {/* Metadata grid */}
            <div className={styles.metaGrid}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Model</span>
                <span className={styles.metaValue}>{result.model}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Selected Rewrite</span>
                <span className={styles.metaValue}>{result.selected_rewrite}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Confidence</span>
                <span className={styles.metaValue}>{result.confidence?.toFixed(3)}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Retrieval Score</span>
                <span className={styles.metaValue}>{result.retrieval_confidence?.toFixed(3)}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Answer Support</span>
                <span className={styles.metaValue}>{result.answer_support_confidence?.toFixed(3)}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Iterations</span>
                <span className={styles.metaValue}>{result.iterations_used}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Q-Type</span>
                <span className={styles.metaValue}>{result.question_type || 'general'}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Word Target</span>
                <span className={styles.metaValue}>{result.word_target || '—'}</span>
              </div>
            </div>

            {/* Citations (collapsible) */}
            {result.citations && (
              <div className={styles.citationsSection}>
                <div
                  className={styles.sectionTitle}
                  onClick={() => toggleSection('citations')}
                  id="toggle-citations"
                >
                  {expandedSections.citations ? '▾' : '▸'} Selected Citations
                </div>
                {expandedSections.citations && (
                  <pre className={styles.citationText}>{result.citations}</pre>
                )}
              </div>
            )}

            {/* Rewrite trace (collapsible) */}
            {result.rewrites_considered && result.rewrites_considered.length > 0 && (
              <div className={styles.citationsSection}>
                <div
                  className={styles.sectionTitle}
                  onClick={() => toggleSection('rewrites')}
                  id="toggle-rewrites"
                >
                  {expandedSections.rewrites ? '▾' : '▸'} Rewrite Trace ({result.rewrites_considered.length})
                </div>
                {expandedSections.rewrites && (
                  <div className={styles.rewritesContainer}>
                    {result.rewrites_considered.map((rw, i) => (
                      <div key={i} className={styles.sourceCard}>
                        <div className={styles.sourceCardHeader}>{rw.rewrite}</div>
                        <div className={styles.sourceScores}>
                          <span>Iter: {rw.iteration}</span>
                          <span>Conf: {rw.confidence?.toFixed(3)}</span>
                          <span>Retrieval: {rw.retrieval_confidence?.toFixed(3)}</span>
                          <span>Support: {rw.answer_support_confidence?.toFixed(3)}</span>
                        </div>
                        {rw.chunks && rw.chunks.length > 0 && (
                          <details className={styles.sourceTextDetails}>
                            <summary>Chunks considered ({rw.chunks.length})</summary>
                            {rw.chunks.map((chunk, j) => (
                              <div key={j} className={styles.chunkItem}>
                                <span className={styles.sourceBook}>{chunk.book_slug}</span>
                                <span className={styles.sourceSep}>·</span>
                                <span className={styles.sourcePage}>{chunk.page_label}</span>
                                <br />
                                <span className={styles.sourceHeading}>{chunk.heading || 'No heading'}</span>
                                <div className={styles.sourceScores}>
                                  <span>combined {chunk.combined_score?.toFixed(3)}</span>
                                  <span>semantic {chunk.semantic_score?.toFixed(3)}</span>
                                  <span>lexical {chunk.lexical_score?.toFixed(3)}</span>
                                </div>
                              </div>
                            ))}
                          </details>
                        )}
                        {rw.citations && (
                          <details className={styles.sourceTextDetails}>
                            <summary>Citations</summary>
                            <pre className={styles.sourceText}>{rw.citations}</pre>
                          </details>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Source chunks (collapsible) */}
            {result.sources && result.sources.length > 0 && (
              <div className={styles.sourcesSection}>
                <div
                  className={styles.sectionTitle}
                  onClick={() => toggleSection('sources')}
                  id="toggle-sources"
                >
                  {expandedSections.sources ? '▾' : '▸'} Selected Source Chunks ({result.sources.length})
                </div>
                {expandedSections.sources && (
                  <div>
                    {result.sources.map((source, i) => (
                      <div key={i} className={styles.sourceCard}>
                        <div className={styles.sourceCardHeader}>
                          <span className={styles.sourceBook}>{source.book_slug}</span>
                          <span className={styles.sourceSep}>·</span>
                          <span className={styles.sourcePage}>{source.page_label}</span>
                        </div>
                        <div className={styles.sourceHeading}>{source.heading || 'No heading'}</div>
                        <div className={styles.sourceScores}>
                          <span>Combined: {source.combined_score?.toFixed(3)}</span>
                          <span>Semantic: {source.semantic_score?.toFixed(3)}</span>
                          <span>Lexical: {source.lexical_score?.toFixed(3)}</span>
                          <span>Elements: {(source.elements || []).map(el => el.type).join(', ') || 'None'}</span>
                        </div>
                        <details className={styles.sourceTextDetails}>
                          <summary>Chunk text</summary>
                          <pre className={styles.sourceText}>{source.text}</pre>
                        </details>
                        {/* Render elements (figures, etc.) */}
                        {source.elements && source.elements.map((el, j) => (
                          <div key={j} className={styles.elementBlock}>
                            <div className={styles.elementTitle}>
                              {el.type || 'element'} · {el.elem_id || ''}
                            </div>
                            {el.type === 'figure' && el.relative_file_path ? (
                              <div>
                                {el.caption && <p className={styles.elementCaption}>{el.caption}</p>}
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={`http://${typeof window !== 'undefined' ? window.location.hostname : 'localhost'}:8001/artifact/${encodeURIComponent(source.book_slug)}/${el.relative_file_path.split('/').map(encodeURIComponent).join('/')}`}
                                  alt={el.caption || el.elem_id || 'figure'}
                                  className={styles.elementImage}
                                />
                              </div>
                            ) : (
                              <pre className={styles.sourceText}>{el.raw_content || ''}</pre>
                            )}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Ask another */}
            <button className={styles.askAnotherBtn} onClick={resetState} id="ask-another-btn">
              ✨ Ask another question
            </button>
          </div>
        )}

        {/* ── Input area (sticky bottom) ── */}
        <div className={styles.inputArea}>
          {/* Image preview strip */}
          {images.length > 0 && (
            <div className={styles.previewStrip}>
              {images.map((img, i) => (
                <div key={i} className={styles.previewCard}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.preview} alt={img.file.name} />
                  <button
                    className={styles.previewRemoveBtn}
                    onClick={() => removeImage(i)}
                    title="Remove"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className={styles.inputWrap}>
            <button
              className={styles.attachBtn}
              onClick={() => fileInputRef.current?.click()}
              title="Attach images"
              id="attach-images-btn"
            >
              📷
            </button>
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              multiple
              onChange={handleImageAdd}
              style={{ display: 'none' }}
              id="image-file-input"
            />
            <textarea
              ref={textareaRef}
              className={styles.chatInput}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about debentures, market equilibrium, LPG reforms… or attach images"
              disabled={loading}
              rows={1}
              id="query-input"
            />
            <button
              className={styles.sendBtn}
              onClick={handleSubmit}
              disabled={loading || (!query.trim() && images.length === 0)}
              title="Send"
              id="send-btn"
            >
              {loading ? '⏳' : '➤'}
            </button>
          </div>
          <div className={styles.inputHint}>
            Press Enter to send · Shift+Enter for new line · Attach multiple images for OCR
          </div>
        </div>
      </div>
    </div>
  );
}
