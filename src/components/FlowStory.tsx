"use client";

/*
  FlowStory: the AAVA-style pipeline, reusable. Nodes sit on a zig-zag curve; when the section
  comes on screen the steps play by themselves (one every `ms`), each edge draws in the page
  accent, the active node grows and a soft pulse travels to it. Left: title, step counter and
  the step's text, plus an optional `aside(step)` that changes with the step. The step bar under
  the graph is clickable and there is a replay link. No scroll pinning.
  Used on /business ("How a project runs"). Text comes from the page; nothing is invented here.
*/
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EASE } from "./motion";
import { Mark } from "./Logo";

export type FlowStep = { t: string; b: string; mark?: string };

const W = 760;
const H = 420;
const r2 = (n: number) => Math.round(n * 100) / 100;

export function FlowStory({ title, steps, ms = 1700, aside, label = "" }: {
  title: ReactNode;
  steps: FlowStep[];
  ms?: number;
  aside?: (step: number) => ReactNode;
  label?: string; // small caption in the graph corner
}) {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [seen, setSeen] = useState(false);
  const reduce = useReducedMotion();
  const n = steps.length;
  const last = n - 1;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || step >= last) return;
    const id = setTimeout(() => setStep((v) => (reduce ? last : v + 1)), reduce ? 0 : ms);
    return () => clearTimeout(id);
  }, [seen, step, last, ms, reduce]);

  /* evenly spaced, alternating high and low */
  /* inset so the first and last labels never touch the card edge on a phone */
  const nodes = steps.map((s, i) => ({ ...s, x: 100 + (i * (W - 200)) / Math.max(1, last), y: i % 2 ? 300 : 120 }));
  const edge = (a: (typeof nodes)[number], b: (typeof nodes)[number]) => {
    const mx = (a.x + b.x) / 2;
    return `M${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
  };
  const s = steps[step];

  return (
    <section ref={ref} className="relative py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-[1240px] items-center gap-8 px-4 md:grid-cols-[340px_1fr] md:gap-12 md:px-10">
        <div className="order-2 md:order-1">
          <h2 className="display text-[clamp(1.9rem,min(calc(3.4*var(--vw)),calc(5.4*var(--vh))),3rem)] leading-[1.02]">{title}</h2>
          <div className="relative mt-8 min-h-[120px]">
            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35, ease: EASE }}>
                <p className="text-[12px] tabular-nums text-[var(--accent)]">{String(step + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</p>
                <p className={`mt-2 font-semibold tracking-tight ${step === last ? "display text-[clamp(2rem,min(calc(3.4*var(--vw)),calc(5.4*var(--vh))),3rem)] text-[var(--accent)]" : "text-[26px]"}`}>{s.t}</p>
                <p className="mt-2 max-w-[300px] text-[14px] leading-relaxed text-[var(--muted)]">{s.b}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          {aside && <div className="mt-6">{aside(step)}</div>}
        </div>

        <div className="order-1 md:order-2">
          <div className="relative mx-auto w-full max-w-[780px] rounded-[28px] bg-white p-3 ring-1 ring-black/[0.06] md:p-6">
            <div className="dots absolute inset-0 rounded-[28px] opacity-50" />
            <div className="relative aspect-[760/420] w-full">
              <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" fill="none" aria-hidden>
                {nodes.slice(0, -1).map((a, i) => (
                  <g key={a.t}>
                    <path d={edge(a, nodes[i + 1])} stroke="rgba(0,0,0,0.1)" strokeWidth="2" />
                    <motion.path d={edge(a, nodes[i + 1])} stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round"
                      initial={{ pathLength: 0 }} animate={{ pathLength: step > i ? 1 : 0 }} transition={{ duration: 0.6, ease: EASE }} />
                  </g>
                ))}
              </svg>
              {/* travelling pulse */}
              <motion.span aria-hidden className="absolute z-[5] h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full ring-1"
                style={{ background: "color-mix(in srgb, var(--accent) 15%, transparent)", ["--tw-ring-color" as string]: "color-mix(in srgb, var(--accent) 35%, transparent)" }}
                animate={{ left: `${r2((nodes[step].x / W) * 100)}%`, top: `${r2((nodes[step].y / H) * 100)}%` }} transition={{ type: "spring", stiffness: 90, damping: 16 }} />
              {nodes.map((x, i) => {
                const on = step >= i;
                const end = i === 0 || i === last;
                return (
                  <button key={x.t} type="button" onClick={() => setStep(i)} aria-label={`Step ${i + 1}: ${x.t}`}
                    className="absolute z-10 -translate-x-1/2 -translate-y-1/2" style={{ left: `${r2((x.x / W) * 100)}%`, top: `${r2((x.y / H) * 100)}%` }}>
                    <motion.span animate={{ scale: step === i ? 1.08 : 1 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className={`mark-host flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[10px] font-medium transition-colors duration-500 sm:px-3.5 sm:py-2 sm:text-[12px] ${
                        on ? (end ? "bg-[#0b0b0b] text-white" : "bg-[var(--accent)] text-white shadow-[0_10px_24px_-12px_var(--accent)]") : "bg-white text-black/40 ring-1 ring-black/10"
                      }`}>
                      {x.mark ? <span className={`grid h-4 w-4 place-items-center rounded-full bg-white sm:h-5 sm:w-5 ${on ? "" : "opacity-50"}`}><Mark name={x.mark} size={11} /></span>
                        : <span className="tabular-nums opacity-70">{i + 1}</span>}
                      {x.t}
                    </motion.span>
                  </button>
                );
              })}
              {label && <p className="absolute right-0 top-0 hidden text-[11px] text-black/40 sm:block">{label}</p>}
            </div>
          </div>
          <div className="mx-auto mt-4 flex max-w-[780px] items-center gap-1.5">
            {steps.map((x, i) => (
              <button key={x.t} type="button" onClick={() => setStep(i)} aria-label={`Go to ${x.t}`} className="group/step flex h-4 flex-1 items-center">
                <span className={`h-1 w-full rounded-full transition-colors duration-500 group-hover/step:h-1.5 ${i <= step ? "bg-[var(--accent)]" : "bg-black/10"}`} />
              </button>
            ))}
            <button type="button" onClick={() => setStep(0)} className="ml-2 shrink-0 text-[11px] text-[var(--muted)] underline underline-offset-4">replay</button>
          </div>
        </div>
      </div>
    </section>
  );
}
