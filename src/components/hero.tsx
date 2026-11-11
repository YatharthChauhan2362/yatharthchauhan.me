"use client";

/*
  Home hero + intro sections.
  Hero: cutout portrait in the center, logos riding on orbit lines behind it.
  Intro: Alex Carter style sentence with inline chips, then a bento of real facts.
  Hello: Elian style quote with floating skill tags. Flow: connected process cards.
*/

import Image from "next/image";
import { AnimatePresence, animate, motion, useAnimationControls, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { EASE, Marquee, localPoint, useScrollProgress } from "./motion";
import { Mark, LABELS } from "./Logo";
import { Button, In, Num } from "./sections";
import { site } from "@/lib/site";
import { useYT, fmt } from "./YTProvider";
import { monthly } from "@/lib/youtube";

/* ---------------- HERO ---------------- */
const RINGS = [
  { r: 22, dur: 45, logos: ["python", "gemini"] },
  { r: 34, dur: 60, logos: ["claude", "aws", "azure"] },
  { r: 46, dur: 80, logos: ["github", "kubernetes", "figma", "microsoft"] },
  { r: 58, dur: 110, logos: ["youtube", "gcp", "docker", "terraform", "nvidia", "nextjs"] },
];

/* One rotation value per ring; logos apply the exact inverse so they always stay upright. */
function Ring({ r, dur, logos, dir, offset }: { r: number; dur: number; logos: string[]; dir: 1 | -1; offset: number }) {
  const rot = useMotionValue(0);
  const counter = useTransform(rot, (v) => -v);
  useEffect(() => {
    const c = animate(rot, 360 * dir, { duration: dur, repeat: Infinity, ease: "linear" });
    return () => c.stop();
  }, [rot, dur, dir]);
  return (
    <motion.div className="absolute inset-0" style={{ rotate: rot }}>
      <div className="absolute rounded-full border border-black/[0.07]" style={{ inset: `${50 - r}%` }} />
      {logos.map((l, i) => {
        const a = (i / logos.length) * Math.PI * 2 + offset;
        return (
          <span key={l} className="absolute" style={{ left: `${(50 + r * Math.cos(a)).toFixed(2)}%`, top: `${(50 + r * Math.sin(a)).toFixed(2)}%` }}>
            <motion.span style={{ rotate: counter }} className="bubble absolute grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center md:h-14 md:w-14">
              <Mark name={l} size={24} />
            </motion.span>
          </span>
        );
      })}
    </motion.div>
  );
}

function Orbits() {
  return (
    <div aria-hidden className="pointer-events-none absolute left-1/2 top-[56%] hidden aspect-square w-[min(calc(150*var(--vw)),1300px)] -translate-x-1/2 -translate-y-1/2 md:block">
      {RINGS.map((ring, ri) => (
        <Ring key={ri} r={ring.r} dur={ring.dur} logos={ring.logos} dir={ri % 2 ? -1 : 1} offset={ri} />
      ))}
    </div>
  );
}

const MASK = "linear-gradient(to bottom, #000 80%, transparent 99%), linear-gradient(to right, transparent 15%, #000 30%, #000 70%, transparent 85%)";
const PHOTO_MASK = { maskImage: MASK, WebkitMaskImage: MASK, maskComposite: "intersect", WebkitMaskComposite: "source-in" } as const;

/* Waving hand: Google Noto emoji artwork (Apache 2.0), public/img/wave.svg.
   Waves once after the page opens, again on hover or tap. */
function Wave() {
  const controls = useAnimationControls();
  const wave = () => controls.start({ rotate: [0, 14, -8, 14, -4, 10, 0], transition: { duration: 1.4, ease: "easeInOut" } });
  useEffect(() => {
    const t = setTimeout(wave, 900);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <motion.button type="button" aria-label="Wave" onPointerEnter={wave} onClick={wave} animate={controls}
      style={{ originX: 0.7, originY: 0.85 }}
      className="ml-[0.04em] inline-block h-[0.86em] w-[0.86em] shrink-0 -translate-y-[0.05em] border-0 bg-transparent p-0 outline-none">
      <Image src="/img/wave.svg" alt="" width={96} height={96} priority className="h-full w-full select-none" draggable={false} />
    </motion.button>
  );
}

/* Soft frosted patch behind floating text so orbit lines and logos blur under it */
export function Frost({ className = "-inset-x-8 -inset-y-6" }: { className?: string }) {
  return <div aria-hidden className={`absolute -z-10 bg-white/60 backdrop-blur-[10px] ${className}`} style={FROST} />;
}

const FILL_MASK = "linear-gradient(to right, #000 38%, rgba(0,0,0,0.5) 47%, transparent 56%)";
const FILL_LIGHT = { maskImage: FILL_MASK, WebkitMaskImage: FILL_MASK } as const;

const FROST_MASK = "radial-gradient(ellipse 50% 50% at 50% 50%, #000 45%, transparent 100%)";
const FROST = { maskImage: FROST_MASK, WebkitMaskImage: FROST_MASK } as const;

/* Hand-drawn notes on the headline: a curved arrow draws itself to the word, then the
   company logo and name pop in. No box and no job title, the headline already says it.
   Left: day job. Right: own company. */
/* one smooth curve; the head follows the curve's last direction */
const CURL = "M4 66 C 30 72, 70 56, 92 10";
const CURL_HEAD = "M92 10 L 82.4 17.1 M92 10 L 92.5 22";
function HeroNote({ side, logo, name }: { side: "left" | "right"; logo: string; name: string }) {
  const left = side === "left";
  const t0 = left ? 1.1 : 1.5;
  return (
    <motion.span animate={{ y: [0, -6, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: t0 + 1.4 }}
      className={`absolute flex ${left ? "right-full top-[58%] mr-5 flex-row items-end" : "left-full top-[-70%] ml-4 flex-row-reverse items-start"}`}>
      <motion.span initial={{ opacity: 0, scale: 0.5, rotate: left ? -14 : 14 }} animate={{ opacity: 1, scale: 1, rotate: left ? -6 : 6 }}
        transition={{ type: "spring", stiffness: 240, damping: 13, delay: t0 + 0.75 }}
        className="flex items-center gap-2.5 whitespace-nowrap text-[#0b0b0b]">
        <span className="relative h-10 w-10 shrink-0"><Image src={logo} alt="" fill sizes="40px" className="object-contain" /></span>
        <span className="text-[22px] font-semibold tracking-[-0.03em]">{name}</span>
      </motion.span>
      <svg viewBox="0 0 96 76" className={`h-[84px] w-[104px] shrink-0 overflow-visible text-[#0b0b0b] ${left ? "-mb-3 ml-1" : "-mr-1 mt-6 rotate-180"}`}
        fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <motion.path d={CURL} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, ease: EASE, delay: t0 }} />
        <motion.path d={CURL_HEAD} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15, delay: t0 + 0.85 }} />
      </svg>
    </motion.span>
  );
}

