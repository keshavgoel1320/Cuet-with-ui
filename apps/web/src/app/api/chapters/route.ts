import { NextRequest, NextResponse } from 'next/server';

const RAG_API = process.env.RAG_API_URL || 'http://127.0.0.1:8001';

export async function GET() {
  try {
    const res = await fetch(`${RAG_API}/api/chapters`, { cache: 'no-store' });
    if (!res.ok) {
      return NextResponse.json({ error: 'Failed to fetch chapters' }, { status: res.status });
    }
    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: 'RAG service unavailable' }, { status: 503 });
  }
}
