import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    const userId = session?.user?.id || null;

    const data = await request.json();
    const { user_name, user_email, issue_type, subject, message } = data;

    if (!user_name || !user_email || !issue_type || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required.' },
        { status: 400 }
      );
    }

    const ticket = await prisma.supportTicket.create({
      data: {
        name: user_name,
        email: user_email,
        issueType: issue_type,
        subject,
        message,
        userId,
      },
    });

    return NextResponse.json({ success: true, ticket });
  } catch (error) {
    console.error('Failed to create support ticket:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
