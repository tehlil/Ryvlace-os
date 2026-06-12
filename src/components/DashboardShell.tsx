"use client";

import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  BarChart3, 
  Layers, 
  Activity, 
  Bell, 
  Database, 
  Users, 
  Settings,
  Cpu,
  Search,
  ChevronRight,
  Sparkles,
  FileText,
  AlertTriangle,
  ChevronDown
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";

const navItems = [
  { name: "Mission Control", href: "/dashboard", icon: LayoutDashboard },
  { name: "Intelligence Hub", href: "/ai", icon: Sparkles },
  { name: "Incident Intel", href: "/proposals", icon: FileText },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Projects", href: "/projects", icon: Layers },
  { name: "Deployments", href: "/deployments", icon: Activity },
  { name: "Alerts", href: "/alerts", icon: Bell },
  { name: "Integrations", href: "/integrations", icon: Database },
  { name: "Team Intelligence", href: "/team", icon: Users },
  { name: "System Settings", href: "/settings", icon: Settings },
];

const WorkspaceSelector = () => (
  <div className="px-6 mb-6">
    <button className="w-full p-3 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-3 hover:bg-white/10 hover:border-ryvlace-blue/30 transition-all group cursor-pointer relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-ryvlace-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-ryvlace-blue/20 to-ryvlace-blue/5 flex items-center justify-center text-ryvlace-blue font-black text-sm border border-ryvlace-blue/20 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all z-10">
        R
      </div>
      <div className="flex flex-col items-start overflow-hidden z-10">
        <span className="text-[10px] font-black text-white uppercase tracking-[0.2em] truncate">Ryvlace HQ</span>
        <span className="text-[8px] text-white/30 uppercase tracking-widest font-mono truncate">Core Engineering</span>
      </div>
      <ChevronDown className="ml-auto w-3.5 h-3.5 text-white/20 group-hover:text-ryvlace-blue transition-colors z-10" />
    </button>
  </div>
);

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-transparent">
      {/* Sidebar */}
      <aside className="w-72 border-r border-white/5 bg-black/40 backdrop-blur-xl sticky top-0 h-screen hidden md:flex flex-col z-30">
        <div className="p-8 pb-6 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-ryvlace-blue to-ryvlace-purple flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.4)] border border-white/20 relative group">
            <div className="absolute inset-0 rounded-xl bg-ryvlace-blue animate-pulse opacity-20 blur-lg group-hover:opacity-40 transition-opacity" />
            <Cpu className="text-white w-6 h-6 relative z-10" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-2xl tracking-[0.1em] text-white italic">
              RYVLACE
            </span>
            <span className="text-[9px] font-black tracking-[0.45em] text-ryvlace-blue -mt-1 ml-0.5 uppercase">
              Intelligence
            </span>
          </div>
        </div>

        <WorkspaceSelector />
        
        <nav className="flex-1 px-4 space-y-1 overflow-y-auto py-2 custom-scrollbar">
          <div className="px-4 py-3">
            <span className="text-[9px] font-black text-white/20 uppercase tracking-[0.3em]">Command Center</span>
          </div>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden",
                  isActive
                    ? "bg-ryvlace-blue/10 text-white border border-ryvlace-blue/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]"
                    : "text-white/40 hover:text-white hover:bg-white/5 border border-transparent"
                )}
              >
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-ryvlace-blue shadow-[0_0_15px_#3b82f6]" />
                )}
                <item.icon className={cn(
                  "w-5 h-5 transition-all duration-300",
                  isActive ? "text-ryvlace-blue scale-110 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]" : "text-white/30 group-hover:text-white group-hover:scale-110"
                )} />
                <span className={cn(
                   "text-[13px] font-bold tracking-wider uppercase",
                   isActive ? "text-white" : "group-hover:translate-x-1 transition-transform"
                )}>{item.name}</span>
                {isActive && (
                  <ChevronRight className="ml-auto w-4 h-4 text-ryvlace-blue/50" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-6 border-t border-white/5 bg-black/20">
          <div className="glass-card rounded-2xl p-4 flex items-center gap-3 border border-white/5 hover:border-white/10 transition-all group">
            <div className="p-1 rounded-full bg-gradient-to-tr from-ryvlace-blue/20 to-ryvlace-purple/20 border border-white/10 group-hover:border-ryvlace-blue/40 transition-colors">
              <UserButton 
                afterSignOutUrl="/" 
                appearance={{
                  elements: {
                    avatarBox: "w-8 h-8"
                  }
                }}
              />
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-xs font-black truncate text-white uppercase tracking-widest italic">Commander</span>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-ryvlace-gold animate-pulse shadow-[0_0_8px_#f59e0b]" />
                <span className="text-[9px] text-ryvlace-gold uppercase tracking-[0.2em] font-black">Level 5 Access</span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 bg-transparent">
        {/* Top Bar */}
        <header className="h-20 border-b border-white/5 bg-black/30 backdrop-blur-xl sticky top-0 z-40 px-8 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-emerald-500/5 border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.05)] group hover:bg-emerald-500/10 transition-all cursor-default">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_#10b981]" />
              <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.25em]">AI Core: Active</span>
            </div>
            
            <div className="h-8 w-px bg-white/10" />
            
            <div className="flex flex-col">
              <span className="text-[9px] font-mono text-white/30 uppercase tracking-[0.3em]">System Stability</span>
              <div className="flex items-center gap-3">
                <span className="text-base font-black text-white italic italic-glow">98.4%</span>
                <div className="w-32 h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                  <div className="h-full bg-gradient-to-r from-ryvlace-blue to-emerald-400 w-[98.4%] shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
             <div className="hidden lg:flex flex-col items-end">
                <div className="flex items-center gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-ryvlace-pink animate-pulse" />
                    <span className="text-[11px] font-black text-ryvlace-pink uppercase tracking-[0.2em]">
                        2 Threats Detected
                    </span>
                </div>
                <span className="text-[8px] font-mono text-white/20 uppercase tracking-widest mt-0.5">Automated mitigation in progress</span>
             </div>
             
             <div className="h-10 w-px bg-white/10 hidden lg:block" />

             <button className="h-12 w-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-white/40 hover:text-ryvlace-blue hover:bg-white/10 hover:border-ryvlace-blue/30 cursor-pointer transition-all relative group shadow-lg">
                <Bell className="w-5 h-5 transition-transform group-hover:rotate-12" />
                <div className="absolute top-3 right-3 w-2.5 h-2.5 bg-ryvlace-pink rounded-full border-2 border-black shadow-[0_0_10px_#ec4899] animate-bounce" />
             </button>
          </div>
        </header>

        <main className="flex-1 p-10 overflow-auto relative">
          <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-ryvlace-blue/5 to-transparent pointer-events-none" />
          <div className="relative z-10 max-w-[1700px] mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
