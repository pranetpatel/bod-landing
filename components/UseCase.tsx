"use client";

import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import {
  Inbox, FolderOpen, Users, Zap, BrainCircuit,
  CheckCircle2, ChevronRight,
} from "lucide-react";

type Tab = "demo" | "dashboard";

// ─── Shared types ─────────────────────────────────────────────────────────────
interface FeedItem {
  id: number;
  tool: string;
  toolColor: string;
  title: string;
  detail: string;
  done: boolean;
}

const FEED_SEQUENCE: Omit<FeedItem, "done">[] = [
  { id: 0, tool: "BOS",     toolColor: "#2563eb", title: "Reading intent...",   detail: "High-value inbound. $40k brand project." },
  { id: 1, tool: "Jira",    toolColor: "#0052CC", title: "Project created",     detail: "\"Meridian Creative — Brand & Web\" · 5 milestones auto-generated" },
  { id: 2, tool: "Slack",   toolColor: "#E01E5A", title: "Team notified",       detail: "@Sarah @James flagged in #new-business" },
  { id: 3, tool: "Drive",   toolColor: "#0F9D58", title: "Proposal started",    detail: "\"Meridian Creative Proposal v1\" created" },
  { id: 4, tool: "HubSpot", toolColor: "#FF7A59", title: "Deal logged",         detail: "$40,000 · Stage: Proposal · Follow-up: Friday" },
  { id: 5, tool: "Email",   toolColor: "#EA4335", title: "Auto-reply sent",     detail: "\"Thanks Sarah, expect a proposal by Friday.\"" },
];

// ─── Tool pill ────────────────────────────────────────────────────────────────
function ToolPill({ label, color }: { label: string; color: string }) {
  return (
    <span className="inline-block px-1.5 py-0.5 rounded font-semibold shrink-0"
      style={{ background: `${color}18`, color, border: `1px solid ${color}30`, fontSize: "10px" }}>
      {label}
    </span>
  );
}

