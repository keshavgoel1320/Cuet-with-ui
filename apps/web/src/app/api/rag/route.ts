/* ═══════════════════════════════════════════════════════
   Next.js API Route — Authenticated proxy to Python RAG
   POST /api/rag  →  Python FastAPI :8001/api/ask

   This is the SINGLE point of:
   - Rate limit enforcement (IST-based daily limits)
   - Usage counter increment (awaited, not fire-and-forget)
   - Usage log creation (with IP address + IST date key)
   ═══════════════════════════════════════════════════════ */

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { isNewDayIST, getISTDateKey, getISTMidnight } from '@/lib/ist-date';

const RAG_API_URL = process.env.RAG_API_URL || 'http://127.0.0.1:8001';

// Allow up to 120 seconds for RAG processing (OCR + multi-iteration)
export const maxDuration = 120;

/** Daily question limits per tier */
const DAILY_LIMITS = {
  FREE: 10,
  PRO: 30,
} as const;

/** Extract client IP from request headers */
function getClientIP(request: NextRequest): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  );
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const clientIP = getClientIP(request);

    // ── Auth: extract user identity ─────────────────────
    const session = await auth();
    const userId = session?.user?.id || 'anonymous';
    let tier: 'FREE' | 'PRO' = 'FREE';
    let currentQueries = 0;

    // ── Rate limiting: check before forwarding ──────────
    if (session?.user?.id) {
      let membership = await prisma.membership.findUnique({
        where: { userId: session.user.id },
      });

      if (!membership) {
        // Auto-create if missing (safety net)
        membership = await prisma.membership.create({
          data: { userId: session.user.id },
        });
      }

      tier = membership.tier;
      currentQueries = membership.ragQueriesToday;

      // Reset counter if new day in IST
      if (isNewDayIST(membership.ragQueriesResetAt)) {
        currentQueries = 0;
        await prisma.membership.update({
          where: { userId: session.user.id },
          data: {
            ragQueriesToday: 0,
            ragQueriesResetAt: getISTMidnight(),
          },
        });
      } else {
        // Check rate limit
        const limit = DAILY_LIMITS[tier];
        if (currentQueries >= limit) {
          return NextResponse.json(
            {
              error: 'Daily limit reached',
              detail: `Your ${tier} plan allows ${limit} questions/day. Upgrade to PRO for more.`,
              queriesToday: currentQueries,
              dailyLimit: limit,
            },
            { status: 429 }
          );
        }
      }
    }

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
      const payload: Record<string, unknown> = {
        query,
        user_id: userId,
        tier,
      };

      // Include conversation context for follow-up queries (rolling window)
      if (body.conversation_context) {
        payload.conversation_context = body.conversation_context;
      }
      if (body.session_id) {
        payload.session_id = body.session_id;
      }

      if (images.length > 0) {
        // Multi-image format (webapp.py style)
        payload.images = images;
      } else if (imageData.trim()) {
        // Simple single-image format
        payload.image_data = imageData;
      }

      const ragResponse = await fetch(`${RAG_API_URL}/api/ask`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-User-ID': userId,
          'X-User-Tier': tier,
        },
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

      // ── Post-success: increment usage + log (AWAITED) ──
      if (session?.user?.id) {
        const newCount = currentQueries + 1;
        const dailyLimit = DAILY_LIMITS[tier];

        // Attach usage info to response for frontend display
        data._usage = {
          queriesToday: newCount,
          dailyLimit,
          remaining: Math.max(0, dailyLimit - newCount),
          tier,
        };

        // AWAIT both operations — no fire-and-forget!
        const dateKeyIST = getISTDateKey();
        await Promise.all([
          prisma.membership.update({
            where: { userId: session.user.id },
            data: { ragQueriesToday: { increment: 1 } },
          }),
          prisma.usageLog.create({
            data: {
              userId: session.user.id,
              action: 'rag_query',
              ipAddress: clientIP,
              dateKeyIST,
              metadata: {
                query: query.substring(0, 100),
                confidence: data.confidence,
                model: data.model,
                input_type: data.input_type || 'text',
                iterations: data.iterations_used,
              },
            },
          }),
        ]);
      }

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
