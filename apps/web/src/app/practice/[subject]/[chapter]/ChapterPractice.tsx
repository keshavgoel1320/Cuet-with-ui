/* ═══════════════════════════════════════════════════════
   Chapter Question Practice Page (Client Component)
   — with Ask NCERT mini chat panel
   ═══════════════════════════════════════════════════════ */

'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import Link from 'next/link';
import type { Subject, Chapter } from '@/lib/constants';
import styles from './chapter.module.css';

import { getQuestionsByChapter } from '@/lib/mcq-questions-data';

/* ── Chat message type ─────────────────────────────────── */
interface MiniChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

/* ── Simple markdown renderer ─────────────────────────── */
function escapeHtml(unsafe: string): string {
  return unsafe.replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m] || m));
}

function renderMarkdown(md: string): string {
  let html = md
    .replace(/^### (.+)$/gm, '<h4>$1</h4>')
    .replace(/^## (.+)$/gm, '<h3>$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/```(\w+)?\n([\s\S]*?)```/g, (_m, _l, code) =>
      `<pre style="background:rgba(0,0,0,.3);padding:12px;border-radius:8px;overflow-x:auto;font-size:0.85em;line-height:1.6">${code.trim()}</pre>`
    )
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, '<ul style="padding-left:20px;margin:8px 0">$&</ul>');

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
      return `<img src="${fullUrl}" alt="${escapeHtml(images[0].alt || 'Figure')}" class="practice-element-image" style="max-width:100%;border-radius:8px;margin:12px 0;display:block;" />\n`;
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

  return html
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>')
    .replace(/^/, '<p>')
    .replace(/$/, '</p>');
}

/* ── Component ─────────────────────────────────────────── */
interface ChapterPracticeProps {
  subject: Subject;
  chapter: Chapter;
}

