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
}

export default function ChatMessage({ message, renderMarkdown }: ChatMessageProps) {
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

        {/* OCR block */}
        {message.ocr_extracted_text && (
          <details className={styles.ocrBlock}>
            <summary>🔍 OCR Extracted Text</summary>
            <pre className={styles.ocrText}>{message.ocr_extracted_text}</pre>
          </details>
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
