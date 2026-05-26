'use client';

import { useState, useMemo } from 'react';
import styles from '../ask.module.css';

interface InteractiveMcqProps {
  content: string;
  renderMarkdown: (text: string) => string;
}

interface ParsedMcq {
  question: string;
  options: { label: string; text: string; fullText: string }[];
  correctLabel: string;
  explanation: string;
}

export function InteractiveMcq({ content, renderMarkdown }: InteractiveMcqProps) {
  // Parse the markdown string into an array of structured MCQ data
  const mcqs = useMemo<ParsedMcq[] | null>(() => {
    try {
      const segments = content.split(/(?=(?:\*\*)?(?:Question|Q)(?:\s+\d+)?\s*:(?:\*\*)?)/i).filter(s => s.trim());
      const parsedMcqs: ParsedMcq[] = [];

      for (const segment of segments) {
        const qMatch = segment.match(/(?:\*\*)?(?:Question|Q)(?:\s+\d+)?\s*:(?:\*\*)?\s*([\s\S]*?)(?=(?:\*\*)?(?:Options|Choices)\s*:(?:\*\*)?)/i);
        const oMatch = segment.match(/(?:\*\*)?(?:Options|Choices)\s*:(?:\*\*)?\s*([\s\S]*?)(?=(?:\*\*)?(?:Correct Answer|Answer)\s*:(?:\*\*)?)/i);
        const cMatch = segment.match(/(?:\*\*)?(?:Correct Answer|Answer)\s*:(?:\*\*)?\s*([\s\S]*?)(?=(?:\*\*)?Explanation\s*:(?:\*\*)?|$)/i);
        const eMatch = segment.match(/(?:\*\*)?Explanation\s*:(?:\*\*)?\s*([\s\S]*?)$/i);

        if (!qMatch || !oMatch || !cMatch) continue;

        const question = qMatch[1].trim();
        const optionsText = oMatch[1].trim();
        
        // Extract options like "(a) text", "(b) text", etc.
        const options: ParsedMcq['options'] = [];
        const optionLines = optionsText.split('\n').filter(l => l.trim().length > 0);
        for (const line of optionLines) {
          const match = line.match(/^\(([a-d])\)\s*(.*)/i) || line.match(/^([a-d])\.\s*(.*)/i);
          if (match) {
            options.push({
              label: match[1].toLowerCase(),
              text: match[2].trim(),
              fullText: line.trim()
            });
          }
        }

        // Extract correct label
        const correctStr = cMatch[1].trim().toLowerCase();
        let correctLabel = '';
        const correctMatch = correctStr.match(/^\(([a-d])\)/) || correctStr.match(/^([a-d])\./) || correctStr.match(/^([a-d])\b/);
        if (correctMatch) {
          correctLabel = correctMatch[1];
        } else {
          for (const opt of options) {
            if (correctStr.includes(`(${opt.label})`) || correctStr.includes(`${opt.label}.`)) {
              correctLabel = opt.label;
              break;
            }
          }
        }

        const explanation = eMatch ? eMatch[1].trim() : '';

        if (options.length >= 2 && correctLabel) {
          parsedMcqs.push({ question, options, correctLabel, explanation });
        }
      }

      return parsedMcqs.length > 0 ? parsedMcqs : null;
    } catch (e) {
      console.error('Failed to parse MCQs', e);
      return null;
    }
  }, [content]);

  // Fallback to raw markdown if parsing fails entirely
  if (!mcqs) {
    return (
      <div
        className={styles.responseBody}
        dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
      />
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {mcqs.map((mcq, index) => (
        <McqCard key={index} mcq={mcq} index={index} renderMarkdown={renderMarkdown} />
      ))}
    </div>
  );
}

function McqCard({ mcq, index, renderMarkdown }: { mcq: ParsedMcq; index: number; renderMarkdown: (text: string) => string }) {
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);
  const [isChecked, setIsChecked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [bookmarkLoading, setBookmarkLoading] = useState(false);

  const handleBookmark = async () => {
    if (bookmarkLoading) return;
    setBookmarkLoading(true);
    try {
      // Find the index of the correct option to pass to the API
      const correctIndex = mcq.options.findIndex(opt => opt.label === mcq.correctLabel);
      
      const response = await fetch('/api/bookmarks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionText: mcq.question,
          options: mcq.options.map(opt => opt.text),
          correctOption: correctIndex !== -1 ? correctIndex : 0,
          solutionText: mcq.explanation,
          source: 'AI Generated',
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
  };

  const handleCheck = () => {
    if (selectedLabel && !isChecked) {
      setIsChecked(true);
    }
  };

  const handleReset = () => {
    setIsChecked(false);
    setSelectedLabel(null);
  };

  const isCorrect = isChecked && selectedLabel === mcq.correctLabel;
  
  // Optionally prepend the question number if it doesn't already start with a number
  const displayQuestion = /^\d+\./.test(mcq.question) ? mcq.question : `**Q${index + 1}.** ${mcq.question}`;

  return (
    <div className={styles.mcqContainer}>
      {/* Question */}
      <div 
        className={styles.mcqQuestion}
        dangerouslySetInnerHTML={{ __html: renderMarkdown(displayQuestion) }}
      />

      {/* Options Grid */}
      <div className={styles.mcqGrid}>
        {mcq.options.map(opt => {
          const isSelected = selectedLabel === opt.label;
          const isCorrectOption = opt.label === mcq.correctLabel;
          
          let optionStateClass = '';
          if (isChecked) {
            if (isCorrectOption) optionStateClass = styles.mcqOptionCorrect;
            else if (isSelected) optionStateClass = styles.mcqOptionWrong;
            else optionStateClass = styles.mcqOptionDisabled;
          } else if (isSelected) {
            optionStateClass = styles.mcqOptionSelected;
          }

          return (
            <div 
              key={opt.label}
              className={`${styles.mcqOption} ${optionStateClass}`}
              onClick={() => !isChecked && setSelectedLabel(opt.label)}
            >
              <div className={styles.mcqOptionLabel}>{opt.label.toUpperCase()}</div>
              <div 
                className={styles.mcqOptionText}
                dangerouslySetInnerHTML={{ __html: renderMarkdown(opt.text) }}
              />
              {isChecked && isSelected && !isCorrectOption && (
                <div className={styles.mcqWrongBadge}>You Marked ✕</div>
              )}
              {isChecked && isCorrectOption && (
                <div className={styles.mcqCorrectBadge}>Correct ✓</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Actions */}
      <div className={styles.mcqActions} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          {!isChecked ? (
            <button 
              className={`${styles.mcqBtnCheck} ${selectedLabel ? styles.mcqBtnActive : ''}`}
              onClick={handleCheck}
              disabled={!selectedLabel}
            >
              Check Answer
            </button>
          ) : (
            <button className={styles.mcqBtnReset} onClick={handleReset}>
              Solve again
            </button>
          )}
        </div>
        <button 
          onClick={handleBookmark}
          disabled={bookmarkLoading}
          style={{ 
            background: 'none', 
            border: 'none', 
            cursor: 'pointer',
            padding: '8px 16px',
            borderRadius: '6px',
            fontSize: '0.9rem',
            color: isBookmarked ? 'var(--primary)' : 'var(--text-secondary)',
            opacity: bookmarkLoading ? 0.7 : 1,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            backgroundColor: isBookmarked ? 'var(--primary-soft)' : 'transparent'
          }}
        >
          {isBookmarked ? '📑 Saved' : '🔖 Save for Later'}
        </button>
      </div>

      {/* Explanation */}
      {isChecked && mcq.explanation && (
        <div className={styles.mcqExplanation}>
          <div className={styles.mcqExplanationHeader}>💡 Explanation</div>
          <div 
            dangerouslySetInnerHTML={{ __html: renderMarkdown(mcq.explanation) }}
          />
        </div>
      )}
    </div>
  );
}
