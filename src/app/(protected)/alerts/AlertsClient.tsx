"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { 
  Bell, 
  AlertTriangle, 
  Activity, 
  ShieldAlert, 
  CheckCircle2, 
  Search, 
  Filter,
  ArrowRight,
  User,
  Clock,
  Zap,
  Info
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { AlertData, AlertSeverity } from "@/lib/intelligence/types";

// Simple time formatter replacement for date-fns
const formatDistanceToNow = (date: Date) => {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) return `${diffInSeconds}s`;
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes}m`;
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}h`;
  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays}d`;
};

interface AlertsClientProps {
  initialAlerts: AlertData[];
}

export function AlertsClient({ initialAlerts }: AlertsClientProps) {
  const [filter, setFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredAlerts = initialAlerts.filter(alert => {
    const matchesFilter = filter === "all" || alert.severity.toLowerCase() === filter.toLowerCase();
    const matchesSearch = alert.message.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         alert.projectName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         alert.aiClassification.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getSeverityColor = (severity: AlertSeverity) => {
    switch (severity) {
      case 'CRITICAL': return 'text-ryvlace-pink';
      case 'HIGH': return 'text-ryvlace-gold';
      case 'MEDIUM': return 'text-ryvlace-blue';
      case 'LOW': return 'text-white/40';
      default: return 'text-white/40';
    }
  };

  const getSeverityBg = (severity: AlertSeverity) => {
    switch (severity) {
      case 'CRITICAL': return 'bg-ryvlace-pink';
      case 'HIGH': return 'bg-ryvlace-gold';
      case 'MEDIUM': return 'bg-ryvlace-blue';
      case 'LOW': return 'bg-white/20';
      default: return 'bg-white/20';
    }
  };

  const getSeverityIconBg = (severity: AlertSeverity) => {
    switch (severity) {
      case 'CRITICAL': return 'bg-ryvlace-pink/10 text-ryvlace-pink';
      case 'HIGH': return 'bg-ryvlace-gold/10 text-ryvlace-gold';
      case 'MEDIUM': return 'bg-ryvlace-blue/10 text-ryvlace-blue';
      case 'LOW': return 'bg-white/5 text-white/40';
      default: return 'bg-white/5 text-white/40';
    }
  };

  return (
    <div className="space-y-8 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white uppercase italic tracking-tight flex items-center gap-3">
            <Bell className="text-ryvlace-pink" />
            Incident Response
          </h1>
          <p className="text-white/40 font-mono text-xs uppercase tracking-widest mt-1">Real-time alert monitoring and AI-driven risk classification</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-ryvlace-blue transition-colors" />
            <input
              type="text"
              placeholder="Search incidents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white/5 border border-white/5 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder:text-white/20 focus:outline-none focus:border-ryvlace-blue/30 focus:bg-white/10 transition-all font-mono min-w-[250px]"
            />
          </div>
          <div className="flex bg-white/5 border border-white/5 rounded-xl p-1">
             {["all", "critical", "high", "medium"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${
                    filter === f ? "bg-white/10 text-white shadow-lg" : "text-white/30 hover:text-white/60"
                  }`}
                >
                  {f}
                </button>
             ))}
          </div>
          <button className="p-2.5 rounded-xl glass border border-white/5 text-white/40 hover:text-white transition-all">
            <Filter size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
           {filteredAlerts.length > 0 ? (
             filteredAlerts.map((alert, i) => (
               <motion.div
                 key={alert.id}
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: i * 0.05 }}
               >
                 <GlassCard className={`p-0 overflow-hidden group border transition-all ${
                   alert.severity === 'CRITICAL' ? 'border-ryvlace-pink/20' : 'border-white/5'
                 }`}>
                    <div className="flex">
                      <div className={`w-1.5 ${getSeverityBg(alert.severity)} shadow-[0_0_15px_rgba(236,72,153,0.5)]`} />
                      
                      <div className="flex-1 p-6 flex items-start gap-6">
                         <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${getSeverityIconBg(alert.severity)}`}>
                            {alert.severity === 'CRITICAL' && <ShieldAlert size={24} />}
                            {alert.severity === 'HIGH' && <AlertTriangle size={24} />}
                            {alert.severity === 'MEDIUM' && <Info size={24} />}
                            {alert.severity === 'LOW' && <CheckCircle2 size={24} />}
                         </div>

                         <div className="flex-1 space-y-1">
                            <div className="flex items-center justify-between">
                               <div className="flex items-center gap-3">
                                  <span className={`text-[10px] font-black uppercase tracking-widest ${getSeverityColor(alert.severity)}`}>{alert.severity}</span>
                                  <span className="text-white/20">•</span>
                                  <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{alert.projectName}</span>
                               </div>
                               <span className="text-[10px] font-mono text-white/20">{formatDistanceToNow(new Date(alert.createdAt))} ago</span>
                            </div>
                            <h3 className="text-lg font-bold text-white uppercase tracking-tight">{alert.message}</h3>
                            <p className="text-sm text-slate-400 leading-relaxed max-w-xl">Impact: {alert.impact}</p>
                            
                            <div className="pt-4 flex items-center gap-6">
                               <div className="flex items-center gap-2">
                                  <User size={12} className="text-white/20" />
                                  <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">AUTO-ASSIGNED</span>
                               </div>
                               <div className="flex items-center gap-2">
                                  <Zap size={12} className="text-ryvlace-blue" />
                                  <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">AI: {alert.aiClassification}</span>
                               </div>
                               <div className="flex items-center gap-2">
                                  <Activity size={12} className="text-white/20" />
                                  <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Status: {alert.status}</span>
                               </div>
                            </div>
                         </div>

                         <button className="self-center p-3 rounded-xl bg-white/5 border border-white/10 text-white/30 hover:text-white hover:bg-white/10 transition-all group/btn">
                            <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                         </button>
                      </div>
                    </div>
                 </GlassCard>
               </motion.div>
             ))
           ) : (
             <div className="flex flex-col items-center justify-center p-20 glass rounded-3xl border border-white/5">
                <CheckCircle2 size={48} className="text-emerald-500/20 mb-4" />
                <h3 className="text-xl font-bold text-white uppercase italic">All Systems Operational</h3>
                <p className="text-sm text-white/40 font-mono mt-2 uppercase tracking-widest">No active incidents matching your filters</p>
             </div>
           )}
        </div>

        <div className="space-y-6">
           <GlassCard className="p-6">
              <h3 className="text-xs font-black text-white uppercase tracking-widest mb-6">System Health Score</h3>
              <div className="relative h-48 flex items-center justify-center">
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-40 h-40 rounded-full border-4 border-white/5 border-t-ryvlace-pink animate-spin-slow" />
                 </div>
                 <div className="flex flex-col items-center">
                    <span className="text-5xl font-black text-white italic">84</span>
                    <span className="text-[10px] font-bold text-ryvlace-pink uppercase tracking-widest mt-1">Warning State</span>
                 </div>
              </div>
              <div className="mt-8 space-y-3">
                 <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Active Incidents</span>
                    <span className="text-sm font-bold text-white">{initialAlerts.filter(a => a.status === 'OPEN').length.toString().padStart(2, '0')}</span>
                 </div>
                 <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Avg Resolution Time</span>
                    <span className="text-sm font-bold text-white">24m</span>
                 </div>
              </div>
           </GlassCard>

           <GlassCard className="p-6 bg-gradient-to-br from-ryvlace-pink/5 to-transparent">
              <h3 className="text-xs font-black text-white uppercase tracking-widest mb-4">AI Risk Analysis</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                 Autonomous intelligence has identified a pattern of connection timeouts that correlates with a recent database migration in <span className="text-white font-bold">Project Quantum</span>.
              </p>
              <div className="space-y-2">
                 <button className="w-full py-3 rounded-xl bg-ryvlace-pink/10 border border-ryvlace-pink/20 text-[10px] font-black uppercase tracking-widest text-ryvlace-pink hover:bg-ryvlace-pink/20 transition-all">
                    Initiate Auto-Scaling
                 </button>
                 <button className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-all">
                    View Impact Analysis
                 </button>
              </div>
           </GlassCard>
        </div>
      </div>
    </div>
  );
}