export function Hero() {
  const yt = useYT();
  const ref = useRef<HTMLElement>(null);
  const scrollYProgress = useScrollProgress(ref, ["start start", "end start"]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section ref={ref} className="sheet relative mx-2 mt-2 flex flex-col overflow-hidden md:mx-3 md:h-[calc(100*var(--svh))] md:min-h-[760px]">
      {/* soft glow */}
      <div aria-hidden className="absolute left-1/2 top-[62%] h-[calc(95*var(--vh))] w-[calc(95*var(--vh))] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(43,107,255,0.16),rgba(43,107,255,0.05)_60%,transparent)]" />
      <Orbits />

      {/* headline */}
      <motion.div style={{ y: textY }} className="relative z-10 pt-20 text-center md:pt-[5.5rem]">
        <div aria-hidden className="absolute inset-x-[8%] bottom-[-6%] top-[12%] -z-10 bg-white/55 backdrop-blur-[10px]" style={FROST} />
        <h1 className="display relative text-[clamp(3rem,min(calc(7.6*var(--vw)),calc(12.16*var(--vh))),7.4rem)] leading-[0.92]">
          {[
            <span key="a" className="inline-flex items-center justify-center gap-[0.14em]">Hi, I&apos;m Yatharth<Wave /></span>,
            <span key="b">{["AI", "engineer", "&"].map((w) => (
              <span key={w} className="cursor-default text-[#b9b9b9] transition-colors duration-300 hover:text-[#0b0b0b]">{w} </span>
            ))}<span className="cursor-default transition-colors duration-300 hover:text-[#2b6bff]">founder</span></span>,
          ].map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.04em]">
              <motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.15 + i * 0.1 }}>{line}</motion.span>
            </span>
          ))}
          {/* invisible copy of line 2, so the notes can sit on the exact words without being clipped by the reveal */}
          <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 hidden pb-[0.04em] text-transparent min-[1500px]:block [@media(min-width:1280px)_and_(pointer:fine)]:block">
            <span className="relative">AI<HeroNote side="left" logo="/img/logo-ascendion.webp" name="Ascendion" /></span> engineer &amp;{" "}
            <span className="relative">founder<HeroNote side="right" logo="/img/logo-yatricloud.png" name="Yatri Cloud" /></span>
          </span>
        </h1>
      </motion.div>

      {/* portrait: large, overlapped by the headline, bottom fades into the sheet */}
      <motion.div style={{ y: photoY, ...PHOTO_MASK }} className="relative z-20 -mt-4 aspect-square w-full md:absolute md:bottom-0 md:left-1/2 md:mt-0 md:aspect-auto md:h-[73%] md:w-[min(calc(115*var(--vw)),900px)] md:-translate-x-1/2"
        initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: EASE, delay: 0.25 }}>
        <Image src="/img/yatharth-cutout.png" alt="Yatharth Chauhan" fill priority sizes="900px" className="object-contain object-bottom [filter:brightness(1.04)_contrast(1.05)_saturate(1.02)]" />
        {/* fill light: same image, brighter, only on the shadowed left side of the face */}
        <Image src="/img/yatharth-cutout.png" alt="" aria-hidden fill sizes="900px" style={FILL_LIGHT}
          className="pointer-events-none object-contain object-bottom [filter:brightness(1.22)_contrast(1.02)_saturate(0.98)]" />
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="absolute bottom-24 left-6 z-30 isolate hidden items-center gap-3 md:left-10 md:flex">
        <Frost />
        <div className="flex -space-x-2">
          {["aws", "microsoft", "gcp"].map((n) => (
            <span key={n} className="grid h-9 w-9 place-items-center rounded-full bg-white shadow-[0_4px_12px_-4px_rgba(0,0,0,0.2)] ring-2 ring-white"><Mark name={n} size={18} /></span>
          ))}
        </div>
        <p className="max-w-[200px] text-[12px] leading-snug">
          <span className="font-semibold">Helped <Num>10,000+</Num> engineers</span> get certified through Yatri Cloud
        </p>
      </motion.div>

      {/* right: one line + CTA */}
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }} className="absolute bottom-[22%] right-6 z-30 isolate hidden max-w-[250px] md:right-10 md:block">
        <Frost />
        <p className="text-[13px] leading-relaxed text-[var(--muted)]">I build AI products, run three companies and teach cloud to <Num>26K+</Num> engineers.</p>
        <div className="mt-5"><Button href={site.links.book}>Book a call</Button></div>
      </motion.div>

      {/* bottom fade: blends shoulders, ring lines and passing logos into the sheet */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] h-[14%] bg-gradient-to-t from-white via-white/60 to-transparent" />

      {/* logo line */}
      <div className="relative z-30 order-last py-5 md:absolute md:inset-x-0 md:bottom-0">
        <Marquee speed={1.4} className="[mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          {["aws", "microsoft", "claude", "openai", "gemini", "grok", "kubernetes", "docker", "terraform", "github", "higgsfield", "flow", "figma", "redis", "neo4j", "gcp"].map((n) => (
            <span key={n} className="mx-7 flex items-center gap-2 text-[13px] font-medium text-black/45 grayscale">
              <Mark name={n} size={18} /> {LABELS[n]}
            </span>
          ))}
        </Marquee>
      </div>

      {/* mobile CTA */}
      <div className="relative z-30 mt-2 flex flex-col items-center gap-4 px-6 text-center md:hidden">
        <p className="max-w-[280px] text-[14px] leading-snug text-[var(--muted)]">I build AI products, run three companies and teach cloud to <Num>26K+</Num> engineers.</p>
        <Button href={site.links.book}>Book a call</Button>
        <div className="mt-2 grid w-full grid-cols-3 gap-2">
          {[["26K+", "LinkedIn"], [fmt(yt.subs), "YouTube"], ["10K+", "Certified"]].map(([n, l]) => (
            <div key={l} className="rounded-2xl bg-[var(--soft)] py-3">
              <p className="text-[18px] font-semibold tracking-tight">{n}</p>
              <p className="text-[11px] text-[var(--muted)]">{l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- HELLO: quote with floating tags ---------------- */
/* Hover-only label that follows the pointer and cycles through real achievements */
const ACHIEVEMENTS = [
  "AWS Community Builder",
  "Claude Certified Architect",
  "21 Microsoft certifications",
  "Claude for Startups, 2026",
  "2.13M+ LinkedIn impressions",
];

function PointerLabel({ active, x, y }: { active: boolean; x: MotionValue<number>; y: MotionValue<number> }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setI((v) => (v + 1) % ACHIEVEMENTS.length), 800);
    return () => clearInterval(id);
  }, [active]);
  return (
    <motion.div aria-hidden className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block" style={{ x, y }}>
      <motion.div initial={false} animate={{ opacity: active ? 0.55 : 0 }} transition={{ duration: 0.2 }}
        className="ml-5 mt-5 whitespace-nowrap text-[13px] font-medium text-[#0b0b0b]">
        <span className="relative block h-[1.3em] overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={i} className="block" initial={{ y: "100%" }} animate={{ y: "0%" }} exit={{ y: "-100%" }} transition={{ duration: 0.22, ease: EASE }}>
              {ACHIEVEMENTS[i]}
            </motion.span>
          </AnimatePresence>
        </span>
      </motion.div>
    </motion.div>
  );
}

/* Quote: each word goes from grey to black as it scrolls into view; numbers carry the blue gradient */
const QUOTE: [string, boolean][] = [
  ["I've", false], ["helped", false], ["10,000+", true], ["engineers", false], ["get", false], ["certified,", false],
  ["grown", false], ["26K+", true], ["followers", false], ["on", false], ["LinkedIn,", false], ["and", false],
  ["built", false], ["AI", false], ["products", false], ["for", false], ["companies", false], ["and", false], ["startups.", false],
];
function ScrollQuote() {
  const ref = useRef<HTMLParagraphElement>(null);
  const scrollYProgress = useScrollProgress(ref, ["start 85%", "end 45%"]);
  return (
    <p ref={ref} className="display mx-auto max-w-2xl text-center text-[clamp(1.8rem,min(calc(3.2*var(--vw)),calc(5.12*var(--vh))),2.8rem)] font-medium leading-[1.12]">
      {QUOTE.map(([w, num], i) => (
        <QuoteWord key={i} w={w} num={num} p={scrollYProgress} r={[i / QUOTE.length, (i + 1) / QUOTE.length]} />
      ))}
    </p>
  );
}
function QuoteWord({ w, num, p, r }: { w: string; num: boolean; p: MotionValue<number>; r: [number, number] }) {
  const color = useTransform(p, r, ["#c4c4c4", "#0b0b0b"]);
  const opacity = useTransform(p, r, [0.3, 1]);
  return num ? (
    <><motion.span style={{ opacity }} className="bg-gradient-to-r from-[#2b6bff] to-[#7c5cff] bg-clip-text text-transparent">{w}</motion.span>{" "}</>
  ) : (
    <><motion.span style={{ color }}>{w}</motion.span>{" "}</>
  );
}

export function Hello() {
  const [hover, setHover] = useState(false);
  const px = useSpring(0, { stiffness: 500, damping: 40 });
  const py = useSpring(0, { stiffness: 500, damping: 40 });
  return (
    <section className="relative mx-auto max-w-[1200px] px-5 pb-8 pt-32 md:pb-10 md:pt-44"
      onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}
      onPointerMove={(e) => {
        const [lx, ly] = localPoint(e, e.currentTarget);
        px.set(lx);
        py.set(ly);
      }}>
      <PointerLabel active={hover} x={px} y={py} />
      <ScrollQuote />
      <In delay={0.15} className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-5 text-black/35">
        {["aws", "azure", "claude", "kubernetes", "figma", "youtube"].map((m) => (
          <span key={m} className="grid h-10 w-10 place-items-center opacity-45 grayscale transition duration-300 hover:scale-110 hover:opacity-100 hover:grayscale-0">
            <Mark name={m} size={22} />
          </span>
        ))}
      </In>
    </section>
  );
}

