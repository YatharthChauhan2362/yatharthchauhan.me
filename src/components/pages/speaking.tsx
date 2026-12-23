"use client";

/*
  /speaking. Speaking, training and mentoring on one page, yellow world.
  Hero: an accordion of real stage photos that auto-expands. Then rolling odometer numbers with
  credentials, a slide deck of talks that flips on scroll, sticky stacked cards of past sessions,
  a format switcher with a live visual per format, a booking ticket, Q&A and a three-door close.
  Session facts come from yatricloud.com past-event records and Yatharth's own training files.
*/

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useMotionValue, useMotionValueEvent, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { EASE, useNarrow, useScrollProgress } from "@/components/motion";
import { Mark } from "@/components/Logo";
import { Arrow, In, Num } from "@/components/sections";
import { site, stats } from "@/lib/site";
import { SESSIONS } from "@/lib/talks";
import { TRAINING_TOPICS } from "@/lib/contact";
import { ContactForm } from "@/components/ContactForm";

const H2 = "display text-[clamp(2.2rem,min(calc(4.4*var(--vw)),calc(7.04*var(--vh))),3.8rem)]";
const AMBER = "#e6a100";
/* invite buttons open the lead pop-up with the matching topic (src/components/LeadModal.tsx) */
const INVITE = "#contact-speak";
const TEAM_MAIL = "#contact-training";

/* ---------- hero: stage photos as an auto-expanding accordion ---------- */
const PHOTOS = [
  { src: "/img/gallery/cd-pune-stage.jpg", where: "AWS Community Day Pune", what: "AI agents for DevSecOps" },
  { src: "/img/mentor/smvec-stage.jpg", where: "SMVEC, Puducherry", what: "500+ students" },
  { src: "/img/mentor/luxor-copilot.jpg", where: "Microsoft Luxor Tower", what: "400+ people" },
  { src: "/img/mentor/zero-to-wow.jpg", where: "Microsoft Bengaluru", what: "From Zero to Wow" },
  { src: "/img/mentor/all-about-azure.jpg", where: "Microsoft Luxor", what: "All About Azure" },
  { src: "/img/gallery/sql-meetup.jpg", where: "With TiDB, AWS and Mydbops", what: "Distributed SQL Meetup" },
  { src: "/img/gallery/student-session.jpg", where: "Student session", what: "Talks for students" },
];
const AUDIENCE = ["your team at work", "a full auditorium", "one person at a time", "people new to cloud"];

