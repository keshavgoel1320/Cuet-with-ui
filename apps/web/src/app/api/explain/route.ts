import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';

// Add the Groq API key (this is normally stored in .env)
const GROQ_API_KEY = process.env.GROQ_API_KEY || 'gsk_your_key_here'; // Fallback for dev

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { question, correctAnswer, studentAnswer, reasoning } = await request.json();

    if (!question || !correctAnswer) {
      return NextResponse.json({ error: 'Missing question or correct answer' }, { status: 400 });
    }

    const systemPrompt = `You are a friendly, concise, and expert tutor for the CUET exam.
Your task is to explain a multiple-choice question to a student based on the textbook's official reasoning.

You will be provided:
1. The Question
2. The Correct Answer
3. The Student's Answer
4. The Official Textbook Reasoning

Provide a brief explanation (under 2 paragraphs). Be encouraging. If the student got it wrong, gently explain why their choice was incorrect. If they got it right, reinforce the key concept. Keep formatting simple (markdown allowed).`;

    const userMessage = `
Question: ${question}
Correct Answer: ${correctAnswer}
Student's Answer: ${studentAnswer}
Official Reasoning: ${reasoning}
`;

    // Make direct call to Groq API using fetch
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY || ''}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama3-8b-8192',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userMessage }
        ],
        temperature: 0.3,
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Groq API Error:', errorData);
      // Fallback: If groq fails, return the standard reasoning gracefully
      return NextResponse.json({ 
        explanation: `*Note: AI explanation is currently unavailable. Please refer to the official reasoning below.*\n\n${reasoning}` 
      });
    }

    const data = await response.json();
    const explanation = data.choices?.[0]?.message?.content || reasoning;

    return NextResponse.json({ explanation });

  } catch (error) {
    console.error('Failed to get explanation:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
