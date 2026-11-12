"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { Mark } from "./Logo";
import { localPoint } from "./motion";
import { Arrow, In } from "./sections";
import { worlds } from "@/lib/site";
import { useYT, fmt } from "./YTProvider";

/* Tech stack bubbles inside a card, Aigenix style */
export function StackCloud() {
  const items = [
    { n: "claude", x: "18%", y: "14%", s: 92 },
    { n: "aws", x: "58%", y: "8%", s: 104 },
    { n: "azure", x: "40%", y: "34%", s: 70 },
    { n: "kubernetes", x: "8%", y: "44%", s: 84 },
    { n: "figma", x: "66%", y: "40%", s: 78 },
    { n: "github", x: "30%", y: "60%", s: 96 },
    { n: "nextjs", x: "60%", y: "68%", s: 72 },
    { n: "terraform", x: "82%", y: "22%", s: 60 },
  ];
  return (
    <div className="relative h-[420px]">
      {items.map((b, i) => (
        <motion.div key={b.n} className="bubble absolute grid place-items-center" style={{ left: b.x, top: b.y, width: b.s, height: b.s }}
          initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 160, damping: 16, delay: i * 0.07 }}
          whileHover={{ scale: 1.08 }}>
          <motion.span animate={{ y: [0, -6, 0] }} transition={{ duration: 3.5 + (i % 3), repeat: Infinity, ease: "easeInOut" }}>
            <Mark name={b.n} size={Math.round(b.s * 0.42)} />
          </motion.span>
        </motion.div>
      ))}
    </div>
  );
}

/* Six worlds as compact routing cards */
const WORLD_LINE: Record<string, string> = {
  "/youtube": "Channel, sponsorships, media kit",
  "/business": "MVPs and AI products for founders",
  "/personal-brand": "LinkedIn, YouTube, Instagram growth",
  "/developer": "AI agents, cloud, DevOps, training",
  "/design": "UX and product design via UImitra",
  "/training": "Corporate training, talks, 1:1 mentoring",
};
const WORLD_IMG: Record<string, string> = {
  "/business": "/img/yatri-school-dashboard.jpg",
  "/personal-brand": "/img/banner-passion.png",
  "/developer": "/img/yatri-draw.jpg",
  "/design": "/img/fetchtails.jpg",
  "/training": "/img/gallery/cd-pune-stage.jpg",
};

/* Editorial index: one big row per world. Hovering a row slides it, shows its colour,
   and a small preview card follows the cursor. Plain rows on touch screens. */
