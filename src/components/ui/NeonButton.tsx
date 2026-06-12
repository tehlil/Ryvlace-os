"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface NeonButtonProps extends HTMLMotionProps<"button"> {
  variant?: "blue" | "purple" | "pink" | "gold";
  glow?: boolean;
}

export const NeonButton = ({
  children,
  className,
  variant = "blue",
  glow = true,
  ...props
}: NeonButtonProps) => {
  const variants = {
    blue: "border-ryvlace-blue/50 text-ryvlace-blue hover:bg-ryvlace-blue/10",
    purple: "border-ryvlace-purple/50 text-ryvlace-purple hover:bg-ryvlace-purple/10",
    pink: "border-ryvlace-pink/50 text-ryvlace-pink hover:bg-ryvlace-pink/10",
    gold: "border-ryvlace-gold/50 text-ryvlace-gold hover:bg-ryvlace-gold/10",
  };

  const glows = {
    blue: "shadow-[0_0_15px_rgba(59,130,246,0.3)]",
    purple: "shadow-[0_0_15px_rgba(124,58,237,0.3)]",
    pink: "shadow-[0_0_15px_rgba(236,72,153,0.3)]",
    gold: "shadow-[0_0_15px_rgba(245,158,11,0.3)]",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "px-6 py-2 rounded-lg border bg-transparent font-medium transition-all duration-300",
        variants[variant],
        glow && glows[variant],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
};
