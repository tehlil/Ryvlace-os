import { auth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/db/prisma';

const DAY_IN_MS = 86_400_000;

export async function checkSubscription() {
  const { userId } = auth();

  if (!userId) {
    return false;
  }

  const userSubscription = await prisma.subscription.findUnique({
    where: { userId },
  });

  if (!userSubscription) {
    return false;
  }

  const isValid =
    userSubscription.stripePriceId &&
    userSubscription.stripeCurrentPeriodEnd?.getTime()! + DAY_IN_MS > Date.now();

  return !!isValid;
}

export async function getSubscription() {
  const { userId } = auth();

  if (!userId) {
    return null;
  }

  return await prisma.subscription.findUnique({
    where: { userId },
  });
}
