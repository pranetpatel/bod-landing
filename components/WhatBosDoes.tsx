"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Layers, Zap, BrainCircuit } from "lucide-react";

const CARD: React.CSSProperties = {
  background: "#111111",
  border: "1px solid rgba(255,255,255,0.08)",
  transition: "border-color 0.3s",
};

export default function WhatBosDoes() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const hover = {
    onMouseEnter: (e: React.MouseEvent<HTMLDivElement>) => {
      (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(37,99,235,0.5)";
    },
    onMouseLeave: (e: React.MouseEvent<HTMLDivElement>) => {
      (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.08)";
    },
  };

  return (
    <section ref={ref} className="relative py-40">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/8 mb-6">
            <span className="text-blue-400 text-xs font-semibold tracking-widest uppercase">Capabilities</span>
          </div>
          <h2 className="font-syne text-4xl md:text-6xl font-bold text-white tracking-tight">
            What BOS does
          </h2>
        </motion.div>

        {/* Asymmetric: large card left (3 cols), two stacked right (2 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-3 rounded-2xl p-10 cursor-default relative overflow-hidden flex flex-col justify-between min-h-[340px]"
            style={CARD}
            {...hover}
          >
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ background: "radial-gradient(ellipse at top left, #2563eb, transparent 60%)" }} />
            <div className="relative">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-8"
                style={{ background: "rgba(37,99,235,0.1)", border: "1px solid rgba(37,99,235,0.2)" }}>
                <Layers size={22} className="text-blue-400" strokeWidth={1.8} />
              </div>
              <h3 className="font-syne text-2xl font-bold text-white mb-4">Unified Intelligence</h3>
              <p className="text-base leading-relaxed text-zinc-500">
                Everything across your agency. One view. Every client, task, and conversation — unified and searchable in real time.
              </p>
            </div>
            <div className="absolute bottom-0 right-0 w-48 h-48 opacity-[0.035]"
              style={{
                backgroundImage: "linear-gradient(rgba(37,99,235,1) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,1) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
                maskImage: "radial-gradient(ellipse at bottom right, black 30%, transparent 70%)",
              }}
            />
          </motion.div>

          <div className="lg:col-span-2 flex flex-col gap-4">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="rounded-2xl p-8 cursor-default flex-1 relative overflow-hidden"
              style={CARD}
              {...hover}
            >
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ background: "radial-gradient(ellipse at top left, #7c3aed, transparent 60%)" }} />
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-6"
                style={{ background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.2)" }}>
                <Zap size={18} className="text-violet-400" strokeWidth={1.8} />
              </div>
              <h3 className="font-syne text-xl font-bold text-white mb-3">Automatic Execution</h3>
              <p className="text-sm leading-relaxed text-zinc-500">Tell BOS what you need. It handles the rest.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="rounded-2xl p-8 cursor-default flex-1 relative overflow-hidden"
              style={CARD}
              {...hover}
            >
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ background: "radial-gradient(ellipse at top left, #06b6d4, transparent 60%)" }} />
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-6"
                style={{ background: "rgba(6,182,212,0.1)", border: "1px solid rgba(6,182,212,0.2)" }}>
                <BrainCircuit size={18} className="text-cyan-400" strokeWidth={1.8} />
              </div>
              <h3 className="font-syne text-xl font-bold text-white mb-3">Compounding Memory</h3>
              <p className="text-sm leading-relaxed text-zinc-500">Every decision, client, and context — always remembered.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
