"use client";

/*
  Shared motion primitives. Every page builds its sections from these,
  so the motion language stays consistent across worlds.
*/

import Lenis from "lenis";
import {
  cancelFrame,
  frame,
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { wrap } from "motion-utils";
import { useEffect, useRef, useSyncExternalStore, type ReactNode, type RefObject } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;


/* ---------- Smooth scroll ---------- */
/* Called by Lenis in the same frame it moves the page (see useScrollProgress). */
const scrollListeners = new Set<() => void>();
let lenisInst: Lenis | null = null;

/* Freeze the page behind a pop-up. Stops Lenis (it would keep scrolling the page under the
   overlay), hides overflow, and on touch screens pins <body> so iOS can't scroll it under
   the keyboard either. Desktop skips the pin: html { zoom: 0.8 } would shift the page.
   Returns the undo; the overlay's own scroll area needs data-lenis-prevent. */
export function lockScroll() {
  const html = document.documentElement;
  const body = document.body.style;
  const touch = window.matchMedia("(pointer: coarse)").matches;
  const y = window.scrollY;
  const prev = { overflow: html.style.overflow, position: body.position, top: body.top, width: body.width };
  lenisInst?.stop();
  html.style.overflow = "hidden";
  if (touch) Object.assign(body, { position: "fixed", top: `-${y}px`, width: "100%" });
  return () => {
    html.style.overflow = prev.overflow;
    if (touch) {
      Object.assign(body, { position: prev.position, top: prev.top, width: prev.width });
      window.scrollTo(0, y);
    }
    lenisInst?.start();
  };
}

export function SmoothScroll() {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    /* Lenis runs inside motion's frame loop, so a scroll step and every motion value it
       moves are drawn in the same frame. Two separate rAF loops let scroll-linked parts
       trail the page by a frame, which reads as shaking. */
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
    lenisInst = lenis;
    lenis.on("scroll", () => scrollListeners.forEach((f) => f()));
    const step = ({ timestamp }: { timestamp: number }) => lenis.raf(timestamp);
    frame.update(step, true);
    return () => {
      cancelFrame(step);
      lenis.destroy();
      lenisInst = null;
    };
  }, [reduce]);
  return null;
}

/* ---------- Velocity marquee: speeds up and skews with scroll ---------- */
export function Marquee({
  children,
  speed = 2,
  className = "",
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
}) {
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(vel, [-1000, 0, 1000], [-4, 0, 4], { clamp: false });
  const skew = useTransform(vel, [-2000, 0, 2000], [8, 0, -8]);
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);
  const dir = useRef(1);
  const reduce = useReducedMotion();

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = dir.current * speed * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += dir.current * move * Math.abs(f);
    base.set(base.get() - move);
  });

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div className="flex w-max flex-nowrap" style={{ x, skewX: skew }}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </motion.div>
    </div>
  );
}

/* ---------- Count-up number (writes textContent directly, no React state per frame) ---------- */
export function Counter({ to, suffix = "", prefix = "", decimals = 0 }: { to: number; suffix?: string; prefix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const fmt = (v: number) => `${prefix}${v.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
  useEffect(() => {
    if (!inView || !ref.current) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1600);
      if (ref.current) ref.current.textContent = fmt(to * (1 - Math.pow(1 - p, 4)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {fmt(0)}
    </span>
  );
}

export { EASE };

/* Pointer position inside an element, in its own CSS px. Desktop runs at html { zoom: 0.8 },
   so client coordinates are divided by the element's zoom before they drive transforms. */
export function localPoint(e: { clientX: number; clientY: number }, el: Element): [number, number] {
  const r = el.getBoundingClientRect();
  const z = (el as Element & { currentCSSZoom?: number }).currentCSSZoom || 1;
  return [(e.clientX - r.left) / z, (e.clientY - r.top) / z];
}

/* Scroll progress (0 to 1) of an element through the viewport, like motion's
   useScroll({ target, offset }). motion measures with offsetTop, which ignores the
   desktop html { zoom: 0.8 }, so its progress ran about 25% late and sticky scenes
   scrolled away half finished. This measures with getBoundingClientRect, which is in
   the same screen px as innerHeight. Offsets: "<element edge> <viewport edge>", where
   an edge is start, center, end or a percentage. Always use this, never useScroll({ target }). */
const edge = (x: string) => (x === "start" ? 0 : x === "center" ? 0.5 : x === "end" ? 1 : parseFloat(x) / 100);
export function useScrollProgress(ref: RefObject<HTMLElement | null>, offset: readonly [string, string] = ["start end", "end start"]) {
  const p = useMotionValue(0);
  const key = offset.join("|");
  useEffect(() => {
    const [[ea, va], [eb, vb]] = key.split("|").map((o) => o.split(" ").map(edge));
    /* Layout is measured only when something resizes. Each scroll step is plain maths
       on scrollY, so scrolling never forces a layout read. */
    let top = 0, h = 0, H = 1;
    const update = () => {
      if (!h) return;
      const y = top - window.scrollY;
      const a = y + ea * h - va * H;
      const b = y + eb * h - vb * H;
      /* a and b both fall as the page scrolls: 0 at a is the start, 0 at b is the end */
      const span = b - a;
      p.set(span <= 0 ? (a <= 0 ? 1 : 0) : Math.min(1, Math.max(0, -a / span)));
    };
    const measure = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      top = r.top + window.scrollY;
      h = r.height;
      H = window.innerHeight;
      update();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    if (ref.current) ro.observe(ref.current);
    scrollListeners.add(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      scrollListeners.delete(update);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
    };
  }, [ref, p, key]);
  return p;
}

/* ---------- phones: no scroll-locked scenes ----------
   Pinned scroll scenes feel stuck on a phone (you swipe and the page does not move). On
   screens under 768px, scenes either stop pinning (stack normally) or play by themselves. */
const NARROW = "(max-width: 767px)";
const subNarrow = (cb: () => void) => {
  const m = window.matchMedia(NARROW);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
export function useNarrow() {
  return useSyncExternalStore(subNarrow, () => window.matchMedia(NARROW).matches, () => false);
}

/* Scroll progress (0 to 1) on desktop. On phones, a progress that plays from 0 to 1 by
   itself over `ms` and loops while the element is on screen, so story scenes still tell
   their story without pinning. Reduced motion on phones holds at the end state. */
export function useStoryProgress(ref: RefObject<HTMLElement | null>, offset: readonly [string, string], ms: number, pauseMs = 1200) {
  const scroll = useScrollProgress(ref, offset);
  const timed = useMotionValue(0);
  const narrow = useNarrow();
  const reduce = useReducedMotion();
  const seen = useInView(ref, { amount: 0.3 });
  useEffect(() => {
    if (!narrow) return;
    if (reduce) { timed.set(1); return; }
    if (!seen) return;
    timed.set(0);
    const c = animate(timed, 1, { duration: ms / 1000, ease: "linear", repeat: Infinity, repeatDelay: pauseMs / 1000 });
    return () => c.stop();
  }, [narrow, reduce, seen, ms, pauseMs, timed]);
  return narrow ? timed : scroll;
}
