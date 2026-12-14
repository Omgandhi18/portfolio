import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { hero, marquee, phoneFeed, profile } from "../data/content";
import { ease } from "../lib/ui";

function istNow() {
  return new Date(new Date().toLocaleString("en-US", { timeZone: profile.timezone }));
}

function useClock() {
  const [now, setNow] = useState(istNow);
  useEffect(() => {
    const t = setInterval(() => setNow(istNow()), 15000);
    return () => clearInterval(t);
  }, []);
  return now;
}

function doing(hour) {
  if (hour < 7) return "probably asleep";
  if (hour < 10) return "on my first coffee";
  if (hour < 13) return "probably shipping";
  if (hour < 14) return "at lunch, thinking about code";
  if (hour < 19) return "probably reviewing PRs";
  if (hour < 23) return "probably tinkering";
  return "should be asleep";
}

const toneDot = { sage: "bg-sage", sun: "bg-sun", ink: "bg-ink" };

function Phone() {
  const reduce = useReducedMotion();
  const now = useClock();
  const [start, setStart] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setStart((s) => s + 1), 2800);
    return () => clearInterval(t);
  }, [reduce]);

  const visible = [0, 1, 2].map((i) => {
    const n = phoneFeed.length;
    const idx = (((start - i) % n) + n) % n;
    return { ...phoneFeed[idx], key: start - i };
  });

  const time = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  const date = now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });

  return (
    <div className="relative mx-auto w-[280px] sm:w-[300px]" aria-hidden="true">
      <div className="absolute -inset-10 -z-10 rounded-full bg-sage/20 blur-3xl" />
      <div className="absolute -right-6 bottom-10 -z-10 h-40 w-40 rounded-full bg-sun/25 blur-3xl" />
      <div className="rounded-[3rem] border border-ink/15 bg-ink/90 p-2.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.45)] dark:bg-black">
        <div className="relative h-[560px] overflow-hidden rounded-[2.5rem] bg-gradient-to-b from-[#2b4d44] via-[#3c6a5d] to-[#d6a35c] sm:h-[600px]">
          <div className="absolute left-1/2 top-3 h-7 w-24 -translate-x-1/2 rounded-full bg-black" />
          <div className="flex justify-between px-7 pt-4 text-[11px] font-semibold text-white/90">
            <span>{time}</span>
            <span className="flex items-center gap-1">
              <span>5G</span>
              <span className="inline-block h-2.5 w-5 rounded-sm border border-white/80 p-px">
                <span className="block h-full w-[78%] rounded-[1px] bg-white/90" />
              </span>
            </span>
          </div>
          <div className="mt-12 text-center text-white">
            <p className="text-sm font-medium opacity-80">{date}</p>
            <p className="font-sans text-7xl font-semibold tracking-tight">{time}</p>
          </div>

          <div className="absolute inset-x-3 top-[230px] space-y-2.5 sm:top-[250px]">
            <AnimatePresence initial={false} mode="popLayout">
              {visible.map((n, i) => (
                <motion.div
                  key={n.key}
                  layout
                  initial={{ opacity: 0, y: -30, scale: 0.92 }}
                  animate={{ opacity: 1 - i * 0.18, y: 0, scale: 1 - i * 0.02 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
                  transition={{ duration: 0.6, ease }}
                  className="rounded-2xl bg-white/75 p-3 text-[#1b1a17] shadow-sm backdrop-blur-md"
                >
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-wide text-black/50">
                    <span className="flex items-center gap-1.5">
                      <span className={"h-2 w-2 rounded-full " + (toneDot[n.tone] ?? "bg-sage")} />
                      {n.app}
                    </span>
                    <span>now</span>
                  </div>
                  <p className="mt-1 text-[13px] font-semibold leading-snug">{n.title}</p>
                  <p className="text-[12px] text-black/60">{n.body}</p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="absolute bottom-2 left-1/2 h-1 w-28 -translate-x-1/2 rounded-full bg-white/80" />
        </div>
      </div>
    </div>
  );
}

const word = {
  hidden: { y: "110%" },
  show: (i) => ({ y: "0%", transition: { duration: 0.9, ease, delay: 0.15 + i * 0.06 } }),
};

function Line({ text, offset = 0, className = "" }) {
  return (
    <span className={"block " + className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span className="inline-block" variants={word} custom={i + offset} initial="hidden" animate="show">
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const now = useClock();
  const { scrollY } = useScroll();
  const phoneY = useTransform(scrollY, [0, 600], [0, -60]);
  const reduce = useReducedMotion();
  const aCount = hero.titleA.split(" ").length;

  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="wrap grid items-center gap-14 pb-16 lg:grid-cols-[1.15fr_0.85fr] lg:pb-24">
        <div>
          <motion.a
            href="#contact"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-card/70 py-1.5 pl-2 pr-4 text-sm text-muted transition-colors hover:text-ink"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-50" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sage" />
            </span>
            {profile.status}
          </motion.a>

          <h1 className="mt-7 font-serif text-[3.4rem] leading-[0.95] tracking-tight sm:text-7xl lg:text-[5.6rem]">
            <span className="sr-only">
              {hero.titleA} {hero.titleB}
            </span>
            <span aria-hidden="true">
              <Line text={hero.titleA} />
              <Line text={hero.titleB} offset={aCount} className="italic text-sage" />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.6 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
          >
            {hero.lede}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.75 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a href="#work" className="btn-primary group">
              See my work
              <ArrowDown size={16} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
            <a href={profile.resume} download className="btn-ghost">
              Download résumé
            </a>
            <a href={`mailto:${profile.email}`} className="btn group px-3 text-muted hover:text-ink">
              Say hi
              <ArrowRight size={16} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="mt-10 font-mono text-xs text-muted"
          >
            {now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })} in Ahmedabad · I'm {doing(now.getHours())}
          </motion.p>
        </div>

        <motion.div
          style={reduce ? undefined : { y: phoneY }}
          initial={{ opacity: 0, y: 40, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1.2, ease, delay: 0.3 }}
        >
          <Phone />
        </motion.div>
      </div>

      <div className="relative border-y border-line py-5" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-serif text-2xl italic text-muted">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i} className="flex items-center gap-10">
              {m}
              <span className="h-1.5 w-1.5 rounded-full bg-sun not-italic" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
