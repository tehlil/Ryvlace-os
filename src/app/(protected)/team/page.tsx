"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { 
  Users, 
  Search, 
  Plus, 
  TrendingUp, 
  Zap, 
  Activity, 
  Award,
  MoreVertical,
  Mail,
  Globe as Github,
  Send as Twitter,
  Flame,
  MessageSquare,
  BarChart3,
  LineChart,
  BrainCircuit,
  Loader2
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from "recharts";
import { useTeam } from "@/hooks/use-intelligence";

const teamPulseData = [
  { name: "Mon", velocity: 85, collaboration: 90 },
  { name: "Tue", velocity: 88, collaboration: 85 },
  { name: "Wed", velocity: 95, collaboration: 92 },
  { name: "Thu", velocity: 92, collaboration: 95 },
  { name: "Fri", velocity: 89, collaboration: 98 },
  { name: "Sat", velocity: 45, collaboration: 60 },
  { name: "Sun", velocity: 30, collaboration: 40 },
];

export default function TeamPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const { data: teamMembers, isLoading } = useTeam();

  const filtered = (teamMembers || []).filter(member => 
    member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isLoading || !teamMembers) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-4 text-white/40">
          <Loader2 className="w-8 h-8 animate-spin text-ryvlace-blue" />
          <p className="font-mono text-xs uppercase tracking-widest">Accessing Personnel Files...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white uppercase italic tracking-tight flex items-center gap-3">
            <Users className="text-ryvlace-blue" />
            Human Intelligence
          </h1>
          <p className="text-white/40 font-mono text-xs uppercase tracking-widest mt-1">Monitor team productivity, velocity, and burnout risk</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-ryvlace-blue transition-colors" />
            <input
              type="text"
              placeholder="Search team..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white/5 border border-white/5 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder:text-white/20 focus:outline-none focus:border-ryvlace-blue/30 focus:bg-white/10 transition-all font-mono min-w-[250px]"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-ryvlace-blue text-white text-[10px] font-black uppercase tracking-widest hover:bg-ryvlace-blue/80 transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)]">
            <Plus size={14} />
            Invite Member
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((member, idx) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <GlassCard className="p-0 overflow-hidden h-full flex flex-col group hover:border-white/20 transition-all duration-300">
                   <div className="p-8 space-y-8 flex-1">
                      <div className="flex items-start justify-between">
                         <div className="flex items-center gap-4">
                            <div className={`w-16 h-16 rounded-2xl bg-ryvlace-${member.color || 'blue'}/10 border border-ryvlace-${member.color || 'blue'}/20 flex items-center justify-center text-2xl font-black text-ryvlace-${member.color || 'blue'} shadow-[0_0_20px_rgba(59,130,246,0.1)]`}>
                               {member.avatar}
                            </div>
                            <div>
                               <h3 className="text-xl font-bold text-white tracking-tight">{member.name}</h3>
                               <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">{member.role}</p>
                            </div>
                         </div>
                         <div className={`w-2.5 h-2.5 rounded-full ${member.status === 'active' ? 'bg-emerald-500 shadow-[0_0_10px_#10b981]' : 'bg-white/10'}`} />
                      </div>

                      <div className="grid grid-cols-2 gap-8">
                         <div className="space-y-1">
                            <div className="text-[9px] font-black text-white/20 uppercase tracking-widest flex items-center gap-1.5">
                               <TrendingUp size={10} /> Velocity
                            </div>
                            <div className="text-2xl font-black text-white italic">{member.velocity}%</div>
                         </div>
                         <div className="space-y-1">
                            <div className="text-[9px] font-black text-white/20 uppercase tracking-widest flex items-center gap-1.5">
                               <MessageSquare size={10} /> Collab Score
                            </div>
                            <div className="text-2xl font-black text-white italic">{member.collaborationScore}%</div>
                         </div>
                      </div>

                      <div className="pt-4 space-y-4">
                         <div className="space-y-2">
                            <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-widest">
                               <span className="text-white/30 flex items-center gap-1.5"><Flame size={10} /> Burnout Risk</span>
                               <span className={
                                  member.burnoutRisk === 'Low' ? 'text-emerald-400' :
                                  member.burnoutRisk === 'Moderate' ? 'text-ryvlace-gold' : 'text-ryvlace-pink'
                               }>{member.burnoutRisk}</span>
                            </div>
                            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                               <div className={`h-full ${
                                  member.burnoutRisk === 'Low' ? 'bg-emerald-500' :
                                  member.burnoutRisk === 'Moderate' ? 'bg-ryvlace-gold' : 'bg-ryvlace-pink'
                               } opacity-60`} style={{ width: member.burnoutRisk === 'Low' ? '20%' : member.burnoutRisk === 'Moderate' ? '55%' : '90%' }} />
                            </div>
                         </div>
                      </div>
                   </div>

                   <div className="px-8 py-4 bg-white/2 border-t border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-4 text-white/20">
                         <Mail size={14} className="hover:text-white cursor-pointer transition-colors" />
                         <Github size={14} className="hover:text-white cursor-pointer transition-colors" />
                         <Twitter size={14} className="hover:text-white cursor-pointer transition-colors" />
                      </div>
                      <button className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 hover:text-white transition-colors">
                         View Intelligence Profile
                      </button>
                   </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
           <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-8">
                 <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                    <Activity size={14} className="text-ryvlace-blue" /> Team Pulse
                 </h3>
                 <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest">Last 7 Days</span>
              </div>
              <div className="h-64 w-full">
                 <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={teamPulseData}>
                       <defs>
                          <linearGradient id="colorPulse" x1="0" y1="0" x2="0" y2="1">
                             <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                             <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                          </linearGradient>
                       </defs>
                       <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                       <XAxis 
                          dataKey="name" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fill: '#ffffff20', fontSize: 10, fontWeight: 'bold' }} 
                       />
                       <Tooltip 
                          contentStyle={{ 
                             backgroundColor: '#0a0a14', 
                             border: '1px solid #ffffff10', 
                             borderRadius: '12px',
                             fontSize: '10px'
                          }} 
                       />
                       <Area 
                          type="monotone" 
                          dataKey="velocity" 
                          stroke="#3b82f6" 
                          fillOpacity={1} 
                          fill="url(#colorPulse)" 
                          strokeWidth={2}
                       />
                       <Area 
                          type="monotone" 
                          dataKey="collaboration" 
                          stroke="#ec4891" 
                          fill="transparent" 
                          strokeWidth={2}
                          strokeDasharray="5 5"
                       />
                    </AreaChart>
                 </ResponsiveContainer>
              </div>
              <div className="mt-6 flex items-center justify-center gap-6">
                 <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-ryvlace-blue" />
                    <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Velocity</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full border border-ryvlace-pink" />
                    <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Collaboration</span>
                 </div>
              </div>
           </GlassCard>

           <GlassCard className="p-6 bg-gradient-to-br from-ryvlace-blue/5 to-transparent">
              <h3 className="text-xs font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
                 <BrainCircuit size={14} className="text-ryvlace-pink" /> AI Talent Analysis
              </h3>
              <div className="space-y-6">
                 <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                    <p className="text-[10px] font-black text-ryvlace-pink uppercase tracking-widest">Burnout Alert</p>
                    <p className="text-xs text-slate-400 leading-relaxed">
                       <span className="text-white font-bold">{filtered[3]?.name || "Elena Rodriguez"}</span> has shown a 40% increase in after-hours commits over the last 14 days. High risk detected.
                    </p>
                 </div>
                 <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                    <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Top Contributor</p>
                    <p className="text-xs text-slate-400 leading-relaxed">
                       <span className="text-white font-bold">{filtered[0]?.name || "James Wilson"}</span> is leading team velocity with 98% efficiency. Suggested for upcoming &quot;Quantum&quot; project lead.
                    </p>
                 </div>
              </div>
              <button className="w-full mt-6 py-3 rounded-xl glass border border-white/10 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-all">
                 Generate Detailed Report
              </button>
           </GlassCard>
        </div>
      </div>
    </div>
  );
}
