"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { 
  FileText, 
  Sparkles, 
  ArrowLeft, 
  Download, 
  Copy, 
  Check, 
  Send,
  Loader2,
  Clock,
  ShieldAlert,
  Server,
  Activity
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function IncidentPostMortemPage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [report, setReport] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const [formData, setFormData] = useState({
    incidentTitle: "",
    severity: "CRITICAL",
    affectedSystems: "",
    startTime: "",
    endTime: "",
    summary: "",
    rootCause: ""
  });

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    
    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const mockReport = `
# Incident Post-mortem: ${formData.incidentTitle}
**Severity:** ${formData.severity}
**Status:** Resolved
**Date:** ${new Date().toLocaleDateString()}

## 1. Executive Summary
On ${formData.startTime}, a ${formData.severity.toLowerCase()} incident affected ${formData.affectedSystems}. The issue was fully resolved by ${formData.endTime}. This report details the root cause and corrective actions taken.

## 2. Impact
- **Systems Affected:** ${formData.affectedSystems}
- **Duration:** 45 minutes (estimated)
- **User Impact:** Approximately 15% of API requests resulted in 5xx errors.

## 3. Timeline
- **${formData.startTime}:** Incident detected via automated monitoring.
- **T+5 mins:** Engineering team acknowledged and began investigation.
- **T+15 mins:** Root cause identified as a database connection pool exhaustion.
- **T+30 mins:** Mitigation strategy (dynamic scaling) implemented.
- **${formData.endTime}:** Incident resolved; system stability restored.

## 4. Root Cause Analysis
${formData.rootCause || "The incident was triggered by an unexpected spike in traffic that saturated the primary database connection pool, leading to cascading failures in the Core API service."}

## 5. Corrective Actions
- Increase default connection pool size by 2x.
- Implement automated circuit breakers for database-heavy routes.
- Update monitoring alerts to trigger at 70% pool utilization.

## 6. Lessons Learned
${formData.summary || "Early detection worked as expected, but the manual intervention required for scaling delayed full resolution."}
    `;
    
    setReport(mockReport);
    setIsGenerating(false);
  };

  const handleCopy = () => {
    if (report) {
      navigator.clipboard.writeText(report);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <Link href="/ai" className="group flex items-center gap-2 text-white/40 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-bold uppercase tracking-widest">Back to Hub</span>
        </Link>
        <div className="flex items-center gap-2 text-ryvlace-pink">
          <ShieldAlert className="w-5 h-5" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em]">Intelligence Module // Post_Mortem_v2</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Form Section */}
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-black text-white uppercase tracking-tight text-glow-pink">Incident Post-mortem</h1>
            <p className="text-white/40 font-mono text-xs uppercase tracking-widest text-glow-white">Generate deep-analyze reports from incident data.</p>
          </div>

          <GlassCard className="p-8 border-ryvlace-pink/10 hover:border-ryvlace-pink/20">
            <form onSubmit={handleGenerate} className="space-y-6 font-mono">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest ml-1">Incident Title</label>
                <div className="relative">
                  <Activity className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                  <input 
                    required
                    value={formData.incidentTitle}
                    onChange={(e) => setFormData({...formData, incidentTitle: e.target.value})}
                    placeholder="e.g. DB Connection Exhaustion"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-ryvlace-pink/50 transition-all font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest ml-1">Severity</label>
                  <select 
                    value={formData.severity}
                    onChange={(e) => setFormData({...formData, severity: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-ryvlace-pink/50 transition-all font-medium appearance-none cursor-pointer"
                  >
                    <option value="CRITICAL" className="bg-ryvlace-navy">CRITICAL</option>
                    <option value="MAJOR" className="bg-ryvlace-navy">MAJOR</option>
                    <option value="MINOR" className="bg-ryvlace-navy">MINOR</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest ml-1">Affected Systems</label>
                  <div className="relative">
                    <Server className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                    <input 
                      required
                      value={formData.affectedSystems}
                      onChange={(e) => setFormData({...formData, affectedSystems: e.target.value})}
                      placeholder="e.g. Core API, Auth"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-ryvlace-pink/50 transition-all font-medium"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest ml-1">Start Time</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                    <input 
                      required
                      value={formData.startTime}
                      onChange={(e) => setFormData({...formData, startTime: e.target.value})}
                      placeholder="14:20 UTC"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-ryvlace-pink/50 transition-all font-medium"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest ml-1">End Time</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                    <input 
                      required
                      value={formData.endTime}
                      onChange={(e) => setFormData({...formData, endTime: e.target.value})}
                      placeholder="15:05 UTC"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-ryvlace-pink/50 transition-all font-medium"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest ml-1">Root Cause Analysis</label>
                <textarea 
                  required
                  value={formData.rootCause}
                  onChange={(e) => setFormData({...formData, rootCause: e.target.value})}
                  rows={4}
                  placeholder="Describe what caused the incident..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-ryvlace-pink/50 transition-all font-medium resize-none"
                />
              </div>

              <NeonButton 
                disabled={isGenerating}
                variant="pink" 
                className="w-full py-4 uppercase tracking-[0.2em] font-black group"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processing Log Data...
                  </>
                ) : (
                  <>
                    Generate Intelligence Report
                    <Sparkles className="ml-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
                  </>
                )}
              </NeonButton>
            </form>
          </GlassCard>
        </div>

        {/* Preview Section */}
        <div className="space-y-6 h-full flex flex-col">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-white uppercase tracking-tight italic">Report Preview</h2>
              <p className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">Real-time generation output</p>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  disabled={!report}
                  className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white/50 hover:text-white hover:bg-white/10 transition-all disabled:opacity-30 group"
                  title="Copy to Clipboard"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="h-6 w-px bg-white/10 mx-1" />

              <div className="flex items-center gap-2">
                <button
                  disabled={!report}
                  className="px-4 py-2.5 rounded-xl bg-ryvlace-pink/10 border border-ryvlace-pink/20 text-ryvlace-pink text-[10px] font-black uppercase tracking-widest hover:bg-ryvlace-pink/20 transition-all disabled:opacity-30 flex items-center gap-2 font-mono"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export
                </button>
              </div>
            </div>
          </div>

          <div className="flex-1 min-h-[600px] relative">
            <AnimatePresence mode="wait">
              {!report && !isGenerating && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 border border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center p-12 text-center bg-white/[0.01]"
                >
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6">
                    <FileText className="w-8 h-8 text-white/10" />
                  </div>
                  <h3 className="text-white/40 font-bold uppercase tracking-widest mb-2">Awaiting Parameters</h3>
                  <p className="text-white/20 text-sm max-w-xs font-medium font-mono uppercase">
                    Input incident details to initialize deep-dive post-mortem.
                  </p>
                </motion.div>
              )}

              {isGenerating && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-black/40 backdrop-blur-sm rounded-3xl z-20 flex flex-col items-center justify-center p-12 text-center border border-ryvlace-pink/20 shadow-[0_0_50px_rgba(236,72,153,0.1)]"
                >
                  <div className="relative mb-8">
                    <div className="w-20 h-20 rounded-full border-2 border-ryvlace-pink/20 border-t-ryvlace-pink animate-spin" />
                    <Sparkles className="absolute inset-0 m-auto w-8 h-8 text-ryvlace-pink animate-pulse" />
                  </div>
                  <div className="space-y-3 font-mono">
                    <h3 className="text-xl font-bold text-white uppercase tracking-widest">Generating Analysis</h3>
                    <div className="flex flex-col gap-1">
                      <p className="text-white/40 text-[10px] font-mono uppercase tracking-[0.3em] animate-pulse">Scanning Deployment Logs...</p>
                      <p className="text-white/40 text-[10px] font-mono uppercase tracking-[0.3em] animate-pulse delay-75">Correlating Errors...</p>
                      <p className="text-white/40 text-[10px] font-mono uppercase tracking-[0.3em] animate-pulse delay-150">Modeling Resolution Path...</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {report && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full glass-card rounded-3xl p-10 overflow-y-auto custom-scrollbar font-sans border-white/10"
                >
                  <div className="prose prose-invert max-w-none prose-headings:uppercase prose-headings:tracking-tighter prose-p:text-slate-300 prose-p:leading-relaxed prose-strong:text-white prose-li:text-slate-300">
                    <div className="whitespace-pre-wrap font-mono text-sm leading-relaxed">
                      {report}
                    </div>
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
