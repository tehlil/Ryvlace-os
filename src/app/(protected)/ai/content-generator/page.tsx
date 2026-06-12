"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { 
  Share2, 
  Sparkles, 
  ArrowLeft, 
  Copy, 
  Check, 
  Loader2, 
  MessageSquare,
  BookOpen,
  Layout,
  Terminal,
  Zap
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function BlogAutoPilotPage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [content, setContent] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [tone, setTone] = useState("Technical");

  const [formData, setFormData] = useState({
    topic: "",
    keyPoints: "",
    targetAudience: "Engineers",
  });

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    
    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const mockContent = `
# Scaling the Nexus: How we optimized ${formData.topic}

In our latest engineering sprint, the team tackled a critical challenge: ${formData.topic}. As our infrastructure grows, maintaining high performance while ensuring reliability is paramount. This post dives into our approach, the technical hurdles we faced, and the results we achieved.

## The Challenge
Our primary goal was to address ${formData.keyPoints.split('\n')[0] || "latency issues in our core data pipeline"}. As ${formData.targetAudience} know, scaling stateful services requires a delicate balance between throughput and data consistency.

## Technical Deep-Dive
To solve this, we implemented a multi-layered optimization strategy:
${formData.keyPoints.split('\n').map(p => `- **${p}:** We leveraged automated shard rebalancing to distribute load evenly across clusters.`).join('\n')}

## Lessons Learned
This journey reinforced the importance of observable systems. By using the Ryvlace Intelligence OS to monitor architecture drift during the migration, we were able to catch 3 potential regressions before they hit production.

## Join the Team
Love solving complex infrastructure problems? We're hiring! Check out our open roles in the Engineering Hub.
    `;
    
    setContent(mockContent);
    setIsGenerating(false);
  };

  const handleCopy = () => {
    if (content) {
      navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <Link href="/ai" className="group flex items-center gap-2 text-white/40 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-bold uppercase tracking-widest">Back to Hub</span>
        </Link>
        <div className="flex items-center gap-2 text-ryvlace-purple">
          <BookOpen className="w-5 h-5" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em]">Intelligence Module // Blog_Pilot_v1</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start text-glow-purple">
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-black text-white uppercase tracking-tight">Blog Auto-pilot</h1>
            <p className="text-white/40 font-mono text-xs uppercase tracking-widest">Transform technical logs into high-impact articles.</p>
          </div>

          <GlassCard className="p-8 border-ryvlace-purple/10 hover:border-ryvlace-purple/20 transition-all">
            <form onSubmit={handleGenerate} className="space-y-6 font-mono">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest ml-1">Article Topic</label>
                <div className="relative">
                  <Layout className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                  <input 
                    required
                    value={formData.topic}
                    onChange={(e) => setFormData({...formData, topic: e.target.value})}
                    placeholder="e.g. Microservices Migration"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-ryvlace-purple/50 transition-all font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest ml-1">Key Technical Points (one per line)</label>
                <textarea 
                  required
                  value={formData.keyPoints}
                  onChange={(e) => setFormData({...formData, keyPoints: e.target.value})}
                  rows={4}
                  placeholder="Shared nothing architecture&#10;Zero-downtime deployment&#10;Latency reduced by 40%..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-ryvlace-purple/50 transition-all font-medium resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest ml-1">Target Audience</label>
                  <select 
                    value={formData.targetAudience}
                    onChange={(e) => setFormData({...formData, targetAudience: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-ryvlace-purple/50 transition-all font-medium appearance-none cursor-pointer"
                  >
                    <option value="Engineers">Engineers</option>
                    <option value="CTOs">CTOs</option>
                    <option value="Product Managers">Product Managers</option>
                    <option value="Recruits">Potential Recruits</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest ml-1">Tone</label>
                  <select 
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-ryvlace-purple/50 transition-all font-medium appearance-none cursor-pointer"
                  >
                    <option value="Technical">Deep Technical</option>
                    <option value="Visionary">Visionary</option>
                    <option value="Educational">Educational</option>
                  </select>
                </div>
              </div>

              <NeonButton
                disabled={isGenerating}
                variant="purple"
                className="w-full py-4 uppercase tracking-[0.2em] font-black group"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Synthesizing Narrative...
                  </>
                ) : (
                  <>
                    Generate Article
                    <Sparkles className="ml-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
                  </>
                )}
              </NeonButton>
            </form>
          </GlassCard>
        </div>

        <div className="space-y-6 h-full flex flex-col">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-white uppercase tracking-tight italic">Article Preview</h2>
              <p className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">Optimized for {formData.targetAudience}</p>
            </div>
            <button
              onClick={handleCopy}
              disabled={!content}
              className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-white/50 hover:text-white hover:bg-white/10 transition-all disabled:opacity-30"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          <div className="flex-1 min-h-[500px] relative">
            <AnimatePresence mode="wait">
              {!content && !isGenerating && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 border border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center p-12 text-center"
                >
                  <Terminal className="w-12 h-12 text-white/5 mb-6" />
                  <h3 className="text-white/40 font-bold uppercase tracking-widest mb-2">Awaiting Parameters</h3>
                  <p className="text-white/20 text-sm max-w-xs font-medium font-mono uppercase">
                    Provide topic and technical points to generate a professional engineering article.
                  </p>
                </motion.div>
              )}
              {isGenerating && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-black/40 backdrop-blur-sm rounded-3xl z-20 flex flex-col items-center justify-center p-12 text-center border border-ryvlace-purple/20 shadow-[0_0_50px_rgba(124,58,237,0.1)]"
                >
                  <div className="relative mb-8">
                    <div className="w-20 h-20 rounded-full border-2 border-ryvlace-purple/20 border-t-ryvlace-purple animate-spin" />
                    <Share2 className="absolute inset-0 m-auto w-8 h-8 text-ryvlace-purple animate-pulse" />
                  </div>
                  <div className="space-y-3 font-mono">
                    <h3 className="text-xl font-bold text-white uppercase tracking-widest">Crafting Narrative</h3>
                    <div className="flex flex-col gap-1">
                      <p className="text-white/40 text-[10px] font-mono uppercase tracking-[0.3em] animate-pulse">Analyzing Technical Context...</p>
                      <p className="text-white/40 text-[10px] font-mono uppercase tracking-[0.3em] animate-pulse delay-75">Structuring Post-mortem Insights...</p>
                      <p className="text-white/40 text-[10px] font-mono uppercase tracking-[0.3em] animate-pulse delay-150">Optimizing for Advocacy...</p>
                    </div>
                  </div>
                </motion.div>
              )}
              {content && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full glass-card rounded-3xl p-10 overflow-y-auto custom-scrollbar border-white/10"
                >
                  <div className="whitespace-pre-wrap font-sans text-sm text-slate-300 leading-relaxed prose prose-invert">
                    {content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
