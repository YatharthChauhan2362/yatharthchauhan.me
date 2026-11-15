"use client";

/*
  /art. A gallery you walk through.
  Hero: framed pieces hang around the title, drift with the pointer and fly past the camera on scroll.
  Then a pinned exhibition wall that scrolls sideways in drawing order, a scroll-scrubbed
  process wipe (three saves of one digital sketch), a filterable index, and a lightbox.
*/

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useReducedMotion,
  useInView,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { EASE, useScrollProgress, useStoryProgress } from "@/components/motion";
import { Button, In, Num } from "@/components/sections";
import { createPortal } from "react-dom";
import { artInstagram, artSrc, artworks, bestFirst, featured, process, type Artwork } from "@/lib/art";

const H2 = "display text-[clamp(2.2rem,min(calc(4.4*var(--vw)),calc(7.04*var(--vh))),3.8rem)]";
const WALL = "radial-gradient(120% 75% at 50% -12%, #ffffff 0%, #f5f4f0 55%, #ecebe6 100%)";
const bySlug = (s: string) => artworks.find((a) => a.slug === s)!;
const pad = (n: number) => String(n).padStart(2, "0");
/* "22 Mar 2020" -> "22 Mar": the page never shows years */
const dayMonth = (d: string) => d.replace(/\s\d{4}$/, "");

/* ---------- frame: black wood, white mat ---------- */

function Frame({ a, sizes, className = "", style, priority = false, glow = false }: { a: Artwork; sizes: string; className?: string; style?: React.CSSProperties; priority?: boolean; glow?: boolean }) {
  return (
    <span className={`relative block bg-[#141414] p-[5px] ${glow ? "frame-glow" : ""} shadow-[0_40px_60px_-28px_rgba(0,0,0,0.55),0_10px_20px_-10px_rgba(0,0,0,0.25)] ${className}`} style={style}>
      <span className="relative z-[1] block h-full w-full bg-white p-[9%] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06),inset_0_2px_6px_rgba(0,0,0,0.12)]">
        <span className="relative block h-full w-full overflow-hidden">
          <Image src={artSrc(a.slug)} alt={a.title} fill sizes={sizes} priority={priority} className="object-cover" draggable={false} />
        </span>
      </span>
    </span>
  );
}

/* ---------- lightbox ---------- */
const OpenArt = createContext<(slug: string) => void>(() => {});

export function ArtRoom({ children }: { children: ReactNode }) {
  const [at, setAt] = useState<number | null>(null);
  const open = useCallback((slug: string) => setAt(artworks.findIndex((a) => a.slug === slug)), []);
  const close = useCallback(() => setAt(null), []);
  return (
    <OpenArt.Provider value={open}>
      {children}
      {typeof document !== "undefined" && createPortal(<AnimatePresence>{at !== null && <Lightbox key="lb" i={at} setI={setAt} onClose={close} />}</AnimatePresence>, document.body)}
    </OpenArt.Provider>
  );
}