// ─── Spinner ──────────────────────────────────────────────────────────────────
function Spinner() {
  return (
    <svg className="animate-spin" width="12" height="12" viewBox="0 0 12 12" fill="none">
      <circle cx="6" cy="6" r="5" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
      <path d="M11 6A5 5 0 0 0 6 1" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// ─── Green check icon ─────────────────────────────────────────────────────────
function GreenCheck({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" className="shrink-0">
      <circle cx="7" cy="7" r="6.5" fill="rgba(34,197,94,0.15)" stroke="#22c55e" strokeWidth="1" />
      <path d="M4.5 7l2 2 3-3" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Toggle switch ────────────────────────────────────────────────────────────
function Toggle({ on }: { on: boolean }) {
  return (
    <div className="relative shrink-0" style={{ width: 28, height: 16 }}>
      <div className="absolute inset-0 rounded-full transition-colors duration-200"
        style={{ background: on ? "#2563eb" : "rgba(255,255,255,0.1)" }} />
      <div className="absolute top-[2px] rounded-full transition-all duration-200"
        style={{ width: 12, height: 12, background: "#fff", left: on ? 14 : 2 }} />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// DEMO VIEW
// ═══════════════════════════════════════════════════════════════════════════════

function InboxPanel({ itemVisible, highlighted, processing }: {
  itemVisible: boolean; highlighted: boolean; processing: boolean;
}) {
  return (
    <div className="flex flex-col h-full" style={{ borderRight: "1px solid rgba(255,255,255,0.08)" }}>
      <div className="px-4 py-3 border-b flex items-center justify-between shrink-0" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
        <span className="text-xs font-bold text-white tracking-widest uppercase">Inbox</span>
        <span className="text-xs text-zinc-600">All sources</span>
      </div>
      <div className="flex-1 overflow-hidden relative">
        <div className="flex items-start gap-2.5 px-3 py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
          <div className="w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-xs font-bold mt-0.5"
            style={{ background: "rgba(99,102,241,0.2)", color: "#818cf8" }}>T</div>
          <div className="min-w-0">
            <div className="text-xs font-medium text-zinc-400 truncate">Tom @ AgencyFlow</div>
            <div className="text-xs text-zinc-600 truncate">Q3 recap — creative direction</div>
          </div>
          <span className="text-xs text-zinc-700 shrink-0 ml-auto">2h</span>
        </div>
        <AnimatePresence>
          {itemVisible && (
            <motion.div key="sarah"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.25, 0.4, 0.25, 1] }}
              className="overflow-hidden shrink-0"
            >
              <div className="flex items-start gap-2.5 px-3 py-3 border-b relative"
                style={{
                  borderColor: "rgba(255,255,255,0.05)",
                  borderLeft: highlighted ? "2px solid #2563eb" : "2px solid transparent",
                  background: highlighted ? "rgba(37,99,235,0.08)" : "transparent",
                  transition: "background 0.4s, border-left-color 0.3s",
                }}>
                <div className="w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-xs font-bold mt-0.5"
                  style={{ background: "rgba(34,197,94,0.2)", color: "#4ade80" }}>S</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="text-xs font-semibold text-white truncate">Sarah @ Meridian</span>
                    <ToolPill label="Gmail" color="#EA4335" />
                  </div>
                  <div className="text-xs font-medium text-zinc-300 truncate">Full rebrand — $40k, 8 weeks</div>
                  <div className="text-xs text-zinc-600 truncate mt-0.5">Hi there, we&apos;d like to kick off a full brand overhaul...</div>
                </div>
              </div>
              {processing && (
                <div className="flex items-center gap-1.5 px-4 py-2" style={{ background: "rgba(37,99,235,0.05)" }}>
                  <Spinner />
                  <span className="text-xs text-blue-400 font-medium">Processing...</span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
        {[
          { av: "J", bg: "rgba(251,146,60,0.2)", color: "#fb923c", name: "James Chen", subj: "Design review · homepage" },
          { av: "A", bg: "rgba(148,163,184,0.15)", color: "#94a3b8", name: "Alex Thompson", subj: "Client update October" },
        ].map((e, i) => (
          <div key={i} className="flex items-start gap-2.5 px-3 py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
            <div className="w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-xs font-bold mt-0.5"
              style={{ background: e.bg, color: e.color }}>{e.av}</div>
            <div className="min-w-0">
              <div className="text-xs text-zinc-500 truncate">{e.name}</div>
              <div className="text-xs text-zinc-700 truncate">{e.subj}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ExecutionPanel({ items, showResult }: { items: FeedItem[]; showResult: boolean }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [items, showResult]);

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 py-3 border-b shrink-0 flex items-center gap-2" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
        <span className="text-xs font-bold text-white tracking-widest uppercase">BOS is handling this</span>
      </div>
      <div ref={scrollRef} className="flex-1 px-5 py-4 space-y-2.5 overflow-y-auto" style={{ scrollBehavior: "smooth" }}>
        <AnimatePresence initial={false}>
          {items.map((item) => (
            <motion.div key={item.id}
              initial={{ opacity: 0, x: 16, y: 4 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.35, ease: [0.25, 0.4, 0.25, 1] }}
              className="flex items-start gap-3 rounded-lg px-3 py-2"
              style={{
                background: item.done ? "rgba(255,255,255,0.02)" : "rgba(37,99,235,0.07)",
                border: `1px solid ${item.done ? "rgba(255,255,255,0.04)" : "rgba(37,99,235,0.15)"}`,
                transition: "background 0.4s, border-color 0.4s",
              }}>
              <div className="shrink-0 mt-0.5">
                {item.done ? <GreenCheck /> : (
                  <svg className="animate-spin" width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <circle cx="7" cy="7" r="5.5" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
                    <path d="M12.5 7A5.5 5.5 0 0 0 7 1.5" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <ToolPill label={item.tool} color={item.toolColor} />
                  <span className="text-xs font-semibold text-white">{item.title}</span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: "#888" }}>{item.detail}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <AnimatePresence>
          {showResult && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="rounded-lg px-4 py-4 mt-1"
              style={{ background: "rgba(37,99,235,0.06)", border: "1px solid rgba(37,99,235,0.18)" }}>
              <div className="flex items-center gap-2 mb-2">
                <GreenCheck />
                <span className="text-xs font-bold text-blue-400 tracking-widest uppercase">Complete</span>
                <span className="ml-auto text-xs font-mono" style={{ color: "#555" }}>61s</span>
              </div>
              <div className="text-base font-bold text-white mb-1">You did nothing.</div>
              <div className="text-xs leading-relaxed" style={{ color: "#888" }}>
                BOS read Sarah&apos;s email, created a Jira project with 5 milestones, alerted your team on Slack, drafted the proposal doc in Drive, and logged the deal in HubSpot — all before your coffee got cold.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// DASHBOARD VIEW
// ═══════════════════════════════════════════════════════════════════════════════

const OVERNIGHT_ACTIONS = [
  { tool: "Slack",   color: "#E01E5A", action: "Weekly standup agenda sent to #team" },
  { tool: "HubSpot", color: "#FF7A59", action: "3 deals moved to follow-up stage" },
  { tool: "Drive",   color: "#0F9D58", action: "Client report compiled for Meridian Creative" },
  { tool: "Gmail",   color: "#EA4335", action: "2 inbound leads auto-replied and logged" },
  { tool: "Jira",    color: "#0052CC", action: "8 overdue tasks flagged to owners" },
];

const CLIENTS = [
  { name: "Meridian Creative", project: "Brand & Web",     status: "In Progress",        statusColor: "#3b82f6", dot: "#4ade80", last: "2 min ago" },
  { name: "TechFlow Inc",      project: "SEO Campaign",    status: "Awaiting Approval",  statusColor: "#f59e0b", dot: "#fbbf24", last: "1 hr ago" },
  { name: "Nova Studio",       project: "Social Content",  status: "Active",             statusColor: "#22c55e", dot: "#4ade80", last: "3 hr ago" },
];

const AUTOMATIONS = [
  { label: "New inbound → Create Jira + Notify Slack" },
  { label: "Deal won → Send onboarding email" },
  { label: "Weekly → Compile client reports" },
];

const SIDEBAR_NAV = [
  { Icon: Inbox,       label: "Inbox",       badge: true,  active: false },
  { Icon: FolderOpen,  label: "Projects",    badge: false, active: false },
  { Icon: Users,       label: "Clients",     badge: false, active: false },
  { Icon: Zap,         label: "Automations", badge: false, active: false },
  { Icon: BrainCircuit,label: "Memory",      badge: false, active: false },
];

function DashboardView() {
  return (
    <div className="flex h-full" style={{ fontFamily: "system-ui,sans-serif" }}>

      {/* Left sidebar */}
      <div className="flex flex-col shrink-0 py-3" style={{ width: "15%", borderRight: "1px solid rgba(255,255,255,0.07)", background: "#080808" }}>
        {/* Logo */}
        <div className="flex items-center gap-1.5 px-3 mb-5">
          <svg width="14" height="14" viewBox="0 0 22 22" fill="none">
            <rect x="1" y="5" width="13" height="13" rx="2.5" stroke="#2563eb" strokeWidth="2" />
            <rect x="8" y="1" width="13" height="13" rx="2.5" fill="rgba(37,99,235,0.15)" stroke="#2563eb" strokeWidth="2" />
          </svg>
          <span className="font-bold text-white text-xs">BOS</span>
        </div>

        {/* Nav */}
        <div className="flex-1 flex flex-col gap-0.5 px-1.5">
          {SIDEBAR_NAV.map(({ Icon, label, badge }, i) => (
            <div key={i}
              className="flex items-center gap-2 px-2 py-1.5 rounded-md cursor-default relative"
              style={{
                background: i === 0 ? "rgba(37,99,235,0.15)" : "transparent",
                color: i === 0 ? "#fff" : "#555",
              }}>
              {i === 0 && <div className="absolute left-0 top-1 bottom-1 w-[2px] rounded-full" style={{ background: "#2563eb" }} />}
              <Icon size={12} strokeWidth={i === 0 ? 2 : 1.5} />
              <span style={{ fontSize: "10px", fontWeight: i === 0 ? 600 : 400 }}>{label}</span>
              {badge && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full" style={{ background: "#2563eb" }} />
              )}
            </div>
          ))}
        </div>

        {/* User */}
        <div className="px-2 pt-3 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
              style={{ background: "rgba(37,99,235,0.25)", color: "#60a5fa", fontSize: "9px" }}>A</div>
            <div className="min-w-0">
              <div className="text-white font-semibold leading-none truncate" style={{ fontSize: "9px" }}>Agency Pro</div>
              <div className="text-zinc-600 leading-none mt-0.5 truncate" style={{ fontSize: "8px" }}>your@agency.com</div>
            </div>
          </div>
        </div>
      </div>

      {/* Middle panel — Today's Execution */}
      <div className="flex flex-col" style={{ width: "45%", borderRight: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="px-4 pt-4 pb-3 border-b shrink-0" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
          <div className="text-white font-bold mb-0.5" style={{ fontSize: "11px" }}>Good morning.</div>
          <div style={{ color: "#555", fontSize: "10px" }}>BOS handled 12 things while you slept.</div>
        </div>
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-1.5">
          {OVERNIGHT_ACTIONS.map((item, i) => (
            <div key={i} className="flex items-start gap-2.5 rounded-lg px-2.5 py-2"
              style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.04)" }}>
              <GreenCheck size={13} />
              <div className="flex items-center gap-1.5 min-w-0 flex-1">
                <ToolPill label={item.tool} color={item.color} />
                <span className="text-zinc-400 truncate" style={{ fontSize: "10px" }}>{item.action}</span>
              </div>
            </div>
          ))}
          <div className="flex justify-end pt-1">
            <button className="flex items-center gap-0.5 transition-colors" style={{ color: "#555", fontSize: "10px" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#3b82f6"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "#555"; }}>
              View all <ChevronRight size={10} />
            </button>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Active Clients */}
        <div className="flex flex-col" style={{ flex: "1 1 50%", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="px-3 py-2.5 border-b shrink-0 flex items-center justify-between" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
            <span className="text-white font-bold" style={{ fontSize: "10px" }}>Active Clients</span>
            <span style={{ color: "#555", fontSize: "9px" }}>3 active</span>
          </div>
          <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1.5">
            {CLIENTS.map((c, i) => (
              <div key={i} className="rounded-lg px-2.5 py-2 cursor-default"
                style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.04)" }}>
                <div className="flex items-center justify-between gap-1 mb-0.5">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: c.dot }} />
                    <span className="text-white font-semibold truncate" style={{ fontSize: "10px" }}>{c.name}</span>
                  </div>
                  <span className="shrink-0 px-1.5 py-0.5 rounded font-semibold"
                    style={{ background: `${c.statusColor}15`, color: c.statusColor, fontSize: "8px", border: `1px solid ${c.statusColor}25` }}>
                    {c.status}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span style={{ color: "#555", fontSize: "9px" }}>{c.project}</span>
                  <span style={{ color: "#444", fontSize: "9px" }}>{c.last}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Automations Running */}
        <div className="flex flex-col" style={{ flex: "1 1 50%" }}>
          <div className="px-3 py-2.5 border-b shrink-0 flex items-center justify-between" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
            <span className="text-white font-bold" style={{ fontSize: "10px" }}>Automations Running</span>
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#22c55e" }} />
              <span style={{ color: "#22c55e", fontSize: "9px" }}>3 active</span>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1.5">
            {AUTOMATIONS.map((a, i) => (
              <div key={i} className="flex items-center gap-2.5 rounded-lg px-2.5 py-2"
                style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.04)" }}>
                <Toggle on={true} />
                <span className="flex-1 min-w-0 truncate" style={{ color: "#888", fontSize: "10px" }}>{a.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN EXPORT
// ═══════════════════════════════════════════════════════════════════════════════

export default function UseCase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const [tab, setTab]                     = useState<Tab>("demo");
  const [itemVisible, setItemVisible]     = useState(false);
  const [highlighted, setHighlighted]     = useState(false);
  const [processing, setProcessing]       = useState(false);
  const [feedItems, setFeedItems]         = useState<FeedItem[]>([]);
  const [showResult, setShowResult]       = useState(false);
  const [done, setDone]                   = useState(false);
  const [runKey, setRunKey]               = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const run = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setItemVisible(false);
    setHighlighted(false);
    setProcessing(false);
    setFeedItems([]);
    setShowResult(false);
    setDone(false);

    const at = (ms: number, fn: () => void) => { timers.current.push(setTimeout(fn, ms)); };

    at(400,  () => setItemVisible(true));
    at(1100, () => setHighlighted(true));
    at(1700, () => setProcessing(true));

    FEED_SEQUENCE.forEach((item, i) => {
      const base = 2400 + i * 1800;
      at(base, () => { setFeedItems(prev => [...prev, { ...item, done: false }]); });
      if (i > 0) {
        at(base, () => { setFeedItems(prev => prev.map(f => f.id === i - 1 ? { ...f, done: true } : f)); });
      }
    });

    const lastItemTime = 2400 + (FEED_SEQUENCE.length - 1) * 1800;
    at(lastItemTime + 1400, () => {
      setFeedItems(prev => prev.map(f => ({ ...f, done: true })));
      setProcessing(false);
    });
    at(lastItemTime + 2200, () => setShowResult(true));
    at(lastItemTime + 3000, () => setDone(true));
  }, []);

  useEffect(() => {
    if (isInView) run();
    return () => timers.current.forEach(clearTimeout);
  }, [isInView, run]);

  useEffect(() => { if (runKey > 0) run(); }, [runKey, run]);

  return (
    <section ref={sectionRef} className="relative py-40">
      <div className="max-w-5xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-10"
        >
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/8 mb-6">
            <span className="text-blue-400 text-xs font-semibold tracking-widest uppercase">Watch It Work</span>
          </div>
          <h2 className="font-syne text-4xl md:text-5xl font-bold text-white tracking-tight">
            One system. Every tool.
            <br />
            <span className="text-zinc-500">Zero switching.</span>
          </h2>
        </motion.div>

        {/* Tab toggle */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center mb-6"
        >
          <div className="flex items-center p-1 rounded-full gap-1"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
            {(["demo", "dashboard"] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-200"
                style={{
                  background: tab === t ? "#2563eb" : "transparent",
                  color: tab === t ? "#fff" : "#666",
                }}
              >
                {t === "demo" ? "Watch it work" : "See the dashboard"}
              </button>
            ))}
          </div>
        </motion.div>

        {/* MacBook frame */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="rounded-xl overflow-hidden shadow-2xl"
          style={{ border: "1px solid rgba(255,255,255,0.09)", background: "#0a0a0a" }}
        >
          {/* Chrome bar */}
          <div className="flex items-center gap-3 px-4 py-2.5 shrink-0"
            style={{ background: "#141414", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full" style={{ background: "#FF5F57" }} />
              <div className="w-3 h-3 rounded-full" style={{ background: "#FEBC2E" }} />
              <div className="w-3 h-3 rounded-full" style={{ background: "#28C840" }} />
            </div>
            <div className="flex-1 flex justify-center">
              <div className="w-2 h-2 rounded-full" style={{ background: "rgba(255,255,255,0.15)" }} />
            </div>
            <div className="flex items-center gap-1.5 text-xs font-mono" style={{ color: "#555" }}>
              {tab === "dashboard" ? (
                <>
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#22c55e" }} />
                  <span style={{ color: "#444" }}>app.bos.ai — Live preview</span>
                </>
              ) : (
                <>
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                  bos.ai
                </>
              )}
            </div>
          </div>

          {/* Content — fades between views */}
          <div className="relative" style={{ height: "500px" }}>
            <AnimatePresence mode="wait">
              {tab === "demo" ? (
                <motion.div key="demo" className="absolute inset-0 flex"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}>
                  <div className="w-[30%] shrink-0 h-full overflow-hidden">
                    <InboxPanel itemVisible={itemVisible} highlighted={highlighted} processing={processing} />
                  </div>
                  <div className="flex-1 h-full overflow-hidden">
                    <ExecutionPanel items={feedItems} showResult={showResult} />
                  </div>
                </motion.div>
              ) : (
                <motion.div key="dashboard" className="absolute inset-0"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}>
                  <DashboardView />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Replay — only visible on demo tab when done */}
        <div className="flex items-center justify-center mt-4 h-9">
          <AnimatePresence>
            {tab === "demo" && done && (
              <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }} className="flex items-center gap-3">
                <button
                  onClick={() => setRunKey(k => k + 1)}
                  className="text-xs text-zinc-500 hover:text-white transition-colors border border-zinc-800 hover:border-zinc-600 px-3 py-1.5 rounded-full flex items-center gap-1.5"
                >
                  ↺ Replay
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
