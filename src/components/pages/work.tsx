"use client";

/*
  /work: every project in site.ts `work`, live first. Filter by group (All, Products,
  Client sites, Private builds); cards re-flow with a layout animation. Live cards open the
  site; private builds open the contact pop-up for a demo. Cover images: /img/work-cover.
*/
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE } from "../motion";
import { In, Num } from "../sections";
import { work, type Work, type WorkGroup } from "@/lib/site";

const GROUPS: ("All" | WorkGroup)[] = ["All", "Products", "Client sites", "Private builds"];
const host = (href?: string) => (href ?? "").replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");
const H1 = "display text-[clamp(2.6rem,min(calc(6*var(--vw)),calc(9.6*var(--vh))),5.6rem)]";

export function WorkPage() {
  const [g, setG] = useState<(typeof GROUPS)[number]>("All");
  const list = g === "All" ? work : work.filter((w) => w.group === g);
  const live = work.filter((w) => w.href).length;
  return (
    <section className="sheet mx-2 mt-2 px-5 pb-20 pt-32 md:mx-3 md:px-10 md:pt-40">
      <div className="mx-auto max-w-[1280px]">
        <In><h1 className={`${H1} max-w-[14ch]`}>Everything I&rsquo;ve built</h1></In>
        <In delay={0.08}>
          <p className="mt-6 max-w-[52ch] text-[16px] leading-relaxed text-[var(--muted)]">
            <Num>{work.length}</Num> projects, <Num>{live}</Num> of them live. Products and client sites first, private builds at the end with demos on request.
          </p>
        </In>
        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter work">
          {GROUPS.map((x) => {
            const n = x === "All" ? work.length : work.filter((w) => w.group === x).length;
            const on = g === x;
            return (
              <button key={x} role="tab" aria-selected={on} onClick={() => setG(x)}
                className={`rounded-full px-4 py-2 text-[14px] transition-colors ${on ? "bg-[#0b0b0b] text-white" : "bg-[var(--soft)] text-black/70 hover:bg-black/[0.07]"}`}>
                {x} <span className={on ? "text-white/50" : "text-black/35"}>{n}</span>
              </button>
            );
          })}
        </div>
        <motion.div layout className="mt-10 grid gap-x-5 gap-y-12 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((w, i) => <Card key={w.name} w={w} big={g === "All" && i < 2} />)}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function Card({ w, big }: { w: Work; big: boolean }) {
  const live = Boolean(w.href);
  const inner = (
    <>
      <span className="relative block overflow-hidden rounded-[26px] bg-[var(--soft)]" style={{ aspectRatio: big ? "16 / 12" : "16 / 13" }}>
        <Image src={w.cover} alt={`${w.name}: ${w.kind}`} fill sizes="(min-width: 768px) 45vw, 92vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
        <span className="absolute bottom-4 right-4 flex h-11 items-center gap-2 rounded-full bg-[#0b0b0b] pl-4 pr-1.5 text-[13px] text-white opacity-0 transition-[opacity,transform] duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 md:translate-y-2 md:group-hover:translate-y-0">
          {live ? "Visit site" : "Ask for a demo"}
          <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-black">
            <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M4 8l4-4M5 4h3v3" /></svg>
          </span>
        </span>
      </span>
      <span className="mt-4 flex items-baseline justify-between gap-4 px-1">
        <span className="min-w-0">
          <span className="block text-[20px] font-medium tracking-[-0.01em]">{w.name}</span>
          <span className="block text-[14px] text-[var(--muted)]">{w.kind}</span>
        </span>
        <span className="shrink-0 text-right text-[13px] text-[var(--muted)]">{live ? host(w.href) : "Private build"}</span>
      </span>
    </>
  );
  return (
    <motion.div layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.45, ease: EASE }}>
      {live ? (
        <a href={w.href} target="_blank" rel="noreferrer" className="group block">{inner}</a>
      ) : (
        <a href="#contact-project" className="group block">{inner}</a>
      )}
    </motion.div>
  );
}
