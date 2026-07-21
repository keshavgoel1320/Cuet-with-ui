import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const session = await auth();
    const userId = session?.user?.id;

    const body = await req.json();
    const { type, subject, message, metadata } = body;

    if (!type || !subject || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const ticket = await prisma.supportTicket.create({
      data: {
        userId: userId || null,
        name: session?.user?.name || null,
        email: session?.user?.email || null,
        issueType: type,
        subject,
        message,
        metadata: metadata || {},
      },
    });

    return NextResponse.json(ticket, { status: 201 });
  } catch (error) {
    console.error('Support ticket creation error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
