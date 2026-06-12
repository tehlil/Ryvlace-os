"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Legend, ComposedChart
} from "recharts";
import { 
  BarChart3, 
  TrendingUp, 
  Activity, 
  Calendar, 
  Filter, 
  Download,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  ShieldCheck,
  Clock,
  ChevronDown,
  RefreshCcw,
  ArrowRight,
  Loader2
} from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { useAnalytics } from "@/hooks/use-intelligence";

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("Last 30 Days");
  const { data, isLoading, refresh } = useAnalytics();

  const handleSync = () => {
    refresh();
  };

  if (isLoading || !data) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-4 text-white/40">
          <Loader2 className="w-8 h-8 animate-spin text-ryvlace-blue" />
          <p className="font-mono text-xs uppercase tracking-widest">Accessing Intelligence Matrix...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-[1600px] mx-auto pb-12">
      {/* Header & Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-ryvlace-blue">
            <Activity className="w-4 h-4" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Intelligence // Analytics</span>
          </div>
          <h1 className="text-4xl font-black text-white uppercase italic tracking-tight">
            Engineering Insights
          </h1>
          <p className="text-white/40 font-mono text-xs uppercase tracking-widest">Multi-dimensional operational performance matrix</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex bg-white/5 border border-white/5 rounded-xl p-1">
             {["24h", "7d", "30d", "90d"].map((f) => (
                <button
                  key={f}
                  onClick={() => setTimeRange(f === "24h" ? "Last 24 Hours" : f === "7d" ? "Last 7 Days" : f === "30d" ? "Last 30 Days" : "Last 90 Days")}
                  className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                    timeRange.includes(f) ? "bg-ryvlace-blue text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]" : "text-white/30 hover:text-white/60"
                  }`}
                >
                  {f}
                </button>
             ))}
          </div>

          <button 
            onClick={handleSync}
            className="p-3 rounded-xl glass border border-white/5 text-white/40 hover:text-white transition-all group"
          >
            <RefreshCcw size={18} className={isLoading ? "animate-spin text-ryvlace-blue" : "group-hover:rotate-180 transition-transform duration-500"} />
          </button>
          
          <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
            <Download size={14} className="text-ryvlace-blue" />
            Export Intel
          </button>
        </div>
      </div>

      {/* High Level Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Throughput (Avg)", value: data.kpis.avgThroughput, trend: data.kpis.throughputTrend, color: "text-emerald-400", icon: Zap, bg: "from-emerald-500/10" },
          { label: "P95 Latency", value: data.kpis.p95Latency, trend: data.kpis.latencyTrend, color: "text-emerald-400", icon: Clock, bg: "from-ryvlace-blue/10" },
          { label: "MTTR (Avg)", value: data.kpis.avgMTTR, trend: data.kpis.mttrTrend, color: "text-ryvlace-pink", icon: Activity, bg: "from-ryvlace-pink/10" },
          { label: "System Uptime", value: data.kpis.uptime, trend: data.kpis.uptimeTrend, color: "text-ryvlace-blue", icon: ShieldCheck, bg: "from-ryvlace-purple/10" },
        ].map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <GlassCard className="p-6 relative overflow-hidden group hover:border-white/20 transition-all duration-500">
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${m.bg} to-transparent blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 group-hover:scale-110 transition-all duration-500">
                 <m.icon size={48} />
              </div>
              <div className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] relative z-10">{m.label}</div>
              <div className="flex items-end justify-between mt-4 relative z-10">
                <div className="text-3xl font-black text-white tracking-tighter">{m.value}</div>
                <div className={`flex items-center gap-1 text-[10px] font-bold ${m.color} bg-white/5 px-2 py-1 rounded-lg border border-white/5 shadow-inner`}>
                  {m.trend.startsWith('+') ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                  {m.trend}
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2 p-8 min-h-[450px] flex flex-col border border-white/5">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-white uppercase tracking-tight">Performance Velocity</h3>
              <p className="text-[10px] text-white/40 font-mono tracking-widest uppercase mt-1">Real-time Throughput (req/s) vs Latency (ms)</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-ryvlace-blue shadow-[0_0_8px_#3b82f6]" />
                <span className="text-[10px] font-black text-white/60 uppercase tracking-widest">Throughput</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-ryvlace-purple shadow-[0_0_8px_#7c3aed]" />
                <span className="text-[10px] font-black text-white/60 uppercase tracking-widest">Latency</span>
              </div>
            </div>
          </div>
          
          <div className="flex-1 w-full min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.performanceVelocity}>
                <defs>
                  <linearGradient id="colorThroughput" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#7c3aed" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="rgba(255,255,255,0.2)" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                  dy={10}
                />
                <YAxis 
                  stroke="rgba(255,255,255,0.2)" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: "rgba(2, 6, 23, 0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", backdropFilter: "blur(12px)", boxShadow: "0 10px 30px rgba(0,0,0,0.5)" }}
                  itemStyle={{ fontSize: "12px", fontWeight: "bold" }}
                  cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 2 }}
                />
                <Area 
                  type="monotone" 
                  dataKey="throughput" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorThroughput)" 
                  animationDuration={2000}
                />
                <Area 
                  type="monotone" 
                  dataKey="latency" 
                  stroke="#7c3aed" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorLatency)" 
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-8 flex flex-col border border-white/5">
          <div className="mb-8">
            <h3 className="text-lg font-bold text-white uppercase tracking-tight">Incident Severity</h3>
            <p className="text-[10px] text-white/40 font-mono tracking-widest uppercase mt-1">Weekly incident cluster distribution</p>
          </div>
          
          <div className="flex-1 w-full min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.incidentSeverity}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="rgba(255,255,255,0.2)" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                  dy={10}
                />
                <YAxis 
                  stroke="rgba(255,255,255,0.2)" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: "rgba(2, 6, 23, 0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", backdropFilter: "blur(12px)" }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: "10px", textTransform: "uppercase", fontWeight: "black", paddingTop: "30px", letterSpacing: "0.1em" }} />
                <Bar dataKey="critical" stackId="a" fill="#ec4899" radius={[0, 0, 0, 0]} />
                <Bar dataKey="major" stackId="a" fill="#f59e0b" radius={[0, 0, 0, 0]} />
                <Bar dataKey="minor" stackId="a" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Comparative Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard className="p-8 border border-white/5">
           <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-lg font-bold text-white uppercase tracking-tight">Comparative Efficiency</h3>
                <p className="text-[10px] text-white/40 font-mono tracking-widest uppercase mt-1">Current Period vs Previous Period Performance</p>
              </div>
              <div className="flex items-center gap-4">
                 <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-ryvlace-blue shadow-[0_0_8px_#3b82f6]" />
                    <span className="text-[10px] font-black text-white/60 uppercase tracking-widest">Current</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                    <span className="text-[10px] font-black text-white/60 uppercase tracking-widest">Previous</span>
                 </div>
              </div>
           </div>

           <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.comparativeEfficiency}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" fontSize={10} tickLine={false} axisLine={false} dy={10} />
                  <YAxis stroke="rgba(255,255,255,0.2)" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "rgba(2, 6, 23, 0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px" }}
                  />
                  <Line type="monotone" dataKey="current" stroke="#3b82f6" strokeWidth={4} dot={{ r: 4, fill: "#3b82f6", strokeWidth: 2, stroke: "#020617" }} activeDot={{ r: 6, fill: "#3b82f6", stroke: "#fff" }} />
                  <Line type="monotone" dataKey="previous" stroke="rgba(255,255,255,0.1)" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                </LineChart>
              </ResponsiveContainer>
           </div>
        </GlassCard>

        <GlassCard className="p-8 border border-white/5">
           <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-lg font-bold text-white uppercase tracking-tight">Business Impact Correlation</h3>
                <p className="text-[10px] text-white/40 font-mono tracking-widest uppercase mt-1">Deployment velocity vs Weekly Revenue</p>
              </div>
              <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-black text-emerald-400 uppercase tracking-[0.2em]">
                Strong Correlation Detected (0.92)
              </div>
           </div>
           
           <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={data.revenueCorrelation}>
                  <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" fontSize={10} tickLine={false} axisLine={false} dy={10} />
                  <YAxis yAxisId="left" stroke="rgba(255,255,255,0.2)" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis yAxisId="right" orientation="right" stroke="rgba(255,255,255,0.2)" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip 
                     contentStyle={{ backgroundColor: "rgba(2, 6, 23, 0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px" }}
                  />
                  <Bar yAxisId="left" dataKey="deployments" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={30} opacity={0.6} />
                  <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={4} dot={{ r: 4, fill: "#10b981", strokeWidth: 2, stroke: "#020617" }} />
                </ComposedChart>
              </ResponsiveContainer>
           </div>
        </GlassCard>
      </div>

      {/* Strategic Intelligence Footer */}
      <GlassCard className="p-8 bg-gradient-to-r from-ryvlace-blue/5 to-transparent border border-white/5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
           <div className="flex items-center gap-6 text-center md:text-left">
              <div className="w-16 h-16 rounded-2xl bg-ryvlace-blue/10 flex items-center justify-center text-ryvlace-blue border border-ryvlace-blue/20">
                 <ShieldCheck size={32} />
              </div>
              <div className="space-y-1">
                 <h4 className="text-white font-bold uppercase tracking-tight">AI Diagnostic: All Systems Healthy</h4>
                 <p className="text-xs text-white/40 max-w-md leading-relaxed font-medium">Predicted uptime for next cycle remains at <span className="text-emerald-400 font-black">{data.kpis.uptime}</span>. No immediate scaling actions required.</p>
              </div>
           </div>
           <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-ryvlace-blue hover:text-white transition-colors group">
              View Detailed Health Audit
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
           </button>
        </div>
      </GlassCard>
    </div>
  );
}
