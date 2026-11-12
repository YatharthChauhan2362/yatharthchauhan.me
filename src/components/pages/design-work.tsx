"use client";

/*
  /design: UImitra case work split into five sections, each with its own layout:
  LogoWall (marks on their colours, flip on hover), BrandSystems (palette paint strips that open
  on hover), MockupScene (card, poster, phone, icons; brand changes on its own), MarketingRail
  (a post, story or poster per brand in an auto-advancing rail with arrows) and ScreensRail (real screens and films,
  swipe sideways, case study links).
  Mockups follow uimitra.com's own brand components (src/components/brand), set in Inter Tight
  since this site uses one typeface. Data: src/lib/uimitra.ts. Also exports AppFilms (/developer).
*/
import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EASE } from "../motion";
import { In } from "../sections";
import { brands, type Brand } from "@/lib/uimitra";

/* ---------- colour helpers (as on uimitra.com) ---------- */
const isLight = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return (((n >> 16) & 255) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 150;
};
const lum = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const f = (c: number) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f((n >> 16) & 255) + 0.7152 * f((n >> 8) & 255) + 0.0722 * f(n & 255);
};
/* `text` if it reads on `back` at WCAG AA, otherwise ink or white */
const readable = (text: string, back: string) => {
  const [a, b] = [lum(text), lum(back)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05) >= 4.5 ? text : isLight(back) ? "#171717" : "#FFFFFF";
};
const onColor = (hex: string) => (isLight(hex) ? "#0D0D0F" : "#FFFFFF");

/* ---------- drawing primitives ---------- */
/* Draws children at a fixed design size and scales them to the box width. */
function Scaled({ width, height, children }: { width: number; height: number; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setS(el.clientWidth / width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);
  return (
    <div ref={box} className="relative w-full overflow-hidden" style={{ aspectRatio: `${width} / ${height}` }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width, height, transform: `scale(${s})`, visibility: s ? "visible" : "hidden" }}>{children}</div>
    </div>
  );
}

function Mark({ b, on, className = "h-10 w-10" }: { b: Brand; on: string; className?: string }) {
  if (!b.logo) return null;
  /* colour file only on clearly light grounds (cream, white, pale blue); on brand colours
     like apricot or lime the white file, so the mark never melts into its own colour */
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={lum(on) > 0.6 ? b.logo.src : b.logo.white} alt="" aria-hidden draggable={false} className={`object-contain ${className}`} />;
}

function Lockup({ b, on, size = 40 }: { b: Brand; on: string; size?: number }) {
  const color = readable(b.theme.fg, on) === b.theme.fg && !isLight(on) ? b.theme.fg : onColor(on);
  const [lead, rest] = b.wordmark ?? [b.name, ""];
  const restColor = isLight(on) && b.brand ? b.brand : color;
  return (
    <span className="inline-flex items-center gap-[0.4em]" style={{ color, fontSize: size }} aria-label={b.name}>
      <Mark b={b} on={on} className="h-[1.3em] w-[1.3em] shrink-0" />
      <span aria-hidden className="leading-none tracking-[-0.03em]" style={{ fontWeight: b.type.weight }}>
        {lead}{rest && <span style={{ color: restColor }}> {rest}</span>}
      </span>
    </span>
  );
}

/* ---------- board tiles ---------- */
function BusinessCard({ b, back = false }: { b: Brand; back?: boolean }) {
  const { bg, fg, accent } = b.theme;
  const host = b.url?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  return (
    <div className="overflow-hidden rounded-[6px] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.5)]">
      <Scaled width={850} height={500}>
        {back ? (
          <div className="flex h-full w-full flex-col justify-between p-14" style={{ background: fg, color: bg }}>
            <Mark b={b} on={fg} className="h-14 w-14" />
            <div>
              <p className="text-[34px] tracking-tight" style={{ fontWeight: b.type.weight }}>Team {b.name}</p>
              {host && <p className="mt-1 text-[20px] opacity-60">{host}</p>}
            </div>
          </div>
        ) : (
          <div className="relative flex h-full w-full items-center justify-center" style={{ background: bg }}>
            <Lockup b={b} on={bg} size={56} />
            <div className="absolute bottom-10 right-12 h-4 w-4 rounded-full" style={{ background: accent }} />
          </div>
        )}
      </Scaled>
    </div>
  );
}

