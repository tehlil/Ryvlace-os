"use client";

import { motion } from "framer-motion";

export const RadarSystem = ({ score = 98 }: { score?: number }) => {
  return (
    <div className="relative w-full aspect-square max-w-[400px] mx-auto overflow-hidden">
      {/* Scanning Grid Overlay */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
           style={{ 
             backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.2) 1px, transparent 1px)',
             backgroundSize: '20px 20px'
           }} 
      />
      
      {/* Radar Background Circles */}
      <div className="absolute inset-0 border border-ryvlace-blue/20 rounded-full" />
      <div className="absolute inset-[15%] border border-ryvlace-blue/15 rounded-full" />
      <div className="absolute inset-[30%] border border-ryvlace-blue/10 rounded-full" />
      <div className="absolute inset-[45%] border border-ryvlace-blue/5 rounded-full" />

      {/* Axis Lines */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-ryvlace-blue/10" />
      <div className="absolute left-1/2 top-0 h-full w-[1px] bg-ryvlace-blue/10" />

      {/* Rotating Sweep Beam with enhanced glow */}
      <motion.div
        className="absolute top-1/2 left-1/2 w-1/2 h-1/2 origin-top-left"
        style={{
          background: "conic-gradient(from 0deg, rgba(59, 130, 246, 0.4) 0deg, rgba(59, 130, 246, 0.1) 45deg, transparent 90deg)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 w-1/2 h-[1px] bg-ryvlace-blue/40 origin-left z-10"
        style={{
            boxShadow: "0 0 10px #3b82f6",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />

      {/* Detected Blips (Simulated Incidents/Deployments) */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-2 w-2 rounded-full bg-ryvlace-gold shadow-[0_0_8px_rgba(245,158,11,0.8)]"
          initial={{
            x: Math.random() * 300 - 150,
            y: Math.random() * 300 - 150,
            opacity: 0,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0.5, 1.2, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: Math.random() * 4,
            ease: "easeInOut",
          }}
          style={{
            top: "50%",
            left: "50%",
          }}
        />
      ))}

      {/* Center Health Score */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          className="text-4xl font-bold text-ryvlace-blue neon-text-blue"
          animate={{
            opacity: [0.8, 1, 0.8, 0.9, 1, 0.7, 1],
            textShadow: [
              "0 0 10px rgba(59, 130, 246, 0.8), 0 0 20px rgba(59, 130, 246, 0.4)",
              "0 0 15px rgba(59, 130, 246, 1), 0 0 30px rgba(59, 130, 246, 0.6)",
              "0 0 10px rgba(59, 130, 246, 0.8), 0 0 20px rgba(59, 130, 246, 0.4)",
            ]
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          {score}
        </motion.span>
        <span className="text-[10px] text-ryvlace-blue/60 uppercase tracking-widest font-mono">
          System Health
        </span>
      </div>
    </div>
  );
};
