/**
 * Direct RAG API client — calls the Python FastAPI server directly,
 * bypassing the Next.js proxy to match the speed of the native webapp.
 *
 * In development: http://127.0.0.1:8001
 * In production:  use NEXT_PUBLIC_RAG_API_URL env variable
 */

const RAG_API_URL =
  process.env.NEXT_PUBLIC_RAG_API_URL || 'http://127.0.0.1:8001';

export interface RAGResponse {
  answer_markdown: string;
  confidence: number;
  retrieval_confidence: number;
  answer_support_confidence: number;
  citations: string;
  model: string;
  question_type: string;
  question_type_label: string;
  word_target: number | null;
  iterations_used: number;
  selected_rewrite: string;
  sources: Array<{
    book_slug: string;
    page_label: string;
    heading: string;
  }>;
}

export interface RAGError {
  error: string;
  detail?: string;
  status: number;
}

/**
 * Send a question directly to the Python RAG server.
 * No Next.js proxy hop — same speed as the native webapp.py.
 */
export async function askRAG(
  question: string,
  imageData: string = '',
): Promise<RAGResponse> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 55_000);

  try {
    const res = await fetch(`${RAG_API_URL}/api/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question,
        image_data: imageData,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      const error: RAGError = {
        error: errData.detail || errData.error || 'RAG service error',
        status: res.status,
      };
      throw error;
    }

    return await res.json();
  } catch (err: unknown) {
    clearTimeout(timeout);

    // Already a RAGError from above
    if (
      typeof err === 'object' &&
      err !== null &&
      'status' in err &&
      'error' in err
    ) {
      throw err;
    }

    // Abort / timeout
    if (err instanceof DOMException && err.name === 'AbortError') {
      const error: RAGError = {
        error:
          'RAG request timed out. The AI backend took too long to respond.',
        status: 504,
      };
      throw error;
    }

    // Connection refused — server not running
    if (
      err instanceof TypeError &&
      (err.message.includes('fetch') || err.message.includes('ECONNREFUSED'))
    ) {
      const error: RAGError = {
        error: 'RAG service unavailable',
        detail:
          'The AI backend is not running. Start it with: cd apps/api && uv run uvicorn api_server:app --port 8001',
        status: 503,
      };
      throw error;
    }

    // Unknown error
    const error: RAGError = {
      error:
        'Could not connect to the AI service. Make sure the RAG server is running on port 8001.',
      status: 0,
    };
    throw error;
  }
}