function SocialPost({ b, i = 1 }: { b: Brand; i?: number }) {
  const c = b.campaign[i % b.campaign.length];
  const { bg, fg, accent } = b.theme;
  const v = [{ back: bg, text: fg, chip: accent }, { back: accent, text: bg, chip: fg }, { back: fg, text: bg, chip: accent }][i % 3];
  const text = readable(v.text, v.back);
  return (
    <div className="overflow-hidden rounded-[14px] shadow-[0_24px_50px_-26px_rgba(0,0,0,0.5)]">
      <Scaled width={1080} height={1080}>
        <div className="flex h-full w-full flex-col justify-between p-20" style={{ background: v.back, color: text }}>
          <div className="flex items-center justify-between">
            <Mark b={b} on={v.back} className="h-20 w-20" />
            <span className="rounded-full px-7 py-3 text-[28px] font-medium" style={{ background: `${text}14` }}>{c.kicker}</span>
          </div>
          <p className="text-[100px] leading-[0.98] tracking-[-0.035em]" style={{ fontWeight: b.type.weight }}>{c.headline}</p>
          <div className="flex items-center justify-between text-[30px]">
            <span className="font-medium">{c.cta} →</span>
            <span className="opacity-60">{b.name}</span>
          </div>
        </div>
      </Scaled>
    </div>
  );
}

function Poster({ b, line = 0 }: { b: Brand; line?: number }) {
  const { bg, accent } = b.theme;
  const c = b.campaign[line % b.campaign.length];
  const text = readable(bg, accent);
  return (
    <div className="overflow-hidden rounded-[4px] shadow-[0_24px_50px_-26px_rgba(0,0,0,0.55)]">
      <Scaled width={800} height={1100}>
        <div className="flex h-full w-full flex-col p-16" style={{ background: accent, color: text }}>
          <div className="flex items-start justify-between text-[22px] font-medium"><span>{c.kicker}</span><span>{b.name}</span></div>
          <div className="my-auto flex justify-center">
            {b.logo ? <Mark b={b} on={accent} className="h-[380px] w-[380px]" /> : <span className="text-[150px] leading-none tracking-[-0.05em]" style={{ fontWeight: b.type.weight }}>{b.name.split(" ")[0]}</span>}
          </div>
          <p className="text-[74px] leading-[0.95] tracking-[-0.035em]" style={{ fontWeight: b.type.weight }}>{c.headline}</p>
        </div>
      </Scaled>
    </div>
  );
}

function AppIcons({ b }: { b: Brand }) {
  return (
    <div className="flex h-full items-center justify-center gap-3 rounded-[18px] p-4" style={{ background: b.theme.soft === b.theme.bg ? "#ffffff" : b.theme.soft }}>
      {[64, 44, 30].map((s) => (
        <span key={s} className="grid place-items-center rounded-[22.5%] shadow-[0_14px_30px_-14px_rgba(0,0,0,0.5)]" style={{ width: s, height: s, background: b.theme.bg }}>
          {b.logo ? <Mark b={b} on={b.theme.bg} className="h-[58%] w-[58%]" /> : <span className="text-[10px] font-bold" style={{ color: b.theme.fg }}>{b.name.slice(0, 2)}</span>}
        </span>
      ))}
    </div>
  );
}

