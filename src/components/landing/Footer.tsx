"use client";

import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="py-20 border-t border-white/5 relative overflow-hidden">
      <div className="container px-4 mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-ryvlace-blue flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                <span className="text-white font-black text-xl italic">R</span>
              </div>
              <span className="text-white font-black tracking-tighter text-xl uppercase italic">Ryvlace</span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed">
              The futuristic engineering operating system designed for high-performing teams.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Capabilities</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><Link href="#" className="hover:text-ryvlace-blue transition-colors">Mission Control</Link></li>
              <li><Link href="#" className="hover:text-ryvlace-blue transition-colors">AI Intelligence</Link></li>
              <li><Link href="#" className="hover:text-ryvlace-blue transition-colors">Risk Detection</Link></li>
              <li><Link href="#" className="hover:text-ryvlace-blue transition-colors">Team Analytics</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Platform</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><Link href="#" className="hover:text-ryvlace-blue transition-colors">Integrations</Link></li>
              <li><Link href="#" className="hover:text-ryvlace-blue transition-colors">API Docs</Link></li>
              <li><Link href="#" className="hover:text-ryvlace-blue transition-colors">Security</Link></li>
              <li><Link href="#" className="hover:text-ryvlace-blue transition-colors">Status</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><Link href="#" className="hover:text-ryvlace-blue transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-ryvlace-blue transition-colors">Contact</Link></li>
              <li><Link href="#" className="hover:text-ryvlace-blue transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-ryvlace-blue transition-colors">Legal</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-[10px] uppercase tracking-[0.2em] text-slate-600 font-mono">
          <p>© 2026 RYVLACE INTELLIGENCE OS. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
      
      {/* Footer background glow */}
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-full h-40 bg-ryvlace-blue/5 blur-[100px] -z-10" />
    </footer>
  );
};
