"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { 
  Database, 
  Search, 
  Globe as Github, 
  MessageSquare as Slack, 
  MessageSquare, 
  Cpu, 
  Layers, 
  Activity, 
  CheckCircle2, 
  AlertCircle,
  ExternalLink,
  RefreshCcw,
  Plus,
  Shield as Gitlab,
  Globe,
  Terminal,
  Zap
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const integrationsData = [
  {
    id: "int_01",
    name: "GitHub",
    description: "Source control and pull request tracking for all engineering projects.",
    status: "connected",
    lastSync: "3 mins ago",
    health: 100,
    category: "Development",
    icon: Github,
    color: "white"
  },
  {
    id: "int_02",
    name: "Slack",
    description: "Real-time incident alerting and team collaboration notifications.",
    status: "connected",
    lastSync: "12 mins ago",
    health: 100,
    category: "Communication",
    icon: MessageSquare,
    color: "blue"
  },
  {
    id: "int_03",
    name: "Jira",
    description: "Ticket tracking and sprint velocity intelligence synchronization.",
    status: "warning",
    lastSync: "2 hours ago",
    health: 84,
    category: "Management",
    icon: Layers,
    color: "blue"
  },
  {
    id: "int_04",
    name: "Vercel",
    description: "Edge deployment monitoring and frontend performance metrics.",
    status: "connected",
    lastSync: "5 mins ago",
    health: 98,
    category: "Deployment",
    icon: Activity,
    color: "white"
  },
  {
    id: "int_05",
    name: "Linear",
    description: "Issue tracking and project roadmap alignment intelligence.",
    status: "disconnected",
    lastSync: "Never",
    health: 0,
    category: "Management",
    icon: Layers,
    color: "purple"
  },
  {
    id: "int_06",
    name: "Shopify",
    description: "Commercial data correlation for business impact analysis.",
    status: "connected",
    lastSync: "1 hour ago",
    health: 100,
    category: "Business",
    icon: Database,
    color: "green"
  },
  {
    id: "int_07",
    name: "GitLab",
    description: "Alternative source control and CI/CD pipeline intelligence.",
    status: "disconnected",
    lastSync: "Never",
    health: 0,
    category: "Development",
    icon: Gitlab,
    color: "orange"
  }
];

