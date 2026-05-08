/* ═══════════════════════════════════════════════════════
   Next.js API Route — Proxy to the Python RAG server
   POST /api/rag  →  Python FastAPI :8001/api/ask

   Supports both formats:
   - Simple:  { question: "..." }
   - Full:    { query: "...", images: [{name, data, type}, ...] }
   ═══════════════════════════════════════════════════════ */

import { NextRequest, NextResponse } from 'next/server';

const RAG_API_URL = process.env.RAG_API_URL || 'http://0.0.0.0:8001';

// Allow up to 120 seconds for RAG processing (OCR + multi-iteration)
export const maxDuration = 120;

// (Body parsing is handled natively by the App Router Request object)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Normalise: accept both "question" and "query" fields
    const query = (body.query || body.question || '').trim();
    const images = body.images || [];
    const imageData = body.image_data || '';

    if (!query && images.length === 0 && !imageData.trim()) {
      return NextResponse.json(
        { error: 'Question or image is required' },
        { status: 400 }
      );
    }

    // 110-second timeout — generous enough for OCR + multi-iteration RAG
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 110_000);

    try {
      // Build the payload matching the Python API's AskRequest schema
      const payload: Record<string, unknown> = { query };

      if (images.length > 0) {
        // Multi-image format (webapp.py style)
        payload.images = images;
      } else if (imageData.trim()) {
        // Simple single-image format
        payload.image_data = imageData;
      }

      const ragResponse = await fetch(`${RAG_API_URL}/api/ask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
        // Disable Next.js fetch caching for API mutations
        cache: 'no-store',
      });

      clearTimeout(timeout);

      if (!ragResponse.ok) {
        const errorData = await ragResponse.json().catch(() => ({}));
        return NextResponse.json(
          { error: errorData.detail || 'RAG service error' },
          { status: ragResponse.status }
        );
      }

      const data = await ragResponse.json();
      return NextResponse.json(data);
    } catch (fetchError: unknown) {
      clearTimeout(timeout);

      // Abort / timeout
      if (fetchError instanceof DOMException && fetchError.name === 'AbortError') {
        return NextResponse.json(
          { error: 'RAG request timed out. The AI backend took too long to respond.' },
          { status: 504 }
        );
      }

      throw fetchError; // re-throw to outer catch
    }
  } catch (error: unknown) {
    // Check if the Python server is unreachable
    if (
      error instanceof TypeError &&
      (error.message.includes('fetch') || error.message.includes('ECONNREFUSED'))
    ) {
      return NextResponse.json(
        {
          error: 'RAG service unavailable',
          detail: 'The AI backend is not running. Start it with: cd apps/api && uv run uvicorn api_server:app --host 0.0.0.0 --port 8001',
        },
        { status: 503 }
      );
    }
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
