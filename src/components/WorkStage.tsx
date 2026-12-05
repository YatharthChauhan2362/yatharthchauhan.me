"use client";

/*
  Home "Featured work": the top projects only (featuredWork in site.ts).
  Left: the list, the active one opens to its line and a link. Right: a stage with a real
  browser window and a phone, both showing screenshots of the live site. Each project moves
  the two devices into its own layout (spring), the stage takes the project's brand tint,
  and the devices lean a little with the pointer. Plays by itself while on screen
  (5s each, progress line under the active row); hover or focus pauses, click picks.
  Everything else lives on /work.
*/
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { EASE, localPoint } from "./motion";
import { featuredWork, type Work } from "@/lib/site";

const DUR = 5000;

/* device boxes in % of the stage (aspect 5/4). r: rotate, ry/rx: 3D lean. Phone height follows its width. */
type Box = { x: number; y: number; w: number; r?: number; rx?: number; ry?: number; z?: number };
const LAYOUTS: { desk: Box; phone: Box }[] = [
  { desk: { x: 6, y: 15, w: 72 }, phone: { x: 70, y: 28, w: 21, z: 2 } },
  { desk: { x: 25, y: 12, w: 69, ry: -10 }, phone: { x: 7, y: 20, w: 22, r: -5, z: 2 } },
  { desk: { x: 9, y: 9, w: 82, rx: 10 }, phone: { x: 66, y: 36, w: 20, r: 6, z: 2 } },
  { desk: { x: 31, y: 26, w: 63, ry: -6 }, phone: { x: 10, y: 7, w: 26, r: -3, z: 2 } },
  { desk: { x: 4, y: 22, w: 68, ry: 12 }, phone: { x: 71, y: 11, w: 22, r: 4, z: 2 } },
  { desk: { x: 12, y: 8, w: 76 }, phone: { x: 39, y: 40, w: 21, r: -4, z: 2 } },
];

const host = (href?: string) => (href ?? "").replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");

export function WorkStage() {
  const items = featuredWork;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, { amount: 0.35 });
  const reduce = useReducedMotion();
  const progress = useMotionValue(0);

  /* autoplay: time only runs while on screen and not paused */
  useEffect(() => {
    if (!inView || paused) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const p = progress.get() + (now - last) / DUR;
      last = now;
      if (p >= 1) {
        progress.set(0);
        setActive((a) => (a + 1) % items.length);
      } else progress.set(p);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, paused, items.length, progress]);

  const pick = (i: number) => {
    progress.set(0);
    setActive(i);
  };

  /* pointer lean, -1..1 */
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 120, damping: 20 });
  const sy = useSpring(py, { stiffness: 120, damping: 20 });

  const lay = LAYOUTS[active % LAYOUTS.length];

  return (
    <div ref={wrap} className="mt-12 grid items-center gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.35fr)] md:gap-14"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => { setPaused(false); px.set(0); py.set(0); }}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      {/* stage */}
      <div ref={stage} className="relative order-1 aspect-[5/4] w-full overflow-hidden rounded-[32px] [perspective:1600px] md:order-2 md:max-w-[calc(92*var(--vh))] md:justify-self-end"
        onMouseMove={(e) => {
          if (reduce || !stage.current) return;
          const [lx, ly] = localPoint(e, stage.current);
          const r = stage.current.getBoundingClientRect();
          const z = (stage.current as HTMLElement & { currentCSSZoom?: number }).currentCSSZoom || 1;
          px.set((lx / (r.width / z)) * 2 - 1);
          py.set((ly / (r.height / z)) * 2 - 1);
        }}>
        {items.map((w, i) => (
          <motion.div key={w.name} aria-hidden className="absolute inset-0" initial={false}
            animate={{ opacity: i === active ? 1 : 0 }} transition={{ duration: 0.8, ease: EASE }}
            style={{
              background: `radial-gradient(70% 60% at 25% 20%, color-mix(in srgb, ${w.tint} 34%, transparent), transparent 72%),
                radial-gradient(60% 60% at 90% 95%, color-mix(in srgb, ${w.tint} 24%, transparent), transparent 70%),
                color-mix(in srgb, ${w.tint} 8%, #f3f3f1)`,
            }} />
        ))}
        <Device kind="desk" box={lay.desk} items={items} active={active} sx={sx} sy={sy} depth={-10} />
        <Device kind="phone" box={lay.phone} items={items} active={active} sx={sx} sy={sy} depth={18} />
      </div>

      {/* list */}
      <ol className="order-2 md:order-1">
        {items.map((w, i) => {
          const on = i === active;
          return (
            <li key={w.name} className="border-t border-black/[0.08] last:border-b">
              <button type="button" onClick={() => pick(i)} aria-current={on} className="group flex w-full items-baseline gap-4 py-4 text-left">
                <span className="w-6 shrink-0 text-[12px] tabular-nums text-[var(--muted)]">{String(i + 1).padStart(2, "0")}</span>
                <span className={`display text-[clamp(1.5rem,min(calc(2.4*var(--vw)),calc(3.84*var(--vh))),2.2rem)] transition-colors duration-500 ${on ? "text-[var(--ink)]" : "text-black/25 group-hover:text-black/60"}`}>{w.name}</span>
                <span className={`ml-auto hidden text-right text-[13px] transition-opacity duration-500 lg:block ${on ? "text-[var(--muted)] opacity-100" : "opacity-0"}`}>{w.kind}</span>
              </button>
              <motion.div initial={false} animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }} transition={{ duration: 0.45, ease: EASE }} className="overflow-hidden">
                <div className="pb-5 pl-10">
                  <p className="max-w-[46ch] text-[15px] leading-relaxed text-[var(--muted)]">{w.line}</p>
                  {w.href ? (
                    <a href={w.href} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-medium underline decoration-black/20 underline-offset-4 transition-colors hover:decoration-black">
                      {host(w.href)}
                      <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M4 8l4-4M5 4h3v3" /></svg>
                    </a>
                  ) : null}
                </div>
                <div className="h-px w-full bg-black/[0.06]">
                  <motion.div className="h-px origin-left bg-[var(--ink)]" style={{ scaleX: on ? progress : 0 }} />
                </div>
              </motion.div>
            </li>
          );
        })}
        <li className="pt-6">
          <Link href="/work" className="label border-b border-current pb-0.5 transition-opacity hover:opacity-60">See all work</Link>
        </li>
      </ol>
    </div>
  );
}

