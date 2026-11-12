"use client";

/*
  "From Bengaluru to the world", minimal. A light grey dotted world map (src/lib/world-dots.ts)
  with small pins, and one row of countries under it. One route at a time draws from Bengaluru
  to the active country; the active country cycles every 2.6s while on screen, and hover or
  focus picks one.
  Sources: US (PrintAlliance) and UK (LetMe, Dorset) from the client list in site.ts; Canada
  and South Africa from Yatri Cloud reviews; Australia and Dubai (UAE) confirmed by Yatharth on 2026-11-12.
  Add a country only when he confirms it.
*/
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EASE } from "./motion";
import { In } from "./sections";
import { WORLD, WORLD_COLS, WORLD_ROWS, WORLD_LAT_TOP, WORLD_LAT_SPAN } from "@/lib/world-dots";

const CELL = 10;
const W = WORLD_COLS * CELL;
const H = WORLD_ROWS * CELL;
const xy = (lon: number, lat: number) => ({ x: ((lon + 180) / 360) * W, y: ((WORLD_LAT_TOP - lat) / WORLD_LAT_SPAN) * H });

const HOME = xy(77.6, 12.97);
const PLACES = [
  { f: "🇺🇸", n: "United States", what: "Client, PrintAlliance", at: "below", ...xy(-98, 39) },
  { f: "🇬🇧", n: "United Kingdom", what: "Client, LetMe", at: "above", ...xy(-1.5, 52.5) },
  { f: "🇦🇪", n: "Dubai, UAE", what: "Projects", at: "above", ...xy(55.3, 25.2) },
  { f: "🇦🇺", n: "Australia", what: "Projects", at: "below", ...xy(134, -25) },
  { f: "🇨🇦", n: "Canada", what: "Learners", at: "above", ...xy(-106, 56) },
  { f: "🇿🇦", n: "South Africa", what: "Learners", at: "below", ...xy(24, -29) },
];
const route = (x: number, y: number) => {
  const d = Math.hypot(x - HOME.x, y - HOME.y);
  return `M${HOME.x} ${HOME.y} Q ${(HOME.x + x) / 2} ${Math.min(HOME.y, y) - d * 0.3} ${x} ${y}`;
};
const DOTS = WORLD.flatMap((row, r) => [...row].map((b, c) => (b === "1" ? [c * CELL + CELL / 2, r * CELL + CELL / 2] : null)).filter(Boolean) as number[][]);

export function Countries() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(0);
  const [seen, setSeen] = useState(false);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || hold || reduce) return;
    const id = setTimeout(() => setOn((v) => (v + 1) % PLACES.length), 2600);
    return () => clearTimeout(id);
  }, [on, seen, hold, reduce]);
  const p = PLACES[on];

  return (
    <section ref={ref} className="mx-auto max-w-[1240px] px-4 py-20 md:px-6 md:py-28">
      <In className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <h2 className="display text-[clamp(2.2rem,min(calc(4.4*var(--vw)),calc(7.04*var(--vh))),3.8rem)] leading-[1]">From Bengaluru<br />to the world</h2>
        <p className="max-w-xs text-[15px] text-[var(--muted)]">Clients, learners and projects outside India.</p>
      </In>

      <div className="relative mx-auto aspect-[960/400] w-full">
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" fill="none" aria-hidden>
          {DOTS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.6" fill="rgba(0,0,0,0.13)" />)}
          {PLACES.map((x) => (
            <motion.path key={`base-${x.n}`} d={route(x.x, x.y)} stroke="rgba(0,0,0,0.14)" strokeWidth="1" strokeDasharray="3 5"
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: EASE }} />
          ))}
          <AnimatePresence>
            <motion.path key={p.n} d={route(p.x, p.y)} stroke="#0b0b0b" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="0 1"
              initial={{ pathLength: 0, opacity: 1 }} animate={{ pathLength: 1, opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ pathLength: { duration: reduce ? 0 : 0.9, ease: EASE }, opacity: { duration: 0.3 } }} />
          </AnimatePresence>
          {PLACES.map((x, i) => (
            <g key={x.n}>
              <circle cx={x.x} cy={x.y} r={i === on ? 5 : 3.5} fill={i === on ? "#0b0b0b" : "rgba(0,0,0,0.45)"} style={{ transition: "all .3s" }} />
              {i === on && !reduce && (
                <circle cx={x.x} cy={x.y} r="5" fill="none" stroke="#0b0b0b" strokeWidth="1">
                  <animate attributeName="r" values="5;18" dur="1.6s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.6;0" dur="1.6s" repeatCount="indefinite" />
                </circle>
              )}
            </g>
          ))}
          <circle cx={HOME.x} cy={HOME.y} r="5.5" fill="#2b6bff" />
          <circle cx={HOME.x} cy={HOME.y} r="10" fill="none" stroke="#2b6bff" strokeOpacity="0.35" />
        </svg>
        {/* every country named at its pin; the active one turns black */}
        {PLACES.map((x, i) => (
          <button key={x.n} type="button" onPointerEnter={() => { setOn(i); setHold(true); }} onPointerLeave={() => setHold(false)} onClick={() => setOn(i)}
            className={`absolute -translate-x-1/2 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-medium transition-colors duration-300 md:px-3 md:py-1 md:text-[12px] ${i === on ? "bg-[#0b0b0b] text-white" : "bg-white text-[#0b0b0b] ring-1 ring-black/10"}`}
            style={{ left: `${(x.x / W) * 100}%`, top: x.at === "above" ? `calc(${(x.y / H) * 100}% - 30px)` : `calc(${(x.y / H) * 100}% + 10px)` }}>
            {x.f} {x.n}
          </button>
        ))}
        <span className="pointer-events-none absolute -translate-x-1/2 text-[11px] font-medium text-[#2b6bff]" style={{ left: `${(HOME.x / W) * 100}%`, top: `calc(${(HOME.y / H) * 100}% + 12px)` }}>Bengaluru</span>
      </div>

      <ul className="mt-10 grid grid-cols-2 border-t border-black/10 md:grid-cols-6" onPointerLeave={() => setHold(false)}>
        {PLACES.map((x, i) => (
          <li key={x.n} className="border-b border-black/10 md:border-b-0">
            <button type="button" onPointerEnter={() => { setOn(i); setHold(true); }} onFocus={() => { setOn(i); setHold(true); }} onBlur={() => setHold(false)} onClick={() => setOn(i)}
              className="relative w-full py-5 pr-3 text-left">
              <span aria-hidden className={`absolute left-0 top-0 h-[2px] bg-[#0b0b0b] transition-[width] duration-500 ${i === on ? "w-full" : "w-0"}`} />
              <span className="flex items-center gap-2 text-[15px] font-medium"><span className="text-[18px]" aria-hidden>{x.f}</span>{x.n}</span>
              <span className={`mt-1 block text-[13px] transition-colors ${i === on ? "text-[#0b0b0b]" : "text-[var(--muted)]"}`}>{x.what}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
