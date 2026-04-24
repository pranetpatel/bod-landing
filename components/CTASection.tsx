"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/early-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) { setStatus("success"); setEmail(""); }
      else setStatus("error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="cta" ref={ref} className="relative py-40">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="relative rounded-3xl p-[1px] overflow-hidden"
        >
          <div className="absolute inset-0 rounded-3xl" style={{
            background: "conic-gradient(from var(--angle), #2563eb, #7c3aed, #06b6d4, #2563eb)",
            animation: "spin-border 4s linear infinite",
          }} />

          <div className="relative rounded-[22px] bg-zinc-950 p-10 md:p-14 text-center overflow-hidden">
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(37,99,235,0.12), transparent 70%)" }} />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/25 bg-blue-500/8 mb-8">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-blue-400 text-sm font-medium">Limited early access spots available</span>
              </div>

              <h2 className="font-syne text-4xl md:text-5xl font-bold text-white tracking-tight mb-6 leading-tight">
                Your agency deserves a system
                <br />
                that works as hard as you do.
              </h2>

              <p className="text-zinc-500 text-lg mb-12 max-w-xl mx-auto leading-relaxed">
                Join the agencies already using BOS to reclaim their time, eliminate dropped balls, and finally operate at full capacity.
              </p>

              {status === "success" ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(37,99,235,0.15)", border: "1px solid rgba(37,99,235,0.4)" }}>
                    <CheckCircle2 size={28} className="text-blue-400" />
                  </div>
                  <p className="text-white font-semibold text-lg">You&apos;re on the list.</p>
                  <p className="text-zinc-500">We&apos;ll reach out within 24 hours with next steps.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your work email"
                    required
                    className="w-full flex-1 px-5 py-4 rounded-full bg-zinc-900 border border-zinc-700 text-white placeholder-zinc-600 focus:outline-none focus:border-blue-500 transition-colors text-sm"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="group relative px-7 py-4 rounded-full font-semibold text-white text-sm transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:scale-100 whitespace-nowrap overflow-hidden"
                    style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)" }}
                  >
                    <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ boxShadow: "0 0 30px rgba(37,99,235,0.7)" }} />
                    <span className="relative z-10">
                      {status === "loading" ? "Sending..." : "Get Early Access →"}
                    </span>
                  </button>
                </form>
              )}

              {status === "error" && (
                <p className="text-red-400 text-sm mt-3">Something went wrong. Please try again.</p>
              )}

              <p className="text-zinc-600 text-xs mt-6">
                Join 200+ agencies on the waitlist. No spam ever.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
