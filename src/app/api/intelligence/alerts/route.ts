import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { generateAlertsData } from '@/lib/intelligence/mock-engine';

export async function GET() {
  try {
    const { userId } = auth();
    if (!userId) return new NextResponse('Unauthorized', { status: 401 });
    const data = generateAlertsData(userId);
    return NextResponse.json(data);
  } catch (error) {
    console.error('[ALERTS_API_ERROR]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}
