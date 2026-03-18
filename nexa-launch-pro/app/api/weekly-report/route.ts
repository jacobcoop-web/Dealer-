import { NextResponse } from 'next/server';
import { reportCards } from '@/lib/mock-data';

export async function GET() {
  return NextResponse.json({
    generatedAt: new Date().toISOString(),
    reports: reportCards
  });
}
