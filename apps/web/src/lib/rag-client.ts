/**
 * Direct RAG API client — calls the Python FastAPI server directly,
 * bypassing the Next.js proxy to match the speed of the native webapp.
 *
 * In development: http://127.0.0.1:8001
 * In production:  use NEXT_PUBLIC_RAG_API_URL env variable
 */

const RAG_API_URL =
  process.env.NEXT_PUBLIC_RAG_API_URL || 'http://127.0.0.1:8001';

/* ── Types matching the full webapp.py response ─────────── */

export interface RAGSource {
  book_slug: string;
  page_label: string;
  heading: string;
  text?: string;
  semantic_score?: number;
  lexical_score?: number;
  combined_score?: number;
  elements?: Array<{
    type: string;
    elem_id?: string;
    raw_content?: string;
    caption?: string;
    relative_file_path?: string;
  }>;
}

export interface RAGRewriteCandidate {
  rewrite: string;
  iteration: number;
  confidence: number;
  retrieval_confidence: number;
  answer_support_confidence: number;
  citations: string;
  chunks: RAGSource[];
}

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
  sources: RAGSource[];
  rewrites_considered: RAGRewriteCandidate[];
  // OCR fields (only present when images were sent)
  ocr_extracted_text?: string;
  input_type?: 'text' | 'image';
}

export interface RAGError {
  error: string;
  detail?: string;
  status: number;
}

export interface ImagePayload {
  name: string;
  data: string;  // base64
  type: string;  // mime type
}

/**
 * Send a question directly to the Python RAG server.
 * Supports both text-only and multi-image queries.
 *
 * For images, pass an array of ImagePayload objects (matches
 * the original webapp.py format exactly).
 */
export async function askRAG(
  question: string,
  imageData: string = '',
  images: ImagePayload[] = [],
): Promise<RAGResponse> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 90_000); // 90s for OCR+RAG

  try {
    // Build request body — supports both formats
    const body: Record<string, unknown> = {};

    if (images.length > 0) {
      // Multi-image format (original webapp.py style)
      body.query = question;
      body.images = images;
    } else {
      // Simple format
      body.question = question;
      body.image_data = imageData;
    }

    const res = await fetch(`${RAG_API_URL}/api/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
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
    if (err instanceof TypeError) {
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
