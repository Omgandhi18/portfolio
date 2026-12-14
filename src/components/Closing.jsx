import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUp, ArrowUpRight, CornerDownLeft } from "lucide-react";
import { profile } from "../data/content";
import { Reveal, ease, useCopy, useToast } from "../lib/ui";

/* ---------- Contact ---------- */

export function Contact() {
  const copy = useCopy();
  return (
    <section id="contact" className="relative overflow-hidden bg-[#1E3A33] text-[#F5F2EC] dark:bg-[#16241f]">
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#E8A23A]/25 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-[#7FC4AE]/20 blur-3xl" aria-hidden="true" />
      <div className="wrap relative py-24 sm:py-32">
        <Reveal>
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-[#F5F2EC]/60">Contact</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 max-w-4xl font-serif text-5xl leading-[0.98] tracking-tight sm:text-7xl lg:text-8xl">
            Got an app that needs a calm pair of hands? <em className="text-[#F0B357]">Let's talk.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#F5F2EC]/75">
            I'm open to senior mobile and frontend roles, remote or with relocation. I read every message and reply as soon as I can, ideally before my coffee gets cold.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="btn bg-[#F5F2EC] text-[#1E3A33] hover:bg-[#F0B357]"
          >
            {profile.email}
          </a>
          <button
            onClick={() => copy(profile.email, "Email copied. Your move.")}
            className="btn border border-[#F5F2EC]/25 hover:border-[#F5F2EC]/60"
          >
            Copy email
          </button>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn border border-[#F5F2EC]/25 hover:border-[#F5F2EC]/60">
            LinkedIn <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </a>
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn border border-[#F5F2EC]/25 hover:border-[#F5F2EC]/60">
            GitHub <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */

export function Footer() {
  const toast = useToast();
  const clicks = useRef(0);
  function poke() {
    clicks.current += 1;
    const n = clicks.current;
    if (n === 3) toast("You've found the footer. Not much down here.");
    if (n === 6) toast("Still clicking? You'd make a great QA engineer.");
    if (n === 10) toast("Okay, fine: up, up, down, down, left, right, left, right, B, A.");
  }
  return (
    <footer className="wrap flex flex-col gap-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>
        <button onClick={poke} className="font-serif text-xl italic text-ink" aria-label="Om Gandhi">
          om<span className="text-sun">.</span>
        </button>{" "}
        © {new Date().getFullYear()} Om Gandhi · Ahmedabad
      </p>
      <p className="max-w-md sm:text-right">
        Built with React, Tailwind, Framer Motion and an unreasonable number of coffee breaks. No cookies, no trackers, no dark patterns. Just the dark mode.
      </p>
    </footer>
  );
}

/* ---------- Quick menu (Cmd/Ctrl-K) ---------- */

export function CommandPalette({ open, onClose, onToggleTheme, onConfetti }) {
  const copy = useCopy();
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const keyNav = useRef(false);

  const actions = useMemo(
    () => [
      { label: "See my work", hint: "Section", run: () => go("#work") },
      { label: "Experience", hint: "Section", run: () => go("#experience") },
      { label: "My own apps", hint: "Section", run: () => go("#apps") },
      { label: "About me", hint: "Section", run: () => go("#about") },
      { label: "Get in touch", hint: "Section", run: () => go("#contact") },
      { label: "Download résumé", hint: "PDF", run: () => window.open(profile.resume, "_blank") },
      { label: "Copy email address", hint: "Clipboard", run: () => copy(profile.email, "Email copied. Your move.") },
      { label: "Open GitHub", hint: "Link", run: () => window.open(profile.links.github, "_blank", "noopener") },
      { label: "Open LinkedIn", hint: "Link", run: () => window.open(profile.links.linkedin, "_blank", "noopener") },
      { label: "Toggle dark mode", hint: "Theme", run: onToggleTheme },
      { label: "Celebrate", hint: "Confetti", run: () => onConfetti() },
      { label: "Hire Om", hint: "Recommended", run: () => (window.location.href = `mailto:${profile.email}?subject=Let's%20work%20together`) },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [copy, onToggleTheme, onConfetti]
  );

  function go(hash) {
    document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
  }

  const results = actions.filter((a) => a.label.toLowerCase().includes(q.trim().toLowerCase()));

  useEffect(() => {
    if (open) {
      setQ("");
      setSel(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => setSel(0), [q]);

  // Keep the highlighted item in view when moving with the arrow keys
  useEffect(() => {
    if (!keyNav.current) return;
    keyNav.current = false;
    listRef.current?.querySelector(`[data-index="${sel}"]`)?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  function onKey(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      keyNav.current = true;
      setSel((s) => Math.min(s + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      keyNav.current = true;
      setSel((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter" && results[sel]) {
      results[sel].run();
      onClose();
    } else if (e.key === "Escape") {
      onClose();
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-ink/30 px-4 pt-[16vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.3, ease }}
            onMouseDown={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-card shadow-2xl"
          >
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={onKey}
              placeholder="Where to? Try “hire”"
              className="w-full border-b border-line bg-transparent px-5 py-4 text-base outline-none placeholder:text-muted"
              aria-label="Search actions"
            />
            <ul ref={listRef} className="max-h-80 scroll-py-2 overflow-y-auto p-2" role="listbox">
              {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">Nothing here. Not even a bug.</li>}
              {results.map((a, i) => (
                <li key={a.label} data-index={i} role="option" aria-selected={i === sel}>
                  <button
                    onMouseEnter={() => setSel(i)}
                    onClick={() => {
                      a.run();
                      onClose();
                    }}
                    className={
                      "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors " +
                      (i === sel ? "bg-ink/[0.06] text-ink" : "text-muted")
                    }
                  >
                    {a.label}
                    <span className="font-mono text-[0.68rem] uppercase tracking-wider text-muted">{a.hint}</span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="flex items-center gap-1.5 border-t border-line px-5 py-2.5 font-mono text-[0.68rem] text-muted">
              <ArrowUp size={12} strokeWidth={1.75} aria-hidden="true" />
              <ArrowDown size={12} strokeWidth={1.75} aria-hidden="true" />
              <span>to move ·</span>
              <CornerDownLeft size={12} strokeWidth={1.75} aria-hidden="true" />
              <span>to open · esc to close</span>
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Confetti (Konami code, quick menu) ---------- */

const COLORS = ["#2F6B5B", "#E8A23A", "#D9677B", "#7FC4AE", "#F0B357"];

export function Confetti({ burst }) {
  const [pieces, setPieces] = useState([]);
  useEffect(() => {
    if (!burst) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const items = Array.from({ length: 90 }, (_, i) => ({
      id: burst + "-" + i,
      x: Math.random() * 100,
      dx: ((Math.random() - 0.5) * 40 * vw) / 100,
      fall: vh + 40,
      r: Math.random() * 720 - 360,
      d: 1.6 + Math.random() * 1.4,
      c: COLORS[i % COLORS.length],
      w: 6 + Math.random() * 6,
    }));
    setPieces(items);
    const t = setTimeout(() => setPieces([]), 3600);
    return () => clearTimeout(t);
  }, [burst]);
  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" aria-hidden="true">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="absolute top-0 block rounded-sm"
          style={{ left: p.x + "%", width: p.w, height: p.w * 0.5, background: p.c }}
          initial={{ y: -20, x: 0, rotate: 0, opacity: 1 }}
          animate={{ y: p.fall, x: p.dx, rotate: p.r, opacity: [1, 1, 0.8] }}
          transition={{ duration: p.d, ease: [0.2, 0.6, 0.4, 1] }}
        />
      ))}
    </div>
  );
}
