"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { 
  Lightbulb, 
  Sparkles, 
  ArrowLeft, 
  Zap, 
  Target, 
  TrendingUp, 
  Rocket, 
  Coins, 
  Loader2,
  GitBranch,
  Layers,
  AlertTriangle,
  ChevronRight,
  Database,
  Cpu
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function ArchitectureDriftPage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);

  const [formData, setFormData] = useState({
    systemName: "",
    designPattern: "Microservices",
    observedTech: "",
  });

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    
    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setAnalysis({
      score: 72,
      drifts: [
        { title: "Circular Dependency", component: "Auth -> User -> Auth", risk: "High" },
        { title: "Synchronous Coupling", component: "Order -> Inventory", risk: "Medium" },
        { title: "Database Sharing", component: "Auth & Billing", risk: "Critical" },
      ],
      recommendations: [
        "Introduce an Event Bus (Kafka/RabbitMQ) between Order and Inventory.",
        "Decouple Auth and Billing databases to ensure service autonomy.",
        "Refactor User entity to break the circular dependency chain."
      ],
      diagram: "Generated dynamic topology shows 12 non-compliant connections in the last 24h."
    });
    setIsGenerating(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <Link href="/ai" className="group flex items-center gap-2 text-white/40 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-bold uppercase tracking-widest">Back to Hub</span>
        </Link>
        <div className="flex items-center gap-2 text-ryvlace-gold">
          <GitBranch className="w-5 h-5" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em]">Intelligence Module // Drift_Detector_v1</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-black text-white uppercase tracking-tight text-glow-gold">Architecture Drift</h1>
            <p className="text-white/40 font-mono text-xs uppercase tracking-widest">Simulate drift detection between design and reality.</p>
          </div>

          <GlassCard className="p-8 border-ryvlace-gold/10 hover:border-ryvlace-gold/20 transition-all">
            <form onSubmit={handleAnalyze} className="space-y-6 font-mono">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest ml-1">System/Service Name</label>
                <div className="relative">
                  <Cpu className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                  <input 
                    required
                    value={formData.systemName}
                    onChange={(e) => setFormData({...formData, systemName: e.target.value})}
                    placeholder="e.g. Transaction Engine"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-ryvlace-gold/50 transition-all font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest ml-1">Intended Design Pattern</label>
                <select 
                  value={formData.designPattern}
                  onChange={(e) => setFormData({...formData, designPattern: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-ryvlace-gold/50 transition-all font-medium appearance-none cursor-pointer"
                >
                  <option value="Microservices">Microservices (Event-driven)</option>
                  <option value="Layered">Layered Monolith</option>
                  <option value="Serverless">Serverless (Function-based)</option>
                  <option value="Hexagonal">Hexagonal (Ports/Adapters)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest ml-1">Observed Implementation Logs (Simulated)</label>
                <textarea 
                  required
                  value={formData.observedTech}
                  onChange={(e) => setFormData({...formData, observedTech: e.target.value})}
                  rows={4}
                  placeholder="Paste simulated traces or dependency lists here..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-ryvlace-gold/50 transition-all font-medium resize-none"
                />
              </div>

              <NeonButton
                disabled={isGenerating}
                variant="gold"
                className="w-full py-4 uppercase tracking-[0.2em] font-black group"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Scanning Topology...
                  </>
                ) : (
                  <>
                    Initialize Drift Analysis
                    <Sparkles className="ml-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
                  </>
                )}
              </NeonButton>
            </form>
          </GlassCard>
        </div>

        <div className="space-y-6 h-full flex flex-col text-glow-gold">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-white uppercase tracking-tight italic text-glow-white">Intelligence Output</h2>
              <p className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">Compliance score analysis</p>
            </div>
            {analysis && (
               <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-ryvlace-gold/10 border border-ryvlace-gold/20">
                  <span className="text-[10px] font-black text-ryvlace-gold uppercase">Score: {analysis.score}%</span>
               </div>
            )}
          </div>
          <div className="flex-1 min-h-[500px] relative">
            <AnimatePresence mode="wait">
              {!analysis && !isGenerating && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 border border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center p-12 text-center"
                >
                  <Layers className="w-12 h-12 text-white/5 mb-6" />
                  <h3 className="text-white/40 font-bold uppercase tracking-widest mb-2">Topology Unknown</h3>
                  <p className="text-white/20 text-sm max-w-xs font-medium font-mono uppercase">
                    Define system intent and observed traces to detect architectural regressions.
                  </p>
                </motion.div>
              )}
              {isGenerating && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-black/40 backdrop-blur-sm rounded-3xl z-20 flex flex-col items-center justify-center p-12 text-center border border-ryvlace-gold/20 shadow-[0_0_50px_rgba(245,158,11,0.1)]"
                >
                  <div className="relative mb-8">
                    <div className="w-20 h-20 rounded-full border-2 border-ryvlace-gold/20 border-t-ryvlace-gold animate-spin" />
                    <GitBranch className="absolute inset-0 m-auto w-8 h-8 text-ryvlace-gold animate-pulse" />
                  </div>
                  <div className="space-y-3 font-mono">
                    <h3 className="text-xl font-bold text-white uppercase tracking-widest">Detecting Deviations</h3>
                    <div className="flex flex-col gap-1">
                      <p className="text-white/40 text-[10px] font-mono uppercase tracking-[0.3em] animate-pulse">Mapping Components...</p>
                      <p className="text-white/40 text-[10px] font-mono uppercase tracking-[0.3em] animate-pulse delay-75">Checking Pattern Compliance...</p>
                      <p className="text-white/40 text-[10px] font-mono uppercase tracking-[0.3em] animate-pulse delay-150">Calculating Entropy...</p>
                    </div>
                  </div>
                </motion.div>
              )}
              {analysis && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full glass-card rounded-3xl p-8 overflow-y-auto custom-scrollbar border-white/10 space-y-8"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-ryvlace-gold" />
                      <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Identified Drifts</span>
                    </div>
                    <div className="space-y-3">
                      {analysis.drifts.map((d: any, i: number) => (
                        <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                           <div>
                              <p className="text-xs font-bold text-white uppercase">{d.title}</p>
                              <p className="text-[10px] text-white/30 font-mono mt-0.5">{d.component}</p>
                           </div>
                           <span className={`px-2 py-0.5 rounded text-[8px] font-black border ${
                             d.risk === 'Critical' ? 'bg-red-500/10 border-red-500/20 text-red-400' : 
                             d.risk === 'High' ? 'bg-ryvlace-pink/10 border-ryvlace-pink/20 text-ryvlace-pink' : 
                             'bg-ryvlace-gold/10 border-ryvlace-gold/20 text-ryvlace-gold'
                           }`}>{d.risk} RISK</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-white/20" />
                      <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Remediation Path</span>
                    </div>
                    <div className="space-y-2">
                      {analysis.recommendations.map((r: string, i: number) => (
                        <div key={i} className="flex gap-3 items-start">
                           <ChevronRight className="w-3 h-3 text-ryvlace-gold shrink-0 mt-0.5" />
                           <p className="text-xs text-slate-300 leading-relaxed">{r}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-2">
                    <div className="flex items-center gap-2">
                      <Database className="w-3 h-3 text-white/20" />
                      <span className="text-[8px] font-black text-white/30 uppercase tracking-widest">Topology Trace</span>
                    </div>
                    <p className="text-[10px] font-mono text-ryvlace-gold/60 italic leading-relaxed">
                      &quot;{analysis.diagram}&quot;
                    </p>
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
