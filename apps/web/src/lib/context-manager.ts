/* ═══════════════════════════════════════════════════════
   Context Manager — Rolling window for RAG optimization
   
   Implements short-term memory (last N exchanges) to avoid
   sending entire chat history to LLM. Reduces token usage
   and latency significantly.
   ═══════════════════════════════════════════════════════ */

import type { ChatMessageData } from './chat-store';

/** Number of recent user+assistant exchange pairs to keep in context */
const ROLLING_WINDOW_SIZE = 5;

/** Max characters per message to include in context (truncate long answers) */
const MAX_CONTENT_LENGTH = 1500;

export interface ContextWindow {
  recentMessages: { role: string; content: string }[];
  messageCount: number;
  estimatedTokens: number;
}

/**
 * Build a rolling context window from chat messages.
 * Returns the last N exchanges (user+assistant pairs) formatted for LLM context.
 */
export function buildContextWindow(
  messages: ChatMessageData[],
  windowSize: number = ROLLING_WINDOW_SIZE
): ContextWindow {
  // Take last windowSize*2 messages (pairs of user+assistant)
  const recent = messages.slice(-(windowSize * 2));

  const recentMessages = recent.map((msg) => ({
    role: msg.role,
    content:
      msg.content.length > MAX_CONTENT_LENGTH
        ? msg.content.substring(0, MAX_CONTENT_LENGTH) + '…'
        : msg.content,
  }));

  // Rough token estimate: ~4 chars per token
  const totalChars = recentMessages.reduce(
    (sum, m) => sum + m.content.length,
    0
  );
  const estimatedTokens = Math.ceil(totalChars / 4);

  return {
    recentMessages,
    messageCount: recentMessages.length,
    estimatedTokens,
  };
}

/**
 * Format context window as a string for inclusion in RAG prompts.
 */
export function formatContextForPrompt(context: ContextWindow): string {
  if (context.recentMessages.length === 0) return '';

  return context.recentMessages
    .map((m) => {
      const label = m.role === 'user' ? 'Student' : 'Assistant';
      return `${label}: ${m.content}`;
    })
    .join('\n\n');
}

/**
 * Estimate token count for a string (~4 chars per token).
 */
export function estimateTokens(text: string): number {
  return Math.ceil(text.length / 4);
}
