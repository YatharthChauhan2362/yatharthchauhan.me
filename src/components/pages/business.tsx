"use client";

/*
  /business. Editorial, consulting feel.
  Split hero with a live sprint board, venture tabs, services bento with tiny UI mocks,
  Yatri Cloud case study, work index with cursor preview, engagement table, founder note, booking card.
*/

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Counter, EASE, localPoint, useScrollProgress } from "@/components/motion";
import { Mark, LABELS } from "@/components/Logo";
import { Arrow, Button, In } from "@/components/sections";
import { site, ventures, work } from "@/lib/site";

const H2 = "display text-[clamp(2.2rem,min(calc(4.4*var(--vw)),calc(7.04*var(--vh))),3.8rem)]";

function Tick({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M2.5 6.2 5 8.5l4.5-5" />
    </svg>
  );
}

/* ================= HERO: headline + project card stack ================= */
/* hero: one browser window, project tabs on top, screenshots crossfade with a slow drift */
const SHOTS = work.filter((w) => w.img).slice(0, 3);
const HOST: Record<string, string> = { FetchTails: "fetchtails.com", "Yatri School": "school.yatricloud.com", "Yatri Draw": "draw.yatricloud.com" };
function CaseStack() {
  const [top, setTop] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setTop((t) => (t + 1) % SHOTS.length), 4500);
    return () => clearInterval(id);
  }, [paused]);
  const w = SHOTS[top];
  return (
    <div onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}
      className="overflow-hidden rounded-[20px] bg-white shadow-[0_50px_90px_-50px_rgba(31,75,255,0.45)] ring-1 ring-black/[0.07]">
      <div className="flex items-center gap-3 border-b border-black/[0.06] bg-[#fafafa] px-4 py-3">
        <div className="flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-black/10" /><span className="h-2.5 w-2.5 rounded-full bg-black/10" /><span className="h-2.5 w-2.5 rounded-full bg-black/10" /></div>
        <div className="flex flex-1 justify-center">
          <span className="flex min-w-0 max-w-[260px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-white px-3 py-1 text-[11px] text-[var(--muted)] ring-1 ring-black/[0.06]">
            <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden><rect x="2.5" y="5.5" width="7" height="5" rx="1" /><path d="M4 5.5V4a2 2 0 0 1 4 0v1.5" /></svg>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={w.name} className="truncate" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.2 }}>
                {HOST[w.name] ?? w.href.replace("https://", "")}
              </motion.span>
            </AnimatePresence>
          </span>
        </div>
        <span className="w-[42px]" />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--soft)]">
        <AnimatePresence initial={false}>
          <motion.div key={w.name} className="absolute inset-0" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 0.6 }, scale: { duration: 4.5, ease: "linear" } }}>
            <Image src={w.img as string} alt={w.name} fill sizes="(min-width: 768px) 600px, 92vw" className="object-cover object-top" priority={top === 0} />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex items-center gap-1 border-t border-black/[0.06] p-1.5">
        {SHOTS.map((x, i) => (
          <button key={x.name} onClick={() => setTop(i)} className="relative flex-1 overflow-hidden rounded-xl px-3 py-2.5 text-left">
            {i === top && <motion.span layoutId="biz-tab" className="absolute inset-0 rounded-xl bg-[var(--soft)]" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
            <span className={`relative block text-[13px] font-medium ${i === top ? "text-[#0b0b0b]" : "text-[var(--muted)]"}`}>{x.name}</span>
            <span className="relative block truncate text-[11px] text-[var(--muted)]">{x.kind}</span>
            {i === top && !paused && (
              <motion.span key={`bar-${top}`} className="absolute bottom-0 left-3 right-3 h-[2px] origin-left rounded-full bg-[var(--accent)]"
                initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 4.5, ease: "linear" }} />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export function BizHero() {
  return (
    <section className="sheet relative mx-2 mt-2 overflow-hidden md:mx-3">
      <div aria-hidden className="absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(31,75,255,0.14),transparent)]" />
      <div className="relative mx-auto grid max-w-[1240px] items-center gap-14 px-5 pb-16 pt-32 md:grid-cols-[1.05fr_1fr] md:px-10 md:pt-40">
        <div>
          <h1 className="display text-[clamp(2.8rem,min(calc(6.2*var(--vw)),calc(9.92*var(--vh))),5.6rem)] leading-[0.95]">
            {["From idea to", "a product", "people pay for"].map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.05em]">
                <motion.span className={`block ${i === 2 ? "text-[var(--accent)]" : ""}`} initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.1 + i * 0.08 }}>{l}</motion.span>
              </span>
            ))}
          </h1>
          <In delay={0.2}><p className="mt-7 max-w-[400px] text-[15px] leading-relaxed text-[var(--muted)]">Design, engineering and AI under one roof. Webxela builds it, UImitra makes it look right.</p></In>
          <In delay={0.25} className="mt-8 flex flex-wrap items-center gap-5">
            <Button href={site.links.book}>Book a strategy call</Button>
            <a href="#work" className="label border-b border-current pb-0.5 transition-opacity hover:opacity-60">See the work</a>
          </In>
        </div>
        <div className="relative">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.3 }}>
            <CaseStack />
          </motion.div>
        </div>
      </div>
      <div className="relative border-t border-black/[0.06] px-5 py-5 md:px-10">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-center gap-x-8 gap-y-3 md:justify-between">
          <p className="label text-[var(--muted)]">Stack we ship with</p>
          {["nextjs", "supabase", "aws", "azure", "vercel", "razorpay"].map((n) => (
            <span key={n} className="flex items-center gap-2 text-[13px] font-medium text-black/50">
              <Mark name={n} size={18} /> {LABELS[n]}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= VENTURES: tabbed showcase ================= */
function Browser({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[18px] bg-white shadow-[0_40px_80px_-40px_rgba(0,0,0,0.45)] ring-1 ring-black/[0.06] ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-black/[0.05] px-3 py-2.5">
        <span className="h-2 w-2 rounded-full bg-black/10" /><span className="h-2 w-2 rounded-full bg-black/10" /><span className="h-2 w-2 rounded-full bg-black/10" />
      </div>
      <div className="relative aspect-[16/10]">
        <Image src={src} alt={alt} fill sizes="(min-width: 768px) 640px, 92vw" className="object-cover object-top" />
      </div>
    </div>
  );
}

function XelaFlow() {
  const nodes = [
    { t: "Trigger", x: 8, y: 22 },
    { t: "Agent", x: 38, y: 50 },
    { t: "Tools", x: 68, y: 22 },
    { t: "Output", x: 68, y: 74 },
  ];
  return (
    <div className="relative h-full min-h-[320px] overflow-hidden rounded-[22px] bg-[#0b0b0b]">
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:16px_16px]" />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none" aria-hidden>
        {["M20 27 C 30 27, 32 55, 42 55", "M56 55 C 62 55, 62 27, 70 27", "M56 55 C 62 55, 62 79, 70 79"].map((d, i) => (
          <motion.path key={d} d={d} stroke="#3dffa8" strokeWidth="0.4" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 1.5 }}
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 + i * 0.25, ease: EASE }} />
        ))}
      </svg>
      {nodes.map((n, i) => (
        <motion.span key={n.t} className="absolute inline-flex items-center gap-2 rounded-xl bg-white/[0.08] px-3 py-2 text-[12px] font-medium text-white ring-1 ring-white/15 backdrop-blur"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
          initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 + i * 0.2 }}>
          <span className={`h-1.5 w-1.5 rounded-full ${i === 1 ? "bg-[#3dffa8]" : "bg-white/50"}`} />
          {n.t}
        </motion.span>
      ))}
      <p className="label absolute bottom-4 left-4 text-white/50">XelaCore · workflow engine</p>
    </div>
  );
}

