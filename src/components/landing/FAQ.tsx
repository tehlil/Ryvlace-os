"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";

const FAQS = [
  {
    q: "How does the AI intelligence engine work?",
    a: "Our engine uses a proprietary rule-based model that analyzes deployment logs, commit history, and system metrics to identify patterns associated with operational risk and productivity bottlenecks."
  },
  {
    q: "Can I integrate with my existing tools?",
    a: "Yes. Ryvlace OS supports native integrations with GitHub, GitLab, Jira, Slack, Vercel, and many more out of the box."
  },
  {
    q: "Is my data secure?",
    a: "Security is our top priority. We use enterprise-grade encryption at rest and in transit, and we offer dedicated environment isolation for our Enterprise customers."
  },
  {
    q: "What metrics do you track?",
    a: "We track DORA metrics, commit velocity, deployment frequency, MTTR, change failure rate, and several proprietary 'engineering health' indicators."
  }
];

export const FAQ = () => {
  return (
    <section className="py-24 relative" id="faq">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">SYSTEM INQUIRIES</h2>
          <p className="text-slate-400">Common questions about the Ryvlace operating system.</p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {FAQS.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <GlassCard className="h-full">
                <h4 className="font-bold text-white mb-3 flex gap-2">
                  <span className="text-ryvlace-blue font-mono">Q:</span> {faq.q}
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                   <span className="text-ryvlace-purple font-mono">A:</span> {faq.a}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
