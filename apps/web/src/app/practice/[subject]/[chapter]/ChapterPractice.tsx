/* ═══════════════════════════════════════════════════════
   Chapter Question Practice Page (Client Component)
   — with NCERT AI Explanation integration
   ═══════════════════════════════════════════════════════ */

'use client';

import { useState, useCallback } from 'react';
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
  // In production, these come from Supabase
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

/* ── AI Explanation types ──────────────────────────────── */
interface AIExplanation {
  answer_markdown: string;
  confidence: number;
  citations: string;
  model: string;
  sources: Array<{
    book_slug: string;
    page_label: string;
    heading: string;
  }>;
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

  // AI Explanation state
  const [aiExplanation, setAiExplanation] = useState<AIExplanation | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const currentQ = questions[currentIdx];
  const OPTION_LABELS = ['A', 'B', 'C', 'D'];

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
      setAiExplanation(null);
      setAiError(null);
    }
  }, [currentIdx, questions.length]);

  const handlePrev = useCallback(() => {
    if (currentIdx > 0) {
      setCurrentIdx((prev) => prev - 1);
      setSelectedOption(null);
      setIsRevealed(false);
      setAiExplanation(null);
      setAiError(null);
    }
  }, [currentIdx]);

  /* ── Explain with NCERT AI ───────────────────────────── */
  const handleExplainNCERT = useCallback(async () => {
    if (aiLoading) return;

    setAiLoading(true);
    setAiError(null);
    setAiExplanation(null);

    // Build a context-rich question for the RAG engine
    const contextualQuestion = [
      `Subject: ${subject.name}, Chapter: ${chapter.name}`,
      `Question: ${currentQ.questionText}`,
      `Options:`,
      ...currentQ.options.map((opt, i) => `  ${OPTION_LABELS[i]}) ${opt}`),
      `Correct Answer: ${OPTION_LABELS[currentQ.correctOption]}`,
      ``,
      `Please explain WHY ${OPTION_LABELS[currentQ.correctOption]} is the correct answer using the NCERT textbook. Also explain why the other options are incorrect.`,
    ].join('\n');

    try {
      const response = await fetch('/api/rag', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: contextualQuestion }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 503) {
          setAiError(
            'The AI backend is not running. Start it with:\ncd apps/api && uv run uvicorn api_server:app --port 8001'
          );
        } else {
          setAiError(data.error || data.detail || 'Failed to get explanation');
        }
        return;
      }

      setAiExplanation({
        answer_markdown: data.answer_markdown,
        confidence: data.confidence,
        citations: data.citations,
        model: data.model,
        sources: (data.sources || []).slice(0, 3).map((s: Record<string, string>) => ({
          book_slug: s.book_slug || '',
          page_label: s.page_label || '',
          heading: s.heading || '',
        })),
      });
    } catch {
      setAiError('Could not connect to the AI service. Make sure the RAG server is running on port 8001.');
    } finally {
      setAiLoading(false);
    }
  }, [aiLoading, subject.name, chapter.name, currentQ, OPTION_LABELS]);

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

  /* ── Simple markdown renderer ────────────────────────── */
  function renderMarkdown(md: string): string {
    return md
      // Headers
      .replace(/^### (.+)$/gm, '<h4 class="' + styles.aiH4 + '">$1</h4>')
      .replace(/^## (.+)$/gm, '<h3 class="' + styles.aiH3 + '">$1</h3>')
      // Bold
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      // Italic
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      // Inline code
      .replace(/`([^`]+)`/g, '<code class="' + styles.aiInlineCode + '">$1</code>')
      // Code blocks (formula, calculation, journal, generic)
      .replace(/```(\w+)?\n([\s\S]*?)```/g, (_match, lang, code) => {
        const label = lang === 'formula' ? 'Formula' :
                      lang === 'calculation' ? 'Calculation' :
                      lang === 'journal' ? 'Journal Entry' :
                      lang || 'Code';
        return `<div class="${styles.aiCodeBlock}"><span class="${styles.aiCodeLabel}">${label}</span><pre>${code.trim()}</pre></div>`;
      })
      // Lists
      .replace(/^- (.+)$/gm, '<li>$1</li>')
      .replace(/(<li>.*<\/li>\n?)+/g, '<ul class="' + styles.aiList + '">$&</ul>')
      // Paragraphs (double newlines)
      .replace(/\n\n/g, '</p><p>')
      // Single newlines in text → <br>
      .replace(/\n/g, '<br>')
      // Wrap in paragraph
      .replace(/^/, '<p>')
      .replace(/$/, '</p>');
  }

  /* ── Confidence indicator ────────────────────────────── */
  function confidenceLabel(conf: number): { text: string; className: string } {
    if (conf >= 0.8) return { text: 'High confidence', className: styles.confHigh };
    if (conf >= 0.6) return { text: 'Medium confidence', className: styles.confMedium };
    return { text: 'Low confidence', className: styles.confLow };
  }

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
            className={`btn btn-secondary btn-sm ${aiLoading ? styles.btnLoading : ''}`}
            id="explain-ncert-btn"
            onClick={handleExplainNCERT}
            disabled={aiLoading}
          >
            {aiLoading ? (
              <>
                <span className={styles.spinner} />
                Thinking…
              </>
            ) : (
              '🤖 Explain with NCERT'
            )}
          </button>
        </div>
      </div>

      {/* ── AI Explanation Panel ───────────────────────── */}
      {aiError && (
        <div className={styles.aiErrorPanel} id="ai-error-panel">
          <div className={styles.aiErrorIcon}>⚠️</div>
          <div className={styles.aiErrorContent}>
            <strong>AI Explanation Unavailable</strong>
            <pre className={styles.aiErrorText}>{aiError}</pre>
          </div>
        </div>
      )}

      {aiExplanation && (
        <div className={styles.aiPanel} id="ai-explanation-panel">
          <div className={styles.aiPanelHeader}>
            <div className={styles.aiPanelTitle}>
              <span className={styles.aiPanelIcon}>🧠</span>
              <span>NCERT AI Explanation</span>
            </div>
            <div className={styles.aiPanelMeta}>
              <span className={`${styles.confBadge} ${confidenceLabel(aiExplanation.confidence).className}`}>
                {confidenceLabel(aiExplanation.confidence).text}
                {' · '}
                {Math.round(aiExplanation.confidence * 100)}%
              </span>
              <span className={styles.aiModel}>{aiExplanation.model}</span>
            </div>
          </div>

          <div
            className={styles.aiAnswer}
            dangerouslySetInnerHTML={{ __html: renderMarkdown(aiExplanation.answer_markdown) }}
          />

          {/* Source citations */}
          {aiExplanation.sources.length > 0 && (
            <div className={styles.aiSources}>
              <div className={styles.aiSourcesTitle}>📚 Sources</div>
              {aiExplanation.sources.map((src, i) => (
                <div key={i} className={styles.aiSourceItem}>
                  <span className={styles.aiSourceBook}>{src.book_slug}</span>
                  <span className={styles.aiSourcePage}>{src.page_label}</span>
                  {src.heading && (
                    <span className={styles.aiSourceHeading}>{src.heading}</span>
                  )}
                </div>
              ))}
            </div>
          )}

          {aiExplanation.citations && (
            <details className={styles.aiCitationsDetails}>
              <summary>View full citation trail</summary>
              <pre className={styles.aiCitationsText}>{aiExplanation.citations}</pre>
            </details>
          )}
        </div>
      )}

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
    </div>
  );
}