/* A phone: the real screen when the brand has one, otherwise a story drawn in its colours */
function Phone({ b }: { b: Brand }) {
  const shot = b.phones?.[0];
  const { bg, fg, accent, soft } = b.theme;
  const c = b.campaign[1 % b.campaign.length];
  return (
    <div className="mx-auto w-full max-w-[230px] rounded-[34px] bg-[#0b0b0b] p-[7px] shadow-[0_30px_60px_-28px_rgba(0,0,0,0.6)]">
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[28px]">
        {shot ? <Image src={shot.src} alt={shot.alt} fill sizes="230px" className="object-cover object-top" /> : (
          <div className="relative flex h-full w-full flex-col overflow-hidden px-4 pb-6 pt-10" style={{ background: bg, color: fg }}>
            <div className="flex gap-1">{[0, 1, 2].map((k) => <span key={k} className="h-[2px] flex-1 rounded-full" style={{ background: k <= 1 ? fg : `${fg}30` }} />)}</div>
            <div className="absolute -right-16 top-24 h-44 w-44 rounded-full opacity-60 blur-2xl" style={{ background: soft }} />
            <div className="relative mt-auto">
              <span className="inline-block rounded-full px-2.5 py-1 text-[9px] font-semibold" style={{ background: accent, color: bg }}>{c.kicker}</span>
              <p className="mt-3 text-[24px] leading-[1] tracking-[-0.03em]" style={{ fontWeight: b.type.weight }}>{c.headline}</p>
              <div className="mt-4 rounded-full py-2.5 text-center text-[11px] font-semibold" style={{ background: fg, color: bg }}>{c.cta}</div>
            </div>
          </div>
        )}
        <span className="absolute left-1/2 top-2 h-4 w-16 -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}

function Film({ f, label }: { f: NonNullable<Brand["film"]>; label: string }) {
  const [full, setFull] = useState(false);
  return (
    <div className="relative overflow-hidden rounded-[18px] bg-black">
      {full ? (
        <video key="full" src={f.src} poster={f.poster} controls autoPlay playsInline className="aspect-video w-full object-contain" />
      ) : (
        <>
          <video key="loop" src={f.loop} poster={f.poster} autoPlay muted loop playsInline className="aspect-video w-full object-cover" aria-label={`${label}: ${f.title}, preview`} />
          <button type="button" onClick={() => setFull(true)}
            className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-white/95 py-1.5 pl-1.5 pr-4 text-[13px] font-medium text-black backdrop-blur transition-transform hover:scale-[1.03]">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-black text-[10px] text-white" aria-hidden>▶</span>
            Watch the {f.title.toLowerCase()} · {f.length}
          </button>
        </>
      )}
    </div>
  );
}

function Screens({ b }: { b: Brand }) {
  const shots = b.shots ?? [];
  const [i, setI] = useState(0);
  useEffect(() => {
    if (shots.length < 2) return;
    const id = setInterval(() => setI((v) => (v + 1) % shots.length), 2600);
    return () => clearInterval(id);
  }, [shots.length]);
  if (b.film) return <Film f={b.film} label={b.name} />;
  if (!shots.length) return <SocialPost b={b} i={0} />;
  const host = b.url?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  return (
    <div className="overflow-hidden rounded-[14px] bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)]">
      <div className="flex items-center gap-1.5 border-b border-black/[0.06] bg-[#f6f6f6] px-3 py-2">
        {[0, 1, 2].map((k) => <span key={k} className="h-2 w-2 rounded-full bg-black/15" />)}
        {host && <span className="ml-3 truncate rounded-md bg-white px-2 py-0.5 text-[10px] text-black/50">{host}</span>}
      </div>
      <div className="relative aspect-[16/10]">
        <AnimatePresence initial={false}>
          <motion.div key={shots[i].src} className="absolute inset-0" initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease: EASE }}>
            <Image src={shots[i].src} alt={shots[i].alt} fill sizes="(min-width: 1024px) 620px, 92vw" className="object-cover object-top" />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------- shared section pieces ---------- */
const H2 = "display text-[clamp(2.2rem,min(calc(4.4*var(--vw)),calc(7.04*var(--vh))),3.8rem)] leading-[1]";
function Head({ title, line, light = false }: { title: string; line: string; light?: boolean }) {
  return (
    <In className="mb-10 flex flex-wrap items-end justify-between gap-4 md:mb-14">
      <h2 className={H2}>{title}</h2>
      <p className={`max-w-sm text-[15px] leading-relaxed ${light ? "text-white/60" : "text-[var(--muted)]"}`}>{line}</p>
    </In>
  );
}
const host = (b: Brand) => b.url?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/* Prev/next arrows shared by the moving sections */
function Arrows({ onPrev, onNext, label, color = "#0b0b0b" }: { onPrev: () => void; onNext: () => void; label: string; color?: string }) {
  const cls = "grid h-11 w-11 place-items-center rounded-full text-[16px] transition-transform duration-300 hover:scale-105 active:scale-95";
  return (
    <div className="flex gap-2">
      <button type="button" onClick={onPrev} aria-label={`Previous ${label}`} className={cls} style={{ color, boxShadow: `inset 0 0 0 1.5px ${color}` }}>←</button>
      <button type="button" onClick={onNext} aria-label={`Next ${label}`} className={cls} style={{ background: color, color: onColor(color) }}>→</button>
    </div>
  );
}

/* A rail that glides one card at a time on its own, with an eased tween (no snapping) and a
   seamless loop: the cards are rendered twice and the position wraps by one set width when it
   passes the first set, so it never rewinds visibly. Holds on hover, touch or focus.
   `count` is the number of cards in one set; children are spacer + set + copy. */
function useRail(ms: number, count: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [hold, setHold] = useState(false);
  const reduce = useReducedMotion();
  const busy = useRef(false);
  const step = useCallback((dir: 1 | -1) => {
    const el = ref.current;
    if (!el || busy.current) return;
    const first = (el.children[1] as HTMLElement | undefined)?.offsetLeft ?? 0;
    const second = (el.children[2] as HTMLElement | undefined)?.offsetLeft ?? first + 400;
    const span = ((el.children[1 + count] as HTMLElement | undefined)?.offsetLeft ?? first) - first;
    const w = second - first;
    if (span > 0 && dir === -1 && el.scrollLeft - w < first - 4) el.scrollLeft += span; // wrap before going back
    const from = el.scrollLeft;
    const to = from + dir * w;
    if (reduce) { el.scrollLeft = to; return; }
    busy.current = true;
    const t0 = performance.now(), dur = 900;
    const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const frame = (now: number) => {
      const k = Math.min(1, (now - t0) / dur);
      el.scrollLeft = from + (to - from) * ease(k);
      if (k < 1) requestAnimationFrame(frame);
      else {
        if (span > 0 && el.scrollLeft >= first + span - 4) el.scrollLeft -= span; // wrap after passing a set
        busy.current = false;
      }
    };
    requestAnimationFrame(frame);
  }, [count, reduce]);
  useEffect(() => {
    if (hold || reduce) return;
    const id = setInterval(() => step(1), ms);
    return () => clearInterval(id);
  }, [hold, reduce, ms, step]);
  const bind = {
    ref, "data-lenis-prevent": true,
    onPointerEnter: () => setHold(true), onPointerLeave: () => setHold(false), onTouchStart: () => setHold(true),
    onFocusCapture: () => setHold(true), onBlurCapture: () => setHold(false),
  };
  return { bind, step };
}
const SPACER = <div aria-hidden className="shrink-0" style={{ width: "max(0px, calc((100% - 1240px) / 2 + 24px))" }} />;

/* ---------- 1. LOGOS: every mark on its own colour; hover flips to the inverse ---------- */
export function LogoWall() {
  return (
    <section className="sheet mx-2 mt-2 px-4 py-20 md:mx-3 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1240px]">
        <Head title="Logos" line="Marks and wordmarks I drew at UImitra, each on its own colour. Hover to see it reversed." />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {brands.map((b, i) => (
            <In key={b.slug} delay={(i % 4) * 0.05} className={i === 0 ? "col-span-2 row-span-2" : ""}>
              <div className="group relative h-full min-h-[170px] overflow-hidden rounded-[24px] md:min-h-[220px]" style={{ background: b.theme.bg }}>
                <div className="absolute inset-0 grid place-items-center p-6 transition duration-500 group-hover:scale-90 group-hover:opacity-0">
                  {b.lockup ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={lum(b.theme.bg) > 0.6 ? b.lockup.src : b.lockup.white} alt={`${b.name} logo`} className="max-h-[45%] w-[72%] object-contain" />
                  ) : <Lockup b={b} on={b.theme.bg} size={i === 0 ? 48 : 21} />}
                </div>
                <div className="absolute inset-0 grid scale-110 place-items-center opacity-0 transition duration-500 group-hover:scale-100 group-hover:opacity-100" style={{ background: b.theme.fg }}>
                  {b.logo ? <Mark b={b} on={b.theme.fg} className={i === 0 ? "h-32 w-32" : "h-16 w-16"} /> : <Lockup b={b} on={b.theme.fg} size={i === 0 ? 48 : 21} />}
                </div>
                <span className="absolute bottom-3 left-4 text-[12px] font-medium opacity-70" style={{ color: onColor(b.theme.bg) }}>{b.name}</span>
              </div>
            </In>
          ))}
          <In delay={0.1} className="col-span-1 md:col-span-3">
            <a href="https://uimitra.com/work" target="_blank" rel="noreferrer" className="group flex h-full min-h-[170px] items-end justify-between rounded-[24px] bg-[#0b0b0b] p-6 text-white md:min-h-[220px]">
              <span>
                <span className="block text-[13px] text-white/60">UImitra</span>
                <span className="mt-1 block text-[clamp(1.4rem,min(calc(2.4*var(--vw)),calc(3.8*var(--vh))),2rem)] font-medium leading-tight tracking-tight">See every case study</span>
              </span>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-black transition-transform duration-300 group-hover:-rotate-45" aria-hidden>→</span>
            </a>
          </In>
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. COLOUR AND TYPE: seven paint strips; hover or tap one to open it ---------- */
export function BrandSystems() {
  const [open, setOpen] = useState<number | null>(null);
  const [copied, setCopied] = useState("");
  return (
    <section className="mx-auto max-w-[1240px] px-4 py-20 md:px-6 md:py-28">
      <Head title="Colour and type" line="A small palette for every brand, each colour with one job. Open a strip to see names and hex codes, tap a colour to copy it." />
      <In>
        <div className="flex h-[380px] gap-2 md:h-[440px]" onPointerLeave={() => setOpen(null)}>
          {brands.map((b, i) => {
            const on = open === i;
            return (
              <div key={b.slug} onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)} onClick={() => setOpen(i)}
                className={`relative flex min-w-0 flex-col overflow-hidden rounded-[22px] transition-[flex-grow] duration-700 [transition-timing-function:cubic-bezier(.22,1,.36,1)] ${on ? "flex-[5]" : "flex-1"}`}>
                {b.palette.map((s, k) => (
                  <button key={s.hex + s.name} type="button" tabIndex={on ? 0 : -1} aria-label={`Copy ${b.name} ${s.name} ${s.hex}`}
                    onClick={(ev) => { if (!on) return; ev.stopPropagation(); navigator.clipboard?.writeText(s.hex).catch(() => {}); setCopied(s.hex + b.slug); setTimeout(() => setCopied(""), 1300); }}
                    className={`flex flex-1 items-center justify-between gap-3 px-4 text-left ${k === 0 ? "flex-[1.6]" : ""}`} style={{ background: s.hex, color: onColor(s.hex) }}>
                    <span className={`min-w-0 transition-opacity duration-300 ${on ? "opacity-100 delay-200" : "opacity-0"}`}>
                      <span className="block truncate text-[13px] font-semibold">{s.name}</span>
                      <span className="block truncate text-[11px] opacity-70">{s.role}</span>
                      {/* first band: hex under the name, the type sample sits on the right */}
                      {k === 0 && <span className="mt-0.5 block text-[12px] tabular-nums opacity-80">{copied === s.hex + b.slug ? "Copied" : s.hex}</span>}
                    </span>
                    {k > 0 && <span className={`shrink-0 text-[12px] tabular-nums transition-opacity duration-300 ${on ? "opacity-80 delay-200" : "opacity-0"}`}>{copied === s.hex + b.slug ? "Copied" : s.hex}</span>}
                  </button>
                ))}
                {/* label: vertical when closed, type pairing when open */}
                <span className={`pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 whitespace-nowrap text-[12px] font-semibold transition-opacity duration-300 [writing-mode:vertical-rl] ${on ? "opacity-0" : "opacity-90"}`} style={{ color: onColor(b.palette[0].hex) }}>{b.name}</span>
                <span className={`pointer-events-none absolute right-4 top-4 text-right transition-opacity duration-300 ${on ? "opacity-100 delay-200" : "opacity-0"}`} style={{ color: onColor(b.palette[0].hex) }}>
                  <span className="block text-[40px] leading-none tracking-[-0.04em]" style={{ fontWeight: b.type.weight }}>Aa</span>
                  <span className="mt-1 block text-[11px] opacity-70">{b.type.display}{b.type.text !== b.type.display ? ` + ${b.type.text}` : ""}</span>
                </span>
              </div>
            );
          })}
        </div>
      </In>
    </section>
  );
}

/* ---------- 3. MOCKUPS: one scene, the brand changes on its own (pauses on hover) ---------- */
export function MockupScene() {
  const reduce = useReducedMotion();
  const [k, setK] = useState(0);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const b = brands[k];
  /* the clock runs only while the section is on screen; each time it comes into view it
     starts again from the first brand, so a visitor always sees the sequence from 1 */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      setSeen(e.isIntersecting);
      if (!e.isIntersecting) setK(0);
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (reduce || !seen) return;
    const id = setTimeout(() => setK((v) => (v + 1) % brands.length), 2800);
    return () => clearTimeout(id);
  }, [k, reduce, seen]);
  const pop = (i: number) => ({ initial: { opacity: 0, y: 30, rotate: 0 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 }, transition: { duration: 0.55, ease: EASE, delay: i * 0.07 } });
  return (
    <section ref={ref} className="mx-2 mt-2 md:mx-3">
      <motion.div className="relative overflow-hidden rounded-[40px] px-4 py-20 md:px-10 md:py-28" animate={{ backgroundColor: b.theme.soft === b.theme.bg ? b.theme.accent : b.theme.soft }} transition={{ duration: 0.8 }}>
        <div className="mx-auto max-w-[1240px]">
          <div style={{ color: onColor(b.theme.soft === b.theme.bg ? b.theme.accent : b.theme.soft) }}>
            <Head title="Mockups" line="The same brand on a business card, a poster, an app icon and a phone. It changes on its own, or use the arrows." />
          </div>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {brands.map((x, i) => (
              <button key={x.slug} type="button" onClick={() => setK(i)} aria-label={`Show ${x.name}`} aria-current={i === k} className="grid h-8 place-items-center px-1">
                <span className={`block h-2 rounded-full transition-all duration-500 ${i === k ? "w-10" : "w-2 opacity-40"}`} style={{ background: onColor(b.theme.soft === b.theme.bg ? b.theme.accent : b.theme.soft) }} />
              </button>
            ))}
          </div>
          <Arrows label="brand" color={onColor(b.theme.soft === b.theme.bg ? b.theme.accent : b.theme.soft)}
            onPrev={() => setK((v) => (v - 1 + brands.length) % brands.length)} onNext={() => setK((v) => (v + 1) % brands.length)} />
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={b.slug} className="grid grid-cols-2 items-center gap-4 md:grid-cols-12 md:gap-6">
              <motion.div {...pop(0)} className="col-span-2 md:col-span-5">
                <div className="-rotate-3"><BusinessCard b={b} /></div>
                <div className="-mt-10 ml-auto w-[80%] rotate-2"><BusinessCard b={b} back /></div>
              </motion.div>
              <motion.div {...pop(1)} className="col-span-1 md:col-span-3"><div className="rotate-2"><Poster b={b} /></div></motion.div>
              <motion.div {...pop(2)} className="col-span-1 md:col-span-2"><Phone b={b} /></motion.div>
              <motion.div {...pop(3)} className="col-span-2 md:col-span-2"><AppIcons b={b} /></motion.div>
            </motion.div>
          </AnimatePresence>
          <p className="mt-8 text-[13px] font-medium" style={{ color: onColor(b.theme.soft === b.theme.bg ? b.theme.accent : b.theme.soft) }}>{b.name} · {b.sector}</p>
        </div>
      </motion.div>
    </section>
  );
}

