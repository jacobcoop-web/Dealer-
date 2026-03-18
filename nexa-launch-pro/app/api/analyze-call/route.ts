import { NextResponse } from 'next/server';
import { analyzeCall } from '@/lib/ai';

export async function POST(request: Request) {
  const body = await request.json();
  const result = await analyzeCall(body);
  return NextResponse.json(result);
}
