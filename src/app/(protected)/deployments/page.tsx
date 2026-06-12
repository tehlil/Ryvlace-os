"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { 
  Activity, 
  GitCommit, 
  Terminal, 
  RotateCcw, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Monitor,
  Search,
  Filter,
  ChevronRight,
  Layers,
  History,
  Cloud,
  Database,
  Cpu,
  Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useDeployments } from "@/hooks/use-intelligence";
import { DeploymentLogs } from "@/components/deployments/DeploymentLogs";
import { cn } from "@/lib/utils";

export default function DeploymentsPage() {
  const { data: deployments, isLoading } = useDeployments();
  const [selectedDeployment, setSelectedDeployment] = useState<any>(null);
  const [filter, setFilter] = useState("all");

  const filteredDeployments = deployments?.filter(dep => 
    filter === "all" || dep.environment.toLowerCase() === filter.toLowerCase()
  );

  const stats = {
    total: deployments?.length || 0,
    active: deployments?.filter(d => d.status === 'IN_PROGRESS').length || 0,
    failed: deployments?.filter(d => d.status === 'FAILED').length || 0,
    success: deployments?.filter(d => d.status === 'SUCCESS').length || 0,
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-4 text-white/40">
          <Loader2 className="w-8 h-8 animate-spin text-ryvlace-blue" />
          <p className="font-mono text-xs uppercase tracking-widest">Accessing Deployment Registry...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-[1600px] mx-auto pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-ryvlace-blue shadow-[0_0_8px_#3b82f6]" />
            <span className="text-[10px] font-bold text-ryvlace-blue uppercase tracking-[0.3em] font-mono">Registry Active</span>
          </div>
          <h1 className="text-4xl font-black text-white uppercase italic tracking-tighter flex items-center gap-4">
            <History className="w-8 h-8 text-white/20" />
            Deployment Timeline
          </h1>
          <p className="text-white/40 font-mono text-xs uppercase tracking-[0.2em] mt-2">
            Cross-environment CI/CD orchestration & lifecycle monitoring
          </p>
        </div>

        <div className="flex items-center gap-4">
           {[
             { label: "Active", value: stats.active, color: "text-ryvlace-blue" },
             { label: "Failed", value: stats.failed, color: "text-ryvlace-pink" },
             { label: "Uptime", value: "99.4%", color: "text-emerald-400" },
           ].map((s) => (
             <div key={s.label} className="bg-white/5 border border-white/5 rounded-2xl px-6 py-3 flex flex-col items-center min-w-[100px]">
               <span className="text-[9px] font-bold text-white/30 uppercase tracking-widest mb-1">{s.label}</span>
               <span className={cn("text-xl font-black tabular-nums", s.color)}>{s.value}</span>
             </div>
           ))}
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-2 bg-black/20 p-1 rounded-xl border border-white/5">
          {['all', 'production', 'staging', 'development'].map((env) => (
            <button
              key={env}
              onClick={() => setFilter(env)}
              className={cn(
                "px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all",
                filter === env 
                  ? "bg-white/10 text-white shadow-inner" 
                  : "text-white/30 hover:text-white/60 hover:bg-white/5"
              )}
            >
              {env}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/20 group-focus-within:text-ryvlace-blue transition-colors" />
            <input 
              type="text" 
              placeholder="Search deployments..." 
              className="bg-white/5 border border-white/5 rounded-xl py-2 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-ryvlace-blue/30 w-[240px] font-mono transition-all"
            />
          </div>
          <button className="h-9 w-9 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all">
            <Filter size={16} />
          </button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Timeline List */}
        <div className="lg:col-span-8 space-y-6">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-[20px] top-4 bottom-0 w-px bg-gradient-to-b from-ryvlace-blue/50 via-white/5 to-transparent" />
            
            <div className="space-y-6">
              {filteredDeployments?.map((dep, i) => (
                <motion.div
                  key={dep.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="relative pl-12"
                >
                  {/* Timeline Node */}
                  <div className={cn(
                    "absolute left-0 top-6 w-[40px] h-[40px] rounded-full border-4 border-[#020617] flex items-center justify-center z-10 shadow-lg",
                    dep.status === 'SUCCESS' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/20' :
                    dep.status === 'FAILED' ? 'bg-ryvlace-pink/20 text-ryvlace-pink border-ryvlace-pink/20' :
                    dep.status === 'IN_PROGRESS' ? 'bg-ryvlace-blue/20 text-ryvlace-blue border-ryvlace-blue/20 animate-pulse' :
                    'bg-white/5 text-white/40 border-white/5'
                  )}>
                    {dep.status === 'SUCCESS' && <CheckCircle2 size={16} />}
                    {dep.status === 'FAILED' && <AlertCircle size={16} />}
                    {dep.status === 'IN_PROGRESS' && <Activity size={16} />}
                  </div>

                  <GlassCard className="p-0 overflow-hidden hover:border-white/20 transition-all group border-white/5">
                    <div className="flex items-center p-6 gap-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                           <span className={cn(
                             "text-[9px] font-black uppercase tracking-[0.2em] px-2 py-0.5 rounded border",
                             dep.environment === 'production' ? 'text-ryvlace-gold border-ryvlace-gold/20 bg-ryvlace-gold/5' :
                             dep.environment === 'staging' ? 'text-ryvlace-purple border-ryvlace-purple/20 bg-ryvlace-purple/5' :
                             'text-ryvlace-blue border-ryvlace-blue/20 bg-ryvlace-blue/5'
                           )}>
                             {dep.environment}
                           </span>
                           <span className="text-white/20 font-mono text-[10px]">
                             {new Date(dep.createdAt).toLocaleString()}
                           </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-lg font-bold text-white tracking-tight uppercase group-hover:text-ryvlace-blue transition-colors">
                              {dep.projectName}
                            </h3>
                            <div className="flex items-center gap-4 mt-1 text-[11px] font-mono text-white/40">
                              <span className="flex items-center gap-1.5"><Layers size={12} /> {dep.version}</span>
                              <span className="flex items-center gap-1.5"><Monitor size={12} /> {dep.triggeredBy}</span>
                              <span className="flex items-center gap-1.5"><Clock size={12} /> {dep.duration}s</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                         <div className="flex flex-col items-end gap-1">
                           <div className={cn(
                             "px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border",
                             dep.status === 'SUCCESS' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                             dep.status === 'FAILED' ? 'bg-ryvlace-pink/10 border-ryvlace-pink/20 text-ryvlace-pink' :
                             'bg-ryvlace-blue/10 border-ryvlace-blue/20 text-ryvlace-blue'
                           )}>
                             {dep.status}
                           </div>
                         </div>
                         <div className="h-10 w-px bg-white/10 mx-2" />
                         <div className="flex gap-2">
                            {dep.status === 'FAILED' && (
                              <button className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-ryvlace-pink hover:bg-ryvlace-pink/10 transition-all shadow-sm" title="Initiate Rollback">
                                <RotateCcw size={16} />
                              </button>
                            )}
                            <button 
                              onClick={() => setSelectedDeployment(dep)}
                              className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"
                            >
                              <Terminal size={16} />
                            </button>
                         </div>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="lg:col-span-4 space-y-6">
           <GlassCard className="p-6 border-white/5">
              <h3 className="text-xs font-black text-white uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                 <Cloud className="text-ryvlace-blue w-4 h-4" /> Cluster Status
              </h3>
              <div className="space-y-6">
                {[
                  { name: "AWS us-east-1", health: 98, status: "Healthy" },
                  { name: "AWS eu-west-1", health: 100, status: "Healthy" },
                  { name: "GCP asia-east1", health: 76, status: "Degraded" },
                  { name: "Vercel Edge", health: 92, status: "Healthy" },
                ].map((node) => (
                  <div key={node.name} className="space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest">
                       <span className="text-white/60">{node.name}</span>
                       <span className={cn(node.health > 80 ? "text-emerald-400" : "text-ryvlace-gold")}>{node.status}</span>
                    </div>
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                       <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${node.health}%` }}
                          className={cn("h-full", node.health > 80 ? "bg-emerald-400" : "bg-ryvlace-gold")} 
                       />
                    </div>
                  </div>
                ))}
              </div>
           </GlassCard>

           <GlassCard className="p-6 border-white/5 bg-gradient-to-br from-ryvlace-blue/5 to-transparent">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xs font-black text-white uppercase tracking-[0.2em] flex items-center gap-2">
                   <Activity className="text-ryvlace-pink w-4 h-4" /> Real-time Node Activity
                </h3>
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              
              <div className="space-y-4">
                 {[
                   { project: "Core API", action: "Container Scaling", time: "Just now" },
                   { project: "Auth Service", action: "Cache Purge", time: "2m ago" },
                   { project: "Data Pipeline", action: "Auto-healing", time: "5m ago" },
                 ].map((act, i) => (
                   <div key={i} className="flex gap-4 items-start group">
                      <div className="w-1 h-10 rounded-full bg-white/5 group-hover:bg-ryvlace-blue/30 transition-colors" />
                      <div className="flex-1">
                        <p className="text-xs font-bold text-white/80">{act.project}</p>
                        <p className="text-[10px] text-white/40 font-mono">{act.action}</p>
                      </div>
                      <span className="text-[9px] text-white/20 font-mono mt-1">{act.time}</span>
                   </div>
                 ))}
              </div>
           </GlassCard>

           <div className="p-6 rounded-3xl bg-ryvlace-blue/10 border border-ryvlace-blue/20 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-xl bg-ryvlace-blue/20 flex items-center justify-center text-ryvlace-blue">
                    <Cpu size={20} />
                 </div>
                 <div>
                    <h4 className="text-sm font-bold text-white">AI Deployment Shield</h4>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest font-mono">Active Monitoring</p>
                 </div>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed italic font-mono">
                &quot;AI is currently screening all production payloads for anomaly detection and regression patterns. 0 risks detected in the current queue.&quot;
              </p>
           </div>
        </div>
      </div>

      {/* Logs Modal */}
      {selectedDeployment && (
        <DeploymentLogs 
          isOpen={!!selectedDeployment} 
          onClose={() => setSelectedDeployment(null)}
          projectName={selectedDeployment.projectName}
          version={selectedDeployment.version}
          logs={selectedDeployment.logs}
        />
      )}
    </div>
  );
}