function Lightbox({ i, setI, onClose }: { i: number; setI: (i: number) => void; onClose: () => void }) {
  const n = artworks.length;
  const a = artworks[i];
  const [dir, setDir] = useState(1);
  const go = useCallback((d: number) => {
    setDir(d);
    setI((i + d + n) % n);
  }, [i, n, setI]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", key);
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", key);
      html.style.overflow = prev;
    };
  }, [go, onClose]);

  return (
    <motion.div data-lenis-prevent role="dialog" aria-modal aria-label={a.title}
      className="fixed inset-0 z-[200] flex flex-col bg-[#f3f2ee]/95 backdrop-blur-xl"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: EASE }}
      onClick={onClose}>
      <div className="flex items-center justify-between px-5 pt-5 text-[13px] text-black/50 md:px-8">
        <span className="tabular-nums">{pad(i + 1)} / {pad(n)}</span>
        <button onClick={onClose} aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full bg-white text-black ring-1 ring-black/10 transition-transform hover:rotate-90">
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden><path d="M3 3l10 10M13 3 3 13" /></svg>
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24">
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <motion.div key={a.slug} custom={dir}
            variants={{
              in: (d: number) => ({ opacity: 0, x: d * 80, rotate: d * 2, scale: 0.94 }),
              on: { opacity: 1, x: 0, rotate: 0, scale: 1 },
              out: (d: number) => ({ opacity: 0, x: d * -80, rotate: d * -2, scale: 0.94 }),
            }}
            initial="in" animate="on" exit="out" transition={{ duration: 0.55, ease: EASE }}
            className="relative h-[min(calc(74*var(--svh)),calc(calc(92*var(--vw))*var(--r)))] max-w-[calc(92*var(--vw))]"
            style={{ aspectRatio: `${a.w} / ${a.h}`, ["--r" as string]: a.h / a.w }}
            onClick={(e) => e.stopPropagation()}>
            <Image src={artSrc(a.slug)} alt={a.title} fill sizes="(min-width: 768px) 70vw, 92vw" className="rounded-[6px] object-contain shadow-[0_50px_80px_-40px_rgba(0,0,0,0.5)]" />
          </motion.div>
        </AnimatePresence>

        {[-1, 1].map((d) => (
          <button key={d} onClick={(e) => { e.stopPropagation(); go(d); }} aria-label={d < 0 ? "Previous" : "Next"}
            className={`absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white text-black ring-1 ring-black/10 transition-transform hover:scale-105 md:grid ${d < 0 ? "left-6" : "right-6"}`}>
            <svg viewBox="0 0 16 16" className={`h-4 w-4 ${d < 0 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden><path d="M3 8h10M9 4l4 4-4 4" /></svg>
          </button>
        ))}
      </div>

      <div className="flex items-end justify-between gap-4 px-5 pb-6 pt-4 md:px-8" onClick={(e) => e.stopPropagation()}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={a.slug} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
            <p className="text-[clamp(1.2rem,min(calc(2*var(--vw)),calc(3.2*var(--vh))),1.6rem)] font-medium tracking-tight text-[#0b0b0b]">{a.title}</p>
            <p className="mt-1 text-[13px] text-black/50">{a.medium} · {dayMonth(a.date)}</p>
          </motion.div>
        </AnimatePresence>
        <div className="flex gap-2 md:hidden">
          {[-1, 1].map((d) => (
            <button key={d} onClick={() => go(d)} aria-label={d < 0 ? "Previous" : "Next"} className="grid h-11 w-11 place-items-center rounded-full bg-white ring-1 ring-black/10">
              <svg viewBox="0 0 16 16" className={`h-4 w-4 ${d < 0 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden><path d="M3 8h10M9 4l4 4-4 4" /></svg>
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ---------- hero: frames around the title, fly past on scroll ---------- */
const HERO = [
  { slug: "mask", x: 11, y: 24, w: 150, r: -7, d: 0.9 },
  { slug: "hanuman", x: 33, y: 13, w: 112, r: 3, d: 0.5, desk: true },
  { slug: "father", x: 70, y: 15, w: 130, r: 5, d: 0.7 },
  { slug: "unique-girl", x: 89, y: 30, w: 150, r: -4, d: 1 },
  { slug: "lion", x: 14, y: 74, w: 170, r: 5, d: 1.2 },
  { slug: "mahadev", x: 37, y: 86, w: 110, r: -3, d: 0.55, desk: true },
  { slug: "cat", x: 68, y: 84, w: 210, r: -4, d: 0.8, desk: true },
  { slug: "creative-girl-face", x: 88, y: 72, w: 140, r: 6, d: 1.1 },
];

function HeroPiece({ it, i, p, mx, my }: { it: (typeof HERO)[number]; i: number; p: MotionValue<number>; mx: MotionValue<number>; my: MotionValue<number> }) {
  const open = useContext(OpenArt);
  const a = bySlug(it.slug);
  const sx = (it.x - 50) / 50;
  const sy = (it.y - 50) / 50;
  const x = useTransform(() => sx * p.get() * 900 * it.d + mx.get() * 46 * it.d);
  const y = useTransform(() => sy * p.get() * 700 * it.d + my.get() * 34 * it.d);
  const rotate = useTransform(p, [0, 1], [it.r, it.r * 4]);
  const scale = useTransform(p, [0, 1], [1, 1 + it.d * 1.1]);
  return (
    <div className={`absolute -translate-x-1/2 -translate-y-1/2 ${it.desk ? "hidden md:block" : ""}`} style={{ left: `${it.x}%`, top: `${it.y}%`, zIndex: Math.round(it.d * 10) }}>
      <motion.div initial={{ opacity: 0, y: 80, scale: 0.7, rotate: it.r * -2 }} animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
        transition={{ delay: 0.2 + i * 0.08, duration: 1.1, ease: EASE }}>
        <motion.button style={{ x, y, rotate, scale }} onClick={() => open(a.slug)} aria-label={`View ${a.title}`} className="block">
          <motion.span className="block" whileHover={{ scale: 1.07, rotate: -it.r * 0.6 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}>
            <Frame a={a} sizes="220px" priority={i < 4} style={{ width: `calc(${it.w}px * var(--hs))`, aspectRatio: `${a.w} / ${a.h}` }} />
          </motion.span>
        </motion.button>
      </motion.div>
    </div>
  );
}

export function ArtHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const p = useScrollProgress(ref, ["start start", "end start"]);
  const mx = useSpring(0, { stiffness: 70, damping: 18 });
  const my = useSpring(0, { stiffness: 70, damping: 18 });
  const tScale = useTransform(p, [0, 0.7], [1, 0.86]);
  const tOpacity = useTransform(p, [0.35, 0.7], [1, 0]);
  const tBlur = useTransform(p, [0.35, 0.7], [0, 12]);
  const filter = useMotionTemplate`blur(${tBlur}px)`;
  return (
    <section ref={ref} className="relative h-[calc(100*var(--svh))] [--hs:0.62] md:h-[calc(175*var(--svh))] md:[--hs:1]"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}>
      <div className="sheet sticky top-2 mx-2 h-[calc(calc(100*var(--svh))-16px)] overflow-hidden md:mx-3" style={{ background: WALL }}>
        {HERO.map((it, i) => <HeroPiece key={it.slug} it={it} i={i} p={p} mx={mx} my={my} />)}

        <motion.div style={{ scale: tScale, opacity: tOpacity, filter }} className="pointer-events-none absolute inset-0 z-[8] grid place-items-center px-6 text-center">
          <div>
            <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE }}
              className="display text-[clamp(4.2rem,min(calc(14*var(--vw)),calc(22.4*var(--vh))),13rem)] font-semibold leading-[0.86] tracking-[-0.065em] text-[#0b0b0b]">
              Art by YC
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
              className="mx-auto mt-[clamp(1.75rem,calc(4.6*var(--vw)),4.6rem)] max-w-[30ch] text-[clamp(15px,min(calc(1.4*var(--vw)),calc(2.24*var(--vh))),18px)] leading-snug text-black/55">
              Pencil, colour pencil and digital sketches I drew.
            </motion.p>
          </div>
        </motion.div>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} style={{ opacity: tOpacity }}
          className="absolute inset-x-0 bottom-6 z-[8] text-center text-[12px] text-black/40">
          Scroll to walk in
        </motion.p>
      </div>
    </section>
  );
}

/* ---------- spotlight: the best pieces, one at a time, auto-playing ---------- */
const STAGE = bestFirst.slice(0, featured.length);
const STAGE_MS = 4800;

export function Spotlight() {
  const open = useContext(OpenArt);
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { amount: 0.4 });
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [hold, setHold] = useState(false);
  const playing = seen && !hold;
  const a = STAGE[i];
  const pick = (k: number) => {
    setDir(k > i ? 1 : -1);
    setI((k + STAGE.length) % STAGE.length);
  };
  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => {
      setDir(1);
      setI((v) => (v + 1) % STAGE.length);
    }, STAGE_MS);
    return () => clearTimeout(id);
  }, [playing, i]);

  return (
    <section ref={ref} className="sheet relative mx-2 mt-2 overflow-hidden md:mx-3" style={{ background: WALL }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)} onPointerLeave={() => setHold(false)}>
      {/* ambient colour from the current piece */}
      <AnimatePresence initial={false}>
        <motion.div key={a.slug} aria-hidden className="pointer-events-none absolute inset-0"
          initial={{ opacity: 0 }} animate={{ opacity: 0.38 }} exit={{ opacity: 0 }} transition={{ duration: 1.2 }}>
          <Image src={artSrc(a.slug)} alt="" fill sizes="40vw" className="scale-125 object-cover blur-[90px] saturate-150" />
        </motion.div>
      </AnimatePresence>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_45%,rgba(255,255,255,0.15),rgba(245,244,240,0.85)_100%)]" />

      <div className="relative grid min-h-[calc(calc(100*var(--svh))-16px)] grid-rows-[auto_1fr_auto] gap-6 px-5 pb-6 pt-24 md:grid-cols-[1fr_auto_1fr] md:grid-rows-[1fr_auto] md:gap-x-10 md:px-14 md:pb-10 md:pt-28">
        {/* text */}
        <div className="flex flex-col justify-end md:col-start-1 md:row-start-1 md:pb-6">
          <h2 className={H2}>Favourites</h2>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={a.slug} initial={{ opacity: 0, y: 14, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -10, filter: "blur(6px)" }} transition={{ duration: 0.45, ease: EASE }}
              className="mt-4 md:mt-8">
              <p className="text-[clamp(1.1rem,min(calc(1.8*var(--vw)),calc(2.88*var(--vh))),1.5rem)] font-medium tracking-tight text-[#0b0b0b]">{a.title}</p>
              <p className="mt-1 text-[13px] text-black/50">{a.medium} · {dayMonth(a.date)}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* the piece */}
        <div className="relative flex items-center justify-center [perspective:1400px] md:col-start-2 md:row-start-1">
          <AnimatePresence mode="popLayout" initial={false} custom={dir}>
            <motion.button key={a.slug} custom={dir} onClick={() => open(a.slug)} aria-label={`View ${a.title}`}
              variants={{
                in: (d: number) => ({ opacity: 0, rotateY: d * -38, x: d * 160, scale: 0.86 }),
                on: { opacity: 1, rotateY: 0, x: 0, scale: 1 },
                out: (d: number) => ({ opacity: 0, rotateY: d * 38, x: d * -160, scale: 0.86 }),
              }}
              initial="in" animate="on" exit="out" transition={{ duration: 0.9, ease: EASE }}
              className="block [transform-style:preserve-3d]">
              <Frame a={a} glow sizes="(min-width: 768px) 520px, 80vw"
                style={{ height: `min(calc(62*var(--svh)), 620px, calc(calc(86*var(--vw)) * ${a.h / a.w}))`, aspectRatio: `${a.w} / ${a.h}` }} />
            </motion.button>
          </AnimatePresence>
        </div>

        {/* counter */}
        <div className="hidden items-end justify-end pb-6 text-[13px] md:col-start-3 md:row-start-1 tabular-nums text-black/45 md:flex">
          <span><span className="text-[#0b0b0b]">{pad(i + 1)}</span> / {pad(STAGE.length)}</span>
        </div>

        {/* thumbnail rail with autoplay progress */}
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 pt-2 md:mx-0 md:justify-center md:px-0 md:col-span-3 md:col-start-1 md:row-start-2 [scrollbar-width:none]">
          {STAGE.map((s, k) => (
            <button key={s.slug} onClick={() => pick(k)} aria-label={s.title}
              className={`relative h-14 w-11 shrink-0 overflow-hidden rounded-[8px] ring-1 transition-all duration-500 md:h-16 md:w-12 ${k === i ? "-translate-y-1.5 ring-black/70" : "opacity-55 ring-black/10 hover:opacity-100"}`}>
              <Image src={artSrc(s.slug)} alt="" fill sizes="48px" className="object-cover" />
              {k === i && (
                <motion.span key={`${i}-${playing}`} aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[var(--accent)]"
                  initial={{ scaleX: 0 }} animate={{ scaleX: playing ? 1 : 0 }} transition={{ duration: playing ? STAGE_MS / 1000 : 0.2, ease: "linear" }} />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- process: three saves of one sketch, wiped by scroll ---------- */
export function ProcessScrub() {
  const ref = useRef<HTMLElement>(null);
  /* desktop: pinned scrub. Phones: not pinned, the three saves wipe by themselves */
  const p = useStoryProgress(ref, ["start start", "end end"], 6000, 1800);
  const w2 = useTransform(p, [0.12, 0.42], [100, 0]);
  const w3 = useTransform(p, [0.58, 0.88], [100, 0]);
  const clip2 = useMotionTemplate`inset(0 ${w2}% 0 0)`;
  const clip3 = useMotionTemplate`inset(0 ${w3}% 0 0)`;
  const x2 = useTransform(w2, (v) => 100 - v);
  const x3 = useTransform(w3, (v) => 100 - v);
  const l2 = useMotionTemplate`${x2}%`;
  const l3 = useMotionTemplate`${x3}%`;
  const o2 = useTransform(w2, (v) => (v > 0.5 && v < 99.5 ? 1 : 0));
  const o3 = useTransform(w3, (v) => (v > 0.5 && v < 99.5 ? 1 : 0));
  const [stage, setStage] = useState(0);
  useMotionValueEvent(p, "change", (v) => setStage(v < 0.3 ? 0 : v < 0.74 ? 1 : 2));
  const clips = [undefined, clip2, clip3];
  const lines = [[l2, o2], [l3, o3]] as const;

  return (
    <section ref={ref} className="relative md:h-[calc(280*var(--svh))]">
      <div className="sheet mx-2 mt-2 grid py-16 content-center md:sticky md:top-2 md:h-[calc(calc(100*var(--svh))-16px)] md:py-0 items-center gap-8 overflow-hidden bg-white px-6 md:mx-3 md:grid-cols-[1fr_1fr] md:gap-16 md:px-16">
        <div className="md:pl-6">
          <h2 className={H2}>One portrait, three saves</h2>
          <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-[var(--muted)]">
            My first digital sketch, of my mother. Drawn on a tablet.
          </p>
          <ol className="mt-8 flex gap-6 md:mt-12 md:block md:space-y-4">
            {process.map((s, i) => (
              <li key={s.slug} className="flex items-baseline gap-3 md:gap-5">
                <span className={`text-[12px] tabular-nums transition-colors duration-500 ${stage >= i ? "text-[var(--accent)]" : "text-black/25"}`}>{pad(i + 1)}</span>
                <span className={`text-[clamp(1.2rem,min(calc(2.6*var(--vw)),calc(4.16*var(--vh))),2.4rem)] font-medium tracking-[-0.04em] transition-colors duration-500 ${stage === i ? "text-[#0b0b0b]" : "text-black/20"}`}>{s.label}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative mx-auto h-[min(calc(52*var(--svh)),640px)] md:h-[min(calc(74*var(--svh)),680px)]" style={{ aspectRatio: "3 / 4" }}>
          <div className="absolute inset-0 overflow-hidden rounded-[22px] bg-[#ece9e4] shadow-[0_50px_80px_-40px_rgba(0,0,0,0.45)]">
            {process.map((s, i) => (
              <motion.div key={s.slug} className="absolute inset-0" style={{ clipPath: clips[i] }}>
                <Image src={artSrc(s.slug)} alt={`${s.label} stage`} fill sizes="(min-width: 768px) 520px, 80vw" className="object-cover" />
              </motion.div>
            ))}
            {lines.map(([left, op], i) => (
              <motion.span key={i} aria-hidden className="absolute inset-y-0 w-[2px] -translate-x-1/2 bg-white shadow-[0_0_20px_rgba(0,0,0,0.35)]" style={{ left, opacity: op }}>
                <span className="absolute left-1/2 top-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-[0_8px_20px_-6px_rgba(0,0,0,0.4)]">
                  <svg viewBox="0 0 20 12" className="h-2.5 w-4 text-[#0b0b0b]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 2 1 6l4 4M15 2l4 4-4 4" /></svg>
                </span>
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- index: masonry, 3D tilt on hover, view more ---------- */
function TiltCard({ a, n }: { a: Artwork; n: number }) {
  const open = useContext(OpenArt);
  const rx = useSpring(0, { stiffness: 220, damping: 20 });
  const ry = useSpring(0, { stiffness: 220, damping: 20 });
  const gx = useSpring(50, { stiffness: 220, damping: 26 });
  const gy = useSpring(50, { stiffness: 220, damping: 26 });
  const sheen = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.45), rgba(255,255,255,0) 55%)`;
  return (
    <motion.li layout className="mb-3 break-inside-avoid md:mb-4 [perspective:900px]"
      initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.8, ease: EASE, delay: (n % 3) * 0.06 }}>
      <motion.button onClick={() => open(a.slug)} aria-label={`View ${a.title}`}
        style={{ rotateX: rx, rotateY: ry }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          ry.set((px - 0.5) * 14); rx.set((0.5 - py) * 14); gx.set(px * 100); gy.set(py * 100);
        }}
        onPointerLeave={() => { rx.set(0); ry.set(0); gx.set(50); gy.set(50); }}
        className="group block w-full text-left [transform-style:preserve-3d]">
        <span className="relative block overflow-hidden rounded-[18px] bg-[#ece9e4] shadow-[0_30px_50px_-30px_rgba(0,0,0,0.4)] ring-1 ring-black/[0.06]" style={{ aspectRatio: `${a.w} / ${a.h}` }}>
          <Image src={artSrc(a.slug)} alt={a.title} fill sizes="(min-width: 1024px) 400px, (min-width: 768px) 33vw, 50vw"
            className="object-cover transition-transform duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]" />
          <motion.span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: sheen }} />
          <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/70 to-transparent px-4 pb-4 pt-12 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="block text-[14px] font-medium text-white">{a.title}</span>
            <span className="block text-[12px] text-white/70">{a.medium} · {dayMonth(a.date)}</span>
          </span>
        </span>
      </motion.button>
    </motion.li>
  );
}

const FIRST = 8;
export function ArtIndex() {
  const [all, setAll] = useState(false);
  const list = all ? bestFirst : bestFirst.slice(0, FIRST);
  return (
    <section className="sheet relative mx-2 mt-2 px-4 pb-16 pt-20 md:mx-3 md:px-10 md:pb-20 md:pt-28">
      <div className="mx-auto max-w-[1240px]">
        <In className="mb-12 text-center">
          <h2 className={H2}>The sketchbook</h2>
          <p className="mt-3 text-[15px] text-[var(--muted)]"><Num>{artworks.length}</Num> works. Tap one to see it full size.</p>
        </In>
        <div className="relative">
          <motion.ul layout className="columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4">
            {list.map((a, n) => <TiltCard key={a.slug} a={a} n={n} />)}
          </motion.ul>
          {!all && <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-white via-white/85 to-transparent" />}
        </div>
        <div className="relative mt-8 flex justify-center">
          <button onClick={() => setAll((v) => !v)} className="group inline-flex items-center gap-3 rounded-full bg-[#0b0b0b] py-3 pl-6 pr-3 text-[14px] font-medium text-white">
            {all ? "Show less" : `View all ${artworks.length}`}
            <span className={`grid h-7 w-7 place-items-center rounded-full bg-white text-black transition-transform duration-300 ${all ? "-rotate-90" : "rotate-90"}`}><svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------- close: a fanned stack, then Instagram ---------- */
const FAN = [
  { slug: "lion", r: -12, x: -120 },
  { slug: "father", r: 0, x: 0 },
  { slug: "jay-mataji", r: 12, x: 120 },
];

export function ArtClose() {
  const open = useContext(OpenArt);
  return (
    <section className="sheet mx-2 mt-2 overflow-hidden px-6 py-24 text-center md:mx-3 md:py-32" style={{ background: WALL }}>
      <div className="group/fan relative mx-auto h-[280px] w-full max-w-[520px] md:h-[340px]">
        {FAN.map((c, i) => {
          const a = bySlug(c.slug);
          return (
            <motion.button key={c.slug} onClick={() => open(a.slug)} aria-label={`View ${a.title}`}
              className="absolute left-1/2 top-1/2"
              style={{ zIndex: i === 1 ? 3 : 1 }}
              initial={{ x: "-50%", y: "-40%", rotate: 0, opacity: 0 }}
              whileInView={{ x: `calc(-50% + ${c.x * 0.6}px)`, y: "-50%", rotate: c.r * 0.7, opacity: 1 }}
              whileHover={{ x: `calc(-50% + ${c.x * 1.1}px)`, y: "-56%", rotate: c.r * 1.4, scale: 1.04 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ type: "spring", stiffness: 160, damping: 18, delay: i * 0.05 }}>
              <Frame a={a} sizes="240px" style={{ height: "min(300px, calc(62*var(--vw)))", aspectRatio: `${a.w} / ${a.h}` }} />
            </motion.button>
          );
        })}
      </div>
      <In className="mt-14">
        <h2 className={`${H2} mx-auto max-w-[16ch]`}>More sketches on Instagram</h2>
        <div className="mt-8 flex justify-center">
          <Button href={artInstagram}>Follow @art_yc_</Button>
        </div>
      </In>
    </section>
  );
}