function VentureVisual({ name }: { name: string }) {
  if (name === "Yatri Cloud") {
    return (
      <div className="relative px-2 pt-6 md:px-6">
        <Browser src="/img/yatri-draw.jpg" alt="Yatri Draw diagramming tool" />
        <span className="bubble absolute -left-1 top-2 inline-flex items-center gap-2 px-3 py-1.5 text-[11px] font-medium md:left-0"><Mark name="anthropic" size={12} /> Claude for Startups, 2026</span>
        <span className="bubble absolute -bottom-3 right-2 inline-flex items-center gap-2 px-3 py-1.5 text-[11px] font-medium">17 learner communities</span>
      </div>
    );
  }
  if (name === "UImitra") {
    return (
      <div className="dots relative flex min-h-[320px] flex-col items-center justify-center gap-8 rounded-[22px] bg-[#fff5f0] p-8">
        <Image src="/img/logo-uimitra.svg" alt="UImitra" width={260} height={54} className="h-auto w-[min(260px,70%)]" />
        <div className="flex gap-2">
          {["#ff5a1f", "#0b0b0b", "#ffd2bf", "#ffffff"].map((c, i) => (
            <motion.span key={c} className="h-12 w-12 rounded-2xl ring-1 ring-black/10" style={{ background: c }}
              initial={{ y: 16, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 + i * 0.08, ease: EASE, duration: 0.6 }} />
          ))}
        </div>
        <p className="text-[13px] font-medium text-black/60">UI meets trust. UX meets Mitra.</p>
      </div>
    );
  }
  return <XelaFlow />;
}

