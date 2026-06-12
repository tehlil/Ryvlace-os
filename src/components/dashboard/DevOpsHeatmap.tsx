"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { useState } from "react";
import { useIntelligence } from "@/hooks/use-intelligence";
import { Loader2 } from "lucide-react";

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const DevOpsHeatmap = () => {
  const [hoveredCell, setHoveredCell] = useState<{ week: number; day: number } | null>(null);
  const { data, isLoading } = useIntelligence();
  
  const heatmapData = data?.devops?.heatmap || [];
  const stats = data?.devops?.stats || {
    currentStreak: 0,
    totalDeployments: 0,
    failureRate: 0,
    avgDeploymentTime: 0
  };

  const getLevelColor = (level: number) => {
    switch (level) {
      case 0: return "bg-white/5";
      case 1: return "bg-ryvlace-blue/20";
      case 2: return "bg-ryvlace-blue/40";
      case 3: return "bg-ryvlace-blue/70 shadow-[0_0_10px_rgba(59,130,246,0.3)]";
      case 4: return "bg-ryvlace-blue shadow-[0_0_15px_rgba(59,130,246,0.5)]";
      default: return "bg-white/5";
    }
  };

  if (isLoading) {
    return (
      <GlassCard className="p-6 flex items-center justify-center min-h-[300px]">
        <div className="flex flex-col items-center gap-4 text-white/20">
          <Loader2 className="w-8 h-8 animate-spin text-ryvlace-blue" />
          <p className="font-mono text-[10px] uppercase tracking-widest">Scanning Repository History...</p>
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">DevOps Velocity Heatmap</h3>
          <p className="text-[10px] text-white/40 font-mono tracking-widest uppercase mt-1">Deployment & Commit Frequency // last year</p>
        </div>
        <div className="flex items-center gap-2">
            <span className="text-[9px] text-white/40 uppercase font-bold">Less</span>
            <div className="flex gap-1">
                {[0, 1, 2, 3, 4].map((l) => (
                    <div key={l} className={`w-2.5 h-2.5 rounded-sm ${getLevelColor(l)}`} />
                ))}
            </div>
            <span className="text-[9px] text-white/40 uppercase font-bold">More</span>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-4 custom-scrollbar">
        <div className="grid grid-rows-7 gap-1 text-[8px] text-white/30 font-mono pr-2 pt-1">
          {days.map((day, i) => (
            <div key={day} className="h-3 flex items-center">{i % 2 === 0 ? day : ""}</div>
          ))}
        </div>
        
        <div className="flex gap-1">
          {heatmapData[0]?.map((_, wIndex) => (
            <div key={wIndex} className="grid grid-rows-7 gap-1">
              {heatmapData.map((row, dIndex) => (
                <motion.div
                  key={`${wIndex}-${dIndex}`}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: (wIndex * 7 + dIndex) * 0.001 }}
                  className={`w-3 h-3 rounded-sm cursor-pointer transition-all duration-300 ${getLevelColor(row[wIndex])} ${
                    hoveredCell?.week === wIndex && hoveredCell?.day === dIndex ? "ring-1 ring-white scale-125 z-10" : ""
                  }`}
                  onMouseEnter={() => setHoveredCell({ week: wIndex, day: dIndex })}
                  onMouseLeave={() => setHoveredCell(null)}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      
      {/* Simulation stats below heatmap */}
      <div className="grid grid-cols-4 gap-4 mt-4 pt-6 border-t border-white/5">
          <div className="space-y-1">
              <div className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em]">Current Streak</div>
              <div className="text-xl font-bold text-ryvlace-blue italic">{stats.currentStreak} Days</div>
          </div>
          <div className="space-y-1">
              <div className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em]">Total Releases</div>
              <div className="text-xl font-bold text-white italic">{stats.totalDeployments.toLocaleString()}</div>
          </div>
          <div className="space-y-1">
              <div className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em]">Failure Rate</div>
              <div className="text-xl font-bold text-ryvlace-pink italic">{stats.failureRate.toFixed(2)}%</div>
          </div>
          <div className="space-y-1">
              <div className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em]">Avg Deploy</div>
              <div className="text-xl font-bold text-emerald-400 italic">{stats.avgDeploymentTime}s</div>
          </div>
      </div>
    </GlassCard>
  );
};
