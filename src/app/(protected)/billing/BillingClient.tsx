'use client';

import { useState } from 'react';
import { NeonButton } from '@/components/ui/NeonButton';
import { Loader2 } from 'lucide-react';

interface BillingClientProps {
  priceId: string;
  isCurrentPlan: boolean;
  planName: string;
}

export default function BillingClient({ priceId, isCurrentPlan, planName }: BillingClientProps) {
  const [isLoading, setIsLoading] = useState(false);

  const onCheckout = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ priceId }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error('Checkout error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (planName === 'Free' && isCurrentPlan) {
    return (
      <div className="w-full py-2 text-center text-white/30 font-mono text-xs uppercase tracking-widest border border-white/5 rounded-lg">
        Active Command Tier
      </div>
    );
  }

  return (
    <NeonButton
      variant={planName === 'Enterprise' ? 'pink' : planName === 'Pro' ? 'blue' : 'purple'}
      className="w-full h-12"
      disabled={isLoading || isCurrentPlan}
      onClick={onCheckout}
    >
      {isLoading ? (
        <Loader2 className="w-5 h-5 animate-spin mx-auto" />
      ) : isCurrentPlan ? (
        'Active tier'
      ) : (
        `Upgrade to ${planName}`
      )}
    </NeonButton>
  );
}