export function Ventures() {
  const [i, setI] = useState(0);
  const v = ventures[i];
  return (
    <section className="mx-auto max-w-[1240px] px-4 py-28 md:px-6">
      <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <div>
          <In><h2 className={`${H2} max-w-xl`}>One team behind your product</h2></In>
        </div>
        <div className="flex gap-1 rounded-full bg-white p-1 ring-1 ring-black/[0.06]">
          {ventures.map((x, k) => {
            const on = k === i;
            return (
              <motion.button key={x.name} layout onClick={() => setI(k)} aria-label={x.name} aria-pressed={on}
                transition={{ type: "spring", stiffness: 400, damping: 34 }}
                className={`relative flex h-11 shrink-0 items-center gap-2 rounded-full pl-1.5 text-[14px] font-medium ${on ? "pr-4" : "pr-1.5"}`}>
                {on && <motion.span layoutId="venture-pill" className="absolute inset-0 rounded-full bg-[var(--soft)] ring-1 ring-black/[0.06]" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                <span className={`relative grid h-8 w-8 place-items-center overflow-hidden rounded-full transition-[filter,opacity] duration-300 ${x.name === "Webxela" ? "bg-[#0b0b0b]" : "bg-white ring-1 ring-black/[0.06]"} ${on ? "" : "opacity-60 grayscale hover:opacity-100 hover:grayscale-0"}`}>
                  <Image src={x.icon} alt="" width={22} height={22} className={`object-contain ${x.name === "Webxela" ? "h-4 w-4" : x.name === "UImitra" ? "h-full w-full" : "h-5 w-5"}`} />
                </span>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.span className="relative whitespace-nowrap" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -6 }} transition={{ duration: 0.2, delay: 0.08 }}>
                      {x.name}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="sheet mt-10 overflow-hidden p-3 md:p-4">
        <AnimatePresence mode="wait">
          <motion.div key={v.name} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: EASE }}
            className="grid gap-6 md:grid-cols-[0.8fr_1.2fr]">
            <div className="flex flex-col justify-between gap-10 p-4 md:p-8">
              <div>
                <p className="display text-[clamp(2.4rem,min(calc(4*var(--vw)),calc(6.4*var(--vh))),3.6rem)]">{v.name}</p>
                <p className="mt-2 text-[13px] text-[var(--muted)]">{v.role}</p>
                <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-black/70">{v.line}</p>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {v.tags.map((t) => <span key={t} className="rounded-full bg-[var(--soft)] px-3 py-1.5 text-[12px] font-medium">{t}</span>)}
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.06] pt-5">
                <p className="text-[12px] text-[var(--muted)]">{v.note}</p>
                <a href={v.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-[13px] font-medium">
                  Visit site
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--accent)] text-white transition-transform group-hover:-rotate-45"><Arrow /></span>
                </a>
              </div>
            </div>
            <VentureVisual name={v.name} />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ================= SERVICES BENTO with mini mocks ================= */
function Tile({ n, title, body, tools, children, className = "", delay = 0 }: { n: number; title: string; body: string; tools: string[]; children: ReactNode; className?: string; delay?: number }) {
  return (
    <In delay={delay} className={className}>
      <motion.div whileHover="hover" initial="rest" animate="rest"
        className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-white ring-1 ring-black/[0.05] transition-shadow duration-500 hover:shadow-[0_40px_70px_-40px_rgba(31,75,255,0.35)]">
        <div className="relative min-h-[240px] flex-1 overflow-hidden bg-[radial-gradient(80%_80%_at_50%_0%,#eef3ff_0%,var(--soft)_70%)]">
          <motion.div className="absolute inset-0" variants={{ rest: { scale: 1, y: 0 }, hover: { scale: 1.03, y: -4 } }} transition={{ duration: 0.5, ease: EASE }}>
            {children}
          </motion.div>
        </div>
        <div className="flex flex-col gap-4 p-6">
          <div className="flex items-baseline gap-3">
            <span className="text-[12px] tabular-nums text-[var(--muted)]">0{n}</span>
            <p className="text-[20px] font-medium tracking-tight">{title}</p>
          </div>
          <p className="-mt-2 max-w-sm text-[14px] leading-relaxed text-[var(--muted)]">{body}</p>
          <div className="mt-auto flex items-center justify-between border-t border-black/[0.06] pt-4">
            <span className="flex gap-3 text-black/35">{tools.map((t) => <Mark key={t} name={t} size={16} mono />)}</span>
            <a href={site.links.book} target="_blank" rel="noreferrer" aria-label={`Talk about ${title}`}
              className="grid h-9 w-9 place-items-center rounded-full ring-1 ring-black/10 transition-all duration-300 group-hover:-rotate-45 group-hover:bg-[var(--accent)] group-hover:text-white group-hover:ring-transparent">
              <Arrow />
            </a>
          </div>
        </div>
      </motion.div>
    </In>
  );
}

function MvpMock() {
  const items = ["Sign up", "Payments", "Admin panel", "First users"];
  return (
    <div className="absolute inset-x-5 bottom-0 top-6 flex overflow-hidden rounded-t-[18px] bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.05] md:inset-x-10">
      <div className="hidden w-36 shrink-0 space-y-2 border-r border-black/[0.05] p-4 sm:block">
        <span className="block h-5 w-5 rounded-md bg-[var(--accent)]" />
        {[70, 52, 60, 44].map((w, i) => <span key={i} className="block h-2 rounded-full bg-black/[0.07]" style={{ width: `${w}%` }} />)}
      </div>
      <div className="flex flex-1 gap-5 p-5">
        <div className="flex-1">
          <p className="label text-[var(--muted)]">Launch checklist</p>
          <ul className="mt-3 space-y-2">
            {items.map((t, i) => (
              <li key={t} className="flex items-center gap-2 text-[12px] font-medium">
                <motion.span className="grid h-4 w-4 place-items-center rounded-full bg-[var(--accent)] text-white"
                  initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 + i * 0.35, type: "spring", stiffness: 300, damping: 18 }}>
                  <Tick className="h-2.5 w-2.5" />
                </motion.span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="hidden flex-1 items-end gap-1.5 md:flex">
          {[30, 45, 38, 60, 72, 66, 88].map((h, i) => (
            <motion.span key={i} className="flex-1 origin-bottom rounded-t-md bg-[var(--accent)]" style={{ height: `${h}%`, opacity: 0.25 + i * 0.1 }}
              initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.06, duration: 0.7, ease: EASE }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function AiMock() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-2 p-6">
      <motion.p initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-[#0b0b0b] px-3.5 py-2.5 text-[12px] text-white">Find invoices from March</motion.p>
      <motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 }}
        className="flex max-w-[85%] items-start gap-2 rounded-2xl rounded-bl-md bg-white px-3.5 py-2.5 text-[12px] ring-1 ring-black/[0.05]">
        <span className="mt-0.5 shrink-0"><Mark name="claude" size={14} /></span>
        <span>Here are the March invoices, sorted by amount.</span>
      </motion.div>
      <div className="flex w-fit gap-1 rounded-2xl bg-white px-3.5 py-3 ring-1 ring-black/[0.05]">
        {[0, 1, 2].map((d) => (
          <motion.span key={d} className="h-1.5 w-1.5 rounded-full bg-black/40" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.2, repeat: Infinity, delay: d * 0.2 }} />
        ))}
      </div>
    </div>
  );
}

function SaasMock() {
  const rows = [{ r: "Owner", on: true }, { r: "Admin", on: true }, { r: "Member", on: false }];
  return (
    <div className="absolute inset-0 flex items-center justify-center p-6">
      <div className="w-full max-w-[260px] rounded-[18px] bg-white p-4 shadow-[0_20px_40px_-26px_rgba(0,0,0,0.4)] ring-1 ring-black/[0.05]">
        <div className="flex items-center justify-between">
          <p className="text-[12px] font-medium">Team access</p>
          <span className="rounded-full bg-[var(--accent)] px-2 py-0.5 text-[10px] font-medium text-white">Pro plan</span>
        </div>
        <div className="mt-3 divide-y divide-black/[0.05]">
          {rows.map((x, i) => (
            <div key={x.r} className="flex items-center justify-between py-2 text-[12px]">
              <span className="flex items-center gap-2"><span className="h-5 w-5 rounded-full bg-black/[0.07]" />{x.r}</span>
              <span className={`relative h-4 w-7 rounded-full ${x.on ? "bg-[var(--accent)]" : "bg-black/10"}`}>
                <motion.span className="absolute top-0.5 h-3 w-3 rounded-full bg-white" initial={{ x: 2 }} whileInView={{ x: x.on ? 14 : 2 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.2, type: "spring", stiffness: 300, damping: 22 }} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CloudMock() {
  const steps = ["Build", "Test", "Deploy"];
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-6">
      <div className="relative flex w-full max-w-[280px] items-center justify-between">
        <span className="absolute left-4 right-4 top-1/2 h-px bg-black/15" />
        <motion.span className="absolute left-4 top-1/2 -mt-1 h-2 w-2 rounded-full bg-[var(--accent)]" animate={{ x: [0, 236] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }} />
        {steps.map((s) => (
          <span key={s} className="relative rounded-full bg-white px-3 py-1.5 text-[11px] font-medium ring-1 ring-black/[0.08]">{s}</span>
        ))}
      </div>
      <div className="flex gap-2">
        <span className="bubble grid h-11 w-11 place-items-center"><Mark name="aws" size={22} /></span>
        <span className="bubble grid h-11 w-11 place-items-center"><Mark name="azure" size={20} /></span>
        <span className="bubble grid h-11 w-11 place-items-center"><Mark name="githubactions" size={20} /></span>
      </div>
    </div>
  );
}

function BrandMock() {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-5 p-6">
      <motion.p className="display text-[84px] leading-none" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE }}>Aa</motion.p>
      <div className="grid grid-cols-2 gap-1.5">
        {["#1f4bff", "#0b0b0b", "#ff5a1f", "#e8ecff"].map((c, i) => (
          <motion.span key={c} className="h-9 w-9 rounded-xl ring-1 ring-black/10" style={{ background: c }}
            initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.08, type: "spring", stiffness: 260, damping: 18 }} />
        ))}
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section className="mx-auto max-w-[1240px] px-4 pb-28 md:px-6">
      <div className="mb-10 grid gap-6 md:grid-cols-2 md:items-end">
        <div>
          <In><h2 className={H2}>Five things founders ask for</h2></In>
        </div>
        <p className="max-w-sm text-[14px] leading-relaxed text-[var(--muted)] md:justify-self-end">Pick one or combine them. Each starts with a written scope and a custom quote.</p>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <Tile n={1} title="MVP in weeks" body="Web or mobile app with auth, payments and an admin panel, ready for first users." tools={["nextjs", "supabase", "razorpay"]} className="md:col-span-2"><MvpMock /></Tile>
        <Tile n={2} title="AI features" body="Chat, search, document processing and agents in your product." tools={["claude", "openai", "gemini", "langchain"]} delay={0.06}><AiMock /></Tile>
        <Tile n={3} title="SaaS platform" body="Multi-tenant apps with billing, roles and analytics." tools={["react", "supabase", "vercel"]}><SaasMock /></Tile>
        <Tile n={4} title="Cloud setup" body="AWS or Azure, CI/CD and cost control from day one." tools={["aws", "azure", "terraform"]} delay={0.06}><CloudMock /></Tile>
        <Tile n={5} title="Brand and website" body="Logo, design system and a site that converts, through UImitra." tools={["figma", "framer", "nextjs"]} delay={0.12}><BrandMock /></Tile>
      </div>
    </section>
  );
}

