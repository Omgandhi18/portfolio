import { useEffect, useState } from "react";
import { Command } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "../data/content";
import { ease } from "../lib/ui";

const links = [
  ["Work", "#work"],
  ["Experience", "#experience"],
  ["Apps", "#apps"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

function SunMoon({ dark }) {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <AnimatePresence mode="wait" initial={false}>
        {dark ? (
          <motion.path
            key="moon"
            d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"
            initial={{ opacity: 0, rotate: -40 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 40 }}
            transition={{ duration: 0.3 }}
            strokeLinejoin="round"
          />
        ) : (
          <motion.g key="sun" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} transition={{ duration: 0.3 }}>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" strokeLinecap="round" />
          </motion.g>
        )}
      </AnimatePresence>
    </svg>
  );
}

export default function Nav({ theme, onToggleTheme, onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={
          "transition-[background-color,border-color,backdrop-filter] duration-500 ease-calm " +
          (scrolled || open ? "border-b border-line bg-paper/80 backdrop-blur-xl" : "border-b border-transparent")
        }
      >
        <nav className="wrap flex h-16 items-center justify-between" aria-label="Main">
          <a href="#top" className="group flex items-baseline gap-0.5 font-serif text-2xl italic" aria-label="Om Gandhi, back to top">
            om
            <span className="inline-block h-2 w-2 rounded-full bg-sun transition-transform duration-500 ease-calm group-hover:-translate-y-2 group-hover:scale-125" />
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="rounded-full px-3.5 py-2 text-sm text-muted transition-colors hover:bg-ink/5 hover:text-ink">
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <button
              onClick={onOpenPalette}
              className="hidden items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs text-muted transition-colors hover:text-ink sm:flex"
              aria-label="Open quick menu"
            >
              <span>Quick menu</span>
              <kbd className="inline-flex items-center gap-0.5 font-mono text-[0.68rem]">
                <Command size={11} strokeWidth={1.75} aria-hidden="true" />K
              </kbd>
            </button>
            <button
              onClick={onToggleTheme}
              className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-ink/5 hover:text-ink"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Lights on" : "Lights off (your eyes will thank you)"}
            >
              <SunMoon dark={theme === "dark"} />
            </button>
            <a href={profile.resume} className="btn-primary hidden !py-2 sm:inline-flex" download>
              Résumé
            </a>
            <button
              className="grid h-9 w-9 place-items-center rounded-full md:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label="Menu"
            >
              <span className="relative block h-3 w-5">
                <span className={"absolute left-0 h-[1.5px] w-5 bg-ink transition-transform duration-300 " + (open ? "top-1.5 rotate-45" : "top-0")} />
                <span className={"absolute left-0 h-[1.5px] w-5 bg-ink transition-transform duration-300 " + (open ? "top-1.5 -rotate-45" : "top-3")} />
              </span>
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease }}
              className="wrap overflow-hidden md:hidden"
            >
              {links.map(([label, href]) => (
                <li key={href}>
                  <a href={href} onClick={() => setOpen(false)} className="block border-t border-line py-4 font-serif text-3xl">
                    {label}
                  </a>
                </li>
              ))}
              <li className="border-t border-line py-5">
                <a href={profile.resume} download className="btn-primary">
                  Download résumé
                </a>
              </li>
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
