"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { 
  User, 
  Bell, 
  Shield, 
  Cpu, 
  Palette, 
  Globe, 
  Mail, 
  Lock, 
  Zap, 
  Save,
  Trash2,
  Plus,
  Key,
  Smartphone,
  Eye,
  EyeOff,
  CheckCircle2,
  Activity
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const SETTINGS_SECTIONS = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'security', label: 'Security & API', icon: Shield },
  { id: 'ai', label: 'AI Configuration', icon: Cpu },
];

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('profile');
  const [showApiKey, setShowApiKey] = useState(false);

  return (
    <div className="max-w-[1400px] mx-auto">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Navigation */}
        <div className="w-full md:w-64 space-y-2">
          <div className="mb-6 px-4">
            <h1 className="text-2xl font-black text-white uppercase italic tracking-tight">Settings</h1>
            <p className="text-[10px] text-white/40 font-mono uppercase tracking-[0.2em] mt-1">Workspace Configuration</p>
          </div>
          {SETTINGS_SECTIONS.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                activeSection === section.id 
                  ? 'bg-ryvlace-blue/10 text-ryvlace-blue border border-ryvlace-blue/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]' 
                  : 'text-white/40 hover:text-white/70 hover:bg-white/5'
              }`}
            >
              <section.icon size={16} />
              {section.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
          >
            {activeSection === 'profile' && (
              <GlassCard className="p-8 space-y-8">
                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-white uppercase tracking-tight italic">User Profile</h2>
                  <p className="text-xs text-white/40 font-mono uppercase tracking-widest">Manage your personal information and presence</p>
                </div>

                <div className="flex items-center gap-8 pb-8 border-b border-white/5">
                  <div className="relative group">
                    <div className="w-24 h-24 rounded-3xl bg-ryvlace-blue/10 border border-ryvlace-blue/20 flex items-center justify-center text-3xl font-black text-ryvlace-blue">
                      JW
                    </div>
                    <button className="absolute -bottom-2 -right-2 p-2 rounded-lg bg-ryvlace-blue text-white shadow-lg hover:scale-110 transition-transform">
                      <Plus size={14} />
                    </button>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-white">James Wilson</h3>
                    <p className="text-xs text-white/40">Lead Platform Engineer • San Francisco, CA</p>
                    <div className="flex gap-2">
                       <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-[8px] font-black text-emerald-400 uppercase tracking-widest">Active Now</span>
                       <span className="px-2 py-0.5 rounded bg-ryvlace-blue/10 border border-ryvlace-blue/20 text-[8px] font-black text-ryvlace-blue uppercase tracking-widest">Pro Member</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/20 uppercase tracking-widest ml-1">Full Name</label>
                    <input type="text" defaultValue="James Wilson" className="w-full bg-white/5 border border-white/5 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-ryvlace-blue/30 transition-all font-mono" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/20 uppercase tracking-widest ml-1">Email Address</label>
                    <input type="email" defaultValue="james.wilson@ryvlace.io" className="w-full bg-white/5 border border-white/5 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-ryvlace-blue/30 transition-all font-mono" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/20 uppercase tracking-widest ml-1">Job Role</label>
                    <input type="text" defaultValue="Lead Platform Engineer" className="w-full bg-white/5 border border-white/5 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-ryvlace-blue/30 transition-all font-mono" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/20 uppercase tracking-widest ml-1">Timezone</label>
                    <select className="w-full bg-white/5 border border-white/5 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-ryvlace-blue/30 transition-all font-mono">
                      <option>America/Los_Angeles (PST)</option>
                      <option>America/New_York (EST)</option>
                      <option>Europe/London (GMT)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-ryvlace-blue text-white text-[10px] font-black uppercase tracking-widest hover:bg-ryvlace-blue/80 transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                    <Save size={14} />
                    Save Profile
                  </button>
                </div>
              </GlassCard>
            )}

            {activeSection === 'notifications' && (
              <GlassCard className="p-8 space-y-8">
                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-white uppercase tracking-tight italic">Notifications</h2>
                  <p className="text-xs text-white/40 font-mono uppercase tracking-widest">Configure how you receive intelligence alerts</p>
                </div>

                <div className="space-y-4">
                  {[
                    { id: 'n1', label: 'Critical Incident Alerts', desc: 'Immediate notification for high-priority production issues.', icon: Zap, default: true },
                    { id: 'n2', label: 'Deployment Success', desc: 'Daily summary of all successful production releases.', icon: Activity, default: true },
                    { id: 'n3', label: 'AI Talent Insights', desc: 'Weekly reports on team velocity and burnout risks.', icon: Cpu, default: false },
                    { id: 'n4', label: 'Security Vulnerabilities', desc: 'Real-time alerts for dependency security patches.', icon: Shield, default: true },
                  ].map((item) => (
                    <div key={item.id} className="p-6 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between group hover:border-white/10 transition-all">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/40 group-hover:text-ryvlace-blue transition-colors">
                          <item.icon size={20} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white uppercase tracking-tight">{item.label}</p>
                          <p className="text-[10px] text-white/30 font-mono mt-0.5">{item.desc}</p>
                        </div>
                      </div>
                      <div className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked={item.default} className="sr-only peer" />
                        <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-ryvlace-blue"></div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex justify-between items-center">
                  <p className="text-[10px] text-white/20 font-mono uppercase tracking-widest">Last modified: 2 hours ago</p>
                  <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-ryvlace-blue text-white text-[10px] font-black uppercase tracking-widest hover:bg-ryvlace-blue/80 transition-all">
                    <Save size={14} />
                    Apply Changes
                  </button>
                </div>
              </GlassCard>
            )}

            {activeSection === 'security' && (
              <GlassCard className="p-8 space-y-8">
                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-white uppercase tracking-tight italic">Security & API Keys</h2>
                  <p className="text-xs text-white/40 font-mono uppercase tracking-widest">Secure your workspace and manage external access</p>
                </div>

                <div className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-xs font-black text-white/60 uppercase tracking-widest flex items-center gap-2">
                       <Key size={14} className="text-ryvlace-gold" /> Active API Keys
                    </h3>
                    <div className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-4">
                       <div className="flex items-center justify-between">
                          <div>
                             <p className="text-sm font-bold text-white">Production Intelligence Key</p>
                             <p className="text-[10px] text-white/30 font-mono mt-0.5">Created on May 12, 2024 • Last used 4m ago</p>
                          </div>
                          <div className="flex items-center gap-2">
                             <button className="p-2 rounded-lg hover:bg-white/5 text-white/20 hover:text-white transition-all">
                                <Trash2 size={16} />
                             </button>
                          </div>
                       </div>
                       <div className="relative">
                          <input 
                            type={showApiKey ? "text" : "password"} 
                            readOnly 
                            value="rv_live_8293749283749283749283749283" 
                            className="w-full bg-black/40 border border-white/5 rounded-xl py-3 px-4 text-xs text-ryvlace-gold font-mono pr-12" 
                          />
                          <button 
                            onClick={() => setShowApiKey(!showApiKey)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/20 hover:text-white transition-colors"
                          >
                             {showApiKey ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                       </div>
                    </div>
                    <button className="w-full py-4 border border-dashed border-white/10 rounded-2xl text-[10px] font-black text-white/30 uppercase tracking-[0.2em] hover:border-ryvlace-blue/50 hover:text-ryvlace-blue transition-all flex items-center justify-center gap-2">
                       <Plus size={14} />
                       Generate New API Key
                    </button>
                  </div>

                  <div className="p-6 rounded-2xl bg-ryvlace-pink/5 border border-ryvlace-pink/10 space-y-4">
                    <h3 className="text-sm font-bold text-ryvlace-pink uppercase tracking-tight flex items-center gap-2">
                       <Smartphone size={16} /> Two-Factor Authentication
                    </h3>
                    <p className="text-xs text-white/50 leading-relaxed">
                       Multi-factor authentication is currently <span className="text-emerald-400 font-bold uppercase">Enabled</span> for your account. This adds an extra layer of security to your engineering intelligence data.
                    </p>
                    <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-[10px] font-black text-white/60 uppercase tracking-widest hover:bg-white/10 transition-all">
                       Configure 2FA
                    </button>
                  </div>
                </div>
              </GlassCard>
            )}

            {activeSection === 'ai' && (
              <GlassCard className="p-8 space-y-8">
                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-white uppercase tracking-tight italic">AI Configuration</h2>
                  <p className="text-xs text-white/40 font-mono uppercase tracking-widest">Fine-tune the intelligence engine for your workspace</p>
                </div>

                <div className="space-y-6">
                  <div className="space-y-4">
                     <label className="text-[10px] font-black text-white/20 uppercase tracking-widest ml-1">Intelligence Model</label>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                          { id: 'v1', name: 'Ryvlace Core 4.0', desc: 'Balanced accuracy and speed.', selected: true },
                          { id: 'v2', name: 'Ryvlace Ultra-Sync', desc: 'Low-latency real-time analysis.', selected: false },
                        ].map((model) => (
                          <div 
                            key={model.id}
                            className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                              model.selected ? 'bg-ryvlace-blue/10 border-ryvlace-blue/30' : 'bg-white/5 border-white/5 hover:border-white/10'
                            }`}
                          >
                             <div className="flex items-center justify-between mb-1">
                                <span className="text-sm font-bold text-white">{model.name}</span>
                                {model.selected && <CheckCircle2 size={14} className="text-ryvlace-blue" />}
                             </div>
                             <p className="text-[10px] text-white/40 font-mono">{model.desc}</p>
                          </div>
                        ))}
                     </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                       <label className="text-[10px] font-black text-white/20 uppercase tracking-widest ml-1">Sensitivity Threshold</label>
                       <span className="text-[10px] font-mono text-ryvlace-blue">0.85 (High)</span>
                    </div>
                    <input type="range" className="w-full h-1.5 bg-white/5 rounded-full appearance-none cursor-pointer accent-ryvlace-blue" />
                    <p className="text-[9px] text-white/20 font-mono uppercase tracking-widest leading-relaxed">
                       Adjusting the threshold controls the &quot;Autonomous Alert&quot; trigger frequency. Higher values result in fewer but more critical notifications.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-4">
                    <div className="flex items-center justify-between">
                       <div>
                          <p className="text-sm font-bold text-white uppercase tracking-tight">Auto-Resolution Intelligence</p>
                          <p className="text-[10px] text-white/30 font-mono mt-0.5">Allow AI to automatically close resolved low-priority alerts.</p>
                       </div>
                       <div className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-ryvlace-blue"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-ryvlace-blue text-white text-[10px] font-black uppercase tracking-widest hover:bg-ryvlace-blue/80 transition-all">
                    <Save size={14} />
                    Apply Intelligence Config
                  </button>
                </div>
              </GlassCard>
            )}

            {activeSection === 'appearance' && (
              <GlassCard className="p-8 space-y-8">
                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-white uppercase tracking-tight italic">Appearance Settings</h2>
                  <p className="text-xs text-white/40 font-mono uppercase tracking-widest">Customize the cinematic interface to your preference</p>
                </div>

                <div className="space-y-8">
                   <div className="space-y-4">
                      <label className="text-[10px] font-black text-white/20 uppercase tracking-widest ml-1">Theme Interface</label>
                      <div className="grid grid-cols-3 gap-4">
                         {['Cinematic Dark', 'Onyx Night', 'Solar Flare'].map((theme, i) => (
                           <div key={theme} className={`aspect-video rounded-2xl border flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${
                             i === 0 ? 'bg-ryvlace-blue/10 border-ryvlace-blue/30' : 'bg-white/5 border-white/5 hover:border-white/10'
                           }`}>
                              <div className={`w-8 h-8 rounded-full ${i === 0 ? 'bg-ryvlace-blue' : i === 1 ? 'bg-white' : 'bg-ryvlace-gold'}`} />
                              <span className="text-[9px] font-black uppercase tracking-widest text-white/60">{theme}</span>
                           </div>
                         ))}
                      </div>
                   </div>

                   <div className="space-y-4">
                      <div className="flex items-center justify-between">
                         <div>
                            <p className="text-sm font-bold text-white uppercase tracking-tight">Animated Background</p>
                            <p className="text-[10px] text-white/30 font-mono mt-0.5">Enable moving stars and grid pulse effects.</p>
                         </div>
                         <div className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" defaultChecked className="sr-only peer" />
                          <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-ryvlace-blue"></div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-white/5">
                         <div>
                            <p className="text-sm font-bold text-white uppercase tracking-tight">Neon Glow Accents</p>
                            <p className="text-[10px] text-white/30 font-mono mt-0.5">Toggle futuristic electric glow around cards.</p>
                         </div>
                         <div className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" defaultChecked className="sr-only peer" />
                          <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-ryvlace-blue"></div>
                        </div>
                      </div>
                   </div>
                </div>
              </GlassCard>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