/* ================= CASE STUDY ================= */
/* Yatri Cloud x Claude: Claude for Startups, 2026. Rays pulse, ring turns slowly. */
function ClaudePartner() {
  const rays = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <div className="relative mx-auto grid aspect-[16/9] max-w-[980px] place-items-center overflow-hidden rounded-[36px] bg-[radial-gradient(60%_70%_at_50%_50%,#e8efff_0%,#f6f8ff_55%,#ffffff_100%)] ring-1 ring-black/[0.05]">
      <svg viewBox="-300 -200 600 400" className="absolute inset-0 h-full w-full" aria-hidden>
        {rays.map((r, i) => (
          <motion.line key={r} x1="0" y1={i % 2 ? -150 : -175} x2="0" y2={i % 2 ? -95 : -82} stroke="#2b6bff" strokeWidth="1.4" strokeLinecap="round"
            transform={`rotate(${r})`} initial={{ opacity: 0.15 }} animate={{ opacity: [0.15, 0.55, 0.15] }} transition={{ duration: 3, repeat: Infinity, delay: i * 0.12 }} />
        ))}
        <motion.circle r="118" fill="none" stroke="#2b6bff" strokeOpacity=".3" strokeWidth="2" strokeDasharray="1 9" strokeLinecap="round"
          animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }} />
      </svg>
      <div className="relative flex items-center gap-6 md:gap-10">
        <motion.span initial={{ x: -40, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: EASE }}
          className="grid h-24 w-24 place-items-center rounded-[28px] bg-white shadow-[0_24px_50px_-18px_rgba(43,107,255,0.55)] ring-1 ring-black/[0.05] md:h-32 md:w-32">
          <Image src="/img/logo-yatricloud.png" alt="Yatri Cloud" width={88} height={88} className="h-[70%] w-[70%] object-contain" />
        </motion.span>
        <span className="text-[26px] font-light text-black/50">×</span>
        <motion.span initial={{ x: 40, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: EASE }}
          className="grid h-24 w-24 place-items-center rounded-[28px] bg-[#f4f2ee] shadow-[0_24px_50px_-18px_rgba(217,119,87,0.45)] ring-1 ring-black/[0.05] md:h-32 md:w-32">
          <Mark name="claude" size={64} />
        </motion.span>
      </div>
      <p className="absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[13px] text-[var(--muted)]">Accepted into Claude for Startups, 2026</p>
    </div>
  );
}

