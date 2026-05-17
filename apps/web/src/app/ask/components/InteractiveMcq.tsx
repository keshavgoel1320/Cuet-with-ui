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
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);
  const [isChecked, setIsChecked] = useState(false);

  // Parse the markdown string into structured MCQ data
  const mcq = useMemo<ParsedMcq | null>(() => {
    try {
      const qMatch = content.match(/(?:\*\*)?(?:Question|Q):(?:\*\*)?\s*([\s\S]*?)(?=(?:\*\*)?(?:Options|Choices):(?:\*\*)?)/i);
      const oMatch = content.match(/(?:\*\*)?(?:Options|Choices):(?:\*\*)?\s*([\s\S]*?)(?=(?:\*\*)?(?:Correct Answer|Answer):(?:\*\*)?)/i);
      const cMatch = content.match(/(?:\*\*)?(?:Correct Answer|Answer):(?:\*\*)?\s*([\s\S]*?)(?=(?:\*\*)?Explanation:(?:\*\*)?|$)/i);
      const eMatch = content.match(/(?:\*\*)?Explanation:(?:\*\*)?\s*([\s\S]*?)$/i);

      if (!qMatch || !oMatch || !cMatch) return null;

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

      // Extract correct label (e.g. "(b) Option B" -> "b")
      const correctStr = cMatch[1].trim().toLowerCase();
      let correctLabel = '';
      const correctMatch = correctStr.match(/^\(([a-d])\)/) || correctStr.match(/^([a-d])\./) || correctStr.match(/^([a-d])\b/);
      if (correctMatch) {
        correctLabel = correctMatch[1];
      } else {
        // Fallback: search for label in string
        for (const opt of options) {
          if (correctStr.includes(`(${opt.label})`) || correctStr.includes(`${opt.label}.`)) {
            correctLabel = opt.label;
            break;
          }
        }
      }

      const explanation = eMatch ? eMatch[1].trim() : '';

      if (options.length < 2 || !correctLabel) return null;

      return { question, options, correctLabel, explanation };
    } catch (e) {
      console.error('Failed to parse MCQ', e);
      return null;
    }
  }, [content]);

  // Fallback to raw markdown if parsing fails
  if (!mcq) {
    return (
      <div
        className={styles.responseBody}
        dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
      />
    );
  }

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

  return (
    <div className={styles.mcqContainer}>
      {/* Question */}
      <div 
        className={styles.mcqQuestion}
        dangerouslySetInnerHTML={{ __html: renderMarkdown(mcq.question) }}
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
      <div className={styles.mcqActions}>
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
