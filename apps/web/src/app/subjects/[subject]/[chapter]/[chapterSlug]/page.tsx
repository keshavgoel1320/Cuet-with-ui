'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import styles from './chapter-detail.module.css';
import askStyles from '@/app/ask/ask.module.css';

import GlobalChatMessage from '@/app/ask/components/ChatMessage';
import type { ChatMessageData } from '@/lib/chat-store';
import { renderMarkdown } from '@/app/ask/page';

type Tab = 'summary' | 'ask';

export default function ChapterDetailPage() {
  const params = useParams();
  const subjectSlug = params.subject as string;
  const classLevel = parseInt(params.chapter as string);
  const chapterSlug = params.chapterSlug as string;

  const [activeTab, setActiveTab] = useState<Tab>('summary');

  // Summary state
  const [summary, setSummary] = useState<string | null>(null);
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [summaryError, setSummaryError] = useState<string | null>(null);

  // Ask AI state
  const [messages, setMessages] = useState<ChatMessageData[]>([]);
  const [query, setQuery] = useState('');
  const [askLoading, setAskLoading] = useState(false);
  const [imageData, setImageData] = useState<string>('');
  const [imagePreview, setImagePreview] = useState<string>('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const chapterName = chapterSlug
    .split('-')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  // Fetch summary
  const fetchSummary = useCallback(async () => {
    if (summary || summaryLoading || summaryError) return;
    setSummaryLoading(true);
    setSummaryError(null);
    try {
      const res = await fetch(
        `/api/chapter/summary?subject=${subjectSlug}&chapter=${chapterSlug}&class_level=${classLevel}`
      );
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || err.error || 'Failed to generate summary');
      }
      const data = await res.json();
      setSummary(data.answer_markdown);
    } catch (err) {
      setSummaryError(err instanceof Error ? err.message : 'Failed to load summary');
    } finally {
      setSummaryLoading(false);
    }
  }, [subjectSlug, chapterSlug, classLevel, summary, summaryLoading, summaryError]);

  // Auto-fetch summary on mount
  useEffect(() => {
    if (activeTab === 'summary' && !summary && !summaryLoading && !summaryError) {
      fetchSummary();
    }
  }, [activeTab, summary, summaryLoading, summaryError, fetchSummary]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, askLoading]);

  // Image upload handler
  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      alert('Image must be under 10MB');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setImageData(result); // full data URI
      setImagePreview(result);
    };
    reader.readAsDataURL(file);
    // Reset input so re-selecting the same file works
    if (fileInputRef.current) fileInputRef.current.value = '';
  }, []);

  const removeImage = useCallback(() => {
    setImageData('');
    setImagePreview('');
  }, []);

  // Ask AI submit
  const handleAsk = useCallback(async () => {
    const trimmed = query.trim();
    if ((!trimmed && !imageData) || askLoading) return;

    const userMsg: ChatMessageData = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed || '📷 [Image uploaded]',
      timestamp: new Date(),
      imageUrls: imageData ? [imageData] : undefined,
    };
    setMessages(prev => [...prev, userMsg]);
    setQuery('');
    const sentImageData = imageData;
    setImageData('');
    setImagePreview('');
    setAskLoading(true);

    try {
      // Build conversation context from previous messages
      const contextParts = messages.slice(-6).map(m =>
        `${m.role === 'user' ? 'Student' : 'AI'}: ${m.content}`
      );
      const conversationContext = contextParts.join('\n');

      const res = await fetch('/api/chapter/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject_slug: subjectSlug,
          class_level: classLevel,
          chapter_slug: chapterSlug,
          query: trimmed,
          image_data: sentImageData,
          conversation_context: conversationContext || '',
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || err.error || 'Request failed');
      }

      const data = await res.json();
      const aiMsg: ChatMessageData = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: data.answer_markdown || 'No answer generated.',
        timestamp: new Date(),
        metadata: {
          confidence: data.confidence,
          model: data.model,
          question_type_label: data.question_type_label,
          input_type: data.input_type,
          iterations_used: data.iterations_used,
          retrieval_confidence: data.retrieval_confidence,
          answer_support_confidence: data.answer_support_confidence,
          word_target: data.word_target,
          selected_rewrite: data.selected_rewrite,
        },
        sources: data.sources,
        citations: data.citations,
        rewrites_considered: data.rewrites_considered,
        ocr_extracted_text: data.ocr_extracted_text,
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      const errorMsg: ChatMessageData = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content: `⚠️ ${err instanceof Error ? err.message : 'Something went wrong'}`,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setAskLoading(false);
    }
  }, [query, imageData, askLoading, messages, subjectSlug, classLevel, chapterSlug]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAsk();
    }
  };

  return (
    <div className={styles.container}>
      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <Link href={`/subjects/${subjectSlug}`} className={styles.breadcrumbLink}>
          ← Back to chapters
        </Link>
      </div>

      {/* Header */}
      <motion.div
        className={styles.header}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div>
          <h1 className={styles.title}>{chapterName}</h1>
          <p className={styles.subtitle}>Class {classLevel} • NCERT</p>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${activeTab === 'summary' ? styles.tabActive : ''}`}
          onClick={() => setActiveTab('summary')}
        >
          📄 Chapter Summary
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'ask' ? styles.tabActive : ''}`}
          onClick={() => setActiveTab('ask')}
        >
          📖 Ask AI
        </button>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'summary' ? (
          <motion.div
            key="summary"
            className={styles.panel}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.25 }}
          >
            {summaryLoading ? (
              <div className={styles.loadingState}>
                <div className={styles.spinner} />
                <p>Generating chapter summary from NCERT content...</p>
                <p className={styles.loadingSub}>This may take a moment on first load</p>
              </div>
            ) : summaryError ? (
              <div className={styles.errorState}>
                <p>⚠️ {summaryError}</p>
                <button onClick={() => { setSummaryError(null); setSummary(null); fetchSummary(); }} className={styles.retryBtn}>
                  Retry
                </button>
              </div>
            ) : summary ? (
              <div
                className={styles.summaryContent}
                dangerouslySetInnerHTML={{ __html: renderMarkdown(summary) }}
              />
            ) : null}
          </motion.div>
        ) : (
          <motion.div
            key="ask"
            className={styles.askPanel}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.25 }}
          >
            <div className={askStyles.messagesContainer}>
              <div className={askStyles.messagesInner}>
                {messages.length === 0 && !askLoading && (
                  <div className={styles.chatWelcome}>
                    <div className={styles.welcomeIconWrap}>
                      <div className={styles.welcomeIconGlow} />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/icons/book-buddy-logo.png" alt="Book Buddy" width={40} height={40} style={{ borderRadius: '8px' }} />
                    </div>
                    <h2 className={styles.welcomeTitle}>Ask about this chapter</h2>
                    <p className={styles.welcomeSubtitle}>Ask any question about <strong>{chapterName}</strong> and get answers backed by NCERT textbook content.</p>
                  </div>
                )}

                {messages.map((msg, idx) => (
                  <GlobalChatMessage
                    key={msg.id}
                    message={msg}
                    renderMarkdown={renderMarkdown}
                    allMessages={messages}
                    messageIndex={idx}
                  />
                ))}

                {askLoading && (
                  <div className={`${askStyles.messageRow} ${askStyles.messageRowAssistant}`}>
                    <div className={askStyles.avatarAssistant}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/icons/book-buddy-logo.png" alt="Book Buddy" width={24} height={24} style={{ borderRadius: '4px' }} />
                    </div>
                    <div className={askStyles.assistantBubble}>
                      <div className={askStyles.typingDots}>
                        <span className={askStyles.dot} />
                        <span className={askStyles.dot} />
                        <span className={askStyles.dot} />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>

            <div className={styles.inputBarWrap}>
              <div className={styles.inputBar}>
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                  id="chapter-image-upload"
                />
                {imagePreview && (
                  <div className={styles.imagePreview}>
                    <img src={imagePreview} alt="Upload preview" />
                    <button onClick={removeImage} className={styles.removeImage} title="Remove image">✕</button>
                  </div>
                )}
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className={styles.uploadBtn}
                  disabled={askLoading}
                  title="Upload an image"
                >
                  📷
                </button>
                <textarea
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={`Ask about ${chapterName}...`}
                  className={styles.textInput}
                  rows={1}
                  disabled={askLoading}
                />
                <button
                  onClick={handleAsk}
                  className={styles.sendBtn}
                  disabled={(!query.trim() && !imageData) || askLoading}
                >
                  {askLoading ? '⏳' : '➤'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
