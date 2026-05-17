'use client';

import { useRef, useEffect, useCallback } from 'react';
import styles from '../ask.module.css';

interface ImageFile {
  file: File;
  preview: string;
}

interface ChatInputProps {
  query: string;
  setQuery: (val: string) => void;
  images: ImageFile[];
  onImageAdd: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onImageRemove: (index: number) => void;
  onSubmit: () => void;
  loading: boolean;
}

export default function ChatInput({
  query,
  setQuery,
  images,
  onImageAdd,
  onImageRemove,
  onSubmit,
  loading,
}: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height =
        Math.min(textareaRef.current.scrollHeight, 150) + 'px';
    }
  }, [query]);

  // Focus textarea on mount
  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        onSubmit();
      }
    },
    [onSubmit]
  );

  return (
    <div className={styles.inputArea} id="chat-input-area">
      {/* Image preview strip */}
      {images.length > 0 && (
        <div className={styles.previewStrip}>
          {images.map((img, i) => (
            <div key={i} className={styles.previewCard}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.preview} alt={img.file.name} />
              <button
                className={styles.previewRemoveBtn}
                onClick={() => onImageRemove(i)}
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
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <polyline points="21 15 16 10 5 21" />
          </svg>
        </button>
        <input
          type="file"
          ref={fileInputRef}
          accept="image/*"
          multiple
          onChange={onImageAdd}
          style={{ display: 'none' }}
          id="image-file-input"
        />
        <textarea
          ref={textareaRef}
          className={styles.chatInput}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything from NCERT..."
          disabled={loading}
          rows={1}
          id="query-input"
        />
        <button
          className={styles.sendBtn}
          onClick={onSubmit}
          disabled={loading || (!query.trim() && images.length === 0)}
          title="Send"
          id="send-btn"
        >
          {loading ? (
            <div className={styles.sendSpinner} />
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          )}
        </button>
      </div>

      <div className={styles.inputHint}>
        Enter to send · Shift+Enter for new line · Attach images for OCR
      </div>
    </div>
  );
}
