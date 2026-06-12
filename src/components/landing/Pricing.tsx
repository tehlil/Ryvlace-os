"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { Check } from "lucide-react";

const PLANS = [
  {
    name: "Free",
    price: "$0",
    description: "For small teams and side projects.",
    features: ["Up to 5 Projects", "Basic Metrics", "1 Team Member", "Community Support"],
    buttonText: "Start for Free",
    popular: false
  },
  {
    name: "Pro",
    price: "$49",
    description: "For scaling engineering organizations.",
    features: ["Unlimited Projects", "AI Intelligence Engine", "Real-time Mission Control", "Advanced Team Analytics", "Priority Support"],
    buttonText: "Get Started",
    popular: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For global enterprises requiring deep insights.",
    features: ["Custom Integrations", "Dedicated AI Training", "White-glove Onboarding", "SLA Guarantees", "24/7 Premium Support"],
    buttonText: "Contact Sales",
    popular: false
  }
];

export const Pricing = () => {
  return (
    <section className="py-24 relative" id="pricing">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-white">SELECT YOUR LEVEL OF INTELLIGENCE</h2>
          <p className="text-slate-400">Scale your engineering operations with our flexible plans.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PLANS.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <GlassCard 
                className={`h-full flex flex-col relative ${plan.popular ? 'border-ryvlace-blue/50 ring-1 ring-ryvlace-blue/20' : ''}`}
                hoverEffect={!plan.popular}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-ryvlace-blue text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                    Most Popular
                  </div>
                )}
                
                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-2 uppercase tracking-widest">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-4xl font-black">{plan.price}</span>
                    <span className="text-slate-500 text-sm">{plan.price !== 'Custom' ? '/mo' : ''}</span>
                  </div>
                  <p className="text-slate-400 text-sm">{plan.description}</p>
                </div>

                <div className="space-y-4 mb-10 flex-1">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm">
                      <Check className="w-4 h-4 text-ryvlace-blue shrink-0 mt-0.5" />
                      <span className="text-slate-300">{feature}</span>
                    </div>
                  ))}
                </div>

                <NeonButton 
                  variant={plan.popular ? "blue" : "purple"} 
                  className="w-full"
                >
                  {plan.buttonText}
                </NeonButton>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
