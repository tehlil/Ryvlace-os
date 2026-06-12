"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Terminal, Clock, ShieldCheck, AlertTriangle } from "lucide-react";

interface LogEntry {
  timestamp: string;
  level: 'info' | 'error' | 'warn';
  message: string;
}

interface DeploymentLogsProps {
  isOpen: boolean;
  onClose: () => void;
  projectName: string;
  version: string;
  logs: LogEntry[];
}

export const DeploymentLogs = ({ isOpen, onClose, projectName, version, logs }: DeploymentLogsProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl h-[600px] glass border border-white/10 rounded-3xl overflow-hidden flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.5)]"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-ryvlace-blue/20 flex items-center justify-center text-ryvlace-blue">
                  <Terminal size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white uppercase tracking-tight">Deployment Logs</h3>
                  <p className="text-xs text-white/40 font-mono">{projectName} • {version}</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="w-10 h-10 rounded-full hover:bg-white/5 flex items-center justify-center text-white/40 hover:text-white transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-auto p-6 font-mono text-sm bg-black/40">
              <div className="space-y-2">
                {logs.length > 0 ? (
                  logs.map((log, i) => (
                    <div key={i} className="flex gap-4 group">
                      <span className="text-white/20 shrink-0 tabular-nums">[{log.timestamp.split('T')[1].split('.')[0]}]</span>
                      <span className={
                        log.level === 'error' ? 'text-ryvlace-pink' :
                        log.level === 'warn' ? 'text-ryvlace-gold' :
                        'text-emerald-400'
                      }>
                        {log.level.toUpperCase()}
                      </span>
                      <span className="text-white/70 group-hover:text-white transition-colors">{log.message}</span>
                    </div>
                  ))
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-white/20 gap-4 py-20">
                    <Terminal size={40} opacity={0.2} />
                    <p className="uppercase tracking-[0.2em] text-[10px] font-bold">No logs available for this deployment</p>
                  </div>
                )}
                <div className="flex gap-4">
                   <span className="text-white/20 shrink-0 animate-pulse">_</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-white/5 bg-white/5 flex items-center justify-between px-6">
               <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-white/30">
                  <div className="flex items-center gap-1.5">
                     <ShieldCheck size={14} className="text-emerald-500" /> 
                     Build Verified
                  </div>
                  <div className="flex items-center gap-1.5">
                     <Clock size={14} /> 
                     Retention: 30 Days
                  </div>
               </div>
               <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Stream Active</span>
               </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
