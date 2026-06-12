import { DashboardShell } from "@/components/DashboardShell";
import { RadarSystem } from "@/components/dashboard/RadarSystem";
import { AICommandConsole } from "@/components/dashboard/AICommandConsole";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { DevOpsHeatmap } from "@/components/dashboard/DevOpsHeatmap";
import { TeamPerformance } from "@/components/dashboard/TeamPerformance";
import { GlassCard } from "@/components/ui/GlassCard";
import { 
  Cpu, 
  AlertTriangle, 
  TrendingUp, 
  Sparkles, 
  Loader2,
  Activity,
  Layers,
  Database
} from "lucide-react";
import { getOrCreateUser } from "@/lib/auth";
import { generateMockIntelligence } from "@/lib/intelligence/mock-engine";

const CHART_DATA = [
  { value: 40 }, { value: 30 }, { value: 45 }, { value: 50 }, { value: 40 }, { value: 60 }, { value: 55 }
];

export default async function DashboardPage() {
  const user = await getOrCreateUser();
  const data = generateMockIntelligence(user?.id || "anonymous");

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto">
      {/* Header Area */}
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight text-white uppercase italic">Mission Control</h1>
        <p className="text-white/50 font-mono text-sm uppercase tracking-wider">
          Welcome back, {user?.name?.split(' ')[0] || "Commander"}. Systems status: <span className="text-emerald-400">Optimal</span>.
        </p>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Revenue Impact" 
          value={data.kpis.revenueImpact} 
          change="+14.2%" 
          data={CHART_DATA} 
          color="#10b981"
        />
        <MetricCard 
          title="Deployment Health" 
          value={data.kpis.deploymentSuccessRate} 
          change="+0.4%" 
          data={[...CHART_DATA].reverse()} 
          color="#3b82f6"
        />
        <MetricCard 
          title="Active Incidents" 
          value={data.kpis.activeIncidents.toString()} 
          change="-50%" 
          data={[...CHART_DATA].sort(() => Math.random() - 0.5)} 
          color="#ef4444"
          isPositive={true}
        />
        <MetricCard 
          title="Team Efficiency" 
          value={data.kpis.teamEfficiency} 
          change="+12%" 
          data={CHART_DATA} 
          color="#7c3aed"
        />
      </div>

      {/* Strategic Tactical Overview & AI Command */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Radar System (Strategic Tactical Overview) */}
        <div className="lg:col-span-8 space-y-6">
          <GlassCard className="p-0 overflow-hidden relative min-h-[500px] flex items-center justify-center group border border-white/5 hover:border-white/10 transition-colors">
            <div className="absolute top-6 left-6 z-20 flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-ryvlace-blue shadow-[0_0_12px_rgba(59,130,246,1)] animate-pulse" />
              <span className="text-xs font-mono text-white/60 uppercase tracking-[0.3em]">
                Live Tactical Radar // Node_01
              </span>
            </div>
            <div className="absolute top-6 right-6 z-20 flex flex-col items-end">
                <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest">Health Score</span>
                <span className="text-2xl font-black text-white italic">{data.healthScore.score}</span>
            </div>
            <RadarSystem score={data.healthScore.score} />
          </GlassCard>
          <AICommandConsole />
        </div>

        {/* AI Recommendations & Trends */}
        <div className="lg:col-span-4 space-y-6">
          <GlassCard className="h-full space-y-8 border-l-2 border-l-ryvlace-gold/30 flex flex-col">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-ryvlace-gold/10 flex items-center justify-center text-ryvlace-gold border border-ryvlace-gold/20">
                        <Cpu size={20} />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-white">AI Intelligence</h3>
                        <p className="text-[10px] text-white/40 font-mono tracking-widest uppercase">Kernel_Active</p>
                    </div>
                </div>
                <Sparkles className="w-4 h-4 text-ryvlace-gold/40" />
            </div>
            
            <div className="space-y-4 flex-1">
              {data.insights.map((insight) => (
                <div key={insight.id} className={`p-4 rounded-2xl bg-white/5 border border-white/5 space-y-3 group hover:border-opacity-50 transition-all cursor-default ${
                    insight.type === 'WARNING' ? 'hover:border-ryvlace-pink/30' :
                    insight.type === 'TREND' ? 'hover:border-emerald-400/30' : 'hover:border-ryvlace-blue/30'
                }`}>
                    <div className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-tighter ${
                        insight.type === 'WARNING' ? 'text-ryvlace-pink' :
                        insight.type === 'TREND' ? 'text-emerald-400' : 'text-ryvlace-blue'
                    }`}>
                        {insight.type === 'WARNING' && <AlertTriangle size={12} />}
                        {insight.type === 'TREND' && <TrendingUp size={12} />}
                        {insight.title}
                    </div>
                    <p className="text-sm text-slate-400 group-hover:text-slate-300 leading-relaxed transition-colors">
                        {insight.content}
                    </p>
                </div>
              ))}
            </div>

            <button className="w-full py-4 rounded-xl glass border border-white/5 text-[10px] font-bold uppercase tracking-widest text-white/60 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all group mt-auto">
              <span className="flex items-center justify-center gap-2">
                Execute Intelligence Audit
                <Loader2 className="w-3 h-3 hidden group-hover:block animate-spin" />
              </span>
            </button>
          </GlassCard>
        </div>
      </div>

      {/* Secondary Intelligence Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <DevOpsHeatmap />
          <TeamPerformance />
      </div>
    </div>
  );
}
