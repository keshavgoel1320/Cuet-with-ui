/* ═══════════════════════════════════════════════════════
   Next.js API Route — Proxy to the Python RAG server
   POST /api/rag  →  Python FastAPI :8001/api/ask
   ═══════════════════════════════════════════════════════ */

import { NextRequest, NextResponse } from 'next/server';

const RAG_API_URL = process.env.RAG_API_URL || 'http://127.0.0.1:8001';

// Allow up to 60 seconds for RAG processing (default is ~10s in some runtimes)
export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const question = body.question?.trim();

    if (!question) {
      return NextResponse.json(
        { error: 'Question is required' },
        { status: 400 }
      );
    }

    // 55-second timeout — generous enough for multi-iteration RAG
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 55_000);

    try {
      const ragResponse = await fetch(`${RAG_API_URL}/api/ask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: question,
          image_data: body.image_data || '',
        }),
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
          detail: 'The AI backend is not running. Start it with: cd apps/api && uv run uvicorn api_server:app --port 8001',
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
