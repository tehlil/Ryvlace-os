import { checkSubscription, getSubscription } from '@/lib/subscription';
import { plans } from '@/lib/plans';
import { GlassCard } from '@/components/ui/GlassCard';
import { NeonButton } from '@/components/ui/NeonButton';
import { Check, Zap, Shield, Cpu } from 'lucide-react';
import BillingClient from './BillingClient';

export default async function BillingPage() {
  const isPro = await checkSubscription();
  const subscription = await getSubscription();

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight text-white uppercase italic italic-glow">
          Subscription Management
        </h1>
        <p className="text-white/50 font-mono text-sm uppercase tracking-widest">
          Configure your intelligence tier and operational capacity.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <GlassCard 
            key={plan.name} 
            className={`flex flex-col gap-6 p-8 border-2 transition-all duration-500 ${
              subscription?.plan === plan.name.toUpperCase() 
              ? 'border-ryvlace-blue shadow-[0_0_30px_rgba(59,130,246,0.2)] bg-ryvlace-blue/5' 
              : 'border-white/5 hover:border-white/20'
            }`}
          >
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white tracking-tight">{plan.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black text-white">${plan.price}</span>
                <span className="text-white/40 font-mono text-xs uppercase">/ month</span>
              </div>
            </div>

            <div className="flex-1 space-y-4">
              {plan.features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="h-5 w-5 rounded-full bg-ryvlace-blue/20 flex items-center justify-center border border-ryvlace-blue/30">
                    <Check size={12} className="text-ryvlace-blue" />
                  </div>
                  <span className="text-sm text-white/70 font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <BillingClient 
              priceId={plan.priceId} 
              isCurrentPlan={subscription?.plan === plan.name.toUpperCase() || (plan.name === 'Free' && !subscription)} 
              planName={plan.name}
            />
          </GlassCard>
        ))}
      </div>

      <GlassCard className="p-8 border-white/5 bg-gradient-to-r from-ryvlace-blue/5 to-ryvlace-purple/5">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-ryvlace-blue to-ryvlace-purple flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.3)]">
            <Cpu className="text-white w-8 h-8" />
          </div>
          <div className="flex-1 space-y-2 text-center md:text-left">
            <h4 className="text-xl font-bold text-white tracking-tight">Need custom enterprise solutions?</h4>
            <p className="text-white/60 text-sm max-w-md">
              Scale your engineering intelligence with custom integrations, dedicated nodes, and advanced predictive modeling.
            </p>
          </div>
          <NeonButton variant="purple" className="px-10">Contact Fleet Command</NeonButton>
        </div>
      </GlassCard>
    </div>
  );
}
