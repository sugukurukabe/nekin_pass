import { chatWithClaude, detectLanguage } from '@/lib/ai/claude';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { message, conversationHistory, autoDetectLanguage } = await request.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    // Optionally detect language
    let detectedLanguage = null;
    if (autoDetectLanguage) {
      detectedLanguage = await detectLanguage(message);
    }

    // Get response from Claude
    const response = await chatWithClaude(message, conversationHistory || []);

    return NextResponse.json({
      response,
      detectedLanguage,
    });
  } catch (error) {
    console.error('AI chat error:', error);
    return NextResponse.json(
      { error: 'An error occurred while processing your request' },
      { status: 500 }
    );
  }
}
