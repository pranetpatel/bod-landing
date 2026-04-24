"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { Inbox, Zap, Users, ArrowLeftRight } from "lucide-react";

const features = [
  { icon: Inbox,          label: "Unified inbox" },
  { icon: Zap,            label: "Auto-execution" },
  { icon: Users,          label: "Team sync" },
  { icon: ArrowLeftRight, label: "Zero switching" },
];

function ScrollSphere() {
  const { scrollY } = useScroll();
  const [startTop, setStartTop]   = useState(160);
  const [startRight, setStartRight] = useState(100);
  const [mounted, setMounted]     = useState(false);

  useEffect(() => {
    setMounted(true);
    const update = () => {
      setStartTop(Math.max(90, window.innerHeight * 0.38 - 190));
      setStartRight(Math.max(40, window.innerWidth * 0.1));
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const size  = useTransform(scrollY, [0, 400], [380, 80]);
  const top   = useTransform(scrollY, [0, 400], [startTop, 76]);
  const right = useTransform(scrollY, [0, 400], [startRight, 24]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0.75]);

  if (!mounted) return null;

  return (
    <motion.div
      style={{ position: "fixed", top, right, width: size, height: size, zIndex: 40, opacity }}
      className="pointer-events-none"
    >
      {/* Float wrapper */}
      <motion.div
        animate={{ y: [0, -16, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{ width: "100%", height: "100%" }}
      >
        {/* Outer glow halo */}
        <div
          className="absolute inset-0 rounded-full blur-2xl"
          style={{
            background: "radial-gradient(circle, rgba(37,99,235,0.35) 0%, rgba(29,78,216,0.15) 50%, transparent 75%)",
          }}
        />
        {/* Core sphere */}
        <div
          className="absolute inset-0 rounded-full overflow-hidden"
          style={{
            background: "radial-gradient(circle at 30% 30%, #1a3a6e, #000510)",
            boxShadow: "0 0 60px #2563eb, 0 0 120px #1d4ed8, 0 0 200px rgba(37,99,235,0.3)",
          }}
        >
          {/* Slow rotation ring */}
          <div
            className="absolute inset-0 rounded-full opacity-25"
            style={{
              background: "conic-gradient(from 0deg, transparent 0%, rgba(37,99,235,0.9) 20%, transparent 40%, rgba(29,78,216,0.6) 60%, transparent 80%)",
              animation: "sphere-rotate 8s linear infinite",
            }}
          />
          {/* Rim glow */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: "radial-gradient(circle at 50% 50%, transparent 50%, rgba(37,99,235,0.5) 80%, rgba(37,99,235,0.8) 100%)",
            }}
          />
          {/* Specular highlight */}
          <div
            className="absolute rounded-full"
            style={{
              width: "40%", height: "22%",
              top: "20%", left: "25%",
              background: "radial-gradient(ellipse, rgba(255,255,255,0.45) 0%, transparent 70%)",
              filter: "blur(3px)",
              transform: "rotate(-20deg)",
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden pt-20">
      <ScrollSphere />

      {/* Subtle radial bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 70% 40%, rgba(37,99,235,0.07) 0%, transparent 65%)",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center max-w-7xl mx-auto w-full px-6 md:px-12 py-16">
        <div className="max-w-[680px]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/25 bg-blue-500/8 mb-10"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-blue-400 text-sm font-medium">Now in early access</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-syne font-bold tracking-tight leading-[0.9] text-white mb-8"
            style={{ fontSize: "clamp(64px, 8vw, 120px)" }}
          >
            Your agency
            <br />
            runs on 6
            <br />
            <span className="text-blue-500">tools.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="text-base leading-relaxed text-zinc-500 mb-12 max-w-[380px]"
          >
            None of them talk to each other.
            <br />
            BOS fixes that.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center gap-3"
          >
            <a
              href="#cta"
              className="group relative px-8 py-4 rounded-full font-semibold text-white text-base transition-all duration-300 hover:scale-105 overflow-hidden"
              style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)" }}
            >
              <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ boxShadow: "0 0 40px rgba(37,99,235,0.8), 0 0 80px rgba(37,99,235,0.4)" }} />
              <span className="relative z-10">Request Early Access</span>
            </a>
            <a
              href="#pain"
              className="px-8 py-4 rounded-full font-medium text-zinc-400 hover:text-white transition-colors duration-300 border border-zinc-800 hover:border-zinc-600 text-base"
            >
              See how it works
            </a>
          </motion.div>
        </div>
      </div>

      {/* Feature bar */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.75 }}
        className="relative z-10 w-full border-t border-zinc-900"
      >
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <div className="flex items-center divide-x divide-zinc-900">
            {features.map((f, i) => (
              <div key={i} className="flex items-center gap-2.5 px-8 py-5 flex-1 justify-center">
                <f.icon size={15} className="text-blue-500" strokeWidth={2} />
                <span className="text-sm font-medium text-zinc-500 whitespace-nowrap">{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #000)" }} />
    </section>
  );
}
