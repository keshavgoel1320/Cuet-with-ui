/* ═══════════════════════════════════════════════════════
   Chapter Question Practice Page (Client Component)
   — with Ask NCERT mini chat panel
   ═══════════════════════════════════════════════════════ */

'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import Link from 'next/link';
import type { Subject, Chapter } from '@/lib/constants';
import styles from './chapter.module.css';

/* ── Demo questions for the prototype ──────────────────── */
interface DemoQuestion {
  id: string;
  questionText: string;
  options: string[];
  correctOption: number;
  solutionText: string;
  source: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

function getDemoQuestions(subjectSlug: string, chapterSlug: string): DemoQuestion[] {
  void subjectSlug; void chapterSlug;
  return [
    {
      id: '1',
      questionText: 'Which of the following is the correct definition according to the NCERT textbook for this chapter? Select the most appropriate option.',
      options: [
        'Option A — The first possible answer to this question',
        'Option B — The second possible answer to this question',
        'Option C — The third possible answer, which is the correct one',
        'Option D — The fourth possible answer to this question',
      ],
      correctOption: 3,
      solutionText: 'The correct answer is Option C. According to the NCERT textbook, this concept is defined in Chapter 1 of the Class 12 textbook. The key distinction is that this definition specifically addresses the core principle as stated in the prescribed curriculum.',
      source: 'CUET UG 2025 — May Session',
      difficulty: 'medium',
    },
    {
      id: '2',
      questionText: 'Consider the following statements:\n(I) Statement one about the topic\n(II) Statement two about the topic\nWhich of the above is/are correct?',
      options: [
        'Only (I)',
        'Only (II)',
        'Both (I) and (II)',
        'Neither (I) nor (II)',
      ],
      correctOption: 3,
      solutionText: 'Both statements are correct. Statement (I) is supported by the textbook on page 45, and Statement (II) is verified from the diagram on page 47.',
      source: 'CUET UG 2025 — May Session',
      difficulty: 'hard',
    },
    {
      id: '3',
      questionText: 'What is the primary objective described in this chapter of the NCERT textbook?',
      options: [
        'To increase production efficiency',
        'To ensure equitable distribution',
        'To promote sustainable development',
        'To maximize profit margins',
      ],
      correctOption: 2,
      solutionText: 'The textbook explicitly states that equitable distribution is the primary objective discussed in this chapter. Refer to NCERT Class 12, page 23.',
      source: 'CUET UG 2024',
      difficulty: 'easy',
    },
  ];
}

/* ── Chat message type ─────────────────────────────────── */
interface MiniChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

/* ── Simple markdown renderer ─────────────────────────── */
function renderMarkdown(md: string): string {
  return md
    .replace(/^### (.+)$/gm, '<h4>$1</h4>')
    .replace(/^## (.+)$/gm, '<h3>$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/```(\w+)?\n([\s\S]*?)```/g, (_m, _l, code) =>
      `<pre style="background:rgba(0,0,0,.3);padding:12px;border-radius:8px;overflow-x:auto;font-size:0.85em;line-height:1.6">${code.trim()}</pre>`
    )
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, '<ul style="padding-left:20px;margin:8px 0">$&</ul>')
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
  const questions = getDemoQuestions(subject.slug, chapter.slug);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [score, setScore] = useState({ correct: 0, incorrect: 0, total: 0 });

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

  // Focus input when chat opens
  useEffect(() => {
    if (chatOpen) {
      setTimeout(() => chatInputRef.current?.focus(), 300);
    }
  }, [chatOpen]);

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

  const handleCheck = useCallback(() => {
    if (selectedOption === null) return;
    setIsRevealed(true);
    const isCorrect = selectedOption === currentQ.correctOption;
    setScore((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      incorrect: prev.incorrect + (isCorrect ? 0 : 1),
      total: prev.total + 1,
    }));
  }, [selectedOption, currentQ.correctOption]);

  const handleNext = useCallback(() => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setIsRevealed(false);
    }
  }, [currentIdx, questions.length]);

  const handlePrev = useCallback(() => {
    if (currentIdx > 0) {
      setCurrentIdx((prev) => prev - 1);
      setSelectedOption(null);
      setIsRevealed(false);
    }
  }, [currentIdx]);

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
  const handleChatSubmit = useCallback(async (customMessage?: string) => {
    const userText = customMessage || chatInput.trim();
    if (!userText || chatLoading) return;

    setChatInput('');
    setChatError(null);

    // Build the query — include question context on first message
    let query = userText;
    if (chatMessages.length === 0) {
      query = `${buildQuestionContext()}\n\n${userText}`;
    }

    // Add user message to chat
    const userMsg: MiniChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: userText,
    };
    setChatMessages((prev) => [...prev, userMsg]);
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

      const payload: Record<string, unknown> = { query };
      if (conversationContext) {
        payload.conversation_context = conversationContext;
      }

      const response = await fetch('/api/rag', {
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
          <button className="btn btn-ghost" id="bookmark-btn">
            🔖 Bookmark
          </button>
        </div>
        <div className={styles.actionBarRight}>
          <button
            className={`btn btn-secondary btn-sm ${chatOpen ? styles.askBtnActive : ''}`}
            id="ask-ncert-btn"
            onClick={() => setChatOpen((prev) => !prev)}
          >
            🤖 Ask NCERT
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

      {/* ═══ Ask NCERT Mini Chat Panel ═══════════════════ */}
      {chatOpen && (
        <div className={styles.chatOverlay} onClick={() => setChatOpen(false)} />
      )}

      <div className={`${styles.chatPanel} ${chatOpen ? styles.chatPanelOpen : ''}`}>
        {/* Chat header */}
        <div className={styles.chatHeader}>
          <div className={styles.chatHeaderTitle}>
            <span>🤖</span>
            <span>Ask NCERT</span>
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
