import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { generateMockIntelligence } from '@/lib/intelligence/mock-engine';

export async function GET() {
  try {
    const { userId } = auth();

    if (!userId) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const data = generateMockIntelligence(userId);

    return NextResponse.json(data);
  } catch (error) {
    console.error('[INTELLIGENCE_API_ERROR]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}
