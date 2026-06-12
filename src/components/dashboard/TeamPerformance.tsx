"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { 
  Users, 
  ArrowUpRight, 
  ArrowDownRight, 
  Target,
  Zap,
  Clock,
  Loader2
} from "lucide-react";
import { motion } from "framer-motion";
import { useIntelligence } from "@/hooks/use-intelligence";

export const TeamPerformance = () => {
  const { data, isLoading } = useIntelligence();
  const teamMembers = data?.team || [];

  if (isLoading) {
    return (
      <GlassCard className="p-8 flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4 text-white/20">
          <Loader2 className="w-8 h-8 animate-spin text-ryvlace-blue" />
          <p className="font-mono text-[10px] uppercase tracking-widest">Loading Personnel Data...</p>
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-ryvlace-blue/10 flex items-center justify-center text-ryvlace-blue border border-ryvlace-blue/20">
            <Users size={20} />
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Team Performance Matrix</h3>
            <p className="text-[10px] text-white/40 font-mono tracking-widest uppercase">Productivity & Collaboration Scoring</p>
          </div>
        </div>
        <button className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold text-white/60 hover:text-white transition-all uppercase tracking-widest">
            Detailed Report
        </button>
      </div>

      <div className="space-y-6">
        {teamMembers.map((team, i) => (
          <div key={team.id} className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`w-1.5 h-1.5 rounded-full ${
                  team.color === 'blue' ? 'bg-ryvlace-blue' : 
                  team.color === 'purple' ? 'bg-ryvlace-purple' : 
                  team.color === 'pink' ? 'bg-ryvlace-pink' : 'bg-ryvlace-gold'
                } shadow-[0_0_8px_currentColor]`} />
                <span className="text-xs font-bold text-white uppercase tracking-wider">{team.name}</span>
                <span className="text-[10px] text-white/20 font-mono">({team.role})</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                   <ArrowUpRight className="w-3 h-3 text-emerald-400" />
                   <span className="text-[10px] font-bold text-emerald-400">
                     {team.velocity}%
                   </span>
                </div>
              </div>
            </div>
            
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
               <motion.div 
                 initial={{ width: 0 }}
                 animate={{ width: `${team.collaborationScore}%` }}
                 transition={{ delay: i * 0.1, duration: 1 }}
                 className={`h-full bg-gradient-to-r ${
                    team.color === 'blue' ? 'from-ryvlace-blue/40 to-ryvlace-blue' : 
                    team.color === 'purple' ? 'from-ryvlace-purple/40 to-ryvlace-purple' : 
                    team.color === 'pink' ? 'from-ryvlace-pink/40 to-ryvlace-pink' : 'from-ryvlace-gold/40 to-ryvlace-gold'
                 }`}
               />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-white/5">
         <div className="p-4 rounded-2xl bg-white/2 space-y-2 border border-white/5">
            <div className="flex items-center gap-2 text-[10px] font-bold text-white/30 uppercase tracking-widest">
               <Target size={12} /> Goal Alignment
            </div>
            <div className="text-xl font-black text-white italic">94.2%</div>
         </div>
         <div className="p-4 rounded-2xl bg-white/2 space-y-2 border border-white/5">
            <div className="flex items-center gap-2 text-[10px] font-bold text-white/30 uppercase tracking-widest">
               <Zap size={12} /> Innovation Rate
            </div>
            <div className="text-xl font-black text-ryvlace-purple italic">+18.5%</div>
         </div>
      </div>
    </GlassCard>
  );
};
