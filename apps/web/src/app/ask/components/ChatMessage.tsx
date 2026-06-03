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

  // Strip the trailing "Sources: #uuid, #uuid, ..." line the LLM appends
  const cleanContent = (text: string) =>
    text.replace(/\n*\*{0,2}Sources:?\*{0,2}\s*#[\s\S]*/i, '').trimEnd();

  return (
    <div className={`${styles.messageRow} ${styles.messageRowAssistant}`} id={`msg-${message.id}`}>
      <div className={styles.avatarAssistant}>
        <span>🤖</span>
      </div>
      <div className={styles.assistantBubble}>




        {/* Rendered markdown body or Interactive MCQ */}
        {meta?.question_type_label === 'MCQ Generation' ? (
          <InteractiveMcq content={message.content} renderMarkdown={renderMarkdown} />
        ) : (
          <div
            className={styles.responseBody}
            dangerouslySetInnerHTML={{ __html: renderMarkdown(cleanContent(message.content)) }}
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
