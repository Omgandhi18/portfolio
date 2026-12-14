import { useState } from "react";
import { ArrowUpRight, Coffee, Command, Languages, PiggyBank, Wheat } from "lucide-react";

const APP_ICONS = { command: Command, piggy: PiggyBank, wheat: Wheat, languages: Languages };
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import {
  about,
  apps,
  education,
  experience,
  principles,
  sideQuests,
  skills,
  stats,
  work,
} from "../data/content";
import { CountUp, Reveal, SectionHead, ease, useToast } from "../lib/ui";

/* ---------- Numbers ---------- */

export function Stats() {
  return (
    <section aria-label="In numbers" className="wrap py-16 sm:py-20">
      <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06} className="group bg-paper p-7 transition-colors duration-500 hover:bg-card">
            <p className="font-serif text-6xl tracking-tight">
              <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} />
            </p>
            <p className="mt-3 text-[0.95rem] text-ink">{s.label}</p>
            <p className="mt-1 text-sm text-muted opacity-70 transition-opacity duration-500 group-hover:opacity-100">
              {s.note}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Professional work ---------- */

function Glyph({ name }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" };
  const paths = {
    map: (
      <>
        <path {...common} d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z" />
        <path {...common} d="M9 4v14M15 6v14" />
        <circle cx="15" cy="11" r="1.6" fill="currentColor" />
      </>
    ),
    chart: (
      <>
        <path {...common} d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
      </>
    ),
    people: (
      <>
        <circle {...common} cx="9" cy="8" r="3.5" />
        <path {...common} d="M2.5 20a6.5 6.5 0 0 1 13 0" />
        <path {...common} d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6" />
      </>
    ),
    chat: (
      <>
        <path {...common} d="M4 5h16v11H9l-5 4V5Z" />
        <path {...common} d="M8 10h8M8 13h5" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

const toneBg = {
  sage: "bg-sage/10 text-sage",
  sun: "bg-sun/15 text-sun",
  ink: "bg-ink/5 text-ink",
};

function TiltCard({ children, className = "" }) {
  const reduce = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  function onMove(e) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 6);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 6);
  }
  function reset() {
    rx.set(0);
    ry.set(0);
  }
  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Work() {
  return (
    <section id="work" className="wrap py-20 sm:py-28">
      <SectionHead eyebrow="Work I lead" title={<>Products that real teams <em className="text-sage">open every morning.</em></>}>
        At Magenta Insights I'm responsible for how these apps are built, tested and shipped, and for the five engineers who build them with me.
      </SectionHead>

      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {work.map((w, i) => (
          <Reveal key={w.name} delay={(i % 2) * 0.08}>
            <TiltCard className="card group h-full p-7 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.25)] sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className={"grid h-14 w-14 place-items-center rounded-2xl transition-transform duration-500 ease-calm group-hover:-rotate-6 group-hover:scale-105 " + toneBg[w.tone]}>
                  <Glyph name={w.glyph} />
                </span>
                <div className="flex flex-wrap justify-end gap-1.5">
                  {w.platforms.map((p) => (
                    <span key={p} className="chip !py-0.5 !text-[0.72rem]">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
              <p className="eyebrow mt-8">{w.kind}</p>
              <h3 className="mt-2 font-serif text-4xl">{w.name}</h3>
              <p className="mt-3 leading-relaxed text-muted">{w.blurb}</p>
            </TiltCard>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <p className="mt-6 text-sm text-muted">
          These are company products, so the code stays private. I'm happy to walk through the architecture in a call.
        </p>
      </Reveal>
    </section>
  );
}

/* ---------- Experience ---------- */

export function Experience() {
  const [active, setActive] = useState(0);
  const job = experience[active];
  return (
    <section id="experience" className="border-y border-line bg-card/60">
      <div className="wrap py-20 sm:py-28">
        <SectionHead eyebrow="Experience" title={<>About three years, <em className="text-sage">one direction.</em></>}>
          From intern to leading a team, with a detour through Scotland.
        </SectionHead>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div role="tablist" aria-label="Jobs" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
            {experience.map((e, i) => (
              <button
                key={e.org}
                role="tab"
                aria-selected={active === i}
                onClick={() => setActive(i)}
                className={
                  "relative shrink-0 rounded-2xl px-5 py-4 text-left transition-colors duration-300 " +
                  (active === i ? "text-ink" : "text-muted hover:text-ink")
                }
              >
                {active === i && (
                  <motion.span layoutId="job-pill" className="absolute inset-0 -z-0 rounded-2xl border border-line bg-paper" transition={{ duration: 0.5, ease }} />
                )}
                <span className="relative block font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted">{e.when}</span>
                <span className="relative mt-1 block font-serif text-2xl">{e.org}</span>
              </button>
            ))}
          </div>

          <div role="tabpanel" className="min-h-[24rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={job.org}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease }}
              >
                <h3 className="font-serif text-4xl leading-tight sm:text-5xl">
                  {job.role} <span className="text-muted">at</span> <span className="italic text-sage">{job.org}</span>
                </h3>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                  {job.when} · {job.where}
                </p>
                <p className="mt-6 text-lg leading-relaxed">{job.summary}</p>
                <ul className="mt-6 space-y-3.5">
                  {job.points.map((p, i) => (
                    <motion.li
                      key={p}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, ease, delay: 0.1 + i * 0.05 }}
                      className="flex gap-3 leading-relaxed text-muted"
                    >
                      <span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-sun" />
                      {p}
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-2">
                  {job.tags.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2">
          {education.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.08} className="rounded-3xl border border-dashed border-line p-6">
              <p className="eyebrow">{e.when} · Education</p>
              <p className="mt-3 font-serif text-2xl">{e.title}</p>
              <p className="mt-1 text-muted">{e.org}</p>
              <p className="mt-3 text-sm text-muted">{e.note}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Own apps ---------- */

export function Apps() {
  return (
    <section id="apps" className="wrap py-20 sm:py-28">
      <SectionHead eyebrow="Things I ship for fun" title={<>My own apps, <em className="text-sage">on your devices.</em></>}>
        Built in my own time, mostly on-device, with no servers watching. Shipping your own app teaches you everything a job doesn't.
      </SectionHead>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {apps.map((a, i) => (
          <Reveal key={a.name} delay={i * 0.07}>
            <a
              href={a.href}
              target="_blank"
              rel="noreferrer"
              className="card group flex h-full flex-col p-6 transition-[transform,box-shadow] duration-500 ease-calm hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.3)]"
            >
              <span
                className="grid h-16 w-16 place-items-center rounded-[1.15rem] text-white shadow-md transition-transform duration-500 ease-calm group-hover:rotate-[-8deg] group-hover:scale-110"
                style={{ background: `linear-gradient(145deg, ${a.color}, ${a.color}cc)` }}
                aria-hidden="true"
              >
                {(() => {
                  const Icon = APP_ICONS[a.icon] || Command;
                  return <Icon size={28} strokeWidth={1.75} />;
                })()}
              </span>
              <div className="mt-6 flex items-baseline justify-between gap-2">
                <h3 className="font-serif text-3xl">{a.name}</h3>
                <span className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">{a.platform}</span>
              </div>
              <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted">{a.line}</p>
              <p className="mt-4 text-sm italic text-ink/80">{a.detail}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-sage">
                {a.cta}
                <ArrowUpRight size={16} strokeWidth={1.75} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- About ---------- */

export function About() {
  const toast = useToast();
  const [breaks, setBreaks] = useState(0);
  const lines = [
    "One coffee break, well earned.",
    "Two. Now we're talking.",
    "Three coffee breaks. Productivity +40%.",
    "Four. Hands slightly shaky, code still clean.",
    "Okay, that's enough coffee. Go hire someone.",
  ];
  function takeBreak() {
    toast(lines[Math.min(breaks, lines.length - 1)]);
    setBreaks((c) => c + 1);
  }
  return (
    <section id="about" className="border-y border-line bg-card/60">
      <div className="wrap grid gap-14 py-20 sm:py-28 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <p className="eyebrow">About</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="h2 mt-4">{about.title}</h2>
          </Reveal>
          <div className="mt-7 space-y-5 text-lg leading-relaxed text-muted">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.08 + i * 0.05}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1} className="self-end">
          <div className="card overflow-hidden">
            <div className="flex items-center gap-4 border-b border-line p-6">
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-sage font-serif text-3xl italic text-paper">om</div>
              <div>
                <p className="font-serif text-2xl">Om Gandhi</p>
                <p className="text-sm text-muted">Lead Mobile Engineer</p>
              </div>
            </div>
            <dl className="divide-y divide-line">
              {about.facts.map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-4 px-6 py-4">
                  <dt className="text-sm text-muted">{k}</dt>
                  <dd className="text-right text-sm">{v}</dd>
                </div>
              ))}
            </dl>
            <button
              onClick={takeBreak}
              className="group flex w-full items-center justify-between border-t border-line px-6 py-4 text-left text-sm transition-colors hover:bg-sun/10"
            >
              <span className="inline-flex items-center gap-2.5">
                <Coffee size={16} strokeWidth={1.75} className="text-sun" aria-hidden="true" />
                Coffee breaks taken today: <span className="font-mono tabular-nums">{breaks}</span>
              </span>
              <span className="rounded-full border border-line px-3 py-1 text-xs text-muted transition-colors group-hover:border-sun group-hover:text-ink">
                Take one
              </span>
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Side quests ---------- */

export function SideQuests() {
  return (
    <section className="wrap py-20 sm:py-28">
      <SectionHead eyebrow="Side quests" title={<>Things I build <em className="text-sage">after hours.</em></>}>
        Not everything needs to be a startup. Some of it just needs to exist.
      </SectionHead>
      <div className="mt-12 divide-y divide-line border-y border-line">
        {sideQuests.map((q, i) => (
          <Reveal key={q.name} delay={i * 0.05}>
            <div className="group grid gap-3 py-7 transition-[padding] duration-500 ease-calm hover:pl-3 sm:grid-cols-[0.6fr_1.4fr_0.6fr] sm:items-baseline sm:gap-8">
              <h3 className="font-serif text-3xl transition-colors duration-300 group-hover:text-sage">{q.name}</h3>
              <div>
                <p className="leading-relaxed text-muted">{q.line}</p>
                <p className="mt-2 font-mono text-xs text-muted/80">{q.stack}</p>
              </div>
              <p className="sm:text-right">
                <span className="chip">{q.status}</span>
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Skills ---------- */

export function Skills() {
  return (
    <section className="border-y border-line bg-card/60">
      <div className="wrap py-20 sm:py-28">
        <SectionHead eyebrow="Toolbox" title={<>Native first, <em className="text-sage">fluent everywhere.</em></>}>
          Deep in Swift and SwiftUI, comfortable across React Native and the web, and I use AI coding tools every day, reviewing what they write like any other PR.
        </SectionHead>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {skills.map((g, gi) => (
            <Reveal key={g.group} delay={(gi % 2) * 0.08} className="card p-7">
              <p className="eyebrow">{g.group}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {g.items.map((s, i) => (
                  <motion.span
                    key={s}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, ease, delay: i * 0.03 }}
                    whileHover={{ y: -3 }}
                    className="rounded-full border border-line bg-paper px-3.5 py-1.5 text-sm"
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- How I work ---------- */

export function Principles() {
  return (
    <section className="wrap py-20 sm:py-28">
      <SectionHead eyebrow="How I work" title={<>A few rules <em className="text-sage">I actually follow.</em></>} />
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {principles.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 0.08}>
            <div className="card group h-full p-7 sm:p-8">
              <p className="font-mono text-sm text-sun">0{i + 1}</p>
              <h3 className="mt-3 font-serif text-3xl leading-tight">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{p.body}</p>
              <p className="mt-5 border-t border-dashed border-line pt-4 text-sm italic text-muted transition-colors duration-300 group-hover:text-ink">
                {p.joke}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
