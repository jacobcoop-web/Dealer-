import { NextResponse } from 'next/server';
import { demoRequestSchema } from '@/lib/validation';
import { saveDemoRequest, listDemoRequests } from '@/lib/server-store';

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = demoRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: 'Invalid request payload.' }, { status: 400 });
  }
  const result = saveDemoRequest(parsed.data);
  return NextResponse.json({ message: `Request captured. Total demo requests in memory: ${result.total}. Replace this store with Postgres or Supabase next.` });
}

export async function GET() {
  return NextResponse.json({ items: listDemoRequests() });
}
