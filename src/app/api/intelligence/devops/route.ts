import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { generateDevOpsData } from '@/lib/intelligence/mock-engine';

export async function GET() {
  try {
    const { userId } = auth();

    if (!userId) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const data = generateDevOpsData(userId);

    return NextResponse.json(data);
  } catch (error) {
    console.error('[DEVOPS_INTELLIGENCE_ERROR]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}
