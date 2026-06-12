"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { 
  ShieldCheck, 
  Sparkles, 
  ArrowLeft, 
  Copy, 
  Check, 
  Loader2, 
  MessageSquare,
  ShieldAlert,
  Zap,
  Lock,
  Search,
  Terminal,
  FileCode
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function SecurityAdvisorPage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [advisory, setAdvisory] = useState<any>(null);
  const [copied, setCopied] = useState(false);
  const [severity, setSeverity] = useState("High");

  const [formData, setFormData] = useState({
    vulnerability: "",
    impactedComponent: "",
    cveId: "",
  });

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    
    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setAdvisory({
      title: `SECURITY ADVISORY: ${formData.vulnerability || "SQL Injection in Auth Module"}`,
      cve: formData.cveId || "CVE-2026-X892",
      severity: severity,
      body: `
### Overview
A ${severity.toLowerCase()} severity vulnerability has been identified in ${formData.impactedComponent || "the internal session manager"}. This flaw allows for potential ${formData.vulnerability || "unauthorized data access"} through a specialized attack vector.

### Impacted Systems
- Production API (v2.4.0 - v2.8.2)
- Staging Environment
- Legacy Auth Proxy

### Technical Details
The vulnerability originates from insufficient input sanitization in the ${formData.impactedComponent} layer. An attacker could leverage this to bypass authentication middleware and gain persistent administrative access.

### Recommended Action (Patch)
Apply the following security patch immediately:

\`\`\`typescript
// Auth middleware fix
export const validateSession = (token: string) => {
  if (!isValidUUID(token)) {
    throw new SecurityError("Invalid session token format");
  }
  return sessionStore.get(token.replace(/['";]/g, ""));
};
\`\`\`

### Status
- **Detection:** Automated
- **Mitigation:** Available
- **Risk Score:** 8.4/10
      `
    });
    setIsGenerating(false);
  };

  const handleCopy = () => {
    if (advisory) {
      navigator.clipboard.writeText(advisory.body);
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
        <div className="flex items-center gap-2 text-ryvlace-pink">
          <ShieldCheck className="w-5 h-5" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em]">Intelligence Module // Security_Advisor_v1</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-black text-white uppercase tracking-tight text-glow-pink">Security Advisor</h1>
            <p className="text-white/40 font-mono text-xs uppercase tracking-widest">Build vulnerability advisories and patches in real-time.</p>
          </div>

          <GlassCard className="p-8 border-ryvlace-pink/10 hover:border-ryvlace-pink/20 transition-all">
            <form onSubmit={handleGenerate} className="space-y-6 font-mono">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest ml-1">Vulnerability Description</label>
                <div className="relative">
                  <ShieldAlert className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                  <input 
                    required
                    value={formData.vulnerability}
                    onChange={(e) => setFormData({...formData, vulnerability: e.target.value})}
                    placeholder="e.g. Broken Access Control"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-ryvlace-pink/50 transition-all font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest ml-1">Impacted Component</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                    <input 
                      required
                      value={formData.impactedComponent}
                      onChange={(e) => setFormData({...formData, impactedComponent: e.target.value})}
                      placeholder="e.g. OAuth Flow"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-ryvlace-pink/50 transition-all font-medium"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest ml-1">CVE / Internal ID</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                    <input 
                      value={formData.cveId}
                      onChange={(e) => setFormData({...formData, cveId: e.target.value})}
                      placeholder="e.g. CVE-2026-102"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-ryvlace-pink/50 transition-all font-medium"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest ml-1">Assessed Severity</label>
                <div className="flex gap-2">
                  {["Low", "Medium", "High", "Critical"].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSeverity(s)}
                      className={`flex-1 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest border transition-all ${
                        severity === s 
                        ? 'bg-ryvlace-pink/20 border-ryvlace-pink text-ryvlace-pink' 
                        : 'bg-white/5 border-white/10 text-white/30 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <NeonButton
                disabled={isGenerating}
                variant="pink"
                className="w-full py-4 uppercase tracking-[0.2em] font-black group"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Threat Modeling...
                  </>
                ) : (
                  <>
                    Generate Advisory
                    <Zap className="ml-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
                  </>
                )}
              </NeonButton>
            </form>
          </GlassCard>
        </div>

        <div className="space-y-6 h-full flex flex-col text-glow-pink">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-white uppercase tracking-tight italic text-glow-white">Security Intelligence</h2>
              <p className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">Zero-day mitigation active</p>
            </div>
            <button
              onClick={handleCopy}
              disabled={!advisory}
              className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-white/50 hover:text-white hover:bg-white/10 transition-all disabled:opacity-30"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          <div className="flex-1 min-h-[500px] relative">
            <AnimatePresence mode="wait">
              {!advisory && !isGenerating && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 border border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center p-12 text-center"
                >
                  <ShieldCheck className="w-12 h-12 text-white/5 mb-6" />
                  <h3 className="text-white/40 font-bold uppercase tracking-widest mb-2">Awaiting Parameters</h3>
                  <p className="text-white/20 text-sm max-w-xs font-medium font-mono uppercase">
                    Provide vulnerability details to generate a professional security advisory and patch recommendations.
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
                    <ShieldAlert className="absolute inset-0 m-auto w-8 h-8 text-ryvlace-pink animate-pulse" />
                  </div>
                  <div className="space-y-3 font-mono">
                    <h3 className="text-xl font-bold text-white uppercase tracking-widest text-glow-pink">Analyzing Threat</h3>
                    <div className="flex flex-col gap-1">
                      <p className="text-white/40 text-[10px] font-mono uppercase tracking-[0.3em] animate-pulse">Decompiling Logic...</p>
                      <p className="text-white/40 text-[10px] font-mono uppercase tracking-[0.3em] animate-pulse delay-75">Identifying Attack Vectors...</p>
                      <p className="text-white/40 text-[10px] font-mono uppercase tracking-[0.3em] animate-pulse delay-150">Synthesizing Remediation...</p>
                    </div>
                  </div>
                </motion.div>
              )}
              {advisory && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full glass-card rounded-3xl p-10 overflow-y-auto custom-scrollbar border-white/10 space-y-6"
                >
                  <div className="space-y-2 border-b border-white/5 pb-6">
                    <div className="flex items-center justify-between">
                       <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Advisory // {advisory.cve}</span>
                       <span className="px-2 py-0.5 rounded bg-ryvlace-pink/10 border border-ryvlace-pink/20 text-[8px] font-black text-ryvlace-pink uppercase tracking-widest">{advisory.severity} Severity</span>
                    </div>
                    <p className="text-sm text-white font-bold uppercase italic tracking-tight">{advisory.title}</p>
                  </div>
                  <div className="whitespace-pre-wrap font-mono text-xs text-slate-300 leading-relaxed pt-2 prose prose-invert max-w-none">
                    {advisory.body}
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
