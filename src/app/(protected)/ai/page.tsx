"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { 
  FileText, 
  MessageSquare, 
  Share2, 
  Lightbulb, 
  ArrowRight,
  Zap,
  Sparkles
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const aiTools = [
  {
    title: "Incident Post-mortem",
    description: "Generate deep-dive incident reports and root cause analysis from raw event data.",
    icon: FileText,
    href: "/proposals",
    color: "blue",
    stats: "MTTR -15%"
  },
  {
    title: "Blog Auto-pilot",
    description: "Convert deployment logs and PR descriptions into high-quality engineering blog posts.",
    icon: Share2,
    href: "/ai/content-generator",
    color: "purple",
    stats: "2k+ articles"
  },
  {
    title: "Security Advisor",
    description: "Build vulnerability advisories and security patches using AI-driven threat modeling.",
    icon: MessageSquare,
    href: "/ai/outreach-generator",
    color: "pink",
    stats: "Zero-day ready"
  },
  {
    title: "Architecture Drift",
    description: "Simulate architecture drift detection to identify deviations from design standards.",
    icon: Lightbulb,
    href: "/ai/business-idea-generator",
    color: "gold",
    stats: "100+ patterns"
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 }
};

export default function AIHubPage() {
  return (
    <div className="space-y-8 max-w-[1400px] mx-auto">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-ryvlace-blue">
          <Sparkles className="w-5 h-5" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em]">Intelligence Hub</span>
        </div>
        <h1 className="text-4xl font-black text-white uppercase tracking-tight">AI Command Center</h1>
        <p className="text-white/50 font-mono text-sm uppercase tracking-widest max-w-2xl leading-relaxed">
          Select an intelligence module to generate high-performance assets, strategic documents, and operational growth strategies.
        </p>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {aiTools.map((tool) => (
          <motion.div key={tool.title} variants={item}>
            <Link href={tool.href}>
              <GlassCard className="h-full group hover:border-white/20 transition-all flex flex-col justify-between p-8">
                <div className="space-y-6">
                  <div className={`w-14 h-14 rounded-2xl bg-${tool.color === 'blue' ? 'ryvlace-blue' : tool.color === 'purple' ? 'ryvlace-purple' : tool.color === 'pink' ? 'ryvlace-pink' : 'ryvlace-gold'}/10 border border-${tool.color === 'blue' ? 'ryvlace-blue' : tool.color === 'purple' ? 'ryvlace-purple' : tool.color === 'pink' ? 'ryvlace-pink' : 'ryvlace-gold'}/20 flex items-center justify-center text-${tool.color === 'blue' ? 'ryvlace-blue' : tool.color === 'purple' ? 'ryvlace-purple' : tool.color === 'pink' ? 'ryvlace-pink' : 'ryvlace-gold'} group-hover:scale-110 transition-transform duration-500`}>
                    <tool.icon className="w-7 h-7" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-ryvlace-blue transition-colors">{tool.title}</h3>
                    <p className="text-sm text-white/40 leading-relaxed font-medium">
                      {tool.description}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/5 pt-6">
                  <div className="flex items-center gap-2">
                    <Zap className={`w-3 h-3 text-${tool.color === 'blue' ? 'ryvlace-blue' : tool.color === 'purple' ? 'ryvlace-purple' : tool.color === 'pink' ? 'ryvlace-pink' : 'ryvlace-gold'}`} />
                    <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">{tool.stats}</span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-white/20 group-hover:translate-x-1 group-hover:text-white transition-all" />
                </div>
              </GlassCard>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      <GlassCard className="p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <Sparkles className="w-64 h-64 text-ryvlace-blue" />
        </div>
        <div className="relative z-10 max-w-2xl space-y-6">
          <h2 className="text-2xl font-bold text-white uppercase tracking-tight">Need a custom intelligence model?</h2>
          <p className="text-white/40 font-medium leading-relaxed">
            Enterprise customers can request fine-tuned models trained on their specific engineering culture, codebase patterns, and business communication style.
          </p>
          <NeonButton variant="blue" className="px-8">
            Contact Engineering Hub
          </NeonButton>
        </div>
      </GlassCard>
    </div>
  );
}
