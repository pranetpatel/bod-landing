"use client";

import { motion, useScroll, useTransform } from "framer-motion";

const navLinks = [
  { label: "How it works", href: "#how" },
  { label: "Why BOS",      href: "#why" },
  { label: "Use cases",    href: "#pain" },
];

function BosLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="1" y="5" width="13" height="13" rx="2.5" stroke="#2563eb" strokeWidth="1.8" />
        <rect x="8" y="1" width="13" height="13" rx="2.5" fill="rgba(37,99,235,0.12)" stroke="#2563eb" strokeWidth="1.8" />
      </svg>
      <span className="font-syne font-bold text-xl text-white tracking-tight">BOS</span>
    </div>
  );
}

export default function Navbar() {
  const { scrollY } = useScroll();
  const bg = useTransform(scrollY, [0, 80], ["rgba(0,0,0,0)", "rgba(0,0,0,0.92)"]);
  const borderOpacity = useTransform(scrollY, [0, 80], ["rgba(255,255,255,0)", "rgba(255,255,255,0.07)"]);

  return (
    <motion.nav
      style={{ backgroundColor: bg, borderBottomColor: borderOpacity }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center px-6 md:px-10 py-4 border-b backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="flex-1"
      >
        <a href="#"><BosLogo /></a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="hidden md:flex items-center gap-8 flex-1 justify-center"
      >
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-sm font-medium text-zinc-500 hover:text-white transition-colors duration-200"
          >
            {link.label}
          </a>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="flex-1 flex items-center gap-3 justify-end"
      >
        <a
          href="#how"
          className="hidden md:inline-flex px-4 py-2 rounded-lg text-sm font-medium text-zinc-500 hover:text-white transition-all duration-200 border border-zinc-800 hover:border-zinc-600"
        >
          Learn more
        </a>
        <a
          href="#cta"
          className="px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all duration-200 hover:scale-[1.03] hover:brightness-110"
          style={{ background: "#2563eb" }}
        >
          Get Access
        </a>
      </motion.div>
    </motion.nav>
  );
}
