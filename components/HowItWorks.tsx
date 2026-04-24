"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, BrainCircuit, CheckCircle2 } from "lucide-react";

const steps = [
  {
    Icon: Mail,
    label: "INPUT",
    title: "Intent arrives",
    description: "Any signal. Email, Slack, brief.",
    color: "#3b82f6",
    bg: "rgba(59,130,246,0.07)",
    border: "rgba(59,130,246,0.2)",
  },
  {
    Icon: BrainCircuit,
    label: "BOS BRAIN",
    title: "Understands & decides",
    description: "Reads context. Maps the workflow.",
    color: "#6366f1",
    bg: "rgba(99,102,241,0.08)",
    border: "rgba(99,102,241,0.25)",
    isCenter: true,
  },
  {
    Icon: CheckCircle2,
    label: "OUTPUT",
    title: "Execution happens",
    description: "Tasks, notifications, updates. Done.",
    color: "#06b6d4",
    bg: "rgba(6,182,212,0.07)",
    border: "rgba(6,182,212,0.2)",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how" ref={ref} className="relative py-40">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/8 mb-6">
            <span className="text-blue-400 text-xs font-semibold tracking-widest uppercase">How It Works</span>
          </div>
          <h2 className="font-syne text-4xl md:text-6xl font-bold text-white tracking-tight">
            Intent in.
            <br />
            <span className="text-zinc-500">Execution out.</span>
          </h2>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-0 mb-20">
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col md:flex-row items-center flex-1 w-full">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.2 }}
                className="flex-1 w-full p-8 rounded-2xl text-center relative group cursor-default"
                style={{ background: step.bg, border: `1px solid ${step.border}`, transition: "border-color 0.3s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = step.color + "60"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = step.border; }}
              >
                {step.isCenter && (
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{ boxShadow: `0 0 40px ${step.color}20`, border: `1px solid ${step.color}40` }} />
                )}
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
                  style={{ background: `${step.color}12`, border: `1px solid ${step.color}25` }}>
                  <step.Icon size={22} style={{ color: step.color }} strokeWidth={1.8} />
                </div>
                <div className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: step.color }}>
                  {step.label}
                </div>
                <div className="text-white font-bold text-lg mb-2">{step.title}</div>
                <p className="text-zinc-500 text-sm leading-relaxed">{step.description}</p>
              </motion.div>

              {i < steps.length - 1 && (
                <motion.div
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + i * 0.2 }}
                  className="flex items-center justify-center w-16 shrink-0 my-4 md:my-0"
                  style={{ transformOrigin: "left" }}
                >
                  <div className="flex items-center gap-1">
                    <div className="w-8 h-px" style={{ background: "linear-gradient(to right, rgba(99,102,241,0.4), rgba(99,102,241,0.8))" }} />
                    <div className="w-0 h-0" style={{
                      borderLeft: "8px solid rgba(99,102,241,0.8)",
                      borderTop: "5px solid transparent",
                      borderBottom: "5px solid transparent",
                    }} />
                  </div>
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
