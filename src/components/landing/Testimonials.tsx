"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";

const TESTIMONIALS = [
  {
    quote: "Ryvlace Intelligence OS has transformed how we monitor our infrastructure. The AI-driven insights have prevented at least three major outages this quarter.",
    author: "Elena Vance",
    role: "VP Engineering, Horizon Tech",
    avatar: "EV"
  },
  {
    quote: "The interface is light-years ahead of anything else. It's not just a monitoring tool; it's a productivity multiplier for our entire engineering org.",
    author: "Marcus Thorne",
    role: "CTO, Arcas Systems",
    avatar: "MT"
  },
  {
    quote: "Finally, a dashboard that engineers actually want to look at. The data density is perfect, and the cinematic UI makes incident response almost enjoyable.",
    author: "Sarah Jenkins",
    role: "Staff DevOps Engineer, Cyberdyne",
    avatar: "SJ"
  }
];

export const Testimonials = () => {
  return (
    <section className="py-24 relative" id="testimonials">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">TRUSTED BY INDUSTRY TITANS</h2>
          <p className="text-slate-400">Join the elite engineering teams operating at the edge of intelligence.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <GlassCard className="h-full flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-ryvlace-gold">★</span>
                    ))}
                  </div>
                  <p className="text-lg text-slate-300 italic mb-8">&quot;{t.quote}&quot;</p>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-ryvlace-blue to-ryvlace-purple flex items-center justify-center font-bold text-xs">
                    {t.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">{t.author}</h4>
                    <p className="text-slate-500 text-xs">{t.role}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
