"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const INITIAL_MESSAGES = [
  { type: "system", text: "Ryvlace Intelligence OS v1.0.4 initialized." },
  { type: "system", text: "AI Kernel: Active" },
  { type: "system", text: "Scanning engineering environment..." },
];

export const AICommandConsole = () => {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newMessages = [...messages, { type: "user", text: inputValue }];
    setMessages(newMessages);
    setInputValue("");

    // Simulate AI Response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        type: "ai", 
        text: `Executing analysis for: "${inputValue}"... Analysis complete. No critical vulnerabilities found in latest deployment.` 
      }]);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-[400px] glass-card rounded-xl overflow-hidden border border-white/5">
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-white/5">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
          </div>
          <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
            AI Terminal
          </span>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 p-4 font-mono text-sm space-y-2 overflow-y-auto scrollbar-hide"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex gap-2 ${
                msg.type === "system" ? "text-emerald-400/80" :
                msg.type === "ai" ? "text-ryvlace-blue" : "text-white"
              }`}
            >
              <span className="shrink-0 opacity-40">
                {msg.type === "user" ? ">" : "#"}
              </span>
              <span>{msg.text}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <form onSubmit={handleCommand} className="p-4 border-t border-white/5">
        <div className="flex items-center gap-2">
          <span className="text-ryvlace-blue font-mono font-bold animate-pulse">
            _
          </span>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type AI command..."
            className="flex-1 bg-transparent border-none outline-none text-sm font-mono text-white placeholder:text-white/20"
          />
        </div>
      </form>
    </div>
  );
};
