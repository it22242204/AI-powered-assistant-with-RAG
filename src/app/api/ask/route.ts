import { askAshokan } from '@/lib/rag';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({} as any));
    const question = typeof body?.question === 'string' ? body.question.trim() : '';
    if (!question) {
      return NextResponse.json({ error: 'Missing question' }, { status: 400 });
    }
    const answer = await askAshokan(question);
    return NextResponse.json({ answer });
  } catch (err: any) {
    console.error('POST /api/ask error', err);
    return NextResponse.json(
      { error: err?.message ?? 'Internal Server Error' },
      { status: 500 }
    );
  }
}