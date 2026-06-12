"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export const GlassCard = ({ children, className, hoverEffect = true }: GlassCardProps) => {
  return (
    <motion.div
      whileHover={hoverEffect ? { y: -5, borderColor: "rgba(59, 130, 246, 0.4)" } : {}}
      className={cn(
        "glass-card rounded-xl p-6 relative overflow-hidden",
        className
      )}
    >
      {/* Subtle top light reflection */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      {children}
    </motion.div>
  );
};
