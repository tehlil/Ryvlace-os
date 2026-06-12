"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";
import { Area, AreaChart, ResponsiveContainer } from "recharts";

interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  isPositive?: boolean;
  data: { value: number }[];
  color?: string;
}

export const MetricCard = ({
  title,
  value,
  change,
  isPositive = true,
  data,
  color = "#3b82f6"
}: MetricCardProps) => {
  return (
    <GlassCard className="flex flex-col gap-4 group">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <p className="text-xs text-slate-400 uppercase tracking-widest font-medium">
            {title}
          </p>
          <p className="text-2xl font-black text-white tracking-tight italic-glow">
            {value}
          </p>
        </div>
        <div className={cn(
          "px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest",
          isPositive ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"
        )}>
          {change}
        </div>
      </div>
      <div className="h-16 w-full mt-2 relative">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id={`gradient-${title}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.4} />
                <stop offset="95%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={3}
              fillOpacity={1}
              fill={`url(#gradient-${title})`}
              className="drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
};