/* ---------- 4. CAMPAIGNS: social posts, stories and posters drifting in two rows ---------- */
function StoryCard({ b, i }: { b: Brand; i: number }) {
  const { bg, fg, accent, soft } = b.theme;
  const c = b.campaign[i % b.campaign.length];
  return (
    <div className="h-full w-full rounded-[26px] bg-[#0b0b0b] p-[5px]">
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[22px] px-4 pb-5 pt-8" style={{ background: bg, color: fg }}>
        <div className="flex gap-1">{[0, 1, 2].map((x) => <span key={x} className="h-[2px] flex-1 rounded-full" style={{ background: x <= i % 3 ? fg : `${fg}30` }} />)}</div>
        <div className="mt-3 flex items-center gap-2 text-[10px] font-semibold"><span className="grid h-6 w-6 place-items-center rounded-full" style={{ background: fg }}><Mark b={b} on={fg} className="h-3.5 w-3.5" /></span>{b.name.toLowerCase().replace(/\s+/g, "")}</div>
        <div className="absolute -right-12 top-20 h-36 w-36 rounded-full opacity-60 blur-2xl" style={{ background: soft }} />
        <div className="relative mt-auto">
          <span className="inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold" style={{ background: accent, color: bg }}>{c.kicker}</span>
          <p className="mt-2 text-[20px] leading-[1] tracking-[-0.03em]" style={{ fontWeight: b.type.weight }}>{c.headline}</p>
        </div>
      </div>
    </div>
  );
}
export function MarketingRail() {
  /* continuous right-to-left drift (about 40px a second), looping over the set twice; each
     card appears once per pass. Hover, touch or focus hold it; arrows step one card. */
  /* two different pieces per brand (other type, other campaign line), second round in reverse
     order, so nothing repeats and no two neighbours share a brand or a format */
  const piece = (b: Brand, i: number, kind: number, line: number) => (
    kind === 0 ? { key: `${b.slug}-p${line}`, w: 300, el: <SocialPost b={b} i={line} /> }
    : kind === 1 ? { key: `${b.slug}-s${line}`, w: 190, el: <div className="aspect-[9/19]"><StoryCard b={b} i={line} /></div> }
    : { key: `${b.slug}-o${line}`, w: 240, el: <Poster b={b} line={line} /> }
  );
  const items = [
    ...brands.map((b, i) => piece(b, i, i % 3, 0)),
    /* reverse order, rotated by one, so the last brand of round one is not first in round two */
    ...[...brands].reverse().slice(1).concat(brands[brands.length - 1]).map((b) => { const i = brands.indexOf(b); return piece(b, i, (i + 1) % 3, 1); }),
  ];
  const ref = useRef<HTMLDivElement>(null);
  const hold = useRef(false);
  const pauseUntil = useRef(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    let raf = 0, last = 0, pos = -1;
    const tick = (now: number) => {
      const el = ref.current;
      if (el && last) {
        const loop = (el.children[1 + items.length] as HTMLElement | undefined)?.offsetLeft ?? 0;
        const first = (el.children[1] as HTMLElement | undefined)?.offsetLeft ?? 0;
        const span = loop - first;
        if (pos < 0 || Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft; // user or arrows moved it
        if (!hold.current && now > pauseUntil.current && span > 0) {
          pos += ((now - last) / 1000) * 40;
          if (pos >= first + span) pos -= span;
          el.scrollLeft = pos;
        }
      }
      last = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce]); // eslint-disable-line react-hooks/exhaustive-deps -- items.length is fixed
  const step = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    pauseUntil.current = performance.now() + 900;
    el.scrollBy({ left: dir * 340, behavior: "smooth" });
  };
  return (
    <section className="mx-2 mt-2 overflow-hidden rounded-[40px] bg-[#fff1e8] py-20 md:mx-3 md:py-28">
      <div className="mx-auto max-w-[1240px] px-4 md:px-10">
        <Head title="Campaigns" line="A post, a story or a poster for each brand, written in its own voice." />
        <div className="-mt-4 mb-6 flex justify-end md:-mt-8"><Arrows label="campaign" onPrev={() => step(-1)} onNext={() => step(1)} /></div>
      </div>
      <div ref={ref} data-lenis-prevent
        onPointerEnter={() => { hold.current = true; }} onPointerLeave={() => { hold.current = false; }}
        onTouchStart={() => { hold.current = true; }} onTouchEnd={() => { pauseUntil.current = performance.now() + 2500; hold.current = false; }}
        onFocusCapture={() => { hold.current = true; }} onBlurCapture={() => { hold.current = false; }}
        className="flex items-center gap-10 overflow-x-auto py-6 pr-6 [scrollbar-width:none] md:gap-14">
        {SPACER}
        {[0, 1].flatMap((r) => items.map((x) => <div key={`${x.key}-${r}`} aria-hidden={r === 1} className="shrink-0" style={{ width: x.w }}>{x.el}</div>))}
      </div>
    </section>
  );
}