/* ---------------- INTRO BENTO (Alex Carter style) ---------------- */
function Chip({ children }: { children: React.ReactNode }) {
  return <span className="bubble mx-[0.12em] inline-flex h-[0.82em] w-[0.82em] -translate-y-[0.06em] items-center justify-center overflow-hidden align-middle">{children}</span>;
}

/* From Yatharth's LinkedIn experience (Nov 2026). Highlights paraphrase his own descriptions. */
type Exp = { role: string; org: string; when: string; line: string; mark?: string; img?: string; mono?: string; dark?: boolean };
const EXPERIENCE: Exp[] = [
  { role: "AI Engineer", org: "Ascendion", when: "2025 to now", line: "Multi-agent LangGraph pipelines that turn tickets into tested, committed code.", img: "/img/logo-ascendion.webp" },
  { role: "Founder", org: "Yatri Cloud", when: "2024 to now", line: "10,000+ developers certified. 17 tech communities.", img: "/img/logo-yatricloud.png" },
  { role: "Gold Student Ambassador", org: "Ex-Microsoft", when: "2023 to 2025", line: "Azure bootcamps and Cloud Skills Challenges for 2,000+ learners.", mark: "microsoft" },
  { role: "DevOps Engineer", org: "Ex-Webelight Solutions", when: "2024", line: "CI/CD, Docker, Prometheus and Grafana for client apps on AWS.", img: "/img/logo-webelight.png" },
  { role: "Machine Learning, ML Summer School", org: "Ex-Amazon", when: "2023", line: "Selected for Amazon ML Summer School, taught by Amazon scientists.", mark: "aws" },
  { role: "Software Engineer, Azure", org: "Ex-Microsoft", when: "2022", line: "SEO automation tools hosted on Azure.", mark: "microsoft" },
];

