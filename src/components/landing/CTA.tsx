"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";

export const CTA = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <GlassCard className="max-w-5xl mx-auto py-20 px-8 text-center relative overflow-hidden border-ryvlace-blue/30 shadow-[0_0_50px_rgba(59,130,246,0.2)]">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-ryvlace-blue to-transparent" />
            
            <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter">
              READY TO <span className="text-ryvlace-blue">EVOLVE</span> YOUR ENGINEERING?
            </h2>
            <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
              Join hundreds of high-performing teams already using Ryvlace to drive their operational excellence.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <NeonButton variant="blue" className="h-16 px-12 text-xl w-full sm:w-auto">
                Launch Now
              </NeonButton>
              <button className="text-white/60 hover:text-white font-bold uppercase tracking-widest text-sm transition-colors">
                Book a Demo
              </button>
            </div>

            {/* Background decorative pulse */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-ryvlace-blue/5 blur-[120px] rounded-full -z-10 animate-pulse-slow" />
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
};