export function StageHero() {
  const [on, setOn] = useState(0);
  const [hold, setHold] = useState(false);
  const [w, setW] = useState(0);
  useEffect(() => {
    if (hold) return;
    const id = setTimeout(() => setOn((v) => (v + 1) % PHOTOS.length), 3200);
    return () => clearTimeout(id);
  }, [on, hold]);
  useEffect(() => {
    const id = setInterval(() => setW((v) => (v + 1) % AUDIENCE.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="sheet relative mx-2 mt-2 overflow-hidden px-4 pb-4 pt-28 md:mx-3 md:px-6 md:pb-6 md:pt-36">
      <div className="mx-auto mb-8 max-w-[1240px] px-2 md:mb-14">
        <h1 className="display text-[clamp(2.8rem,min(calc(7*var(--vw)),calc(11.2*var(--vh))),6.4rem)] font-semibold leading-[0.92] tracking-[-0.055em]">
          <span className="block">I train people</span>
          <span className="block">in cloud and AI</span>
          <span className="block h-[2.04em] overflow-hidden text-black/35 min-[420px]:h-[1.02em]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={w} className="block" initial={{ y: "100%" }} animate={{ y: "0%" }} exit={{ y: "-100%" }} transition={{ duration: 0.55, ease: EASE }}>
                to {AUDIENCE[w]}.
              </motion.span>
            </AnimatePresence>
          </span>
        </h1>
        <div className="mt-6 flex flex-wrap gap-2 md:mt-8">
          <a href={TEAM_MAIL} className="group inline-flex items-center gap-3 rounded-full bg-[#0b0b0b] py-3 pl-5 pr-3 text-[14px] font-medium text-white">
            Plan a training
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--accent)] text-[#0b0b0b] transition-transform duration-300 group-hover:-rotate-45"><Arrow className="h-3 w-3" /></span>
          </a>
          <a href={INVITE} className="inline-flex items-center rounded-full px-5 py-3 text-[14px] font-medium ring-1 ring-black/15 transition-colors hover:bg-black/[0.04]">Invite me to speak</a>
        </div>
      </div>

      {/* phones: one big story-style photo; tap the left or right half to step, swipe also works */}
      <div className="md:hidden">
        <motion.div className="relative aspect-[4/5] overflow-hidden rounded-[26px] bg-black"
          drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.25}
          onDragEnd={(_, info) => { if (info.offset.x < -50) setOn((v) => (v + 1) % PHOTOS.length); else if (info.offset.x > 50) setOn((v) => (v - 1 + PHOTOS.length) % PHOTOS.length); }}>
          <AnimatePresence initial={false}>
            <motion.div key={PHOTOS[on].src} className="absolute inset-0" initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease: EASE }}>
              <Image src={PHOTOS[on].src} alt={`${PHOTOS[on].what}, ${PHOTOS[on].where}`} fill priority sizes="100vw" className="object-cover" draggable={false} />
            </motion.div>
          </AnimatePresence>
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />
          {/* story bars */}
          <div className="absolute inset-x-4 top-4 flex gap-1">
            {PHOTOS.map((p, i) => (
              <span key={p.src} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30">
                {i < on && <span className="block h-full w-full bg-white" />}
                {i === on && <motion.span key={`m-${on}`} className="block h-full origin-left bg-white" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 3.2, ease: "linear" }} />}
              </span>
            ))}
          </div>
          <button type="button" aria-label="Previous photo" className="absolute inset-y-0 left-0 w-1/3" onClick={() => setOn((v) => (v - 1 + PHOTOS.length) % PHOTOS.length)} />
          <button type="button" aria-label="Next photo" className="absolute inset-y-0 right-0 w-2/3" onClick={() => setOn((v) => (v + 1) % PHOTOS.length)} />
          <AnimatePresence mode="wait">
            <motion.div key={`c-${on}`} className="pointer-events-none absolute inset-x-5 bottom-5 text-white" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>
              <p className="text-[26px] font-medium leading-tight tracking-[-0.03em]">{PHOTOS[on].what}</p>
              <p className="mt-1 text-[13px] text-white/75">{PHOTOS[on].where}</p>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      <div className="hidden h-[min(calc(64*var(--svh)),560px)] gap-2 md:flex md:gap-3" onPointerLeave={() => setHold(false)}>
        {PHOTOS.map((p, i) => {
          const active = on === i;
          return (
            <motion.button key={p.src} aria-label={`${p.what}, ${p.where}`}
              onPointerEnter={(e) => { if (e.pointerType === "mouse") { setHold(true); setOn(i); } }}
              onClick={() => setOn(i)}
              animate={{ flexGrow: active ? 6 : 1 }} transition={{ duration: 0.8, ease: EASE }}
              className="group relative min-w-0 basis-0 overflow-hidden rounded-[22px] md:rounded-[28px]">
              <motion.span className="absolute inset-0 block" animate={{ scale: active ? 1 : 1.15 }} transition={{ duration: 1.2, ease: EASE }}>
                <Image src={p.src} alt="" fill priority={i < 2} sizes="(min-width: 768px) 70vw, 90vw" className={`object-cover transition-[filter] duration-700 ${active ? "" : "grayscale"}`} />
              </motion.span>
              <span className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent transition-opacity duration-500 ${active ? "opacity-100" : "opacity-40"}`} />
              <AnimatePresence>
                {active && (
                  <motion.span key="cap" className="absolute bottom-5 left-5 right-5 text-left text-white md:bottom-7 md:left-7"
                    initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.5, ease: EASE } }} exit={{ opacity: 0, transition: { duration: 0.15 } }}>
                    <span className="block whitespace-nowrap text-[clamp(1.3rem,min(calc(2.6*var(--vw)),calc(4.16*var(--vh))),2.2rem)] font-medium tracking-[-0.03em]">{p.what}</span>
                    <span className="block whitespace-nowrap text-[13px] text-white/70">{p.where}</span>
                  </motion.span>
                )}
              </AnimatePresence>
              {active && !hold && (
                <motion.span key={`bar-${on}`} aria-hidden className="absolute left-5 right-5 top-5 h-[2px] origin-left rounded-full bg-[var(--accent)] md:left-7 md:right-7"
                  initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 3.2, ease: "linear" }} />
              )}
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- odometer numbers and credentials ---------- */
function Digit({ d, delay }: { d: number; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  return (
    <span ref={ref} className="relative inline-block h-[1em] overflow-hidden align-top leading-none">
      <motion.span className="flex flex-col" initial={{ y: "0em" }} animate={{ y: seen ? `${-(d + 10)}em` : "0em" }} transition={{ duration: 1.8, delay, ease: [0.16, 1, 0.3, 1] }}>
        {Array.from({ length: 20 }, (_, k) => (
          <span key={k} className="block h-[1em] bg-gradient-to-r from-[#2b6bff] to-[#7c5cff] bg-clip-text text-transparent">{k % 10}</span>
        ))}
      </motion.span>
    </span>
  );
}
function Odometer({ value, suffix = "" }: { value: number; suffix?: string }) {
  const s = String(value);
  return (
    <span className="inline-flex tabular-nums" aria-label={`${value}${suffix}`}>
      {s.split("").map((c, i) => <Digit key={i} d={+c} delay={i * 0.12} />)}
      {suffix && <span className="bg-gradient-to-r from-[#5a63ff] to-[#7c5cff] bg-clip-text text-transparent">{suffix}</span>}
    </span>
  );
}

const NUMBERS = [
  { v: 1, s: "M+", line: "learners in cloud, AI, DevOps and startups" },
  { v: stats.stages, s: "+", line: "stages: talks, workshops and training sessions" },
  { v: 500, s: "+", line: "students in one auditorium at SMVEC, Puducherry" },
  { v: 400, s: "+", line: "people at Microsoft Luxor Tower, Bengaluru" },
];
const CREDS = [
  { m: "udemy", t: "Instructor on Udemy" },
  { m: "microsoft", t: `${stats.microsoftCerts} Microsoft certifications` },
  { m: "aws", t: "AWS Community Builder" },
  { m: "microsoft", t: "Ex-Gold Microsoft Learn Student Ambassador" },
  { m: "claude", t: `${stats.claudeCerts} Claude certifications` },
  { m: "sap", t: "SAP Certified Joule Studio Developer" },
  { m: "anthropic", t: "Claude for Startups 2026" },
  { m: "github", t: "GitHub Developer Program" },
];

export function StageNumbers() {
  return (
    <section className="sheet mx-2 mt-2 px-6 py-20 md:mx-3 md:px-14 md:py-28">
      <div className="mx-auto grid max-w-[1240px] gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {NUMBERS.map((n) => (
          <div key={n.line} className="border-t-2 border-[var(--accent)] pt-6">
            <p className="display text-[clamp(4rem,min(calc(7*var(--vw)),calc(11.2*var(--vh))),6.2rem)] font-semibold leading-none tracking-[-0.06em]"><Odometer value={n.v} suffix={n.s} /></p>
            <p className="mt-4 max-w-[24ch] text-[15px] leading-snug text-[var(--muted)]">{n.line}</p>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-16 flex max-w-[1240px] flex-wrap items-center gap-2">
        {CREDS.map((c) => (
          <span key={c.t} className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--soft)] py-2 pl-2.5 pr-4 text-[13px] text-black/70 ring-1 ring-black/[0.05]">
            <Mark name={c.m} size={16} />
            {c.t}
          </span>
        ))}
      </div>
    </section>
  );
}

/* ---------- DECK: talks as slides that flip away one by one as you scroll ---------- */
function MultiAgent() {
  const nodes = [[60, 50], [240, 50], [60, 190], [240, 190]];
  return (
    <svg viewBox="0 0 300 240" className="h-full w-full" aria-hidden>
      {nodes.map(([x, y], i) => (
        <motion.path key={i} d={`M${x} ${y} L150 120`} stroke={AMBER} strokeWidth="2" strokeDasharray="4 5" fill="none"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: i * 0.15 }} />
      ))}
      <g>
        <ellipse cx="150" cy="98" rx="46" ry="12" fill="#fff6dc" stroke="#0b0b0b" strokeWidth="1.5" />
        <path d="M104 98 v44 a46 12 0 0 0 92 0 v-44" fill="#fff6dc" stroke="#0b0b0b" strokeWidth="1.5" />
        <path d="M104 120 a46 12 0 0 0 92 0" fill="none" stroke="#0b0b0b" strokeOpacity=".3" strokeWidth="1.2" />
        <text x="150" y="132" textAnchor="middle" className="fill-black text-[11px] font-semibold">Shared memory</text>
      </g>
      {nodes.map(([x, y], i) => (
        <g key={`n${i}`}>
          <circle cx={x} cy={y} r="24" fill="#fff" stroke="#0b0b0b" strokeWidth="1.5" />
          <text x={x} y={y + 4} textAnchor="middle" className="fill-black text-[11px] font-semibold">Agent {i + 1}</text>
        </g>
      ))}
    </svg>
  );
}
function Triage() {
  return (
    <div className="flex h-full w-full flex-col justify-center gap-6">
      <div className="flex items-center gap-2">
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[12px] font-semibold ring-1 ring-black/15">{n}</span>
            {n < 5 && <span className="h-px w-3 bg-black/25 md:w-5" />}
          </span>
        ))}
        <span className="ml-2 text-[12px] text-[var(--muted)]">agents</span>
      </div>
      {[
        { t: "Before", v: "~45 min", w: "100%", c: "bg-black/15" },
        { t: "After", v: "under 3 min", w: "6.67%", c: "bg-[var(--accent)]" },
      ].map((b, i) => (
        <div key={b.t}>
          <p className="mb-1.5 flex justify-between text-[12px]"><span className="text-[var(--muted)]">{b.t}</span><span className="font-semibold">{b.v}</span></p>
          <div className="h-5 rounded-full bg-black/[0.04]">
            <motion.div className={`h-full origin-left rounded-full ${b.c}`} style={{ width: b.w }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, delay: 0.2 + i * 0.3, ease: EASE }} />
          </div>
        </div>
      ))}
      <p className="text-[12px] text-[var(--muted)]">Ticket triage time, agent pipeline</p>
    </div>
  );
}
function Vouchers() {
  const marks = ["microsoft", "claude", "gcp", "nvidia"];
  return (
    <div className="relative h-full w-full">
      {marks.map((m, i) => (
        <motion.div key={m} className="absolute left-1/2 top-1/2 flex h-24 w-44 items-center gap-3 rounded-2xl bg-white px-4 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.06] md:h-28 md:w-52"
          initial={{ x: "-50%", y: "-50%", rotate: 0 }} whileInView={{ rotate: [-14, -5, 5, 14][i], x: ["-92%", "-66%", "-36%", "-8%"][i], y: ["-38%", "-56%", "-50%", "-30%"][i] }}
          viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.1 + i * 0.08, ease: EASE }}>
          <Mark name={m} size={30} />
          <span className="flex-1 border-l border-dashed border-black/15 pl-3">
            <span className="block text-[10px] text-[var(--muted)]">Voucher</span>
            <span className="display block text-[22px]">Free</span>
          </span>
        </motion.div>
      ))}
    </div>
  );
}
function Roadmap() {
  const pts = [{ x: 40, y: 190, t: "First cert" }, { x: 150, y: 110, t: "Hands-on labs" }, { x: 260, y: 50, t: "First cloud job" }];
  return (
    <svg viewBox="0 0 300 240" className="h-full w-full" aria-hidden>
      <motion.path d="M40 190 C 90 190, 100 110, 150 110 S 220 50, 260 50" stroke={AMBER} strokeWidth="3" fill="none" strokeLinecap="round"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: EASE }} />
      {pts.map((p, i) => (
        <g key={p.t}>
          <circle cx={p.x} cy={p.y} r="9" fill={i === 2 ? AMBER : "#fff"} stroke="#0b0b0b" strokeWidth="1.5" />
          <text x={p.x} y={p.y + (i === 2 ? -18 : 26)} textAnchor="middle" className="fill-black text-[11px] font-semibold">{p.t}</text>
        </g>
      ))}
    </svg>
  );
}

type Slide = { title: string; sub: string; meta: string[]; visual: ReactNode };
const SLIDES: Slide[] = [
  { title: "Multi-agent AI on AWS", sub: "Shared memory and production patterns.", meta: ["45 min", "AWS Community Day Pune 2026 session"], visual: <MultiAgent /> },
  { title: "Agentic AI at work", sub: "How a 5-agent pipeline cut ticket triage from about 45 minutes to under 3.", meta: ["30 to 45 min"], visual: <Triage /> },
  { title: "Get certified for free", sub: "Vouchers, credits and programs students can use this month.", meta: ["30 min", "Students"], visual: <Vouchers /> },
  { title: "Cloud career roadmap", sub: "From first cert to first cloud job.", meta: ["60 min workshop", "Colleges"], visual: <Roadmap /> },
];

function SlideFrame({ s, i, n }: { s: Slide; i: number; n: number }) {
  return (
    <div className="flex h-full w-full flex-col rounded-[28px] bg-white p-5 shadow-[0_50px_100px_-50px_rgba(0,0,0,0.45)] ring-1 ring-black/[0.06] md:p-9">
      <div className="flex items-center justify-between text-[11px] text-[var(--muted)]">
        <span>Yatharth Chauhan</span>
        <span className="tabular-nums">{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
      </div>
      <div className="grid flex-1 items-center gap-6 py-6 md:grid-cols-[1fr_1fr] md:gap-10">
        <div>
          <h3 className="display text-[clamp(2rem,min(calc(4.2*var(--vw)),calc(6.72*var(--vh))),3.8rem)]">{s.title}</h3>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[var(--muted)]">{s.sub}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {s.meta.map((m, k) => (
              <span key={m} className={`rounded-full px-3 py-1.5 text-[12px] font-medium ${k === 0 ? "bg-[var(--accent)] text-[#0b0b0b]" : "bg-[var(--soft)] ring-1 ring-black/[0.05]"}`}>{m}</span>
            ))}
          </div>
        </div>
        <div className="relative h-[220px] md:h-full md:max-h-[320px]">{s.visual}</div>
      </div>
      <div className="h-1 overflow-hidden rounded-full bg-black/[0.05]">
        <div className="h-full rounded-full bg-[var(--accent)]" style={{ width: `${(((i + 1) / n) * 100).toFixed(2)}%` }} />
      </div>
    </div>
  );
}

/* Desktop: pinned in a white sheet like the personal brand Feed. Scroll picks the slide
   (one step per slide) and the deck flips to it, so a slide never stops half turned.
   The dots jump to a slide. Phones: slides stack. */
export function Deck() {
  const ref = useRef<HTMLElement>(null);
  const p = useScrollProgress(ref, ["start start", "end end"]);
  const [cur, setCur] = useState(0);
  const [dir, setDir] = useState(1);
  const n = SLIDES.length;
  useMotionValueEvent(p, "change", (v) => {
    const next = Math.min(n - 1, Math.max(0, Math.floor(v * n * 0.999)));
    setCur((c) => { if (next !== c) setDir(next > c ? 1 : -1); return next; });
  });
  /* scroll to the middle of slide i's step */
  const go = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const run = el.getBoundingClientRect().height - window.innerHeight;
    window.scrollTo({ top: top + run * ((i + 0.5) / n), behavior: "smooth" });
  };
  const s = SLIDES[cur];
  return (
    <section ref={ref} className="relative mx-2 mt-2 md:mx-3 md:h-[calc(380*var(--vh))]">
      {/* desktop */}
      <div className="sheet sticky top-2 hidden h-[calc(calc(100*var(--svh))-16px)] flex-col items-center justify-center gap-8 overflow-hidden px-6 md:flex">
        <div className="flex w-full max-w-[1040px] items-end justify-between">
          <h2 className="display text-[clamp(2rem,min(calc(3.6*var(--vw)),calc(5.76*var(--vh))),3.2rem)]">Talks I give</h2>
          <div className="flex items-center gap-1.5">
            {SLIDES.map((x, i) => (
              <button key={x.title} type="button" onClick={() => go(i)} aria-label={`Show ${x.title}`} aria-current={i === cur}
                className="group/dot grid h-8 place-items-center px-1">
                <span className={`block h-1.5 rounded-full transition-all duration-500 ${i === cur ? "w-8 bg-black" : "w-1.5 bg-black/20 group-hover/dot:bg-black/40"}`} />
              </button>
            ))}
          </div>
        </div>
        <div className="relative aspect-[16/9] w-full max-w-[1040px] [perspective:1800px]" style={{ maxHeight: "calc(68 * var(--vh))" }}>
          <AnimatePresence initial={false} custom={dir}>
            <motion.div key={s.title} className="absolute inset-0" custom={dir}
              variants={{
                enter: (d: number) => ({ y: d > 0 ? 70 : -70, opacity: 0, rotateX: d > 0 ? -12 : 12 }),
                show: { y: 0, opacity: 1, rotateX: 0 },
                exit: (d: number) => ({ y: d > 0 ? -70 : 70, opacity: 0, rotateX: d > 0 ? 18 : -18 }),
              }}
              initial="enter" animate="show" exit="exit" transition={{ duration: 0.6, ease: EASE }} style={{ transformOrigin: "50% 50%" }}>
              <SlideFrame s={s} i={cur} n={n} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* phones: stacked slides */}
      <div className="space-y-3 py-16 md:hidden">
        <h2 className="display mb-6 px-2 text-[2.2rem]">Talks I give</h2>
        {SLIDES.map((x, i) => (
          <In key={x.title}><SlideFrame s={x} i={i} n={n} /></In>
        ))}
      </div>
    </section>
  );
}

/* ---------- sessions: sticky cards that stack ---------- */


function SessionCard({ s, i, n, p }: { s: (typeof SESSIONS)[number]; i: number; n: number; p: MotionValue<number> }) {
  const start = Math.min(1, (i + 0.6) / n);
  const scale = useTransform(p, [start, 1], [1, 1 - (n - 1 - i) * 0.04]);
  const dim = useTransform(p, [start, Math.min(1, start + 1 / n)], [0, i === n - 1 ? 0 : 0.12]);
  const big = /^\d/.test(s.size);
  return (
    <div className="md:sticky md:h-[min(calc(78*var(--svh)),640px)]" style={{ top: `calc(96px + ${i * 22}px)` }}>
      <motion.article style={{ scale }} className="relative grid h-full origin-top overflow-hidden rounded-[32px] bg-white shadow-[0_-10px_40px_-20px_rgba(0,0,0,0.25)] ring-1 ring-black/[0.06] md:grid-cols-[1.15fr_1fr]">
        <div className="relative min-h-[200px]">
          <Image src={s.img} alt={s.title} fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-between gap-6 border-t-4 border-[var(--accent)] p-6 md:border-l-4 md:border-t-0 md:p-10">
          <div className="flex items-center justify-between text-[13px] text-black/45">
            <span className="tabular-nums">0{i + 1} / 0{n}</span>
            {s.when && <span>{s.when}</span>}
          </div>
          <div>
            <p className="text-[clamp(2.2rem,min(calc(4*var(--vw)),calc(6.4*var(--vh))),3.4rem)] font-semibold leading-none tracking-[-0.05em]">
              {big ? <Num>{s.size.split(" ")[0]}</Num> : null}
              <span className={`${big ? "ml-2" : ""} align-middle text-[15px] font-normal tracking-normal text-black/50`}>{big ? s.size.split(" ").slice(1).join(" ") : s.size}</span>
            </p>
            <h3 className="mt-6 text-[clamp(1.4rem,min(calc(2.2*var(--vw)),calc(3.52*var(--vh))),2rem)] font-medium leading-tight tracking-[-0.03em]">{s.title}</h3>
            <p className="mt-1 text-[14px] text-black/50">{s.where}</p>
            <p className="mt-4 max-w-[42ch] text-[15px] leading-relaxed text-black/65">{s.body}</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {s.tags.map((t) => <span key={t} className="rounded-full bg-[var(--soft)] px-3 py-1.5 text-[12px] text-black/60">{t}</span>)}
          </div>
        </div>
        <motion.span aria-hidden className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: dim }} />
      </motion.article>
    </div>
  );
}

export function SessionStack() {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = useScrollProgress(ref, ["start start", "end end"]);
  /* phones: plain stacked cards, no pinning, no shrink or dim */
  const still = useMotionValue(0);
  const p = useNarrow() ? still : scroll;
  return (
    <section className="mx-2 mt-2 md:mx-3">
      <div className="sheet px-4 pb-10 pt-20 md:px-10 md:pt-28">
        <div className="mx-auto max-w-[1240px]">
          <In><h2 className={`${H2} max-w-[16ch]`}>Rooms I&apos;ve spoken in</h2></In>
          <div ref={ref} className="relative mt-12 space-y-3 md:space-y-[calc(16*var(--svh))] md:pb-[calc(6*var(--svh))]">
            {SESSIONS.map((s, i) => <SessionCard key={s.title} s={s} i={i} n={SESSIONS.length} p={p} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- formats: a switcher, each with its own live visual ---------- */
function StagesVisual() {
  const rows = [
    { k: "Conferences", v: "AWS Community Day Pune 2026" },
    { k: "Colleges", v: "SMVEC, Puducherry" },
    { k: "Communities", v: "MVP Community Event, Bengaluru" },
    { k: "Companies", v: "Online or on site" },
  ];
  return (
    <div className="space-y-2.5">
      {rows.map((r, i) => (
        <motion.div key={r.k} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.08, duration: 0.6, ease: EASE }}
          className="relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl bg-white py-4 pl-6 pr-5 ring-1 ring-black/[0.07]">
          <span aria-hidden className="absolute inset-y-0 left-0 w-1.5 bg-[var(--accent)]" />
          <span className="text-[15px] font-medium">{r.k}</span>
          <span className="text-right text-[13px] text-black/50">{r.v}</span>
        </motion.div>
      ))}
      <p className="pt-3 text-[14px] text-black/60">Online anywhere. In person in Bengaluru and Gujarat.</p>
    </div>
  );
}
function DaysVisual() {
  return (
    <div className="space-y-3">
      <p className="text-[13px] text-black/45">AWS Cloud Practitioner (CLF-C02), instructor-led</p>
      {[1, 2, 3, 4].map((d, i) => (
        <div key={d} className="flex items-center gap-4">
          <span className="w-14 text-[13px] text-black/50">Day {d}</span>
          <div className="relative h-10 flex-1 overflow-hidden rounded-xl bg-white ring-1 ring-black/[0.06]">
            <motion.span className="absolute inset-y-0 left-0 rounded-xl bg-[var(--accent)]" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: EASE }} />
            <span className="absolute inset-0 flex items-center px-4 text-[13px] font-medium text-[#0b0b0b]">2 hours</span>
          </div>
        </div>
      ))}
      <p className="pt-3 text-[14px] text-black/60"><Num>8</Num> hours, <Num>179</Num> slides, <Num>6</Num> teaching scripts</p>
    </div>
  );
}
function CallsVisual() {
  const calls = [
    { t: "Career guidance call", d: "30 min" },
    { t: "Resume and LinkedIn review", d: "45 min" },
    { t: "Interview prep", d: "3 × 60 min" },
  ];
  return (
    <div className="space-y-2.5">
      {calls.map((c, i) => (
        <motion.div key={c.t} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.1, duration: 0.6, ease: EASE }}
          className="flex items-center justify-between gap-4 rounded-2xl bg-white px-5 py-4 ring-1 ring-black/[0.07]">
          <span className="flex items-center gap-3 text-[15px] font-medium">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--soft)]"><Mark name="googlemeet" size={16} /></span>
            {c.t}
          </span>
          <span className="shrink-0 text-[13px] text-black/50">{c.d}</span>
        </motion.div>
      ))}
      <p className="pt-3 text-[14px] text-black/60">AWS, Azure, DevOps, Kubernetes and cloud careers. Booked on Topmate. Studying for a Kubernetes exam? <Link href="/tools" className="text-black underline underline-offset-4">Here&apos;s how I&apos;d prepare</Link>.</p>
    </div>
  );
}
function BankVisual() {
  const banks = [
    { m: "aws", t: "AWS Solutions Architect Associate", c: "SAA-C03", q: 390 },
    { m: "claude", t: "Claude Certified Architect Foundations", c: "CCA-F", q: 360 },
    { m: "aws", t: "AWS Generative AI Developer Professional", c: "AIP-C01", q: 450 },
  ];
  return (
    <div className="space-y-5">
      <p className="text-[13px] text-black/45">Practice questions I wrote for Udemy</p>
      {banks.map((b, i) => (
        <div key={b.c}>
          <div className="mb-2 flex items-center justify-between gap-3 text-[14px]">
            <span className="flex min-w-0 items-center gap-2"><Mark name={b.m} size={15} /><span className="truncate">{b.t}</span></span>
            <span className="shrink-0 tabular-nums text-black/50">{b.q} questions</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-white ring-1 ring-black/[0.06]">
            <motion.div className="h-full rounded-full bg-[var(--accent)]" initial={{ width: 0 }} animate={{ width: `${(b.q / 450) * 100}%` }} transition={{ duration: 1, delay: 0.1 + i * 0.12, ease: EASE }} />
          </div>
        </div>
      ))}
      <p className="pt-1 text-[14px] text-black/60">Plus discounted exam vouchers and WhatsApp support through Yatri Cloud.</p>
    </div>
  );
}

const FORMATS = [
  { k: "Corporate training", line: "Instructor-led programs for teams, built around a certification or a stack you are adopting.", V: DaysVisual },
  { k: "Talks and workshops", line: "Sessions and hands-on labs on AWS, Azure or Claude, for conferences, colleges and companies.", V: StagesVisual },
  { k: "1:1 mentoring", line: "Short calls for one person. Career direction, a resume review, or practice before an interview.", V: CallsVisual },
  { k: "Certification coaching", line: "Study plans, practice exams and vouchers for AWS, Azure and Claude certifications.", V: BankVisual },
];

export function Formats() {
  const [f, setF] = useState(0);
  /* hover picks a format only when the mouse itself moves. While the page scrolls, rows slide
     under a still cursor and fire pointerenter, which used to flip the selection mid-scroll. */
  const scrolling = useRef(false);
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const on = () => { scrolling.current = true; clearTimeout(t); t = setTimeout(() => { scrolling.current = false; }, 400); };
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("wheel", on, { passive: true });
    return () => { clearTimeout(t); window.removeEventListener("scroll", on); window.removeEventListener("wheel", on); };
  }, []);
  const hoverPick = (e: React.PointerEvent, i: number) => {
    if (e.pointerType === "mouse" && !scrolling.current) setF(i);
  };
  const { V } = FORMATS[f];
  return (
    <section className="sheet mx-2 mt-2 px-4 py-20 md:mx-3 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1240px]">
        <In><h2 className={`${H2} max-w-[14ch]`}>Four ways to work together</h2></In>
        <div className="mt-12 grid gap-6 md:grid-cols-[1fr_1.15fr] md:gap-12">
          <ul className="border-t border-black/10">
            {FORMATS.map((x, i) => (
              <li key={x.k} className="relative border-b border-black/10">
                <span aria-hidden className={`absolute -top-px left-0 h-[2px] bg-[var(--accent)] transition-[width] duration-500 ${f === i ? "w-full" : "w-0"}`} />
                <button onClick={() => setF(i)} onPointerMove={(e) => f !== i && hoverPick(e, i)} className="flex w-full items-baseline gap-5 py-5 text-left md:py-6">
                  <span className={`text-[12px] tabular-nums transition-colors ${f === i ? "text-[#0b0b0b]" : "text-black/45"}`}>0{i + 1}</span>
                  <span className="flex-1">
                    <span className={`block text-[clamp(1.5rem,min(calc(2.8*var(--vw)),calc(4.48*var(--vh))),2.4rem)] font-medium leading-none tracking-[-0.04em] transition-colors duration-300 ${f === i ? "text-[#0b0b0b]" : "text-black/45 hover:text-black/70"}`}>{x.k}</span>
                    <AnimatePresence initial={false}>
                      {f === i && (
                        <motion.span key="l" className="block overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>
                          <span className="block max-w-[40ch] pt-3 text-[15px] leading-relaxed text-black/55">{x.line}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="relative min-h-[380px] rounded-[28px] bg-[#fff8e6] p-6 ring-1 ring-black/[0.04] md:p-10">
            <AnimatePresence mode="wait">
              <motion.div key={f} initial={{ opacity: 0, y: 20, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -12, filter: "blur(8px)" }} transition={{ duration: 0.4, ease: EASE }}>
                <V />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- INVITE: one card for booking a talk, a training, an event or a sponsorship ----------
   The form on the right, how it goes on the left. Every invite button on the page opens the
   same form as a pop-up (src/components/LeadModal.tsx). */
const STEPS = [
  { t: "Invite", b: "Date and audience" },
  { t: "Shape", b: "Talk and format" },
  { t: "Deliver", b: "Demo and live Q&A" },
  { t: "Follow up", b: "Slides for attendees" },
];

function InviteSteps() {
  return (
    <ol className="relative mt-8 space-y-4 pl-6">
      <span aria-hidden className="absolute bottom-2 left-0 top-2 w-px" style={{ background: AMBER }} />
      {STEPS.map((s) => (
        <li key={s.t} className="relative">
          <span aria-hidden className="absolute -left-6 top-[0.7em] h-px w-3" style={{ background: AMBER }} />
          <p className="text-[15px] font-semibold leading-tight">{s.t}</p>
          <p className="mt-0.5 text-[13px] text-[var(--muted)]">{s.b}</p>
        </li>
      ))}
    </ol>
  );
}

export function InviteForm() {
  return (
    <section id="invite" className="mx-auto max-w-[1100px] scroll-mt-24 px-4 py-24 md:py-32">
      <In><h2 className="display mb-12 text-center text-[clamp(2rem,min(calc(4*var(--vw)),calc(6.4*var(--vh))),3.4rem)]">Book a talk or a training</h2></In>
      <In>
        <ContactForm topics={TRAINING_TOPICS} title="Invite me"
          line="Online or in person, for students, engineers or teams. Pick a topic and tell me the details."
          placeholder="Date, place, audience size and what you'd like covered" aside={<InviteSteps />} />
      </In>
    </section>
  );
}

/* ---------- Q&A ---------- */
const QA = [
  { q: "Do you speak at colleges?", a: "Yes. Workshops on cloud careers and certifications work best for students." },
  { q: "Online or in person?", a: "Both. In person in Bengaluru and Gujarat, online anywhere." },
  { q: "Can you run a hands-on workshop?", a: "Yes, with labs on AWS, Azure or Claude." },
  { q: "Can I book time just for myself?", a: "Yes. Pick a 1:1 slot on Topmate for career guidance, a resume review or interview prep." },
];

function QItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-black/10">
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-6 py-6 text-left">
        <span className="text-[18px] font-medium tracking-tight md:text-[20px]">{q}</span>
        <motion.span aria-hidden animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.25 }} className="relative h-4 w-4 shrink-0">
          <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-current" />
          <span className="absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-current" />
        </motion.span>
      </button>
      <motion.div initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} transition={{ duration: 0.3, ease: EASE }} className="overflow-hidden">
        <p className="max-w-xl pb-6 text-[15px] leading-relaxed text-[var(--muted)]">{a}</p>
      </motion.div>
    </div>
  );
}

export function QandA() {
  return (
    <section className="mx-auto max-w-[1140px] px-4 pb-24">
      <In><h2 className="display mb-10 text-[clamp(1.8rem,min(calc(3.2*var(--vw)),calc(5.12*var(--vh))),2.6rem)]">Questions from the floor</h2></In>
      <div className="border-t border-black/10">
        {QA.map((c) => <QItem key={c.q} q={c.q} a={c.a} />)}
      </div>
    </section>
  );
}

/* ---------- close: three doors ---------- */
export function Doors() {
  const doors = [
    { t: "For your team", h: "Plan a training", s: "Tell me the stack and team size.", href: TEAM_MAIL, ext: false, img: "/img/gallery/classroom.jpg", pos: "object-center" },
    { t: "For your event", h: "Invite me to speak", s: "Tell me the date and the audience.", href: INVITE, ext: false, img: "/img/gallery/cd-pune-audience.jpg", pos: "object-center" },
    { t: "For you", h: "Book a 1:1 call", s: "Pick a slot on Topmate.", href: site.links.book, ext: true, img: "/img/mentor/zero-to-wow.jpg", pos: "object-[50%_25%]" },
  ];
  return (
    <section className="sheet mx-2 mb-2 mt-2 px-4 py-20 md:mx-3 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1240px]">
        <In><h2 className={`${H2} mx-auto max-w-[12ch] text-center`}>See you in the classroom, on stage or on a call</h2></In>
        <div className="mt-12 grid gap-3 md:grid-cols-3">
          {doors.map((d) => (
            <a key={d.h} href={d.href} target={d.ext ? "_blank" : undefined} rel="noreferrer"
              className="group relative block h-[380px] overflow-hidden rounded-[32px] md:h-[500px]">
              <Image src={d.img} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className={`object-cover grayscale transition duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:grayscale-0 ${d.pos}`} />
              <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10" />
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-1.5 origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-500 group-hover:scale-x-100" />
              <span className="absolute inset-x-6 bottom-7 flex items-end justify-between gap-4 text-white md:inset-x-8 md:bottom-9">
                <span>
                  <span className="block text-[13px] text-white/65">{d.t}</span>
                  <span className="mt-1 block text-[clamp(1.6rem,min(calc(2.2*var(--vw)),calc(3.52*var(--vh))),2.2rem)] font-medium leading-none tracking-[-0.04em]">{d.h}</span>
                  <span className="mt-2 block text-[14px] text-white/70">{d.s}</span>
                </span>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-black transition duration-500 group-hover:-rotate-45 group-hover:bg-[var(--accent)]"><Arrow className="h-4 w-4" /></span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