const HOW = [
  { t: "Discovery call", b: "We talk through your goal, users and deadline for 30 minutes." },
  { t: "Written plan", b: "Scope, timeline and price in writing before any work starts." },
  { t: "Design", b: "Clickable screens first, so we agree on the product before code." },
  { t: "Build", b: "Weekly releases on a staging link you can test." },
  { t: "Handover", b: "Code, accounts and docs move to you, with a walkthrough." },
];

const CERT_MARKS = ["claude", "aws", "microsoft", "github", "gcp", "redis", "oracle", "neo4j"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function Card({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <In className={className}>
      <div className="group relative flex h-full flex-col overflow-hidden rounded-[24px] bg-white p-6 shadow-[0_24px_50px_-36px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.05] transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.3)]">
        <p className="text-[13px] text-[var(--muted)]">{label}</p>
        {children}
      </div>
    </In>
  );
}

/* Live Bengaluru time with a day bar: how far through the day it is right now in IST */
function LocalTime() {
  const [now, setNow] = useState<{ t: string; day: number; night: boolean } | null>(null);
  useEffect(() => {
    const f = () => {
      const d = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
      const mins = d.getHours() * 60 + d.getMinutes();
      setNow({ t: d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" }), day: mins / 1440, night: d.getHours() < 6 || d.getHours() >= 19 });
    };
    f();
    const id = setInterval(f, 30000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="mt-auto pt-8">
      <p className="text-[44px] font-semibold leading-none tracking-tight tabular-nums" suppressHydrationWarning>{now?.t ?? "\u00a0"}</p>
      <p className="mt-2 text-[14px] font-medium">Bengaluru, India</p>
      <p className="text-[12px] text-[var(--muted)]">{now ? (now.night ? "Evening in India" : "Daytime in India") : "IST"} · GMT+5:30</p>
      <div className="relative mt-5 h-1.5 overflow-hidden rounded-full bg-black/[0.06]">
        <motion.div className="absolute inset-y-0 left-0 origin-left rounded-full bg-gradient-to-r from-[#ffd84d] via-[#ff9a3d] to-[#2b6bff]" style={{ width: "100%" }}
          initial={{ scaleX: 0 }} animate={{ scaleX: now?.day ?? 0 }} transition={{ duration: 1, ease: EASE }} />
      </div>
      <div className="mt-1.5 flex justify-between text-[10px] text-[var(--muted)]"><span>12 am</span><span>12 pm</span><span>12 am</span></div>
    </div>
  );
}


function ExpMark({ e }: { e: Exp }) {
  return (
    <span className={`grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-[10px] ring-1 ring-black/[0.07] ${e.dark ? "bg-[#0b0b0b]" : "bg-white"}`}>
      {e.img ? <Image src={e.img} alt="" width={24} height={24} className="h-[24px] w-[24px] object-contain" />
        : e.mark ? <Mark name={e.mark} size={18} />
        : <span className="text-[14px] font-semibold">{e.mono}</span>}
    </span>
  );
}

function ExperienceList() {
  const [on, setOn] = useState(0);
  return (
    <ul className="relative mb-5 mt-5 space-y-1" onPointerLeave={() => setOn(0)}>
      {EXPERIENCE.map((e, i) => (
        <li key={e.role + e.org} onPointerEnter={() => setOn(i)} onClick={() => setOn(i)} className="relative cursor-default rounded-2xl px-2.5 py-2">
          {on === i && <motion.span layoutId="exp-pill" className="absolute inset-0 -z-0 rounded-2xl bg-[var(--soft)]" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
          <div className="relative flex items-center gap-3">
            <ExpMark e={e} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[14px] font-medium leading-tight">{e.role}</p>
              <p className="truncate text-[12px] text-[var(--muted)]">{e.org}</p>
            </div>
            <span className="shrink-0 text-[11px] text-[var(--muted)]">{e.when}</span>
          </div>
          <AnimatePresence initial={false}>
            {on === i && (
              <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25, ease: EASE }}
                className="relative overflow-hidden pl-12 text-[12px] leading-relaxed text-[#0b0b0b]/70">
                <span className="block pt-1.5">{e.line}</span>
              </motion.p>
            )}
          </AnimatePresence>
        </li>
      ))}
    </ul>
  );
}

function YouTubeBars() {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(...monthly.map((m) => m.views));
  const shown = hover ?? monthly.findIndex((m) => m.views === max);
  const m = monthly[shown];
  return (
    <div className="mt-auto pt-6">
      <p className="mb-2 h-4 text-[11px] text-[var(--muted)]">
        {MONTHS[+m.m.slice(5) - 1]} {m.m.slice(0, 4)} · <span className="font-medium text-[#0b0b0b]">{m.views.toLocaleString("en-IN")} views</span>
      </p>
      <div className="flex h-24 items-end gap-[4px]" onPointerLeave={() => setHover(null)}>
        {monthly.map((x, i) => (
          <motion.span key={x.m} onPointerEnter={() => setHover(i)}
            className="flex-1 origin-bottom cursor-default rounded-[4px] transition-colors duration-200"
            style={{ height: `${((x.views / max) * 100).toFixed(2)}%`, background: i === shown ? "#ff0033" : "rgba(255,0,51,0.18)" }}
            initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: EASE, delay: i * 0.035 }} />
        ))}
      </div>
    </div>
  );
}

function HowSteps() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setStep((v) => (v + 1) % HOW.length), 3500);
    return () => clearInterval(id);
  }, [paused]);
  return (
    <div className="mt-auto pt-6" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div className="min-h-[64px]">
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
            <p className="text-[18px] font-medium tracking-tight">{HOW[step].t}</p>
            <p className="mt-1 max-w-md text-[13px] leading-relaxed text-[var(--muted)]">{HOW[step].b}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="relative mt-6">
        <div className="absolute left-[10%] right-[10%] top-[7px] h-px bg-black/10" />
        <motion.div className="absolute left-[10%] top-[7px] h-px origin-left bg-black" style={{ width: "80%" }}
          animate={{ scaleX: step / (HOW.length - 1) }} transition={{ duration: 0.5, ease: EASE }} />
        <div className="relative grid grid-cols-5">
          {HOW.map((h, i) => (
            <button key={h.t} onClick={() => setStep(i)} className="flex flex-col items-center gap-2 text-center">
              <span className={`h-[15px] w-[15px] rounded-full border-2 transition-colors duration-300 ${i <= step ? "border-black bg-black" : "border-black/15 bg-white"}`} />
              <span className={`text-[11px] transition-colors ${i === step ? "text-black" : "text-[var(--muted)]"}`}>{h.t}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function IntroBento() {
  return (
    <section className="mx-auto max-w-[1000px] px-5 py-28">
      <In>
        <h2 className="display text-[clamp(2.2rem,min(calc(4.6*var(--vw)),calc(7.36*var(--vh))),3.8rem)] font-medium leading-[1.08]">
          I build
          <Chip><Mark name="claude" size={30} /></Chip>
          AI agents,
          <span className="text-black/25"> run </span>
          <Chip><Image src="/img/logo-yatricloud.png" alt="" width={40} height={40} className="h-[70%] w-[70%] object-contain" /></Chip>
          Yatri Cloud
          <span className="text-black/25"> and teach on </span>
          <span className="text-[#ff0033]">YouTube.</span>
        </h2>
      </In>
      <In delay={0.1} className="mt-8 flex flex-wrap items-center gap-5">
        <a href={site.links.book} target="_blank" rel="noreferrer" className="rounded-full bg-black px-6 py-3.5 text-[15px] font-medium text-white transition-opacity hover:opacity-80">Book a call</a>
        <p className="max-w-sm text-[15px] leading-snug">Look around, then tell me what you are building. I read every message.</p>
      </In>

      <div className="mt-12 grid gap-3 md:grid-cols-6">
        <Card label="Experience" className="md:col-span-3 md:row-span-2">
          <ExperienceList />
          <a href={site.links.linkedin} target="_blank" rel="noreferrer" className="mark-host group/li mt-auto flex items-center justify-between border-t border-black/[0.06] pt-4 text-[13px] text-[var(--muted)] transition-colors hover:text-[#0b0b0b]">
            <span className="flex items-center gap-2"><Mark name="linkedin" size={14} mono /> All 23 roles on LinkedIn</span>
            <span className="transition-transform duration-300 group-hover/li:translate-x-1" aria-hidden>→</span>
          </a>
        </Card>

        <Card label="YouTube, last 12 months" className="md:col-span-3">
          <a href={site.links.youtube} target="_blank" rel="noreferrer" className="mt-3 flex items-baseline gap-2">
            <span className="text-[34px] font-semibold leading-none tracking-tight">566K+</span>
            <span className="text-[13px] text-[var(--muted)]">views</span>
            <span className="ml-auto flex items-center gap-1 text-[12px] text-[#ff0033]"><Mark name="youtube" size={12} /> +6,386 subs</span>
          </a>
          <YouTubeBars />
        </Card>

        <Card label="Certifications" className="md:col-span-3">
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-[34px] font-semibold leading-none tracking-tight">70</span>
            <span className="text-[13px] text-[var(--muted)]">earned</span>
          </div>
          <div className="mt-auto flex pt-6">
            {CERT_MARKS.map((m, i) => (
              <span key={m} className="-ml-2 grid h-11 w-11 place-items-center rounded-full bg-white shadow-[0_6px_14px_-8px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.06] transition-transform duration-500 first:ml-0 group-hover:translate-x-[var(--dx)]"
                style={{ ["--dx" as string]: `${i * 6}px`, zIndex: CERT_MARKS.length - i }}>
                <Mark name={m} size={20} />
              </span>
            ))}
          </div>
          <p className="mt-4 text-[13px]"><span className="font-medium">Latest:</span> <span className="text-[var(--muted)]">Claude Certified Architect, Professional</span></p>
        </Card>

        <Card label="Based in" className="md:col-span-2">
          <LocalTime />
        </Card>

        <Card label="How I work" className="md:col-span-4">
          <HowSteps />
        </Card>
      </div>
    </section>
  );
}

/* ---------------- FLOW: connected process cards (Elian style) ---------------- */
const FLOW_STYLE = [
  { c1: "#2b6bff", c2: "#5b8cff", tools: ["googlemeet", "notion"] },
  { c1: "#7c5cff", c2: "#b18cff", tools: ["figma", "framer"] },
  { c1: "#ff7a3d", c2: "#ffb03d", tools: ["github", "vercel"] },
];

export function Flow({ items }: { items: { t: string; b: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const scrollYProgress = useScrollProgress(ref, ["start 75%", "end 55%"]);
  const len = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const PATH = "M150 210 C 260 40, 380 40, 500 120 S 760 260, 850 90";
  return (
    <div ref={ref} className="relative mx-auto max-w-[1000px]">
      <svg viewBox="0 0 1000 300" className="pointer-events-none absolute inset-x-0 top-6 hidden h-[300px] w-full md:block" fill="none" aria-hidden>
        <defs>
          <linearGradient id="flow" x1="150" x2="850" y1="0" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2b6bff" /><stop offset=".5" stopColor="#7c5cff" /><stop offset="1" stopColor="#ff7a3d" />
          </linearGradient>
        </defs>
        <path d={PATH} stroke="rgba(0,0,0,0.08)" strokeWidth="2" strokeDasharray="4 8" />
        <motion.path d={PATH} stroke="url(#flow)" strokeWidth="2.5" strokeLinecap="round" style={{ pathLength: len }} />
        <circle r="5" fill="#fff" stroke="url(#flow)" strokeWidth="2.5">
          <animateMotion dur="4.5s" repeatCount="indefinite" path={PATH} />
        </circle>
      </svg>
      <div className="relative grid gap-4 md:grid-cols-3">
        {items.map((s, i) => {
          const st = FLOW_STYLE[i % FLOW_STYLE.length];
          return (
            <In key={s.t} delay={i * 0.1} className={i === 1 ? "md:-translate-y-10" : "md:translate-y-8"}>
              <motion.div initial={{ rotate: [-3, 2, -2][i] }} whileHover={{ rotate: 0, y: -8, scale: 1.02 }} transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="group relative flex min-h-[270px] flex-col justify-between overflow-hidden rounded-[24px] bg-white p-6 shadow-[0_30px_60px_-36px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.05] transition-shadow duration-500 hover:shadow-[0_40px_70px_-30px_rgba(0,0,0,0.35)]">
                <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-25 blur-3xl transition-opacity duration-500 group-hover:opacity-50"
                  style={{ background: `radial-gradient(circle, ${st.c1}, transparent 70%)` }} />
                <div className="relative flex items-start justify-between">
                  <p className="display bg-clip-text text-[56px] font-semibold leading-none text-transparent"
                    style={{ backgroundImage: `linear-gradient(135deg, ${st.c1}, ${st.c2})` }}>0{i + 1}</p>
                  <span className="flex -space-x-2">
                    {st.tools.map((t, k) => (
                      <span key={t} className="grid h-10 w-10 place-items-center rounded-full bg-white shadow-[0_6px_14px_-8px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.06] transition-transform duration-500 group-hover:-translate-y-1"
                        style={{ transitionDelay: `${k * 60}ms` }}>
                        <Mark name={t} size={18} />
                      </span>
                    ))}
                  </span>
                </div>
                <div className="relative">
                  <p className="text-[24px] font-medium tracking-tight">{s.t}</p>
                  <p className="mt-2 text-[13px] leading-relaxed text-[var(--muted)]">{s.b}</p>
                  <span className="mt-5 block h-[3px] w-10 origin-left rounded-full transition-transform duration-500 group-hover:scale-x-[3]"
                    style={{ background: `linear-gradient(90deg, ${st.c1}, ${st.c2})` }} />
                </div>
              </motion.div>
            </In>
          );
        })}
      </div>
    </div>
  );
}
