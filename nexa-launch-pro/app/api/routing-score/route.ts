import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  const fitScore = body.tradeIn ? 92 : 84;
  return NextResponse.json({
    topRep: body.leadType === 'SUV' ? 'Jordan Ellis' : 'Marcus Reed',
    fitScore,
    reason: body.creditSensitive ? 'Strong payment handling and fast response time.' : 'Best historical close rate for this vehicle segment.'
  });
}