function Device({ kind, box, items, active, sx, sy, depth }: {
  kind: "desk" | "phone"; box: Box; items: Work[]; active: number; sx: MotionValue<number>; sy: MotionValue<number>; depth: number;
}) {
  const tx = useTransform(sx, (v) => v * depth);
  const ty = useTransform(sy, (v) => v * depth * 0.6);
  const desk = kind === "desk";
  return (
    <motion.div className="absolute" initial={false}
      animate={{ left: `${box.x}%`, top: `${box.y}%`, width: `${box.w}%`, rotate: box.r ?? 0, rotateX: box.rx ?? 0, rotateY: box.ry ?? 0 }}
      transition={{ type: "spring", stiffness: 70, damping: 18, mass: 1 }}
      style={{ zIndex: box.z ?? 1, transformStyle: "preserve-3d" }}>
      <motion.div style={{ x: tx, y: ty }}>
        {desk ? (
          <div className="overflow-hidden rounded-[14px] bg-white shadow-[0_40px_80px_-30px_rgba(0,0,0,0.45),0_0_0_1px_rgba(0,0,0,0.06)]">
            <div className="flex h-[22px] items-center gap-1.5 border-b border-black/[0.06] bg-[#f6f6f5] px-3 md:h-[28px]">
              <i className="h-2 w-2 rounded-full bg-[#ff5f57]" /><i className="h-2 w-2 rounded-full bg-[#febc2e]" /><i className="h-2 w-2 rounded-full bg-[#28c840]" />
              <span className="relative mx-auto h-[14px] w-[40%] md:h-[18px]">
                {items.map((w, i) => (
                  <span key={w.name} className={`absolute inset-0 flex items-center justify-center truncate rounded-md bg-white text-[9px] text-[var(--muted)] ring-1 ring-black/[0.06] transition-opacity duration-500 md:text-[11px] ${i === active ? "opacity-100" : "opacity-0"}`}>
                    {host(w.href)}
                  </span>
                ))}
              </span>
            </div>
            <Screens items={items} active={active} pick={(w) => w.img} ratio="1440 / 900" sizes="(min-width: 768px) 45vw, 90vw" />
          </div>
        ) : (
          <div className="rounded-[18%/8.5%] bg-[#0b0b0b] p-[3.5%] shadow-[0_40px_70px_-25px_rgba(0,0,0,0.55)]">
            <div className="overflow-hidden rounded-[15%/7%] bg-white">
              <Screens items={items} active={active} pick={(w) => w.phone} ratio="390 / 844" sizes="(min-width: 768px) 14vw, 30vw" />
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

/* every project's screenshot stacked, the active one fades in (no load wait on switch) */
function Screens({ items, active, pick, ratio, sizes }: { items: Work[]; active: number; pick: (w: Work) => string | undefined; ratio: string; sizes: string }) {
  return (
    <div className="relative w-full" style={{ aspectRatio: ratio }}>
      {items.map((w, i) => {
        const src = pick(w);
        if (!src) return null;
        return (
          <motion.div key={w.name} className="absolute inset-0" initial={false}
            animate={{ opacity: i === active ? 1 : 0, scale: i === active ? 1 : 1.03 }} transition={{ duration: 0.7, ease: EASE }}>
            <Image src={src} alt={i === active ? `${w.name} screenshot` : ""} fill sizes={sizes} className="object-cover object-top" />
          </motion.div>
        );
      })}
    </div>
  );
}