export default function ChapterPractice({ subject, chapter }: ChapterPracticeProps) {
  const allQuestions = getQuestionsByChapter(subject.slug, chapter.slug);
  // Ensure we have at least one question so UI doesn't crash if empty
  const questions = allQuestions.length > 0 ? allQuestions : [{
    id: 'empty',
    questionText: 'No practice questions are available for this chapter yet. Please check back later.',
    options: ['Option A'],
    correctOption: 0,
    solutionText: 'N/A',
    source: 'N/A',
    difficulty: 'easy' as const
  }];
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [score, setScore] = useState({ correct: 0, incorrect: 0, total: 0 });
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);
  const [aiExplainLoading, setAiExplainLoading] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [bookmarkLoading, setBookmarkLoading] = useState(false);

  // Mini chat state
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<MiniChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const chatInputRef = useRef<HTMLTextAreaElement>(null);

  const currentQ = questions[currentIdx];
  const OPTION_LABELS = ['A', 'B', 'C', 'D'];

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, chatLoading]);

  // Focus input when chat opens, and send initial question explanation request
  useEffect(() => {
    if (chatOpen && chatMessages.length === 0) {
      handleChatSubmit('Please explain what this question is and how to get the correct answer.', true);
    }
    if (chatOpen) {
      setTimeout(() => chatInputRef.current?.focus(), 300);
    }
  }, [chatOpen]); // chatMessages.length intentionally omitted to only trigger on open state change


  // Reset chat when question changes
  useEffect(() => {
    setChatMessages([]);
    setChatError(null);
    setChatLoading(false);
    setChatInput('');
  }, [currentIdx]);

  const handleSelect = useCallback((optionIdx: number) => {
    if (isRevealed) return;
    setSelectedOption(optionIdx);
  }, [isRevealed]);

  // Reset bookmark state when changing questions
  useEffect(() => {
    setIsBookmarked(false);
    // Ideally, we would fetch the bookmark status for this specific question here.
    // For now, we assume false until checked.
  }, [currentQ.id]);

  const handleBookmark = useCallback(async () => {
    if (bookmarkLoading) return;
    setBookmarkLoading(true);
    try {
      const response = await fetch('/api/bookmarks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: currentQ.id,
          questionText: currentQ.questionText,
          options: currentQ.options,
          correctOption: currentQ.correctOption,
          solutionText: currentQ.solutionText,
          source: currentQ.source || 'Practice',
          subjectSlug: subject.slug,
          chapterSlug: chapter.slug,
        }),
      });
      if (response.ok) {
        const data = await response.json();
        setIsBookmarked(data.bookmarked);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setBookmarkLoading(false);
    }
  }, [currentQ, subject.slug, chapter.slug, bookmarkLoading]);

  const handleCheck = useCallback(() => {
    if (selectedOption === null) return;
    setIsRevealed(true);
    const isCorrect = selectedOption === currentQ.correctOption;
    setScore((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      incorrect: prev.incorrect + (isCorrect ? 0 : 1),
      total: prev.total + 1,
    }));
    
    // Save to database
    fetch('/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        questionId: currentQ.id,
        subjectSlug: subject.slug,
        chapterSlug: chapter.slug,
        selectedOption: selectedOption,
        isCorrect,
      }),
    }).catch(console.error);
  }, [selectedOption, currentQ, subject.slug, chapter.slug]);

  const handleNext = useCallback(() => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setIsRevealed(false);
      setAiExplanation(null);
    }
  }, [currentIdx, questions.length]);

  const handlePrev = useCallback(() => {
    if (currentIdx > 0) {
      setCurrentIdx((prev) => prev - 1);
      setSelectedOption(null);
      setIsRevealed(false);
      setAiExplanation(null);
    }
  }, [currentIdx]);

  /* ── Fetch Inline AI Explanation ───────────────────────── */
  const fetchAiExplanation = useCallback(async () => {
    if (selectedOption === null || aiExplainLoading) return;
    setAiExplainLoading(true);
    setAiExplanation(null);
    
    try {
      const response = await fetch('/api/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: currentQ.questionText,
          correctAnswer: OPTION_LABELS[currentQ.correctOption],
          studentAnswer: OPTION_LABELS[selectedOption],
          reasoning: currentQ.solutionText,
        }),
      });

      if (!response.ok) throw new Error('Failed to fetch explanation');
      
      const data = await response.json();
      setAiExplanation(data.explanation);
    } catch (err) {
      setAiExplanation('Failed to load AI explanation. Please check the official reasoning above.');
    } finally {
      setAiExplainLoading(false);
    }
  }, [currentQ, selectedOption, aiExplainLoading, OPTION_LABELS]);

  /* ── Build question context for the AI ──────────────── */
  const buildQuestionContext = useCallback(() => {
    return [
      `Subject: ${subject.name}, Chapter: ${chapter.name}`,
      `Question: ${currentQ.questionText}`,
      `Options:`,
      ...currentQ.options.map((opt, i) => `  ${OPTION_LABELS[i]}) ${opt}`),
      `Correct Answer: ${OPTION_LABELS[currentQ.correctOption]}`,
    ].join('\n');
  }, [subject.name, chapter.name, currentQ, OPTION_LABELS]);

  /* ── Send chat message ─────────────────────────────── */
  const handleChatSubmit = useCallback(async (customMessage?: string, hidden: boolean = false) => {
    const userText = customMessage || chatInput.trim();
    if (!userText || chatLoading) return;

    if (!hidden) {
      setChatInput('');
    }
    setChatError(null);

    // Build the query — include question context on first message
    let query = userText;
    if (chatMessages.length === 0) {
      query = `${buildQuestionContext()}\n\n${userText}`;
    }

    // Add user message to chat only if not hidden
    if (!hidden) {
      const userMsg: MiniChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        content: userText,
      };
      setChatMessages((prev) => [...prev, userMsg]);
    }
    setChatLoading(true);

    try {
      // Build conversation context from previous messages
      let conversationContext = '';
      if (chatMessages.length > 0) {
        const recentPairs = chatMessages.slice(-6);
        conversationContext = recentPairs
          .map((m) => `${m.role === 'user' ? 'Student' : 'Assistant'}: ${m.content.substring(0, 500)}`)
          .join('\n\n');
      }

      const payload: Record<string, unknown> = { 
        query,
        question_context: buildQuestionContext(),
      };
      if (conversationContext) {
        payload.conversation_context = conversationContext;
      }

      const response = await fetch('/api/ask-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || errData.detail || `Error ${response.status}`);
      }

      const data = await response.json();

      const assistantMsg: MiniChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: data.answer_markdown || data.answer || 'No response received.',
      };
      setChatMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setChatError((err as Error).message || 'Failed to get response');
    } finally {
      setChatLoading(false);
    }
  }, [chatInput, chatLoading, chatMessages, buildQuestionContext]);

  const handleChatKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleChatSubmit();
    }
  }, [handleChatSubmit]);

  const getOptionClass = (idx: number) => {
    const classes = [styles.option];
    if (!isRevealed && selectedOption === idx) {
      classes.push(styles.optionSelected);
    }
    if (isRevealed) {
      if (idx === currentQ.correctOption) {
        classes.push(styles.optionCorrect);
      } else if (selectedOption === idx) {
        classes.push(styles.optionIncorrect);
      }
    }
    return classes.join(' ');
  };

  const difficultyColor = {
    easy: 'badge-success',
    medium: 'badge-warning',
    hard: 'badge-error',
  };

  return (
    <div className={styles.questionPage}>
      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <Link href="/practice">Practice</Link>
        <span className={styles.breadcrumbSep}>›</span>
        <Link href={`/practice/${subject.slug}`}>{subject.name}</Link>
        <span className={styles.breadcrumbSep}>›</span>
        <span className={styles.breadcrumbCurrent}>{chapter.name}</span>
      </div>

      {/* Header */}
      <div className={styles.questionHeader}>
        <div className={styles.questionHeaderLeft}>
          <h1>{chapter.name}</h1>
          <div className={styles.questionMeta}>
            <span className={`badge ${difficultyColor[currentQ.difficulty]}`}>
              {currentQ.difficulty.toUpperCase()}
            </span>
            <span className="badge badge-muted">{currentQ.source}</span>
          </div>
        </div>
        <div className={styles.questionNav}>
          <button
            className="btn btn-ghost btn-icon"
            onClick={handlePrev}
            disabled={currentIdx === 0}
            aria-label="Previous question"
          >
            ‹
          </button>
          <button
            className="btn btn-ghost btn-icon"
            onClick={handleNext}
            disabled={currentIdx === questions.length - 1}
            aria-label="Next question"
          >
            ›
          </button>
        </div>
      </div>

      {/* Question Card */}
      <div className={styles.questionCard} id="question-card">
        <div className={styles.questionBody}>
          <div className={styles.questionNumber}>
            Q{currentIdx + 1} of {questions.length}
          </div>
          <div className={styles.questionText}>{currentQ.questionText}</div>

          {/* Options */}
          <div className={styles.options} id="options-list">
            {currentQ.options.map((option, idx) => (
              <button
                key={idx}
                className={getOptionClass(idx)}
                onClick={() => handleSelect(idx)}
                id={`option-${OPTION_LABELS[idx]}`}
              >
                <span className={styles.optionLabel}>
                  {isRevealed && idx === currentQ.correctOption ? '✓' :
                   isRevealed && selectedOption === idx ? '✗' :
                   OPTION_LABELS[idx]}
                </span>
                <span className={styles.optionText}>{option}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Solution panel */}
        {isRevealed && (
          <div className={styles.solutionPanel} id="solution-panel">
            <div className={styles.solutionHeader}>
              <span className={styles.solutionIcon}>
                {selectedOption === currentQ.correctOption ? '✅' : '❌'}
              </span>
              <span className={styles.solutionTitle}>
                {selectedOption === currentQ.correctOption
                  ? 'Correct!'
                  : `Incorrect — Answer is ${OPTION_LABELS[currentQ.correctOption]}`}
              </span>
            </div>
            <p className={styles.solutionText}>{currentQ.solutionText}</p>
            <div style={{ marginTop: 'var(--space-4)' }}>
              {!aiExplanation && (
                <button 
                  className={`btn btn-secondary btn-sm ${aiExplainLoading ? 'loading' : ''}`}
                  onClick={fetchAiExplanation}
                  disabled={aiExplainLoading}
                >
                  {aiExplainLoading ? 'Thinking...' : '🤖 Explain with AI'}
                </button>
              )}
              {aiExplanation && (
                <div style={{ marginTop: 'var(--space-3)', padding: 'var(--space-4)', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--accent)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontWeight: 'bold', color: 'var(--accent)' }}>
                    <span>🤖</span> AI Tutor
                  </div>
                  <div className="markdown-body" dangerouslySetInnerHTML={{ __html: renderMarkdown(aiExplanation) }} />
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Action bar */}
      <div className={styles.actionBar}>
        <div className={styles.actionBarLeft}>
          {!isRevealed ? (
            <button
              className="btn btn-primary"
              onClick={handleCheck}
              disabled={selectedOption === null}
              id="check-answer-btn"
            >
              ✓ Check Answer
            </button>
          ) : (
            <button
              className="btn btn-primary"
              onClick={handleNext}
              disabled={currentIdx === questions.length - 1}
              id="next-question-btn"
            >
              Next Question →
            </button>
          )}
          <button 
            className={`btn btn-ghost ${bookmarkLoading ? 'loading' : ''} ${isBookmarked ? 'text-primary' : ''}`} 
            id="bookmark-btn"
            onClick={handleBookmark}
            disabled={bookmarkLoading}
          >
            {isBookmarked ? '📑 Bookmarked' : '🔖 Bookmark'}
          </button>
        </div>
        <div className={styles.actionBarRight}>
          <button
            className={`btn btn-secondary btn-sm ${chatOpen ? styles.askBtnActive : ''}`}
            id="ask-ai-btn"
            onClick={() => setChatOpen((prev) => !prev)}
          >
            🤖 Ask AI
          </button>
        </div>
      </div>

      {/* Progress section */}
      <div className={styles.progressSection} style={{ marginTop: '24px' }}>
        <div className={styles.progressHeader}>
          <span className={styles.progressLabel}>Session Progress</span>
          <span className={styles.progressCount}>
            {score.total} / {questions.length} attempted
          </span>
        </div>
        <div className="progress">
          <div
            className="progress-bar"
            style={{ width: `${(score.total / questions.length) * 100}%` }}
          />
        </div>
        <div
          style={{
            display: 'flex',
            gap: '16px',
            marginTop: '12px',
            fontSize: '0.85rem',
          }}
        >
          <span className="text-success font-semibold">
            ✓ {score.correct} correct
          </span>
          <span className="text-error font-semibold">
            ✗ {score.incorrect} incorrect
          </span>
        </div>
      </div>

      {/* ═══ Ask AI Mini Chat Panel ═══════════════════ */}
      {chatOpen && (
        <div className={styles.chatOverlay} onClick={() => setChatOpen(false)} />
      )}

      <div className={`${styles.chatPanel} ${chatOpen ? styles.chatPanelOpen : ''}`}>
        {/* Chat header */}
        <div className={styles.chatHeader}>
          <div className={styles.chatHeaderTitle}>
            <span>🤖</span>
            <span>Ask AI</span>
            <span className={styles.chatHeaderBadge}>AI</span>
          </div>
          <button
            className={styles.chatCloseBtn}
            onClick={() => setChatOpen(false)}
            aria-label="Close chat"
          >
            ✕
          </button>
        </div>

        {/* Chat messages */}
        <div className={styles.chatMessages}>
          {chatMessages.length === 0 && !chatLoading && (
            <div className={styles.chatWelcome}>
              <div className={styles.chatWelcomeIcon}>📚</div>
              <p className={styles.chatWelcomeText}>
                Ask me anything about this question!
              </p>
              <div className={styles.chatSuggestions}>
                <button
                  className={styles.chatSuggestion}
                  onClick={() => handleChatSubmit('Explain why the correct answer is right and why the other options are wrong.')}
                >
                  Explain this answer
                </button>
              </div>
            </div>
          )}

          {chatMessages.map((msg) => (
            <div
              key={msg.id}
              className={`${styles.chatBubble} ${
                msg.role === 'user' ? styles.chatBubbleUser : styles.chatBubbleAI
              }`}
            >
              {msg.role === 'assistant' ? (
                <div
                  className={styles.chatBubbleContent}
                  dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.content) }}
                />
              ) : (
                <div className={styles.chatBubbleContent}>{msg.content}</div>
              )}
            </div>
          ))}

          {chatLoading && (
            <div className={`${styles.chatBubble} ${styles.chatBubbleAI}`}>
              <div className={styles.chatTyping}>
                <span /><span /><span />
              </div>
            </div>
          )}

          {chatError && (
            <div className={styles.chatErrorMsg}>
              ⚠️ {chatError}
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Chat input */}
        <div className={styles.chatInputArea}>
          <textarea
            ref={chatInputRef}
            className={styles.chatTextarea}
            placeholder="Ask about this question..."
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={handleChatKeyDown}
            rows={1}
            disabled={chatLoading}
          />
          <button
            className={styles.chatSendBtn}
            onClick={() => handleChatSubmit()}
            disabled={!chatInput.trim() || chatLoading}
            aria-label="Send message"
          >
            ➤
          </button>
        </div>
      </div>
    </div>
  );
}
