"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const SLACK_SVG = (
  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="#E01E5A" aria-label="Slack">
    <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z"/>
  </svg>
);

const tools = [
  { name: "Slack",   svgEl: SLACK_SVG,  logoUrl: null as string | null, color: "#E01E5A", pos: { x: -200, y: -80 } },
  { name: "Drive",   svgEl: null, logoUrl: "https://cdn.simpleicons.org/googledrive" as string | null, color: "#0F9D58", pos: { x: 180, y: -120 } },
  { name: "HubSpot", svgEl: null, logoUrl: "https://cdn.simpleicons.org/hubspot/FF7A59" as string | null, color: "#FF7A59", pos: { x: -240, y: 80 } },
  { name: "Jira",    svgEl: null, logoUrl: "https://cdn.simpleicons.org/jira/2684FF" as string | null, color: "#2684FF", pos: { x: 220, y: 60 } },
  { name: "Gmail",   svgEl: null, logoUrl: "https://cdn.simpleicons.org/gmail/EA4335" as string | null, color: "#EA4335", pos: { x: -80, y: 160 } },
  { name: "Notion",  svgEl: null, logoUrl: "https://cdn.simpleicons.org/notion/ffffff" as string | null, color: "#ffffff", pos: { x: 100, y: 180 } },
];

export default function Pain() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="pain" ref={ref} className="relative py-40 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/8 mb-6">
            <span className="text-blue-400 text-xs font-semibold tracking-widest uppercase">The Problem</span>
          </div>
          <h2 className="font-syne text-4xl md:text-6xl font-bold text-white tracking-tight">
            This is how your team
            <br />
            actually works.
          </h2>
        </motion.div>

        <div className="relative h-96 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="absolute z-10 w-20 h-20 rounded-full flex items-center justify-center"
            style={{ border: "1px solid rgba(239,68,68,0.35)", background: "rgba(239,68,68,0.06)", boxShadow: "0 0 30px rgba(239,68,68,0.12)" }}
          >
            <span className="text-xs font-mono font-semibold text-red-400">chaos</span>
          </motion.div>

          {tools.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
              animate={isInView ? { x: tool.pos.x, y: tool.pos.y, opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.4 + i * 0.1, ease: [0.25, 0.4, 0.25, 1] }}
              className="absolute flex flex-col items-center gap-2 cursor-default"
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg p-3 transition-transform hover:scale-110"
                style={{ background: `${tool.color}15`, border: `1px solid ${tool.color}30` }}
              >
                {tool.svgEl ?? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={tool.logoUrl!} alt={tool.name} width={32} height={32} className="w-8 h-8 object-contain" />
                )}
              </div>
              <span className="text-xs text-zinc-500 font-medium">{tool.name}</span>
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 0.1 } : {}}
                transition={{ delay: 1.2 + i * 0.05 }}
                className="absolute top-8 left-8 w-px bg-zinc-600"
                style={{
                  transformOrigin: "top",
                  height: Math.sqrt(tool.pos.x ** 2 + tool.pos.y ** 2),
                  transform: `rotate(${Math.atan2(-tool.pos.y, -tool.pos.x) * (180 / Math.PI) + 90}deg)`,
                }}
              />
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.6 }}
          className="mt-16 text-zinc-500 text-lg font-medium tracking-wide"
        >
          Six tools. Zero coordination.
        </motion.p>
      </div>
    </section>
  );
}
