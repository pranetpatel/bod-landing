"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function TheShift() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-40 overflow-hidden">
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(37,99,235,0.4), transparent)" }}
      />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/8 mb-6">
            <span className="text-blue-400 text-xs font-semibold tracking-widest uppercase">The Shift</span>
          </div>
          <h2 className="font-syne text-4xl md:text-6xl font-bold text-white tracking-tight">
            Before. After.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 relative">
          <div
            className="hidden lg:block absolute left-1/2 top-8 bottom-8 w-px -translate-x-1/2"
            style={{ background: "linear-gradient(to bottom, transparent, rgba(37,99,235,0.6) 20%, rgba(37,99,235,0.6) 80%, transparent)" }}
          />

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="p-10 lg:pr-20 flex flex-col justify-center min-h-[280px]"
          >
            <div className="flex items-center gap-3 mb-10">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
              <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-widest">Before BOS</h3>
            </div>
            <p className="text-3xl md:text-4xl font-bold text-zinc-400 leading-snug">
              Slack. Drive. Jira.<br />Gmail. Notion. <span className="text-red-400">Chaos.</span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="p-10 lg:pl-20 flex flex-col justify-center min-h-[280px] relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ background: "radial-gradient(ellipse at center, #2563eb, transparent 70%)" }} />
            <div className="relative">
              <div className="flex items-center gap-3 mb-10">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(37,99,235,0.6)]" />
                <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-widest">After BOS</h3>
              </div>
              <p className="text-3xl md:text-4xl font-bold text-white leading-snug">
                One system.<br /><span className="text-blue-400">Full execution.</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
