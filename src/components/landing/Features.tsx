"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Cpu, Zap, Shield, BarChart3, Users, Globe } from "lucide-react";

const FEATURES = [
  {
    icon: <Cpu className="text-ryvlace-blue" />,
    title: "AI Risk Detection",
    description: "Detect operational risks before they become incidents. AI scans your deployment pipeline for anomalies and pattern deviations."
  },
  {
    icon: <Zap className="text-ryvlace-gold" />,
    title: "Mission Control",
    description: "A cinematic real-time dashboard that unifies deployments, health metrics, and team activity into a single high-density view."
  },
  {
    icon: <BarChart3 className="text-ryvlace-purple" />,
    title: "Engineering Health",
    description: "Visualize team productivity, velocity, and burn-out indicators with data-driven insights that matter."
  },
  {
    icon: <Shield className="text-emerald-400" />,
    title: "Operational Security",
    description: "Correlate security alerts with business impact. Monitor access patterns and sensitive environment changes in real-time."
  },
  {
    icon: <Users className="text-ryvlace-pink" />,
    title: "Team Intelligence",
    description: "Break down silos and understand collaboration patterns across your organization with advanced team analytics."
  },
  {
    icon: <Globe className="text-sky-400" />,
    title: "Global Visibility",
    description: "Monitor multi-cloud and multi-region deployments from one central command. Complete visibility into your global infrastructure."
  }
];

export const Features = () => {
  return (
    <section className="py-24 relative overflow-hidden" id="features">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">ENGINEERED FOR EXCELLENCE</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Everything you need to monitor, analyze, and optimize your engineering organization in one unified, futuristic operating system.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <GlassCard className="h-full group">
                <div className="h-12 w-12 rounded-lg bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:border-ryvlace-blue/30 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
