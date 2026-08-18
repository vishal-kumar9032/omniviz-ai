import { NextRequest, NextResponse } from 'next/server';
import { executeAiQuery } from '@/lib/ai-engine';
import { Dataset } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message, history = [], dataset, model = 'auto' } = body;

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Valid message string is required' }, { status: 400 });
    }

    const result = await executeAiQuery(message, history, dataset as Dataset | undefined, model);

    return NextResponse.json({
      success: true,
      text: result.text,
      modelUsed: result.modelUsed,
      parsed: result.parsed,
    });
  } catch (error: any) {
    console.error('Chat API Route Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'An internal error occurred while querying AI providers.',
      },
      { status: 500 }
    );
  }
}