export function CaseStudy() {
  const ref = useRef<HTMLDivElement>(null);
  const scrollYProgress = useScrollProgress(ref, ["start end", "end start"]);
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const stats = [
    { to: 10000, suffix: "+", label: "Learners certified" },
    { to: 60, suffix: "+", label: "Routes shipped" },
    { to: 22, suffix: "", label: "Supabase tables with row-level security" },
    { to: 17, suffix: "", label: "Learner communities" },
  ];
  return (
    <section ref={ref} className="sheet relative mx-2 overflow-hidden md:mx-3">
      <div className="mx-auto max-w-[1240px] px-5 pt-20 md:px-10 md:pt-24">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="bubble grid h-11 w-11 place-items-center p-2"><Image src="/img/logo-yatricloud.png" alt="" width={28} height={28} /></span>
              <p className="text-[13px] font-medium">Yatri Cloud</p>
            </div>
            <In><h2 className={`${H2} mt-6 max-w-3xl`}>A certification platform built and run in-house</h2></In>
          </div>
          <Button href={site.links.yatricloud} tone="light">Visit Yatri Cloud</Button>
        </div>
      </div>

      <div className="relative mx-auto mt-14 max-w-[1100px] px-4">
        <motion.div style={{ y }} className="relative">
          <ClaudePartner />
        </motion.div>
      </div>
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-black/[0.06] bg-white px-5 py-5">
        {[["supabase", "Supabase with row-level security"], ["razorpay", "Razorpay payments"], ["react", "React and TypeScript"]].map(([m, t]) => (
          <span key={t} className="mark-host flex items-center gap-2 text-[13px] text-[var(--muted)]"><Mark name={m} size={15} mono /> {t}</span>
        ))}
      </div>

      <div className="relative z-10 grid grid-cols-2 border-t border-black/[0.06] bg-white md:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className={`px-5 py-8 md:px-8 md:py-10 ${i > 0 ? "md:border-l md:border-black/[0.06]" : ""} ${i % 2 ? "border-l border-black/[0.06]" : ""} ${i > 1 ? "border-t border-black/[0.06] md:border-t-0" : ""}`}>
            <p className="display text-[clamp(2.2rem,min(calc(4*var(--vw)),calc(6.4*var(--vh))),3.4rem)] font-medium"><Counter to={s.to} suffix={s.suffix} /></p>
            <p className="mt-2 max-w-[180px] text-[12px] leading-snug text-[var(--muted)]">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ================= WORK INDEX with cursor preview ================= */
export function WorkIndex() {
  const box = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 300, damping: 30 });
  const y = useSpring(my, { stiffness: 300, damping: 30 });
  const [hover, setHover] = useState<number | null>(null);
  const cur = hover === null ? null : work[hover];

  return (
    <section id="work" className="mx-auto max-w-[1240px] scroll-mt-24 px-4 py-28 md:px-6">
      <div className="mb-10 flex items-end justify-between gap-6">
        <div>
          <In><h2 className={H2}>Shipped and live</h2></In>
        </div>
        <p className="label hidden text-[var(--muted)] md:block">{work.length} projects</p>
      </div>
      <div ref={box} className="relative"
        onMouseMove={(e) => {
          if (!box.current) return;
          const [lx, ly] = localPoint(e, box.current);
          mx.set(lx);
          my.set(ly);
        }}
        onMouseLeave={() => setHover(null)}>
        {work.map((w, i) => (
          <a key={w.name} href={w.href} target="_blank" rel="noreferrer" onMouseEnter={() => setHover(i)}
            className="group grid grid-cols-[2rem_1fr_auto] items-center gap-4 border-t border-black/[0.08] py-6 last:border-b md:grid-cols-[3rem_1.2fr_1fr_1fr_auto]">
            <span className="text-[12px] tabular-nums text-[var(--muted)]">0{i + 1}</span>
            <span className="display text-[clamp(1.6rem,min(calc(3*var(--vw)),calc(4.8*var(--vh))),2.6rem)] transition-transform duration-500 group-hover:translate-x-2">{w.name}</span>
            <span className="hidden text-[13px] text-[var(--muted)] md:block">{w.kind}</span>
            <span className="hidden text-[13px] md:block">{w.client}</span>
            <span className="grid h-9 w-9 place-items-center rounded-full ring-1 ring-black/10 transition-colors group-hover:bg-[var(--accent)] group-hover:text-white group-hover:ring-transparent"><Arrow /></span>
          </a>
        ))}
        <motion.div aria-hidden style={{ x, y }} className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block">
          <AnimatePresence>
            {cur ? (
              <motion.div key={cur.name} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.25 }}
                className="absolute left-6 top-6 h-[200px] w-[300px] overflow-hidden rounded-[18px] bg-[var(--accent)] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.4)]">
                {cur.img ? (
                  <Image src={cur.img} alt="" fill sizes="300px" className="object-cover object-top" />
                ) : (
                  <div className="grid h-full place-items-center p-6 text-center">
                    <p className="display text-[34px] text-white">{cur.name}</p>
                  </div>
                )}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

/* ================= ENGAGEMENT TABLE ================= */
const MODELS = [
  { name: "Fixed scope", bill: "Per project", best: "A defined MVP or feature", gets: ["Written scope", "Weekly demos", "Source code handover", "30 days of fixes"] },
  { name: "Product partner", bill: "Monthly", best: "An ongoing design and engineering team", gets: ["Design and development", "AI and cloud", "Priority support", "Pause anytime"], featured: true },
  { name: "Advisory", bill: "Hourly", best: "Architecture and AI strategy for your team", gets: ["Architecture reviews", "AI roadmap", "Hiring help", "Async questions"] },
];

export function Engagement() {
  return (
    <section className="mx-auto max-w-[1240px] px-4 pb-28 md:px-6">
      <In><h2 className={`${H2} mb-12`}>Pick how we work together</h2></In>
      <div className="grid gap-px overflow-hidden rounded-[28px] bg-black/[0.07] md:grid-cols-3">
        {MODELS.map((m, i) => (
          <In key={m.name} delay={i * 0.06} className="h-full">
            <div className={`group relative flex h-full flex-col overflow-hidden p-8 ${m.featured ? "bg-[linear-gradient(180deg,#eef3ff_0%,#ffffff_55%)]" : "bg-white"}`}>
              <span className={`relative mb-6 inline-flex h-9 w-9 items-center justify-center rounded-xl text-[13px] font-semibold ${m.featured ? "bg-[#2b6bff] text-white" : "bg-[var(--soft)] text-black/50"}`}>0{i + 1}</span>
              <div className="relative flex items-baseline justify-between gap-3">
                <p className="text-[24px] font-medium tracking-tight">{m.name}</p>
                <p className="text-[13px] text-[var(--muted)]">{m.bill}</p>
              </div>
              <p className="relative mt-2 text-[14px] text-[var(--muted)]">{m.best}</p>
              <ul className="relative mt-8 flex-1 border-t border-black/[0.06]">
                {m.gets.map((x) => (
                  <li key={x} className="flex items-center gap-3 border-b border-black/[0.06] py-3 text-[14px]"><span className={`h-1.5 w-1.5 rounded-full ${m.featured ? "bg-[#2b6bff]" : "bg-black/25"}`} />{x}</li>
                ))}
              </ul>
              <a href={site.links.book} target="_blank" rel="noreferrer"
                className={`relative mt-8 inline-flex items-center gap-2 self-start text-[14px] font-medium transition-colors ${m.featured ? "text-[#2b6bff]" : "group-hover:text-[#2b6bff]"}`}>
                Talk about {m.name.toLowerCase()} <Arrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </In>
        ))}
      </div>
      <In className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-[14px] text-[var(--muted)]">Every engagement is a custom quote, agreed in writing before work starts.</p>
        <Button href={site.links.book}>Book a call</Button>
      </In>
    </section>
  );
}

/* ================= PROJECT RUN: scroll moves through the four phases ================= */
const PHASES = [
  { t: "Discover", b: "One call to agree on the problem and the first release." },
  { t: "Design", b: "Clickable prototype before any code." },
  { t: "Build", b: "Weekly releases on a staging link." },
  { t: "Launch", b: "Production deploy, docs and handover." },
];

/* What the client holds at the end of each phase. One card, it changes as you scroll. */
function Deliverable({ phase }: { phase: number }) {
  const line = (w: string, k: number) => <span key={k} className="block h-2 rounded-full bg-black/[0.07]" style={{ width: w }} />;
  const views = [
    <div key="0" className="mx-auto w-[78%] rounded-2xl bg-white p-6 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.4)] ring-1 ring-black/[0.06]">
      <p className="text-[15px] font-medium">Project plan</p>
      <div className="mt-4 space-y-2">{["90%", "72%", "84%"].map(line)}</div>
      <div className="mt-6 space-y-3 border-t border-black/[0.06] pt-5">
        {["Scope", "Timeline", "Price"].map((t) => (
          <p key={t} className="flex items-center justify-between text-[13px]"><span>{t}</span><Tick className="h-3.5 w-3.5 text-[var(--accent)]" /></p>
        ))}
      </div>
    </div>,
    <div key="1" className="flex items-end justify-center gap-4">
      <div className="w-[58%] overflow-hidden rounded-xl bg-white shadow-[0_20px_50px_-30px_rgba(0,0,0,0.4)] ring-1 ring-black/[0.06]">
        <div className="flex gap-1 border-b border-black/[0.05] px-3 py-2">{[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 rounded-full bg-black/15" />)}</div>
        <div className="space-y-3 p-4"><div className="h-16 rounded-lg bg-[var(--accent)]/10" />{["80%", "60%"].map(line)}<div className="grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <span key={i} className="h-10 rounded-md bg-black/[0.05]" />)}</div></div>
      </div>
      <div className="w-[22%] overflow-hidden rounded-[18px] bg-white p-2 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.4)] ring-1 ring-black/[0.06]">
        <div className="space-y-2 rounded-xl bg-[var(--soft)] p-2"><div className="h-10 rounded-md bg-[var(--accent)]/15" />{["90%", "70%", "80%"].map(line)}</div>
      </div>
      <span className="absolute right-[12%] top-[14%] grid h-10 w-10 place-items-center rounded-full bg-white shadow-md ring-1 ring-black/[0.06]"><Mark name="figma" size={18} /></span>
    </div>,
    <div key="2" className="mx-auto w-[82%] space-y-3">
      <div className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-[13px] shadow-[0_20px_50px_-30px_rgba(0,0,0,0.4)] ring-1 ring-black/[0.06]">
        <span className="h-2 w-2 rounded-full bg-amber-400" /><span className="text-[var(--muted)]">staging.</span>yourproduct.com
      </div>
      {["Release 1", "Release 2", "Release 3"].map((t, i) => (
        <div key={t} className="flex items-center justify-between rounded-xl bg-white px-4 py-3 ring-1 ring-black/[0.06]">
          <span className="text-[13px]">{t}</span>
          <span className={`text-[12px] ${i < 2 ? "text-[var(--accent)]" : "text-[var(--muted)]"}`}>{i < 2 ? "Demoed" : "This week"}</span>
        </div>
      ))}
    </div>,
    <div key="3" className="mx-auto w-[82%] space-y-3">
      <div className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-[13px] shadow-[0_20px_50px_-30px_rgba(0,0,0,0.4)] ring-1 ring-black/[0.06]">
        <span className="relative flex h-2 w-2"><span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" /><span className="relative h-2 w-2 rounded-full bg-emerald-500" /></span>
        yourproduct.com <span className="ml-auto text-[12px] text-emerald-600">Live</span>
      </div>
      <div className="rounded-xl bg-white p-4 ring-1 ring-black/[0.06]">
        <p className="mb-3 text-[13px] font-medium">Handed over to you</p>
        {[["github", "Source code"], ["notion", "Docs"], ["vercel", "Hosting accounts"]].map(([m, t]) => (
          <p key={t} className="flex items-center gap-3 border-t border-black/[0.05] py-2.5 text-[13px]"><Mark name={m} size={14} />{t}<Tick className="ml-auto h-3.5 w-3.5 text-[var(--accent)]" /></p>
        ))}
      </div>
    </div>,
  ];
  return (
    <div className="relative flex aspect-[5/4] items-center overflow-hidden rounded-[32px] bg-[var(--soft)] ring-1 ring-black/[0.05]">
      <div className="absolute left-6 right-6 top-6 flex items-center justify-between text-[12px] text-[var(--muted)]">
        <span>What you get</span><span className="tabular-nums">0{phase + 1} / 04</span>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={phase} className="relative w-full" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.4, ease: EASE }}>
          {views[phase]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function ProjectRun() {
  const ref = useRef<HTMLElement>(null);
  const scrollYProgress = useScrollProgress(ref, ["start start", "end end"]);
  const [phase, setPhase] = useState(0);
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const s = Math.max(0, Math.min(PHASES.length - 1, Math.floor(v * PHASES.length)));
    setPhase((p) => (p === s ? p : s));
  });
  return (
    <section ref={ref} className="relative h-[calc(260*var(--vh))]">
      <div className="sticky top-0 flex h-[calc(100*var(--svh))] items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-[1240px] items-center gap-10 px-4 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:px-6">
          <div>
            <h2 className={H2}>How a project runs</h2>
            <ol className="relative mt-10 pl-8">
              <span className="absolute bottom-2 left-[5px] top-2 w-px bg-black/10" />
              <motion.span className="absolute left-[5px] top-2 w-px origin-top bg-[var(--accent)]" style={{ scaleY: fill, height: "calc(100% - 16px)" }} />
              {PHASES.map((p, i) => (
                <li key={p.t} className="relative py-4">
                  <span className={`absolute -left-8 top-[1.45rem] h-[11px] w-[11px] rounded-full border-2 transition-colors duration-500 ${i <= phase ? "border-[var(--accent)] bg-[var(--accent)]" : "border-black/15 bg-white"}`} />
                  <p className={`text-[26px] font-medium tracking-tight transition-colors duration-500 ${i === phase ? "text-[var(--ink)]" : "text-black/25"}`}>{p.t}</p>
                  <motion.p initial={false} animate={{ height: i === phase ? "auto" : 0, opacity: i === phase ? 1 : 0 }} transition={{ duration: 0.35, ease: EASE }}
                    className="overflow-hidden text-[14px] text-[var(--muted)]"><span className="block pt-1">{p.b}</span></motion.p>
                </li>
              ))}
            </ol>
          </div>
          <Deliverable phase={phase} />
        </div>
      </div>
    </section>
  );
}

/* ================= FOUNDER NOTE + FAQ ================= */
const FOUNDER_QA = [
  { q: "Do you sign an NDA?", a: "Yes, before we see anything confidential." },
  { q: "Who owns the code?", a: "You do. Full source and accounts move to you at handover." },
  { q: "Can you work with my existing team?", a: "Yes. We can take one part, like AI or cloud, and work beside your developers." },
  { q: "What stack do you use?", a: "Usually Next.js, Supabase or Postgres, and AWS or Azure. We pick what fits your product." },
];

export function FounderNote() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto max-w-[1240px] px-4 pb-28 md:px-6">
      <div className="sheet grid overflow-hidden md:grid-cols-[1fr_1.05fr]">
        {/* note */}
        <In className="flex flex-col justify-between gap-12 p-8 md:p-14">
          <div>
            <svg viewBox="0 0 32 24" className="h-7 w-9 text-[var(--accent)]" fill="currentColor" aria-hidden>
              <path d="M0 24V14C0 6 4 1 12 0l1 4c-4 1-6 4-6 8h5v12H0Zm19 0V14c0-8 4-13 12-14l1 4c-4 1-6 4-6 8h5v12H19Z" />
            </svg>
            <p className="display mt-6 max-w-md text-[clamp(1.7rem,min(calc(2.6*var(--vw)),calc(4.16*var(--vh))),2.4rem)] font-medium leading-[1.12]">
              You talk to me on the first call. Webxela builds it, UImitra designs it, <span className="text-black/30">and you get the plan in writing.</span>
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="relative h-14 w-14 overflow-hidden rounded-full bg-gradient-to-b from-[#f4f8ff] to-[#dce8ff] ring-2 ring-white shadow-[0_8px_20px_-10px_rgba(0,0,0,0.35)]">
              <Image src="/img/yatharth-cutout.png" alt="Yatharth Chauhan" fill sizes="56px" className="scale-110 object-cover object-top" />
            </span>
            <div className="flex-1">
              <p className="text-[15px] font-medium">Yatharth Chauhan</p>
              <p className="text-[13px] text-[var(--muted)]">Founder, Webxela</p>
            </div>
            <a href={site.links.book} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-[14px] font-medium text-[var(--accent)]">
              Book a call <Arrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </In>

        {/* questions */}
        <div className="border-t border-black/[0.06] p-8 md:border-l md:border-t-0 md:p-14">
          <p className="text-[13px] text-[var(--muted)]">Founder questions</p>
          <ul className="mt-6 border-t border-black/[0.08]">
            {FOUNDER_QA.map((it, i) => {
              const on = open === i;
              return (
                <li key={it.q} className="border-b border-black/[0.08]">
                  <button onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="group flex w-full items-center justify-between gap-6 py-5 text-left">
                    <span className={`text-[18px] font-medium tracking-tight transition-colors ${on ? "text-[#0b0b0b]" : "text-black/70 group-hover:text-[#0b0b0b]"}`}>{it.q}</span>
                    <motion.span animate={{ rotate: on ? 45 : 0 }} transition={{ duration: 0.25 }}
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[18px] font-light transition-colors ${on ? "bg-[var(--accent)] text-white" : "ring-1 ring-black/10"}`}>+</motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: EASE }}
                        className="overflow-hidden text-[15px] leading-relaxed text-[var(--muted)]">
                        <span className="block max-w-md pb-5">{it.a}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ================= BOOKING CTA ================= */
export function Booking() {
  return (
    <section className="sheet relative mx-2 mb-2 overflow-hidden md:mx-3">
      <div aria-hidden className="absolute -bottom-40 -left-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(31,75,255,0.14),transparent)]" />
      <div className="relative mx-auto grid max-w-[1240px] items-center gap-14 px-5 py-24 md:grid-cols-[1.2fr_1fr] md:px-10 md:py-32">
        <div>
          <In><h2 className="display text-[clamp(2.6rem,min(calc(5.6*var(--vw)),calc(8.96*var(--vh))),5rem)]">Tell me what you want to build</h2></In>
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-[var(--muted)]">You get a scope and a rough price on the first call.</p>
        </div>
        <In delay={0.1}>
          <motion.a href={site.links.book} target="_blank" rel="noreferrer" whileHover={{ rotate: 0, y: -4 }} initial={{ rotate: 2 }}
            className="relative mx-auto block max-w-[380px] rounded-[28px] bg-white p-6 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.45)] ring-1 ring-black/[0.06]">
            <div className="flex items-center gap-3">
              <span className="relative h-12 w-12 overflow-hidden rounded-full bg-[var(--soft)]"><Image src="/img/yatharth-founder.webp" alt="" fill sizes="48px" className="object-cover" /></span>
              <div>
                <p className="text-[14px] font-medium">Yatharth Chauhan</p>
                <p className="text-[12px] text-[var(--muted)]">Founder, Webxela</p>
              </div>
            </div>
            <div className="mt-6 rounded-[18px] bg-[var(--soft)] p-4">
              <p className="text-[20px] font-medium tracking-tight">Your idea, a plan, a price</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {["30 minutes", "Online", "Scope in writing"].map((c) => <span key={c} className="rounded-full bg-white px-3 py-1.5 text-[12px] font-medium">{c}</span>)}
              </div>
            </div>
            <span className="mt-5 flex items-center justify-between rounded-full bg-[#0b0b0b] py-1.5 pl-5 pr-1.5 text-[13px] font-medium text-white">
              Pick a time on Topmate
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--accent)]"><Arrow /></span>
            </span>
          </motion.a>
        </In>
      </div>
    </section>
  );
}
