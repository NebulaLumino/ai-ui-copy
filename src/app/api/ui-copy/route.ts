import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
  baseURL: 'https://api.deepseek.com/v1',
});

export async function POST(req: NextRequest) {
  try {
    const { context, elementType, tone, brandName } = await req.json();

    const prompt = `You are an expert UX writer and microcopy specialist. Generate highly effective, on-brand UI microcopy.

Brand/Product: ${brandName || 'Generic Brand'}
Element Type: ${elementType}
Tone: ${tone}
Context: ${context}

Generate 5 different microcopy options for this UI element. Each option should:
1. Be concise and action-oriented
2. Match the specified tone
3. Be specific to the context described
4. Be immediately understandable by users

For each option, provide:
- The main copy text
- A brief explanation of why it works
- Best use case for this variant

Format your response as a numbered list with headers.`;

    const completion = await openai.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 1000,
      temperature: 0.8,
    });

    const output = completion.choices[0].message.content || 'No output generated.';
    return NextResponse.json({ output });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Generation failed' }, { status: 500 });
  }
}
