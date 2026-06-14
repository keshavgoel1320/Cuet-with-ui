import { NextRequest, NextResponse } from 'next/server';

const RAG_API = process.env.RAG_API_URL || 'http://127.0.0.1:8001';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const subject = searchParams.get('subject');
  const chapter = searchParams.get('chapter');
  const classLevel = searchParams.get('class_level') || '12';

  if (!subject || !chapter) {
    return NextResponse.json({ error: 'subject and chapter are required' }, { status: 400 });
  }

  try {
    const res = await fetch(
      `${RAG_API}/api/chapter/summary?subject=${subject}&chapter=${chapter}&class_level=${classLevel}`,
      { cache: 'no-store' }
    );
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      return NextResponse.json(err, { status: res.status });
    }
    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: 'RAG service unavailable' }, { status: 503 });
  }
}
