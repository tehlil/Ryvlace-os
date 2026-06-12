import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { generateDeploymentsData } from '@/lib/intelligence/mock-engine';

export async function GET() {
  try {
    const { userId } = auth();
    if (!userId) return new NextResponse('Unauthorized', { status: 401 });
    const data = generateDeploymentsData(userId);
    return NextResponse.json(data);
  } catch (error) {
    console.error('[DEPLOYMENTS_API_ERROR]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}
