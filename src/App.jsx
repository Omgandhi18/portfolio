import { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import { About, Apps, Experience, Principles, SideQuests, Skills, Stats, Work } from "./components/Sections.jsx";
import { CommandPalette, Confetti, Contact, Footer } from "./components/Closing.jsx";
import { ToastProvider, useTheme, useToast } from "./lib/ui.jsx";

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

let greeted = false;
function greetInspectors() {
  if (greeted) return;
  greeted = true;
  console.log(
    "%cHey, fellow inspector.",
    "font: 600 16px Georgia, serif; color: #2F6B5B;"
  );
  console.log(
    "%cIf you're reading the console, we'd probably get along.\nThe code is on GitHub (github.com/Omgandhi18), and my inbox is omgandhi255@gmail.com.\nNo errors down here. I checked. Twice.",
    "font: 13px ui-monospace, monospace; color: #6B675F; line-height: 1.6;"
  );
}

function Site() {
  const { theme, toggle } = useTheme();
  const toast = useToast();
  const [palette, setPalette] = useState(false);
  const [burst, setBurst] = useState(0);

  const celebrate = useCallback(
    (message = "Confetti for making it this far. Thanks for visiting.") => {
      setBurst(Date.now());
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (message) toast(calm ? "Your device asks for less motion, so the confetti stayed home. Consider yourself celebrated." : message);
    },
    [toast]
  );

  useEffect(() => {
    greetInspectors();
    let seq = [];
    function onKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((p) => !p);
        return;
      }
      seq = [...seq, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-KONAMI.length);
      if (seq.join() === KONAMI.join()) {
        celebrate("Cheat code accepted. +30 lives, +1 job offer?");
        seq = [];
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [celebrate, toast]);

  return (
    <div className="grain">
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <Nav theme={theme} onToggleTheme={toggle} onOpenPalette={() => setPalette(true)} />
      <main>
        <Hero />
        <Stats />
        <Work />
        <Experience />
        <Apps />
        <About />
        <SideQuests />
        <Skills />
        <Principles />
        <Contact />
      </main>
      <Footer />
      <CommandPalette open={palette} onClose={() => setPalette(false)} onToggleTheme={toggle} onConfetti={celebrate} />
      <Confetti burst={burst} />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <Site />
      </ToastProvider>
    </MotionConfig>
  );
}
