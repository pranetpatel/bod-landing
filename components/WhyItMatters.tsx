"use client";

import { motion, useInView, animate } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function CountUp({ to, suffix = "", prefix = "" }: { to: number; suffix?: string; prefix?: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, to, {
      duration: 2.2,
      ease: "easeOut",
      onUpdate: (val) => setDisplay(Math.floor(val)),
    });
    return controls.stop;
  }, [isInView, to]);

  return <span ref={ref}>{prefix}{display}{suffix}</span>;
}

const stats = [
  {
    number: 3,
    suffix: " hrs",
    label: "saved per employee",
    sublabel: "per day",
    color: "#3b82f6",
    description: "15 hrs/week. Per person.",
  },
  {
    number: 0,
    suffix: "",
    label: "dropped handoffs",
    sublabel: "ever",
    color: "#6366f1",
    description: "Every task has an owner.",
  },
  {
    number: 1,
    suffix: "",
    label: "system instead of six",
    sublabel: "tools replaced",
    color: "#06b6d4",
    description: "Cancel five subscriptions.",
  },
];

export default function WhyItMatters() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="why" ref={ref} className="relative py-40">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full opacity-[0.07]"
          style={{ background: "radial-gradient(ellipse, #2563eb, transparent 70%)" }} />
      </div>

      <div className="relative max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/8 mb-6">
            <span className="text-blue-400 text-xs font-semibold tracking-widest uppercase">The Numbers</span>
          </div>
          <h2 className="font-syne text-4xl md:text-6xl font-bold text-white tracking-tight">
            Why it matters.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }}
              className="flex flex-col items-start"
            >
              <div className="font-syne font-black tabular-nums leading-none mb-4"
                style={{ fontSize: "clamp(80px, 10vw, 112px)", color: stat.color, textShadow: `0 0 60px ${stat.color}40` }}>
                <CountUp to={stat.number} suffix={stat.suffix} />
              </div>
              <div className="text-white font-bold text-xl mb-1">{stat.label}</div>
              <div className="text-xs font-semibold tracking-widest uppercase px-2 py-0.5 rounded mb-4"
                style={{ color: stat.color, background: `${stat.color}15` }}>
                {stat.sublabel}
              </div>
              <p className="text-zinc-500 text-sm leading-relaxed">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
