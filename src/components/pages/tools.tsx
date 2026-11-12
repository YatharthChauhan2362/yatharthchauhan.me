"use client";

/*
  /tools: "How I'd prepare". Pick a goal, get Yatharth's steps, each with the exact KodeKloud
  page. Written as advice, not ads: no banners, no prices. KodeKloud's current sale shows as
  a quiet note until it ends (clock read after mount so prerendered HTML never disagrees).
  Data: src/lib/tools.ts.
*/
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE } from "../motion";
import { Mark } from "../Logo";
import { In } from "../sections";
import { site } from "@/lib/site";
import { prepGoals, kodekloudSale } from "@/lib/tools";

const fmtDay = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", timeZone: "Asia/Kolkata" });

function useSaleLive() {
  const [live, setLive] = useState(false);
  useEffect(() => {
    if (kodekloudSale) setLive(Date.now() < new Date(kodekloudSale.ends).getTime()); // eslint-disable-line react-hooks/set-state-in-effect -- clock only exists in the browser
  }, []);
  return live;
}

function SaleNote() {
  const live = useSaleLive();
  if (!kodekloudSale || !live) return null;
  return (
    <motion.a href={kodekloudSale.href} target="_blank" rel="sponsored noopener"
      initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
      className="mark-host group mt-8 flex max-w-xl items-center gap-4 rounded-[22px] bg-white p-4 pr-5 ring-1 ring-black/[0.06] transition-shadow hover:shadow-[0_20px_40px_-28px_rgba(0,0,0,0.35)]">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[16px] bg-[var(--soft)]"><Mark name="kodekloud" size={28} /></span>
      <span className="text-[14px] leading-snug">
        <span className="font-semibold">Planning to buy KodeKloud? This is a good week.</span>{" "}
        <span className="text-[var(--muted)]">Their {kodekloudSale.name} is {kodekloudSale.offer} until {fmtDay(kodekloudSale.ends)}.</span>
      </span>
      <span className="ml-auto shrink-0 text-[18px] text-[var(--accent)] transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
    </motion.a>
  );
}

function Prep() {
  const [id, setId] = useState(prepGoals[0].id);
  const goal = prepGoals.find((g) => g.id === id) ?? prepGoals[0];
  return (
    <div className="rounded-[32px] bg-white p-5 ring-1 ring-black/[0.06] md:p-10">
      <p className="text-[14px] text-[var(--muted)]">What are you preparing for?</p>
      <div className="-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0" role="tablist" aria-label="Pick a goal">
        {prepGoals.map((g) => {
          const on = g.id === id;
          return (
            <button key={g.id} type="button" role="tab" aria-selected={on} onClick={() => setId(g.id)}
              className={`mark-host relative inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-[14px] font-medium transition-colors ${on ? "text-white" : "bg-[var(--soft)] hover:bg-black/[0.06]"}`}>
              {on && <motion.span layoutId="prep-pill" className="absolute inset-0 rounded-full bg-[#0b0b0b]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span className="relative" aria-hidden><Mark name={g.mark} size={15} mono={!on} /></span>
              <span className="relative">{g.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={goal.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease: EASE }}>
          <p className="mt-8 max-w-2xl text-[clamp(1.25rem,min(calc(1.9*var(--vw)),calc(3*var(--vh))),1.6rem)] font-medium leading-snug tracking-tight">{goal.intro}</p>
          <ol className="mt-8 grid gap-3 md:grid-cols-3">
            {goal.steps.map((s, i) => (
              <li key={s.title}>
                <a href={s.href} target="_blank" rel="sponsored noopener"
                  className="group flex h-full flex-col rounded-[24px] bg-[var(--soft)] p-6 transition-colors duration-300 hover:bg-[#0b0b0b] hover:text-white">
                  <span className="flex items-center justify-between">
                    <span className="display text-[40px] leading-none text-[var(--accent)] transition-colors group-hover:text-white">{i + 1}</span>
                    {s.free && <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0b0b0b]">Free</span>}
                  </span>
                  <span className="mt-6 text-[18px] font-semibold tracking-tight">{s.title}</span>
                  <span className="mt-2 text-[14px] leading-relaxed text-[var(--muted)] transition-colors group-hover:text-white/70">{s.body}</span>
                  <span className="mt-auto flex items-center gap-2 pt-6 text-[14px] font-medium">
                    {s.cta}
                    <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function ToolsPage() {
  return (
    <>
      <section className="sheet relative mx-2 mt-2 overflow-hidden px-5 pb-16 pt-32 md:mx-3 md:px-12 md:pb-20 md:pt-40">
        <div aria-hidden className="absolute -left-40 -bottom-48 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_18%,transparent),transparent)]" />
        <div className="relative mx-auto max-w-[1180px]">
          <In>
            <h1 className="display text-[clamp(3rem,min(calc(7*var(--vw)),calc(11.2*var(--vh))),6.6rem)] leading-[0.92]">
              How I&apos;d <span className="text-[var(--accent)]">prepare.</span>
            </h1>
            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-[var(--muted)]">
              People often ask me where to start with Kubernetes and DevOps. This is what I tell them, step by step, with the exact page to open.
            </p>
          </In>
          <SaleNote />
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-4 py-16 md:px-6">
        <In><Prep /></In>
      </section>

      <section className="mx-auto max-w-[1180px] px-4 pb-28 md:px-6">
        <In>
          <div className="grid gap-6 rounded-[32px] bg-[#0b0b0b] p-8 text-white md:grid-cols-[1.4fr_1fr] md:items-center md:p-12">
            <div>
              <h2 className="display text-[clamp(2rem,min(calc(3.6*var(--vw)),calc(5.76*var(--vh))),3.2rem)] leading-[1]">Stuck on a plan?</h2>
              <p className="mt-4 max-w-md text-[15px] text-white/70">Tell me your goal and how much time you have. I&apos;ll tell you what to skip.</p>
            </div>
            <div className="flex flex-wrap gap-2 md:justify-end">
              <a href={site.links.book} target="_blank" rel="noreferrer" className="rounded-full bg-white px-5 py-3 text-[14px] font-medium text-black">Book a call</a>
              <a href={`mailto:${site.email}`} className="rounded-full px-5 py-3 text-[14px] font-medium text-white ring-1 ring-white/30">Email me</a>
            </div>
          </div>
        </In>
      </section>
    </>
  );
}
