"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { 
  Layers, 
  Search, 
  Plus, 
  MoreVertical, 
  ExternalLink,
  GitBranch,
  Clock,
  CheckCircle2,
  AlertCircle,
  Activity,
  Users,
  Filter,
  ArrowUpRight,
  TrendingUp,
  Box,
  Terminal,
  ChevronRight,
  Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useMemo } from "react";
import { 
  AreaChart, 
  Area, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  Tooltip 
} from "recharts";
import { useProjects } from "@/hooks/use-intelligence";

const categories = ["All", "Infrastructure", "Experience", "Data", "Security"];

const MiniVelocityChart = ({ data, color }: { data: number[], color: string }) => {
  const chartData = data.map((val) => ({ value: val }));
  return (
    <div className="h-12 w-full opacity-60 group-hover:opacity-100 transition-opacity">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke={color} 
            fill={color} 
            fillOpacity={0.1} 
            strokeWidth={2}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const { data: projects, isLoading } = useProjects();

  const filteredProjects = useMemo(() => {
    if (!projects) return [];
    return projects.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.description.toLowerCase().includes(searchQuery.toLowerCase());
      // For mock data, we categorize based on names if category missing
      const category = (p as any).category || (p.name.includes("API") ? "Infrastructure" : p.name.includes("UI") ? "Experience" : p.name.includes("Data") ? "Data" : "Security");
      const matchesCategory = activeCategory === "All" || category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory, projects]);

  const stats = useMemo(() => {
    if (!projects) return { total: 0, healthy: 0, warning: 0, critical: 0 };
    return {
      total: projects.length,
      healthy: projects.filter(p => p.status === 'HEALTHY').length,
      warning: projects.filter(p => p.status === 'WARNING').length,
      critical: projects.filter(p => p.status === 'CRITICAL').length,
    };
  }, [projects]);

  if (isLoading || !projects) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-4 text-white/40">
          <Loader2 className="w-8 h-8 animate-spin text-ryvlace-blue" />
          <p className="font-mono text-xs uppercase tracking-widest">Reconstructing Project Matrix...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-[1600px] mx-auto pb-12">
      {/* Header Area */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-ryvlace-blue">
            <Layers className="w-4 h-4" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Command Center // Projects</span>
          </div>
          <h1 className="text-4xl font-black text-white uppercase italic tracking-tight">
            Project Matrix
          </h1>
          <p className="text-white/40 font-mono text-xs uppercase tracking-widest mt-1">
            Global monitoring of engineering initiatives and asset health
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-ryvlace-blue transition-colors" />
            <input 
              type="text" 
              placeholder="Search initiatives..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white/5 border border-white/5 rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder:text-white/20 focus:outline-none focus:border-ryvlace-blue/30 focus:bg-white/10 transition-all font-mono min-w-[280px]"
            />
          </div>
          
          <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-ryvlace-blue text-white text-[10px] font-black uppercase tracking-widest hover:bg-ryvlace-blue/80 transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)]">
            <Plus size={14} />
            New Initiative
          </button>
        </div>
      </div>

      {/* Strategic Overview Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Active Initiatives", value: stats.total, color: "text-white", icon: Box },
          { label: "Healthy Assets", value: stats.healthy, color: "text-emerald-400", icon: CheckCircle2 },
          { label: "Status: Warning", value: stats.warning, color: "text-ryvlace-gold", icon: AlertCircle },
          { label: "Critical Risk", value: stats.critical, color: "text-ryvlace-pink", icon: Activity },
        ].map((s, i) => (
          <GlassCard key={i} className="p-5 flex items-center justify-between group hover:border-white/10 transition-all">
            <div className="space-y-1">
               <div className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em]">{s.label}</div>
               <div className={`text-2xl font-black ${s.color}`}>{s.value.toString().padStart(2, '0')}</div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/20 group-hover:text-white/40 transition-colors">
               <s.icon size={20} />
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Categories Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
         {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all whitespace-nowrap ${
                activeCategory === cat 
                  ? "bg-white/10 border-white/20 text-white shadow-lg" 
                  : "bg-transparent border-transparent text-white/30 hover:text-white/60 hover:bg-white/5"
              }`}
            >
              {cat}
            </button>
         ))}
      </div>

      {/* Projects Grid */}
      <AnimatePresence mode="popLayout">
        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, i) => {
            const statusColor = project.status === 'HEALTHY' ? 'emerald-400' : project.status === 'WARNING' ? 'ryvlace-gold' : 'ryvlace-pink';
            const category = (project as any).category || (project.name.includes("API") ? "Infrastructure" : project.name.includes("UI") ? "Experience" : project.name.includes("Data") ? "Data" : "Security");
            const velocity = (project as any).velocity || [40, 30, 45, 50, 40, 60, 55];
            const color = (project as any).color || (project.status === 'HEALTHY' ? "#3b82f6" : project.status === 'WARNING' ? "#f59e0b" : "#ef4444");

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <GlassCard className="p-0 overflow-hidden h-full flex flex-col group hover:border-white/20 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
                   <div className="p-8 space-y-6 flex-1 relative">
                      {/* Background Accent */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                      
                      <div className="flex items-start justify-between relative z-10">
                         <div className="space-y-1">
                            <div className="flex items-center gap-2">
                               <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-ryvlace-blue transition-colors">
                                 {project.name}
                               </h3>
                               {project.status === 'HEALTHY' && <CheckCircle2 size={16} className="text-emerald-400" />}
                               {project.status === 'WARNING' && <AlertCircle size={16} className="text-ryvlace-gold" />}
                               {project.status === 'CRITICAL' && <Activity size={16} className="text-ryvlace-pink" />}
                            </div>
                            <div className="flex items-center gap-2">
                               <span className="px-2 py-0.5 rounded bg-white/5 text-[9px] font-bold text-white/40 uppercase tracking-widest border border-white/5">
                                  {category}
                               </span>
                               <span className="text-[10px] font-mono text-white/20">•</span>
                               <span className="text-[10px] font-mono text-white/20">{project.repository}</span>
                            </div>
                         </div>
                         <button className="p-2 rounded-xl hover:bg-white/5 text-white/20 hover:text-white transition-colors">
                            <MoreVertical size={18} />
                         </button>
                      </div>

                      <p className="text-sm text-slate-400 leading-relaxed line-clamp-2 min-h-[40px] relative z-10">
                         {project.description}
                      </p>

                      {/* Deployment Velocity Mini-Chart */}
                      <div className="space-y-2">
                          <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-[0.2em] text-white/20">
                              <span>Deployment Velocity</span>
                              <span className="text-white/40">Last 7 Cycles</span>
                          </div>
                          <MiniVelocityChart data={velocity} color={color} />
                      </div>

                      <div className="space-y-3 relative z-10">
                         <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest">
                            <span className="text-white/30">Intelligence Score</span>
                            <span className={
                               project.health > 90 ? "text-emerald-400" : 
                               project.health > 70 ? "text-ryvlace-gold" : "text-ryvlace-pink"
                            }>{project.health}%</span>
                         </div>
                         <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                               initial={{ width: 0 }}
                               animate={{ width: `${project.health}%` }}
                               transition={{ duration: 1.5, ease: "easeOut" }}
                               className={`h-full bg-gradient-to-r ${
                                  project.health > 90 ? "from-emerald-600 to-emerald-400" : 
                                  project.health > 70 ? "from-ryvlace-gold/60 to-ryvlace-gold" : "from-ryvlace-pink/60 to-ryvlace-pink"
                               }`}
                            />
                         </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 pt-2 relative z-10">
                         <div className="flex items-center gap-2 text-white/30 group-hover:text-white/50 transition-colors">
                            <GitBranch size={14} />
                            <span className="text-xs font-mono">main</span>
                         </div>
                         <div className="flex items-center gap-2 text-white/30 justify-end group-hover:text-white/50 transition-colors">
                            <Clock size={14} />
                            <span className="text-xs font-mono">{new Date(project.lastDeployment).toLocaleDateString()}</span>
                         </div>
                      </div>
                   </div>

                   <div className="px-8 py-5 bg-white/2 border-t border-white/5 flex items-center justify-between relative z-10">
                      <div className="flex items-center gap-3">
                          <div className="flex -space-x-3">
                             {["JD", "AS", "MK"].map((m, idx) => (
                                <div key={idx} className="w-8 h-8 rounded-xl bg-black border-2 border-[#1e293b] flex items-center justify-center text-[10px] font-black text-ryvlace-blue shadow-lg group-hover:translate-y-[-2px] transition-transform" style={{ transitionDelay: `${idx * 50}ms` }}>
                                   {m}
                                </div>
                             ))}
                          </div>
                          <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest ml-1">Assigned Units</span>
                      </div>
                      <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-ryvlace-blue hover:text-white transition-all group/btn">
                         Operations
                         <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                   </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Empty State */}
      {filteredProjects.length === 0 && (
         <div className="flex flex-col items-center justify-center py-32 space-y-6">
            <div className="w-24 h-24 rounded-3xl bg-white/5 border border-white/5 flex items-center justify-center text-white/10">
               <Layers size={48} />
            </div>
            <div className="text-center space-y-2">
               <h3 className="text-xl font-bold text-white uppercase tracking-tight">No Matrix Nodes Found</h3>
               <p className="text-white/30 font-medium max-w-xs mx-auto text-sm">Adjust your filter parameters or search query to locate specific intelligence nodes.</p>
            </div>
            <button 
              onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
              className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest text-white/60 hover:text-white transition-all"
            >
              Reset Matrix Filters
            </button>
         </div>
      )}

      {/* System Footer Intelligence */}
      <GlassCard className="p-10 border border-white/5 bg-gradient-to-br from-ryvlace-blue/5 to-transparent relative overflow-hidden">
         <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <Terminal size={120} className="text-ryvlace-blue" />
         </div>
         <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
            <div className="flex items-center gap-8 text-center md:text-left">
               <div className="w-20 h-20 rounded-2xl bg-ryvlace-blue/10 flex items-center justify-center text-ryvlace-blue border border-ryvlace-blue/20 shadow-[0_0_30px_rgba(59,130,246,0.1)]">
                  <TrendingUp size={40} />
               </div>
               <div className="space-y-2">
                  <h4 className="text-2xl font-black text-white uppercase italic tracking-tighter">Strategic Growth Detected</h4>
                  <p className="text-sm text-slate-400 max-w-xl leading-relaxed">
                     Autonomous analysis indicates a <span className="text-emerald-400 font-bold">12.5% increase</span> in cross-project velocity. Team synchronization across <span className="text-white font-bold">Experience</span> and <span className="text-white font-bold">Security</span> nodes is reaching peak efficiency.
                  </p>
               </div>
            </div>
            <button className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-ryvlace-blue/10 border border-ryvlace-blue/20 text-ryvlace-blue text-[11px] font-black uppercase tracking-[0.2em] hover:bg-ryvlace-blue/20 hover:text-white transition-all group">
               Execute Sync Protocol
               <Activity size={16} className="group-hover:animate-pulse" />
            </button>
         </div>
      </GlassCard>
    </div>
  );
}
