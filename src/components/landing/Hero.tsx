"use client";

import { motion } from "framer-motion";
import { NeonButton } from "@/components/ui/NeonButton";
import { BackgroundSystem } from "@/components/ui/BackgroundSystem";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-32 overflow-hidden">
      <div className="container px-4 mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border border-white/10 text-xs text-ryvlace-blue mb-8 uppercase tracking-widest font-bold"
        >
          <span className="w-2 h-2 rounded-full bg-ryvlace-blue animate-pulse" />
          Next-Gen Engineering Intelligence
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-5xl md:text-8xl font-black tracking-tighter bg-gradient-to-b from-white via-white to-white/40 bg-clip-text text-transparent mb-6 leading-none"
        >
          THE OPERATING SYSTEM <br />
          FOR <span className="text-ryvlace-blue neon-text-blue">MODERN ENGINEERING</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          Ryvlace Intelligence OS combines engineering metrics, DevOps intelligence, and AI-driven insights into one cinematic command center. Monitor, analyze, and optimize your entire organization in real-time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <NeonButton variant="blue" className="w-full sm:w-auto h-14 px-10 text-lg">
            Deploy Mission Control
          </NeonButton>
          <NeonButton variant="purple" className="w-full sm:w-auto h-14 px-10 text-lg">
            Explore AI Engine
          </NeonButton>
        </motion.div>

        {/* Floating elements for visual depth */}
        <motion.div
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-20 -left-10 w-64 h-64 bg-ryvlace-blue/10 blur-[100px] rounded-full -z-10"
        />
        <motion.div
          animate={{ 
            y: [0, 20, 0],
            rotate: [0, -5, 0]
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-20 -right-10 w-80 h-80 bg-ryvlace-purple/10 blur-[100px] rounded-full -z-10"
        />
      </div>
      
      {/* Decorative lines */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
};