export function WorldCards() {
  const { top } = useYT();
  const [on, setOn] = useState<number | null>(null);
  const x = useSpring(0, { stiffness: 350, damping: 32 });
  const y = useSpring(0, { stiffness: 350, damping: 32 });
  const ref = useRef<HTMLDivElement>(null);
  const img = (href: string) => (href === "/youtube" && top[0] ? `https://i.ytimg.com/vi/${top[0].id}/hqdefault.jpg` : WORLD_IMG[href]);
  return (
    <div ref={ref} className="relative" onPointerLeave={() => setOn(null)}
      onPointerMove={(e) => {
        const [lx, ly] = localPoint(e, ref.current!);
        x.set(lx);
        y.set(ly);
      }}>
      <ul className="border-t border-black/10">
        {worlds.map((w, i) => {
          const active = on === i;
          return (
            <li key={w.href} onPointerEnter={() => setOn(i)}>
              <Link href={w.href} className="group grid grid-cols-[40px_1fr_auto] items-center gap-4 border-b border-black/10 py-6 md:grid-cols-[56px_1.1fr_1fr_auto] md:py-7">
                <span className="text-[13px] tabular-nums text-[var(--muted)]">0{i + 1}</span>
                <span className="flex items-center gap-3">
                  <motion.span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: w.color }} animate={{ scale: active ? 1 : 0, opacity: active ? 1 : 0 }} transition={{ duration: 0.25 }} />
                  <motion.span animate={{ x: active ? 6 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 26 }}
                    className={`text-[clamp(1.8rem,min(calc(4*var(--vw)),calc(6.4*var(--vh))),3.4rem)] font-medium leading-none tracking-[-0.04em] transition-colors duration-300 ${on === null || active ? "text-[#0b0b0b]" : "text-black/25"}`}>
                    {w.label}
                  </motion.span>
                </span>
                <span className="hidden text-[14px] text-[var(--muted)] md:block">{WORLD_LINE[w.href]}</span>
                <span className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-black/10 transition-all duration-300 group-hover:-rotate-45 group-hover:text-white group-hover:ring-transparent"
                  style={{ background: active ? w.color : "transparent" }}>
                  <Arrow />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* cursor preview (desktop pointer only) */}
      <motion.div aria-hidden className="pointer-events-none absolute left-0 top-0 z-10 hidden [@media(pointer:fine)]:md:block" style={{ x, y }}>
        <AnimatePresence>
          {on !== null && (
            <motion.div key="card" initial={{ opacity: 0, scale: 0.8, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: -3 }} exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="relative -ml-[130px] -mt-[170px] h-[180px] w-[260px] overflow-hidden rounded-[18px] bg-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] ring-4 ring-white">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div key={on} className="absolute inset-0" initial={{ y: "100%" }} animate={{ y: "0%" }} exit={{ y: "-100%" }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
                  <Image src={img(worlds[on].href)} alt="" fill sizes="260px" className={`object-cover ${worlds[on].href === "/personal-brand" ? "object-[40%_50%]" : ""}`} />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/* Real thumbnails, small and tidy */
export function ThumbGrid({ count = 6 }: { count?: number }) {
  const { top: videos } = useYT();
  return (
    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
      {videos.slice(0, count).map((v, i) => (
        <In key={v.id} delay={(i % 3) * 0.05}>
          <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noreferrer" className="group block rounded-[22px] bg-white p-2 ring-1 ring-black/[0.05]">
            <div className="relative aspect-video overflow-hidden rounded-[16px]">
              <Image src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt={v.title} fill sizes="400px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="flex items-start justify-between gap-3 px-2 pb-1 pt-3">
              <p className="line-clamp-2 text-[13px] font-medium leading-snug">{v.title}</p>
              <span className="label shrink-0 text-[var(--muted)]">{fmt(v.views)}</span>
            </div>
          </a>
        </In>
      ))}
    </div>
  );
}


/* More doors: the pages that are not one of the six worlds. A gallery card whose photos fan
   out on hover, plus two compact cards for the prep guide and the art. Sits under the worlds. */
const FAN = ["cd-pune-stage", "aws-summit", "constellation-hi", "yt-500k", "student-session"];
export function MoreDoors() {
  return (
    <div className="mt-3 grid gap-3 md:grid-cols-[1.5fr_1fr]">
      <In>
        <Link href="/gallery" className="group relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-[28px] bg-white p-7 ring-1 ring-black/[0.06] md:min-h-[380px] md:p-9">
          <div className="relative z-10 flex items-start justify-between gap-6">
            <div>
              <p className="display text-[clamp(1.8rem,min(calc(3*var(--vw)),calc(4.8*var(--vh))),2.6rem)] leading-none">Gallery</p>
              <p className="mt-2 max-w-[26ch] text-[14px] text-[var(--muted)]">On stage, at events, at my desk, and the swag.</p>
            </div>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#0b0b0b] text-white transition-transform duration-300 group-hover:-rotate-45"><Arrow className="h-4 w-4" /></span>
          </div>
          <div className="relative mx-auto mt-6 h-[180px] w-full max-w-[460px] md:h-[210px]" aria-hidden>
            {FAN.map((s, i) => {
              const mid = (FAN.length - 1) / 2;
              const d = i - mid;
              return (
                <span key={s}
                  className="absolute bottom-0 left-1/2 h-[160px] w-[120px] overflow-hidden rounded-[16px] shadow-[0_20px_40px_-20px_rgba(0,0,0,0.45)] ring-4 ring-white transition-transform duration-500 [transition-timing-function:cubic-bezier(.22,1,.36,1)] md:h-[190px] md:w-[142px] [transform:translateX(calc(-50%+var(--x)))_rotate(var(--r))] group-hover:[transform:translateX(calc(-50%+var(--hx)))_translateY(-10px)_rotate(var(--hr))]"
                  style={{ zIndex: 10 - Math.abs(d), ["--x" as string]: `${d * 34}px`, ["--r" as string]: `${d * 5}deg`, ["--hx" as string]: `${d * 92}px`, ["--hr" as string]: `${d * 7}deg` }}>
                  <Image src={`/img/gallery/${s}.jpg`} alt="" fill sizes="150px" className="object-cover" />
                </span>
              );
            })}
          </div>
        </Link>
      </In>
      <div className="grid gap-3">
        <In delay={0.05}>
          <Link href="/tools" className="mark-host group flex h-full items-center justify-between gap-4 rounded-[28px] bg-white p-7 ring-1 ring-black/[0.06]">
            <span>
              <span className="block text-[22px] font-medium tracking-tight">How I&apos;d prepare</span>
              <span className="mt-1 block text-[14px] text-[var(--muted)]">Kubernetes, CKA, CKAD, CKS and DevOps, step by step.</span>
            </span>
            <span className="flex shrink-0 items-center" aria-hidden>
              {["kubernetes", "docker", "terraform"].map((m, k) => (
                <span key={m} className="-ml-2 grid h-11 w-11 place-items-center rounded-full bg-white shadow-[0_6px_14px_-8px_rgba(0,0,0,0.35)] ring-2 ring-white transition-transform duration-300 group-hover:-translate-y-1" style={{ transitionDelay: `${k * 50}ms` }}>
                  <Mark name={m} size={22} />
                </span>
              ))}
            </span>
          </Link>
        </In>
        <In delay={0.1}>
          <Link href="/art" className="group flex h-full items-center justify-between gap-4 rounded-[28px] bg-white p-7 ring-1 ring-black/[0.06]">
            <span>
              <span className="block text-[22px] font-medium tracking-tight">Art</span>
              <span className="mt-1 block text-[14px] text-[var(--muted)]">Pencil, colour pencil and digital sketches.</span>
            </span>
            <span className="flex shrink-0 items-center" aria-hidden>
              {["lion", "cat", "mahadev"].map((s, k) => (
                <span key={s} className="-ml-3 block h-14 w-12 overflow-hidden rounded-[10px] bg-cover bg-center ring-2 ring-white transition-transform duration-300 group-hover:-translate-y-1"
                  style={{ backgroundImage: `url(/art/thumb/${s}.jpg)`, rotate: `${(k - 1) * 6}deg`, transitionDelay: `${k * 50}ms` }} />
              ))}
            </span>
          </Link>
        </In>
      </div>
    </div>
  );
}