export default function IntegrationsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState(0);

  const filtered = integrationsData.filter(i => 
    i.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    i.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSyncAll = () => {
    setIsSyncing(true);
    setSyncProgress(0);
  };

  useEffect(() => {
    if (isSyncing) {
      const interval = setInterval(() => {
        setSyncProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setIsSyncing(false), 1000);
            return 100;
          }
          return prev + 5;
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [isSyncing]);

  return (
    <div className="space-y-8 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white uppercase italic tracking-tight flex items-center gap-3">
            <Database className="text-ryvlace-blue" />
            Intelligence Hub
          </h1>
          <p className="text-white/40 font-mono text-xs uppercase tracking-widest mt-1">Connect your engineering stack for deep multi-source analysis</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-ryvlace-blue transition-colors" />
            <input
              type="text"
              placeholder="Search integrations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white/5 border border-white/5 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder:text-white/20 focus:outline-none focus:border-ryvlace-blue/30 focus:bg-white/10 transition-all font-mono min-w-[250px]"
            />
          </div>
          <button 
            onClick={handleSyncAll}
            disabled={isSyncing}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 text-[10px] font-black uppercase tracking-widest transition-all ${
              isSyncing ? 'bg-ryvlace-blue text-white' : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
            }`}
          >
            <RefreshCcw size={14} className={isSyncing ? "animate-spin" : ""} />
            {isSyncing ? `Syncing ${syncProgress}%` : "Sync All"}
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-ryvlace-blue text-white text-[10px] font-black uppercase tracking-widest hover:bg-ryvlace-blue/80 transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)]">
            <Plus size={14} />
            Add New
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isSyncing && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-4 rounded-2xl bg-ryvlace-blue/10 border border-ryvlace-blue/20 flex items-center gap-4 mb-6">
              <div className="w-10 h-10 rounded-xl bg-ryvlace-blue/20 flex items-center justify-center text-ryvlace-blue">
                <Zap size={20} className="animate-pulse" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black text-white uppercase tracking-widest">Global Intelligence Sync in Progress</span>
                  <span className="text-[10px] font-mono text-ryvlace-blue">{syncProgress}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-ryvlace-blue"
                    initial={{ width: 0 }}
                    animate={{ width: `${syncProgress}%` }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((int, idx) => (
          <motion.div
            key={int.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
          >
            <GlassCard className="p-0 overflow-hidden h-full flex flex-col group hover:border-white/20 transition-all duration-300">
               <div className="p-8 space-y-6 flex-1">
                  <div className="flex items-start justify-between">
                     <div className={`w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                        <int.icon size={28} />
                     </div>
                     <div className="flex flex-col items-end gap-2">
                        <div className={`px-2 py-1 rounded text-[8px] font-black uppercase tracking-widest border ${
                           int.status === 'connected' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                           int.status === 'warning' ? 'bg-ryvlace-gold/10 border-ryvlace-gold/20 text-ryvlace-gold' :
                           'bg-white/5 border-white/10 text-white/30'
                        }`}>
                           {int.status}
                        </div>
                        {int.status === 'connected' && (
                           <div className="flex items-center gap-1.5 text-[9px] font-mono text-white/20">
                              <RefreshCcw size={10} className={isSyncing ? "animate-spin" : "animate-spin-slow"} />
                              Synced {int.lastSync}
                           </div>
                        )}
                     </div>
                  </div>
                  
                  <div className="space-y-2">
                     <h3 className="text-xl font-bold text-white tracking-tight">{int.name}</h3>
                     <p className="text-xs text-slate-400 leading-relaxed">
                        {int.description}
                     </p>
                  </div>

                  <div className="pt-4 space-y-3">
                     <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-widest text-white/30">
                        <span>API Health</span>
                        <span className={int.health > 90 ? "text-emerald-400" : int.health > 0 ? "text-ryvlace-gold" : "text-white/20"}>
                          {int.health}%
                        </span>
                     </div>
                     <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${int.health}%` }}
                          className={`h-full bg-gradient-to-r from-ryvlace-blue to-emerald-400 transition-all duration-1000`} 
                        />
                     </div>
                  </div>
               </div>

               <div className="px-8 py-4 bg-white/2 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">{int.category}</span>
                  <div className="flex items-center gap-4">
                     {int.status === 'connected' || int.status === 'warning' ? (
                        <button className="text-[10px] font-black uppercase tracking-widest text-ryvlace-blue hover:text-white transition-colors flex items-center gap-2">
                           Settings
                           <ExternalLink size={12} />
                        </button>
                     ) : (
                        <button className="px-4 py-1.5 rounded-lg bg-ryvlace-blue text-white text-[9px] font-black uppercase tracking-widest hover:bg-ryvlace-blue/80 transition-all">
                           Connect
                        </button>
                     )}
                  </div>
               </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Active Connections", value: "05", icon: CheckCircle2, color: "text-emerald-400" },
          { label: "Data Points/Min", value: "1.2k", icon: Activity, color: "text-ryvlace-blue" },
          { label: "Sync Latency", value: "450ms", icon: Globe, color: "text-ryvlace-gold" },
          { label: "Intelligence Depth", value: "High", icon: Terminal, color: "text-ryvlace-pink" },
        ].map((stat, i) => (
          <GlassCard key={i} className="p-6 border-white/5">
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center ${stat.color}`}>
                <stat.icon size={20} />
              </div>
              <div>
                <p className="text-[10px] font-black text-white/20 uppercase tracking-widest">{stat.label}</p>
                <p className="text-xl font-black text-white italic">{stat.value}</p>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
