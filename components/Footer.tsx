export default function Footer() {
  return (
    <footer className="border-t border-zinc-900 py-10 px-6">
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-4 text-sm">
        <div className="flex items-center gap-2.5">
          <svg width="18" height="18" viewBox="0 0 22 22" fill="none">
            <rect x="1" y="5" width="13" height="13" rx="2.5" stroke="#2563eb" strokeWidth="1.8" />
            <rect x="8" y="1" width="13" height="13" rx="2.5" fill="rgba(37,99,235,0.12)" stroke="#2563eb" strokeWidth="1.8" />
          </svg>
          <span className="font-syne font-bold text-base text-white">BOS</span>
        </div>
        <p className="text-zinc-600 text-xs text-center">
          © 2025 GENIE AI. Building the future of work.
        </p>
        <div className="flex gap-6 text-xs text-zinc-600">
          <a href="#" className="hover:text-zinc-400 transition-colors">Privacy</a>
          <a href="#" className="hover:text-zinc-400 transition-colors">Terms</a>
          <a href="mailto:hello@getbos.ai" className="hover:text-zinc-400 transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}