/* ---------- 5. PRODUCT AND WEB: real screens and films; the rail moves on its own ----------
   Each card has its own composition (film, wide screen, phone on the brand colour, screen
   with the phone leaning on its left) so neighbours never look the same. Advances one card
   every 3.5s and loops; hover, touch or keyboard focus hold it; swipe still works. */
function ProductCard({ b, i }: { b: Brand; i: number }) {
  const phone = b.phones?.[0];
  /* one composition per brand so no two cards match */
  const v = b.film ? "film" : ({ fetchtails: "lean", careerspace: "phone", webxela: "duo" } as Record<string, string>)[b.slug] ?? (["lean", "phone", "duo"] as const)[i % 3];
  if (v === "duo" && (b.shots?.length ?? 0) >= 2) {
    const [a1, a2] = b.shots!;
    const still = (s: { src: string; alt: string }) => (
      <div className="overflow-hidden rounded-[12px] bg-white shadow-[0_24px_50px_-24px_rgba(0,0,0,0.45)]">
        <div className="flex gap-1 bg-[#f6f6f6] px-2.5 py-1.5">{[0, 1, 2].map((k) => <span key={k} className="h-1.5 w-1.5 rounded-full bg-black/15" />)}</div>
        <div className="relative aspect-[16/10]"><Image src={s.src} alt={s.alt} fill sizes="420px" className="object-cover object-top" /></div>
      </div>
    );
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-[18px]" style={{ background: b.theme.bg }}>
        <div className="absolute left-[6%] top-[8%] w-[66%] -rotate-2">{still(a1)}</div>
        <div className="absolute bottom-[8%] right-[6%] w-[60%] rotate-2">{still(a2)}</div>
      </div>
    );
  }
  if (v === "film" || v === "duo" || !phone) return <Screens b={b} />;
  if (v === "phone") {
    return (
      <div className="relative grid aspect-[16/10] place-items-center overflow-hidden rounded-[18px]" style={{ background: b.theme.bg }}>
        <div className="absolute inset-y-6 right-[-12%] w-[62%] opacity-90"><Screens b={b} /></div>
        <div className="relative -ml-[38%] w-[30%]"><Phone b={b} /></div>
      </div>
    );
  }
  return (
    <div className="relative pl-[16%]">
      <Screens b={b} />
      <div className="absolute bottom-4 left-0 w-[24%] -rotate-3"><Phone b={b} /></div>
    </div>
  );
}

