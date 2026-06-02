'use client';

import { useState, useCallback } from 'react';
import styles from '../ask.module.css';
import type { ChatMessageData } from '@/lib/chat-store';
import { InteractiveMcq } from './InteractiveMcq';
/* ── Local types for detailed rendering ── */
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

interface ChatMessageProps {
  message: ChatMessageData;
  renderMarkdown: (md: string) => string;
  allMessages?: ChatMessageData[];
  messageIndex?: number;
}

export default function ChatMessage({ message, renderMarkdown, allMessages, messageIndex }: ChatMessageProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  // Cast store's unknown[] to local detailed types for rendering
  const sources = message.sources as Source[] | undefined;
  const rewrites = message.rewrites_considered as RewriteTrace[] | undefined;

  const toggleSection = useCallback((section: string) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  }, []);

  const getConfidenceClass = (value: number): string => {
    if (value >= 0.75) return styles.confHigh;
    if (value >= 0.5) return styles.confMedium;
    return styles.confLow;
  };

  /* ── User message ── */
  if (message.role === 'user') {
    const hasImages = message.imageUrls && message.imageUrls.length > 0;
    const hasText = message.content && message.content.trim().length > 0;

    return (
      <div className={`${styles.messageRow} ${styles.messageRowUser}`} id={`msg-${message.id}`}>
        <div className={styles.userBubble}>
          {/* Image thumbnails */}
          {hasImages && (
            <div className={styles.userImageGrid}>
              {message.imageUrls!.map((url, i) => (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  key={i}
                  src={url}
                  alt={`Uploaded image ${i + 1}`}
                  className={styles.userImageThumb}
                  onClick={() => window.open(url, '_blank')}
                />
              ))}
            </div>
          )}
          {/* Text content */}
          {hasText && <p>{message.content}</p>}
        </div>
      </div>
    );
  }

  /* ── Assistant message ── */
  const meta = message.metadata;

  return (
    <div className={`${styles.messageRow} ${styles.messageRowAssistant}`} id={`msg-${message.id}`}>
      <div className={styles.avatarAssistant}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      </div>
      <div className={styles.assistantBubble}>
        {/* Header badges */}
        {meta && (
          <div className={styles.assistantHeader}>
            {meta.question_type_label && (
              <span className={styles.typeBadge}>{meta.question_type_label}</span>
            )}
            {meta.input_type === 'image' && (
              <span className={styles.imageBadge}>📷 Image</span>
            )}
            {meta.confidence !== undefined && (
              <span className={`${styles.confBadge} ${getConfidenceClass(meta.confidence)}`}>
                {(meta.confidence * 100).toFixed(0)}% confident
              </span>
            )}
            {meta.model && (
              <span className={styles.modelTag}>{meta.model}</span>
            )}
          </div>
        )}



        {/* Rendered markdown body or Interactive MCQ */}
        {meta?.question_type_label === 'MCQ Generation' ? (
          <InteractiveMcq content={message.content} renderMarkdown={renderMarkdown} />
        ) : (
          <div
            className={styles.responseBody}
            dangerouslySetInnerHTML={{ __html: renderMarkdown(message.content) }}
          />
        )}

        {/* Subtle feedback thumbs */}
        {message.content && (
          <FeedbackButtons
            messageId={message.id}
            answerText={message.content}
            questionText={
              allMessages && messageIndex !== undefined && messageIndex > 0
                ? allMessages[messageIndex - 1]?.content || ''
                : ''
            }
          />
        )}

        {/* Collapsible metadata & sources */}
        <div className={styles.assistantFooter}>
          {/* Citations */}
          {message.citations && (
            <div className={styles.collapseSection}>
              <button
                className={styles.collapseToggle}
                onClick={() => toggleSection(`citations-${message.id}`)}
              >
                {expandedSections[`citations-${message.id}`] ? '▾' : '▸'} Citations
              </button>
              {expandedSections[`citations-${message.id}`] && (
                <pre className={styles.citationText}>{message.citations}</pre>
              )}
            </div>
          )}

          {/* Rewrite trace */}
          {rewrites && rewrites.length > 0 && (
            <div className={styles.collapseSection}>
              <button
                className={styles.collapseToggle}
                onClick={() => toggleSection(`rewrites-${message.id}`)}
              >
                {expandedSections[`rewrites-${message.id}`] ? '▾' : '▸'} Rewrite Trace ({rewrites.length})
              </button>
              {expandedSections[`rewrites-${message.id}`] && (
                <div className={styles.rewritesContainer}>
                  {rewrites.map((rw, i) => (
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
                          <summary>Chunks ({rw.chunks.length})</summary>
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

          {/* Source chunks */}
          {sources && sources.length > 0 && (
            <div className={styles.collapseSection}>
              <button
                className={styles.collapseToggle}
                onClick={() => toggleSection(`sources-${message.id}`)}
              >
                {expandedSections[`sources-${message.id}`] ? '▾' : '▸'} Sources ({sources.length})
              </button>
              {expandedSections[`sources-${message.id}`] && (
                <div>
                  {sources.map((source, i) => (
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
                      </div>
                      <details className={styles.sourceTextDetails}>
                        <summary>Chunk text</summary>
                        <pre className={styles.sourceText}>{source.text}</pre>
                      </details>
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
                            <div className={styles.sourceText} dangerouslySetInnerHTML={{ __html: renderMarkdown(el.raw_content || '') }} />
                          )}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Metadata grid - compact */}
          {meta && (
            <div className={styles.collapseSection}>
              <button
                className={styles.collapseToggle}
                onClick={() => toggleSection(`meta-${message.id}`)}
              >
                {expandedSections[`meta-${message.id}`] ? '▾' : '▸'} Details
              </button>
              {expandedSections[`meta-${message.id}`] && (
                <div className={styles.metaGrid}>
                  {meta.model && (
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Model</span>
                      <span className={styles.metaValue}>{meta.model}</span>
                    </div>
                  )}
                  {meta.selected_rewrite && (
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Rewrite</span>
                      <span className={styles.metaValue}>{meta.selected_rewrite}</span>
                    </div>
                  )}
                  {meta.confidence !== undefined && (
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Confidence</span>
                      <span className={styles.metaValue}>{meta.confidence?.toFixed(3)}</span>
                    </div>
                  )}
                  {meta.retrieval_confidence !== undefined && (
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Retrieval</span>
                      <span className={styles.metaValue}>{meta.retrieval_confidence?.toFixed(3)}</span>
                    </div>
                  )}
                  {meta.answer_support_confidence !== undefined && (
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Support</span>
                      <span className={styles.metaValue}>{meta.answer_support_confidence?.toFixed(3)}</span>
                    </div>
                  )}
                  {meta.iterations_used !== undefined && (
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Iterations</span>
                      <span className={styles.metaValue}>{meta.iterations_used}</span>
                    </div>
                  )}
                  {meta.word_target !== undefined && (
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>Word Target</span>
                      <span className={styles.metaValue}>{meta.word_target || '—'}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Subtle Feedback Buttons ── */
function FeedbackButtons({ messageId, questionText, answerText }: {
  messageId: string;
  questionText: string;
  answerText: string;
}) {
  const [feedback, setFeedback] = useState<'up' | 'down' | null>(null);
  const [showNote, setShowNote] = useState(false);
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const showConfirmation = () => {
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const submitFeedback = async (vote: 'up' | 'down', feedbackNote?: string) => {
    setSaving(true);
    try {
      await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messageId,
          vote,
          note: feedbackNote || null,
          questionText: questionText.slice(0, 2000),
          answerText: answerText.slice(0, 5000),
        }),
      });
    } catch { /* silent fail */ }
    setSaving(false);
  };

  const handleVote = async (vote: 'up' | 'down') => {
    if (feedback === vote) {
      setFeedback(null);
      setShowNote(false);
      setNote('');
      setSubmitted(false);
      await submitFeedback(vote);
      return;
    }
    setFeedback(vote);
    if (vote === 'down') {
      setShowNote(true);
      setSubmitted(false);
    } else {
      setShowNote(false);
      setNote('');
      await submitFeedback(vote);
      showConfirmation();
    }
  };

  const handleNoteSubmit = async () => {
    await submitFeedback('down', note);
    setShowNote(false);
    showConfirmation();
  };

  return (
    <div className={styles.feedbackWrap}>
      <div className={styles.feedbackRow}>
        <button
          className={`${styles.feedbackBtn} ${feedback === 'up' ? styles.feedbackBtnActive : ''}`}
          onClick={() => handleVote('up')}
          disabled={saving}
          title="Helpful"
          aria-label="Thumbs up"
          id={`feedback-up-${messageId}`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill={feedback === 'up' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 10v12" /><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z" />
          </svg>
        </button>
        <button
          className={`${styles.feedbackBtn} ${feedback === 'down' ? styles.feedbackBtnActiveDown : ''}`}
          onClick={() => handleVote('down')}
          disabled={saving}
          title="Not helpful"
          aria-label="Thumbs down"
          id={`feedback-down-${messageId}`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill={feedback === 'down' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 14V2" /><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22h0a3.13 3.13 0 0 1-3-3.88Z" />
          </svg>
        </button>
        {/* Confirmation message */}
        {submitted && (
          <span className={styles.feedbackConfirm}>✓ Thanks for your feedback!</span>
        )}
      </div>
      {/* Note input for thumbs-down */}
      {showNote && feedback === 'down' && (
        <div className={styles.feedbackNote}>
          <input
            type="text"
            placeholder="What went wrong? (optional)"
            value={note}
            onChange={e => setNote(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleNoteSubmit()}
            className={styles.feedbackNoteInput}
            autoFocus
          />
          <button
            className={styles.feedbackNoteSend}
            onClick={handleNoteSubmit}
            disabled={saving}
          >
            Send
          </button>
        </div>
      )}
    </div>
  );
}
