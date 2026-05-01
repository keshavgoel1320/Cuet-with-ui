'use client';

import { useState, useRef, useCallback } from 'react';
import styles from './ask.module.css';

/* ── Types ──────────────────────────────────────────────── */
interface AIResponse {
  answer_markdown: string;
  confidence: number;
  retrieval_confidence: number;
  answer_support_confidence: number;
  citations: string;
  model: string;
  question_type: string;
  question_type_label: string;
  word_target: number | null;
  iterations_used: number;
  selected_rewrite: string;
  sources: Array<{
    book_slug: string;
    page_label: string;
    heading: string;
  }>;
}

/* ── Suggestions ────────────────────────────────────────── */
const SUGGESTIONS = [
  { label: '📝 Summarise a chapter', prompt: 'Summarise the chapter on Liberalisation, Privatisation and Globalisation' },
  { label: '🎯 Generate MCQs', prompt: 'Generate 5 MCQs on the topic of share capital and debentures' },
  { label: '📊 Explain a concept', prompt: 'Explain the law of demand with a diagram' },
  { label: '🧮 Solve a problem', prompt: 'Solve: GDP at market price formula with a numerical example' },
];

/* ── Component ──────────────────────────────────────────── */
export default function AskPage() {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<AIResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string>('');
  const [activeMode, setActiveMode] = useState<'ask' | 'summarise' | 'mcq'>('ask');
  const fileInputRef = useRef<HTMLInputElement>(null);

  /* ── Image upload handler ─────────────────────────────── */
  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setImagePreview(result);
      // Extract base64 data (remove data:image/...;base64, prefix)
      const base64 = result.split(',')[1] || '';
      setImageBase64(base64);
    };
    reader.readAsDataURL(file);
  }, []);

  const clearImage = useCallback(() => {
    setImagePreview(null);
    setImageBase64('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  }, []);

  /* ── Send query to RAG API ────────────────────────────── */
  const handleSend = useCallback(async (overrideQuery?: string) => {
    const q = overrideQuery || query;
    if (!q.trim() && !imageBase64) return;

    setLoading(true);
    setError(null);
    setResponse(null);

    // Prepend mode prefix for summarise / mcq
    let finalQuery = q.trim();
    if (activeMode === 'summarise' && !finalQuery.toLowerCase().startsWith('summarise')) {
      finalQuery = `Summarise: ${finalQuery}`;
    } else if (activeMode === 'mcq' && !finalQuery.toLowerCase().includes('mcq')) {
      finalQuery = `Generate MCQs: ${finalQuery}`;
    }

    try {
      const res = await fetch('/api/rag', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: finalQuery,
          image_data: imageBase64,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 503) {
          setError('The AI backend is not running. Start it with:\ncd apps/api && uv run uvicorn api_server:app --port 8001');
        } else {
          setError(data.error || data.detail || 'Failed to get response');
        }
        return;
      }

      setResponse({
        answer_markdown: data.answer_markdown,
        confidence: data.confidence,
        retrieval_confidence: data.retrieval_confidence,
        answer_support_confidence: data.answer_support_confidence,
        citations: data.citations,
        model: data.model,
        question_type: data.question_type,
        question_type_label: data.question_type_label,
        word_target: data.word_target,
        iterations_used: data.iterations_used,
        selected_rewrite: data.selected_rewrite,
        sources: (data.sources || []).slice(0, 5).map((s: Record<string, string>) => ({
          book_slug: s.book_slug || '',
          page_label: s.page_label || '',
          heading: s.heading || '',
        })),
      });
    } catch {
      setError('Could not connect to the AI service. Make sure the RAG server is running on port 8001.');
    } finally {
      setLoading(false);
    }
  }, [query, imageBase64, activeMode]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }, [handleSend]);

  const handleSuggestion = useCallback((prompt: string) => {
    setQuery(prompt);
    // Detect mode from the suggestion
    if (prompt.toLowerCase().startsWith('summarise')) {
      setActiveMode('summarise');
    } else if (prompt.toLowerCase().includes('mcq')) {
      setActiveMode('mcq');
    } else {
      setActiveMode('ask');
    }
    handleSend(prompt);
  }, [handleSend]);

  /* ── Markdown renderer ───────────────────────────────── */
  function renderMarkdown(md: string): string {
    return md
      .replace(/^### (.+)$/gm, `<h4 class="${styles.aiH4}">$1</h4>`)
      .replace(/^## (.+)$/gm, `<h3 class="${styles.aiH3}">$1</h3>`)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, `<code class="${styles.aiInlineCode}">$1</code>`)
      .replace(/```(\w+)?\n([\s\S]*?)```/g, (_match, lang, code) => {
        const label = lang === 'formula' ? 'Formula' :
                      lang === 'calculation' ? 'Calculation' :
                      lang === 'journal' ? 'Journal Entry' :
                      lang || 'Code';
        return `<div class="${styles.aiCodeBlock}"><span class="${styles.aiCodeLabel}">${label}</span><pre>${code.trim()}</pre></div>`;
      })
      .replace(/^- (.+)$/gm, '<li>$1</li>')
      .replace(/(<li>.*<\/li>\n?)+/g, `<ul class="${styles.aiList}">$&</ul>`)
      .replace(/\n\n/g, '</p><p>')
      .replace(/\n/g, '<br>')
      .replace(/^/, '<p>')
      .replace(/$/, '</p>');
  }

  /* ── Confidence ──────────────────────────────────────── */
  function confidenceLabel(conf: number): { text: string; className: string } {
    if (conf >= 0.8) return { text: 'High', className: styles.confHigh };
    if (conf >= 0.6) return { text: 'Medium', className: styles.confMedium };
    return { text: 'Low', className: styles.confLow };
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerIcon}>🤖</div>
        <h1>Ask NCERT AI</h1>
        <p>
          Get detailed explanations, chapter summaries, and MCQs — all sourced
          directly from your NCERT textbooks with page citations.
        </p>
      </div>

      <div className={styles.chatContainer}>
        {/* Welcome / Suggestions — shown when no response yet */}
        {!response && !loading && !error && (
          <div className={styles.welcomeMessage}>
            <div className={styles.welcomeIcon}>🎓</div>
            <h3>What would you like to do?</h3>
            <p>
              Ask a question, get a chapter summary, or generate practice MCQs.
              Upload an image to solve textbook problems directly.
            </p>
            <div className={styles.suggestions}>
              {SUGGESTIONS.map((s, i) => (
                <button
                  key={i}
                  className={styles.suggestion}
                  onClick={() => handleSuggestion(s.prompt)}
                  id={`suggestion-${i + 1}`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div className={styles.loadingPanel}>
            <div className={styles.loadingSpinner} />
            <p className={styles.loadingText}>
              {activeMode === 'summarise'
                ? 'Synthesising chapter summary…'
                : activeMode === 'mcq'
                ? 'Generating MCQs from NCERT…'
                : 'Searching NCERT textbooks…'}
            </p>
            <p className={styles.loadingSubtext}>This typically takes 10–30 seconds</p>
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className={styles.errorPanel} id="ai-error-panel">
            <div className={styles.errorIcon}>⚠️</div>
            <div className={styles.errorContent}>
              <strong>Something went wrong</strong>
              <pre className={styles.errorText}>{error}</pre>
            </div>
            <button className={styles.retryBtn} onClick={() => handleSend()}>
              Retry
            </button>
          </div>
        )}

        {/* AI Response */}
        {response && (
          <div className={styles.responsePanel} id="ai-response-panel">
            {/* Response header */}
            <div className={styles.responseHeader}>
              <div className={styles.responseTitle}>
                <span className={styles.responseIcon}>
                  {response.question_type === 'summary' ? '📝' :
                   response.question_type === 'mcq_generation' ? '🎯' : '🧠'}
                </span>
                <span>
                  {response.question_type === 'summary' ? 'Chapter Summary' :
                   response.question_type === 'mcq_generation' ? 'Generated MCQs' :
                   'NCERT AI Explanation'}
                </span>
              </div>
              <div className={styles.responseMeta}>
                <span className={`${styles.confBadge} ${confidenceLabel(response.confidence).className}`}>
                  {confidenceLabel(response.confidence).text}
                  {' · '}
                  {Math.round(response.confidence * 100)}%
                </span>
                <span className={styles.responseModel}>{response.model}</span>
              </div>
            </div>

            {/* Answer body */}
            <div
              className={styles.responseBody}
              dangerouslySetInnerHTML={{ __html: renderMarkdown(response.answer_markdown) }}
            />

            {/* Confidence breakdown */}
            <div className={styles.confBreakdown}>
              <div className={styles.confItem}>
                <span className={styles.confLabel}>Retrieval</span>
                <div className={styles.confBar}>
                  <div
                    className={styles.confFill}
                    style={{ width: `${Math.round(response.retrieval_confidence * 100)}%` }}
                  />
                </div>
                <span className={styles.confValue}>{Math.round(response.retrieval_confidence * 100)}%</span>
              </div>
              <div className={styles.confItem}>
                <span className={styles.confLabel}>Answer Support</span>
                <div className={styles.confBar}>
                  <div
                    className={styles.confFill}
                    style={{ width: `${Math.round(response.answer_support_confidence * 100)}%` }}
                  />
                </div>
                <span className={styles.confValue}>{Math.round(response.answer_support_confidence * 100)}%</span>
              </div>
            </div>

            {/* Sources */}
            {response.sources.length > 0 && (
              <div className={styles.sourcesPanel}>
                <div className={styles.sourcesTitle}>📚 Sources</div>
                <div className={styles.sourcesList}>
                  {response.sources.map((src, i) => (
                    <div key={i} className={styles.sourceItem}>
                      <span className={styles.sourceBook}>{src.book_slug}</span>
                      <span className={styles.sourcePage}>{src.page_label}</span>
                      {src.heading && (
                        <span className={styles.sourceHeading}>{src.heading}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Full citation trail */}
            {response.citations && (
              <details className={styles.citationDetails}>
                <summary>View full citation trail</summary>
                <pre className={styles.citationText}>{response.citations}</pre>
              </details>
            )}

            {/* Ask another */}
            <button
              className={styles.askAnotherBtn}
              onClick={() => {
                setResponse(null);
                setQuery('');
                setActiveMode('ask');
                clearImage();
              }}
            >
              ← Ask another question
            </button>
          </div>
        )}

        {/* Image preview */}
        {imagePreview && (
          <div className={styles.imagePreview}>
            <img src={imagePreview} alt="Uploaded problem" />
            <button className={styles.imageRemoveBtn} onClick={clearImage} aria-label="Remove image">
              ✕
            </button>
          </div>
        )}

        {/* Input area */}
        <div className={styles.inputArea}>
          {/* Mode buttons */}
          <div className={styles.modeButtons}>
            <button
              className={`${styles.modeBtn} ${activeMode === 'ask' ? styles.modeBtnActive : ''}`}
              onClick={() => setActiveMode('ask')}
            >
              💬 Ask
            </button>
            <button
              className={`${styles.modeBtn} ${activeMode === 'summarise' ? styles.modeBtnActive : ''}`}
              onClick={() => setActiveMode('summarise')}
            >
              📝 Summarise
            </button>
            <button
              className={`${styles.modeBtn} ${activeMode === 'mcq' ? styles.modeBtnActive : ''}`}
              onClick={() => setActiveMode('mcq')}
            >
              🎯 MCQs
            </button>
            <button
              className={styles.modeBtn}
              onClick={() => fileInputRef.current?.click()}
            >
              📷 Image
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={{ display: 'none' }}
              id="image-upload-input"
            />
          </div>

          {/* Text input */}
          <div className={styles.inputWrap}>
            <input
              type="text"
              className={styles.chatInput}
              placeholder={
                activeMode === 'summarise'
                  ? 'Enter a chapter or topic to summarise…'
                  : activeMode === 'mcq'
                  ? 'Enter a topic to generate MCQs for…'
                  : 'Ask anything about your CUET syllabus…'
              }
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              id="chat-input"
              disabled={loading}
            />
            <button
              className={styles.sendBtn}
              onClick={() => handleSend()}
              disabled={loading || (!query.trim() && !imageBase64)}
              id="send-btn"
              aria-label="Send message"
            >
              {loading ? '…' : '↑'}
            </button>
          </div>
          <p className={styles.inputHint}>
            Powered by NCERT RAG pipeline • Llama 3.3 70B • BGE embeddings
          </p>
        </div>
      </div>
    </div>
  );
}
