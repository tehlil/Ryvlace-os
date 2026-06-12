'use server'

import { auth } from '@clerk/nextjs/server';
import { generateMockIntelligence } from './mock-engine';
import { DashboardData } from './types';

export async function getIntelligenceData(): Promise<DashboardData | null> {
  try {
    const { userId } = auth();
    
    if (!userId) {
      return null;
    }

    // In a real app, we might fetch some data from Prisma here 
    // and pass it to the engine to get more accurate scores/insights.
    return generateMockIntelligence(userId);
  } catch (error) {
    console.error('Failed to fetch intelligence data:', error);
    return null;
  }
}