export function ScreensRail() {
  const list = brands.filter((b) => b.film || b.shots?.length);
  const { bind, step } = useRail(4000, list.length);
  return (
    <section className="sheet mx-2 mt-2 overflow-hidden py-20 md:mx-3 md:py-28">
      <div className="mx-auto max-w-[1240px] px-4 md:px-10">
        <Head title="Product and web" line="Live screens and launch films. Swipe, use the arrows, or let it run." />
        <div className="-mt-4 mb-6 flex justify-end md:-mt-8"><Arrows label="project" onPrev={() => step(-1)} onNext={() => step(1)} /></div>
      </div>
      <div {...bind} className="flex items-start gap-4 overflow-x-auto pb-4 pr-4 [scrollbar-width:none]">
        {SPACER}
        {[0, 1].flatMap((r) => list.map((b, i) => (
          <article key={`${b.slug}-${r}`} aria-hidden={r === 1} inert={r === 1} className="w-[86%] shrink-0 md:w-[620px]">
            <ProductCard b={b} i={i} />
            <div className="flex items-start justify-between gap-4 px-1 pt-5">
              <span className="min-w-0">
                <span className="block text-[18px] font-semibold tracking-tight">{b.name}</span>
                <span className="block truncate text-[13px] text-[var(--muted)]">{b.disciplines.join(" · ")}{host(b) ? ` · ${host(b)}` : ""}</span>
              </span>
              <a href={b.caseStudy} target="_blank" rel="noreferrer" className="shrink-0 rounded-full bg-[#0b0b0b] px-4 py-2 text-[13px] font-medium text-white">Case study ↗</a>
            </div>
          </article>
        )))}
      </div>
    </section>
  );
}

/* /developer: the two app films (Saarthi walkthrough, SSV launch), side by side */
export function AppFilms() {
  const list = brands.filter((b) => b.film);
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {list.map((b) => (
        <In key={b.slug}>
          <div className="rounded-[24px] bg-white p-3 ring-1 ring-black/[0.06]">
            <Film f={b.film!} label={b.name} />
            <div className="flex items-baseline justify-between gap-3 px-2 pb-1 pt-4">
              <span className="text-[16px] font-semibold tracking-tight">{b.name}</span>
              <span className="text-[13px] text-[var(--muted)]">{b.sector}</span>
            </div>
          </div>
        </In>
      ))}
    </div>
  );
}
