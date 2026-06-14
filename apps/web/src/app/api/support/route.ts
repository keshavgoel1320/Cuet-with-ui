import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const session = await auth();
    const userId = session?.user?.id;
    
    const body = await req.json();
    const { type, subject, description, metadata } = body;

    if (!type || !subject || !description) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const ticket = await prisma.supportTicket.create({
      data: {
        userId: userId || null,
        type,
        subject,
        description,
        metadata: metadata || {},
      },
    });

    return NextResponse.json(ticket, { status: 201 });
  } catch (error) {
    console.error('Support ticket creation error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
