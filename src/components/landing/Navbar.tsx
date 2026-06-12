"use client";

import { motion } from "framer-motion";
import { NeonButton } from "@/components/ui/NeonButton";
import Link from "next/link";

export const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6"
    >
      <div className="container max-w-7xl flex items-center justify-between glass border border-white/10 rounded-2xl px-8 py-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-ryvlace-blue flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)]">
            <span className="text-white font-black text-xl italic">R</span>
          </div>
          <span className="text-white font-black tracking-tighter text-xl uppercase italic">Ryvlace</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest text-slate-400">
          <Link href="#features" className="hover:text-ryvlace-blue transition-colors">Features</Link>
          <Link href="#testimonials" className="hover:text-ryvlace-blue transition-colors">Testimonials</Link>
          <Link href="#pricing" className="hover:text-ryvlace-blue transition-colors">Pricing</Link>
          <Link href="#faq" className="hover:text-ryvlace-blue transition-colors">System</Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/auth/login" className="text-sm font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors">Login</Link>
          <NeonButton variant="blue" className="hidden sm:block text-xs py-2 px-6">
            Access System
          </NeonButton>
        </div>
      </div>
    </motion.nav>
  );
};
