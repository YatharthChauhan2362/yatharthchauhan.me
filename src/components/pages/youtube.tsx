"use client";

/*
  /youtube. Built like a channel page that only shows its best work:
  a premiere player with the #1 video, a live counter, the most watched leaderboard,
  three strong audience facts, then sponsor formats ending on an end screen.
  Channel numbers and videos are live (useYT); audience charts come from the analytics snapshot.
*/

import Image from "next/image";
import { AnimatePresence, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { EASE } from "@/components/motion";
import { Mark } from "@/components/Logo";
import { In } from "@/components/sections";
import { useYT, fmt } from "@/components/YTProvider";
import type { YTVideo } from "@/lib/yt";
import { site, stats } from "@/lib/site";
import { monthly, countries, ageGroups, devices, traffic } from "@/lib/youtube";
import { Thumb } from "../YTThumb";

const ACCENT = "#2b6bff";
const sub = site.links.subscribe;
const sponsor = "mailto:contact@yatharthchauhan.me?subject=YouTube%20sponsorship";
const watch = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const pct = (n: number) => Math.round(n * 100) / 100;

const MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/* Snapshot facts, computed once. Total = all views in the analytics window (device split covers every view). */
const total = devices.reduce((s, d) => s + d.views, 0);
const youngShare = Math.round(ageGroups.filter((a) => a.a === "18-24" || a.a === "25-34").reduce((s, a) => s + a.p, 0));
const indiaShare = Math.round((countries[0].views / total) * 100);
const topSources = traffic.slice(0, 3).map((t) => ({ label: t.s, p: Math.round((t.views / total) * 100) }));
const monthTotal = monthly.reduce((s, m) => s + m.views, 0);
const peak = monthly.reduce((a, b) => (b.views > a.views ? b : a));
const monthMax = peak.views;
const monthLabel = (m: string) => `${MONTH[+m.slice(5) - 1]} ${m.slice(0, 4)}`;

function niceDate(iso: string) {
  const [y, m, d] = iso.split("-");
  return `${+d} ${MONTH[+m - 1]} ${y}`;
}

/* ---------- small drawn bits ---------- */
function PlayIcon({ className = "h-4 w-4" }: { className?: string }) {
  return <svg viewBox="0 0 16 16" className={className} aria-hidden><path d="M4.5 2.6v10.8a.6.6 0 0 0 .9.5l8.6-5.4a.6.6 0 0 0 0-1L5.4 2.1a.6.6 0 0 0-.9.5Z" fill="currentColor" /></svg>;
}


/* Count-up that formats every frame with the site's number style. */
function Count({ to, format = fmt }: { to: number; format?: (n: number) => string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!inView || !ref.current) return;
    if (reduce) { ref.current.textContent = format(to); return; }
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1800);
      if (ref.current) ref.current.textContent = format(Math.round(to * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, reduce, format]);
  return <span ref={ref} className="tabular-nums">{format(0)}</span>;
}
const exact = (n: number) => n.toLocaleString("en-US");
/* Bars grow when their track (not the zero-width bar itself) enters the viewport. */
const GROW = { hide: { scaleX: 0 }, show: { scaleX: 1 } };

/* ---------- 1. PREMIERE: the #1 video as the hero player ---------- */
function Player({ v }: { v: YTVideo }) {
  const [on, setOn] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-[28px] bg-black ring-1 ring-black/[0.06]">
      {on ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`}
          title={v.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button onClick={() => setOn(true)} aria-label={`Play: ${v.title}`} className="group absolute inset-0 block text-left">
          <Thumb id={v.id} hd priority sizes="(min-width: 1024px) 860px, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-black/25" />
          <span className="absolute left-4 top-4 rounded-full bg-black/35 px-3 py-1.5 text-[12px] font-medium text-white backdrop-blur-md md:left-6 md:top-6">Most watched video</span>
          <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-black shadow-2xl backdrop-blur transition-transform duration-500 group-hover:scale-110 md:h-20 md:w-20">
            <PlayIcon className="ml-1 h-5 w-5 md:h-6 md:w-6" />
          </span>
          <span className="absolute inset-x-0 bottom-0 flex items-end justify-end gap-4 p-4 text-white sm:justify-between md:p-6">
            <span className="hidden max-w-[34ch] text-[18px] font-medium leading-snug sm:line-clamp-2">{v.title}</span>
            <span className="shrink-0 text-right">
              <span className="display block text-[clamp(1.6rem,min(calc(3.4*var(--vw)),calc(5.44*var(--vh))),2.8rem)]">{fmt(v.views)}</span>
              <span className="block text-[11px] text-white/70">views</span>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

/* Lite embed for smaller tiles: thumbnail and a quiet play button, iframe only after a click. */
function Lite({ v, sizes }: { v: YTVideo; sizes: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-[20px] bg-black">
      {on ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`} title={v.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen className="absolute inset-0 h-full w-full" />
      ) : (
        <button onClick={() => setOn(true)} aria-label={`Play: ${v.title}`} className="group absolute inset-0 block">
          <Thumb id={v.id} hd alt="" sizes={sizes} className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
          <span className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/15" />
          <span className="absolute bottom-3 left-3 grid h-12 w-12 place-items-center rounded-full bg-white/90 text-black shadow-xl backdrop-blur transition-transform duration-500 group-hover:scale-110">
            <PlayIcon className="ml-0.5 h-4 w-4" />
          </span>
        </button>
      )}
    </div>
  );
}

export function Premiere() {
  const yt = useYT();
  const top = yt.top[0];
  return (
    <section id="channel" className="sheet relative mx-2 mt-2 overflow-hidden px-3 pb-3 pt-24 md:mx-3 md:px-4 md:pb-4 md:pt-28">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-8 grid items-end gap-6 px-1 md:mb-10 md:px-4 lg:grid-cols-[1fr_auto]">
          <In><h1 className="display max-w-[15ch] text-[clamp(2.6rem,min(calc(6.6*var(--vw)),calc(10.56*var(--vh))),6.2rem)]">Free vouchers, credits and cloud careers</h1></In>
          <In delay={0.1} className="flex flex-col gap-4 lg:items-end lg:pb-2 lg:text-right">
            <p className="max-w-[30ch] text-[15px] leading-relaxed text-[var(--muted)]">Step by step videos on free exam vouchers, AI credits and cloud certifications.</p>
            <div className="flex gap-2">
              <a href={sub} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#ff0033] px-5 py-3 text-[13px] font-semibold text-white transition-[transform,background-color] hover:scale-[1.03] hover:bg-[#e6002e]">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" /></svg> Subscribe
              </a>
              <a href="#sponsor" className="rounded-full bg-[var(--soft)] px-5 py-3 text-[13px] font-medium ring-1 ring-black/[0.06] transition-colors hover:bg-black/[0.06]">Sponsor a video</a>
            </div>
          </In>
        </div>

        <div className="grid gap-3 lg:grid-cols-[1fr_340px]">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE }}>
            {top && <Player v={top} />}
          </motion.div>

          {/* channel card */}
          <motion.a href={sub} target="_blank" rel="noreferrer" aria-label="Subscribe to Yatri Cloud"
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.12 }}
            className="group relative flex min-h-[460px] flex-col overflow-hidden rounded-[28px] bg-[#f3f3f3] p-5 lg:min-h-0">
            <span className="relative flex items-center gap-3">
              <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full"><Image src="/img/yt-avatar.jpg" alt="" fill sizes="40px" className="object-cover" /></span>
              <span>
                <span className="flex items-center gap-1.5 text-[14px] font-semibold">Yatri Cloud</span>
                <span className="block text-[12px] text-[var(--muted)]">@yatricloud</span>
              </span>
            </span>
            <span className="relative mt-6 block">
              <span className="display block text-[clamp(3.2rem,min(calc(6*var(--vw)),calc(9.6*var(--vh))),4.6rem)]">{fmt(yt.subs)}</span>
              <span className="mt-1 block text-[13px] text-[var(--muted)]">subscribers</span>
            </span>
            <motion.span className="absolute inset-x-0 bottom-0 h-[66%] [mask-image:linear-gradient(to_bottom,transparent,#000_30%)]" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}>
              <Image src="/img/gallery/yt-500k.jpg" alt="Yatharth at his YouTube desk, Yatri Cloud at 5,00,000 views on screen" fill priority sizes="(min-width: 1024px) 340px, 90vw" className="object-cover object-[70%_50%]" />
            </motion.span>
            <span className="relative mt-auto flex items-center justify-between rounded-full bg-[var(--ink)] py-1.5 pl-5 pr-1.5 text-[13px] font-medium text-white shadow-xl">
              Subscribe on YouTube
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#ff0033] text-white transition-transform duration-300 group-hover:-rotate-45">
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden><path d="M3 8h10M9 4l4 4-4 4" /></svg>
              </span>
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. LIVE COUNTER ---------- */
export function Counter() {
  const yt = useYT();
  const items = [
    { v: <Count to={yt.subs} />, t: "subscribers" },
    { v: <Count to={yt.top[0]?.views ?? 0} />, t: "views on the top video" },
    { v: <Count to={yt.videoCount} format={exact} />, t: "videos published" },
  ];
  return (
    <section id="numbers" className="mx-auto max-w-[1280px] px-5 py-20 md:px-8 md:py-28">
      <In>
        <p className="display text-[clamp(3.6rem,min(calc(15*var(--vw)),calc(24*var(--vh))),13.5rem)] leading-[0.85] text-[var(--ink)]">
          <Count to={yt.views} format={exact} />
        </p>
      </In>
      <In delay={0.05} className="mt-6 md:mt-8">
        <p className="text-[clamp(1.1rem,min(calc(2*var(--vw)),calc(3.2*var(--vh))),1.5rem)] font-medium tracking-tight">views on the channel</p>
        {yt.live && <p className="mt-1.5 text-[12px] text-[var(--muted)]">Updated {niceDate(yt.updated)}</p>}
      </In>
      <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {items.map((it, i) => (
          <In key={it.t} delay={0.08 + i * 0.06}>
            <div className="flex items-baseline justify-between gap-4 rounded-[24px] bg-white px-6 py-5 ring-1 ring-black/[0.04] sm:block sm:py-6">
              <p className="display text-[clamp(2.4rem,min(calc(4.6*var(--vw)),calc(7.36*var(--vh))),3.8rem)]">{it.v}</p>
              <p className="text-right text-[13px] text-[var(--muted)] sm:mt-2 sm:text-left">{it.t}</p>
            </div>
          </In>
        ))}
      </div>
    </section>
  );
}

/* ---------- 3. MOST WATCHED: the top three, large ---------- */
export function MostWatched() {
  const yt = useYT();
  const list = yt.top.slice(0, 3);
  const max = list[0]?.views ?? 1;
  return (
    <section id="most-watched" className="sheet relative mx-2 my-2 overflow-hidden px-4 py-20 md:mx-3 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-10 flex flex-col justify-between gap-4 md:mb-14 md:flex-row md:items-end">
          <In><h2 className="display text-[clamp(2.2rem,min(calc(5*var(--vw)),calc(8*var(--vh))),4.4rem)]">Most watched</h2></In>
          <In delay={0.05}><a href={site.links.youtube} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[13px] font-medium underline-offset-4 hover:underline">
            <Mark name="youtube" size={16} /> All videos on YouTube
          </a></In>
        </div>

        <ol className="grid gap-x-6 gap-y-12 md:grid-cols-3">
          {list.map((v, i) => (
            <motion.li key={v.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-8% 0px" }} transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}>
              <Lite v={v} sizes="(min-width: 768px) 380px, 92vw" />
              <a href={watch(v.id)} target="_blank" rel="noreferrer" className="group block">
                <span className="mt-6 flex items-end justify-between gap-4">
                  <span className="display block text-[clamp(2.8rem,min(calc(5*var(--vw)),calc(8*var(--vh))),4.2rem)] tabular-nums">{fmt(v.views)}</span>
                  <span className={`display text-[clamp(1.4rem,min(calc(2.2*var(--vw)),calc(3.52*var(--vh))),1.8rem)] tabular-nums ${i === 0 ? "text-[var(--accent)]" : "text-black/20"}`}>{i + 1}</span>
                </span>
                <span className="mt-1 block text-[12px] text-[var(--muted)]">views</span>
                <motion.span className="relative mt-4 block h-1 overflow-hidden rounded-full bg-black/[0.06]" initial="hide" whileInView="show" viewport={{ once: true }}>
                  <motion.span className="absolute inset-y-0 left-0 origin-left rounded-full bg-[var(--accent)]" style={{ width: `${pct((v.views / max) * 100)}%` }}
                    variants={GROW} transition={{ duration: 1.2, delay: 0.2 + i * 0.1, ease: EASE }} />
                </motion.span>
                <span className="mt-4 line-clamp-2 block text-[15px] font-medium leading-snug underline-offset-4 group-hover:underline">{v.title}</span>
              </a>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- 4. AUDIENCE: only the strong facts ---------- */
function Ring({ p }: { p: number }) {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden>
      <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="14" />
      <motion.circle cx="60" cy="60" r="50" fill="none" stroke={ACCENT} strokeWidth="14" strokeLinecap="round"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: pct(p / 100) }} viewport={{ once: true }} transition={{ duration: 1.6, ease: EASE }} />
    </svg>
  );
}

function Tile({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`flex h-full flex-col rounded-[28px] bg-white p-6 ring-1 ring-black/[0.04] md:p-7 ${className}`}>{children}</div>;
}

export function Audience() {
  return (
    <section id="audience" className="mx-auto max-w-[1280px] px-4 py-20 md:px-8 md:py-28">
      <In><h2 className="display mb-10 max-w-[16ch] text-[clamp(2.2rem,min(calc(5*var(--vw)),calc(8*var(--vh))),4.4rem)] md:mb-14">Young, mostly in India, found through search</h2></In>

      <div className="grid gap-3 md:grid-cols-3">
        {/* age */}
        <In>
          <Tile>
            <div className="relative mx-auto aspect-square w-[min(100%,220px)]">
              <Ring p={youngShare} />
              <span className="absolute inset-0 grid place-items-center">
                <span className="display text-[clamp(3rem,min(calc(5*var(--vw)),calc(8*var(--vh))),4.2rem)]">{youngShare}%</span>
              </span>
            </div>
            <p className="mt-6 text-[17px] font-semibold tracking-tight">of viewers are 18 to 34</p>
          </Tile>
        </In>

        {/* india */}
        <In delay={0.06}>
          <Tile>
            <p className="display text-[clamp(4rem,min(calc(8*var(--vw)),calc(12.8*var(--vh))),6.4rem)]">{indiaShare}%</p>
            <p className="mt-3 text-[17px] font-semibold tracking-tight">watch from India</p>
            <div className="mt-auto pt-10">
              <motion.div className="flex h-12 gap-1 overflow-hidden rounded-2xl" initial="hide" whileInView="show" viewport={{ once: true }}>
                <motion.span className="block h-full origin-left rounded-l-2xl bg-[var(--accent)]" style={{ width: `${indiaShare}%` }}
                  variants={GROW} transition={{ duration: 1.2, ease: EASE }} />
                <span className="block h-full flex-1 rounded-r-2xl bg-black/[0.06]" />
              </motion.div>
              <div className="mt-2 flex justify-between text-[11px] text-[var(--muted)]">
                <span>India</span><span>Rest of the world</span>
              </div>
            </div>
          </Tile>
        </In>

        {/* search */}
        <In delay={0.12}>
          <Tile>
            <p className="display text-[clamp(4rem,min(calc(8*var(--vw)),calc(12.8*var(--vh))),6.4rem)]">{topSources[0].p}%</p>
            <p className="mt-3 text-[17px] font-semibold tracking-tight">of views come from YouTube search</p>
            <ul className="mt-auto space-y-3 pt-10">
              {topSources.map((s, i) => (
                <li key={s.label}>
                  <div className="mb-1.5 flex justify-between text-[12px]">
                    <span className={i === 0 ? "font-semibold" : "text-[var(--muted)]"}>{s.label}</span>
                    <span className="tabular-nums text-[var(--muted)]">{s.p}%</span>
                  </div>
                  <motion.div className="h-2 overflow-hidden rounded-full bg-black/[0.06]" initial="hide" whileInView="show" viewport={{ once: true }}>
                    <motion.span className={`block h-full origin-left rounded-full ${i === 0 ? "bg-[var(--accent)]" : "bg-black/25"}`} style={{ width: `${pct((s.p / topSources[0].p) * 100)}%` }}
                      variants={GROW} transition={{ duration: 1, delay: 0.1 + i * 0.08, ease: EASE }} />
                  </motion.div>
                </li>
              ))}
            </ul>
          </Tile>
        </In>

        {/* monthly */}
        <In className="md:col-span-3">
          <Tile>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="display text-[clamp(2.6rem,min(calc(5*var(--vw)),calc(8*var(--vh))),4rem)]">{fmt(monthTotal)}</p>
                <p className="mt-2 text-[15px] font-semibold tracking-tight">views in 12 months</p>
                <p className="text-[12px] text-[var(--muted)]">{monthLabel(monthly[0].m)} to {monthLabel(monthly[monthly.length - 1].m)}</p>
              </div>
              <p className="text-[13px] text-[var(--muted)] sm:text-right">
                Best month <span className="font-semibold text-[var(--ink)]">{MONTH_LONG[+peak.m.slice(5) - 1]} {peak.m.slice(0, 4)}</span>, {fmt(peak.views)} views
              </p>
            </div>
            <div className="mt-8 flex h-[180px] items-end gap-1.5 sm:gap-3 md:h-[220px]">
              {monthly.map((m, i) => {
                const best = m.m === peak.m;
                return (
                  <div key={m.m} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2">
                    <motion.span className={`block w-full origin-bottom rounded-t-lg sm:rounded-t-xl ${best ? "bg-[var(--accent)]" : "bg-black/[0.09]"}`}
                      style={{ height: `${pct((m.views / monthMax) * 100)}%` }}
                      initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: i * 0.04, ease: EASE }} />
                    <span className={`text-[10px] sm:text-[11px] ${best ? "font-semibold text-[var(--ink)]" : "text-[var(--muted)]"}`}>{MONTH[+m.m.slice(5) - 1].slice(0, 1)}<span className="hidden sm:inline">{MONTH[+m.m.slice(5) - 1].slice(1)}</span></span>
                  </div>
                );
              })}
            </div>
          </Tile>
        </In>
      </div>
    </section>
  );
}

/* ---------- 5. SPONSOR: an editorial rate card, then the media kit line ---------- */
const FORMATS = [
  { t: "Dedicated video", b: "A full tutorial built around your product, from sign-up to first result." },
  { t: "Integrated segment", b: "A 60 to 90 second walkthrough inside a related video." },
  { t: "YouTube Short", b: "A vertical clip for reach, also posted on Instagram." },
  { t: "LinkedIn add-on", b: `A post to ${fmt(stats.linkedinFollowers)}+ LinkedIn followers alongside the video.` },
];

export function Sponsor() {
  const yt = useYT();
  const feature = yt.top[3] ?? yt.top[0];
  return (
    <section id="sponsor" className="sheet relative mx-2 mb-2 overflow-hidden px-4 py-20 md:mx-3 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1180px]">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <In><h2 className="display max-w-[12ch] text-[clamp(2.2rem,min(calc(5*var(--vw)),calc(8*var(--vh))),4.4rem)]">Sponsor a video</h2></In>
            <In delay={0.05}><p className="mt-5 max-w-sm text-[15px] leading-relaxed text-[var(--muted)]">For products engineers use: cloud, AI tools, certifications and developer credits.</p></In>
            {feature && (
              <In delay={0.1} className="mt-10">
                <Lite v={feature} sizes="(min-width: 1024px) 560px, 92vw" />
                <a href={watch(feature.id)} target="_blank" rel="noreferrer" className="group block">
                  <span className="mt-3 flex items-baseline justify-between gap-4">
                    <span className="line-clamp-1 text-[13px] font-medium">{feature.title}</span>
                    <span className="shrink-0 text-[13px] tabular-nums text-[var(--muted)]">{fmt(feature.views)} views</span>
                  </span>
                </a>
              </In>
            )}
          </div>

          <ol className="self-end">
            {FORMATS.map((f, i) => (
              <In key={f.t} delay={i * 0.05}>
                <li className="grid grid-cols-[36px_1fr] gap-x-4 border-t border-black/[0.08] py-6 sm:grid-cols-[44px_1fr_auto] sm:items-baseline">
                  <span className="text-[13px] tabular-nums text-[var(--muted)]">0{i + 1}</span>
                  <span>
                    <span className="block text-[clamp(1.3rem,min(calc(2.2*var(--vw)),calc(3.52*var(--vh))),1.7rem)] font-semibold tracking-tight">{f.t}</span>
                    <span className="mt-1.5 block max-w-md text-[14px] leading-relaxed text-[var(--muted)]">{f.b}</span>
                  </span>
                  <span className="col-start-2 mt-3 text-[12px] text-[var(--muted)] sm:col-start-auto sm:mt-0">Rates on request</span>
                </li>
              </In>
            ))}
          </ol>
        </div>

        {/* media kit line */}
        <In className="mt-20 md:mt-28">
          <div className="border-t border-black/[0.08] pt-10 md:pt-14">
            <p className="max-w-xl text-[15px] leading-relaxed text-[var(--muted)]">Put your product in front of engineers preparing for cloud and AI exams. Write to me for rates, formats and the latest channel numbers.</p>
            <a href={sponsor} className="group mt-3 inline-flex max-w-full items-baseline gap-4">
              <span className="display break-words text-[clamp(1.3rem,min(calc(5.4*var(--vw)),calc(8.64*var(--vh))),4.8rem)] underline decoration-black/15 decoration-2 underline-offset-[0.18em] transition-colors group-hover:decoration-[var(--accent)]">contact@yatharthchauhan.me</span>
            </a>
            <div className="mt-8 flex flex-wrap gap-2">
              <a href="#contact-youtube" className="rounded-full bg-[var(--ink)] px-5 py-3 text-[13px] font-medium text-white transition-transform hover:scale-[1.03]">Get the media kit</a>
              <a href={sub} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#ff0033] px-5 py-3 text-[13px] font-semibold text-white transition-[transform,background-color] hover:scale-[1.03] hover:bg-[#e6002e]">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" /></svg> Subscribe
              </a>
            </div>
          </div>
        </In>
      </div>
    </section>
  );
}

/* ---------- SIGNATURE: the page is a video. A fixed player scrubber with chapters
   tracks scroll; click a chapter or drag the bar to scrub through the page. ---------- */
const CHAPTERS = [
  { id: "channel", t: "Channel" },
  { id: "numbers", t: "Numbers" },
  { id: "most-watched", t: "Most watched" },
  { id: "audience", t: "Audience" },
  { id: "sponsor", t: "Sponsor" },
];

export function Scrubber() {
  const { scrollY, scrollYProgress } = useScroll();
  const bar = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const playingRef = useRef(false);
  const idle = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [starts, setStarts] = useState<number[]>(CHAPTERS.map((_, i) => i / CHAPTERS.length));
  const [cur, setCur] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [drag, setDrag] = useState(false);
  const opacity = useTransform(scrollYProgress, [0, 0.04, 0.95, 0.99], [0, 1, 1, 0]);
  const y = useTransform(opacity, [0, 1], [24, 0]);

  useEffect(() => {
    const measure = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      setStarts(CHAPTERS.map((c, i) => {
        const el = document.getElementById(c.id);
        if (!el || i === 0) return 0;
        const top = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.3;
        return Math.round(Math.min(1, Math.max(0, top / max)) * 10000) / 10000;
      }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    return () => ro.disconnect();
  }, []);

  /* Scrolling = playing. Toggle state only when it flips, never per frame. */
  useMotionValueEvent(scrollY, "change", () => {
    if (!playingRef.current) { playingRef.current = true; setPlaying(true); }
    if (idle.current) clearTimeout(idle.current);
    idle.current = setTimeout(() => { playingRef.current = false; setPlaying(false); }, 260);
  });
  useEffect(() => () => { if (idle.current) clearTimeout(idle.current); }, []);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    let i = 0;
    starts.forEach((s, k) => { if (v >= s) i = k; });
    setCur(i);
  });

  const seek = (clientX: number) => {
    const r = bar.current?.getBoundingClientRect();
    if (!r) return;
    const p = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    window.scrollTo({ top: p * (document.documentElement.scrollHeight - window.innerHeight) });
  };
  const jump = (i: number) => document.getElementById(CHAPTERS[i].id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <motion.div style={{ opacity, y }} className="pointer-events-none fixed inset-x-0 bottom-5 z-40 hidden justify-center px-4 md:flex">
      <div className="pointer-events-auto flex h-11 w-full max-w-[460px] items-center gap-3 rounded-full bg-[#0b0b0b] pl-2 pr-1.5 text-white shadow-[0_18px_40px_-18px_rgba(0,0,0,0.5)]">
        <div className="flex items-center">
          <button onClick={() => jump(Math.max(0, cur - 1))} aria-label="Previous chapter" className="grid h-7 w-7 place-items-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white">
            <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden><path d="M8 2 4 6l4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button onClick={() => jump(Math.min(CHAPTERS.length - 1, cur + 1))} aria-label={playing ? "Playing" : "Play next chapter"}
            className="relative grid h-7 w-7 place-items-center rounded-full text-white transition-colors hover:bg-white/10">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.svg key={playing ? "pause" : "play"} viewBox="0 0 12 12" className="h-3 w-3" aria-hidden
                initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} transition={{ duration: 0.18 }}>
                {playing ? <path d="M3 2h2v8H3zM7 2h2v8H7z" fill="currentColor" /> : <path d="M3.5 1.8v8.4a.5.5 0 0 0 .76.43l6.7-4.2a.5.5 0 0 0 0-.86l-6.7-4.2a.5.5 0 0 0-.76.43Z" fill="currentColor" />}
              </motion.svg>
            </AnimatePresence>
          </button>
          <button onClick={() => jump(Math.min(CHAPTERS.length - 1, cur + 1))} aria-label="Next chapter" className="grid h-7 w-7 place-items-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white">
            <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden><path d="m4 2 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>

        <span className="w-[88px] shrink-0 truncate text-[12px] font-medium">{CHAPTERS[cur].t}</span>

        {/* track: one thin line, a tick at each chapter */}
        <div ref={bar} role="slider" aria-label="Scrub through the page" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(starts[cur] * 100)} aria-valuetext={CHAPTERS[cur].t} tabIndex={0}
          onKeyDown={(e) => { if (e.key === "ArrowRight") jump(Math.min(CHAPTERS.length - 1, cur + 1)); if (e.key === "ArrowLeft") jump(Math.max(0, cur - 1)); }}
          onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture?.(e.pointerId); setDrag(true); seek(e.clientX); }}
          onPointerMove={(e) => { if (drag) seek(e.clientX); }}
          onPointerUp={() => setDrag(false)}
          onPointerLeave={() => setHover(null)}
          className="relative h-7 flex-1 cursor-pointer touch-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white/30">
          <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/30" />
          <motion.span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 origin-left rounded-full bg-white" style={{ scaleX: scrollYProgress }} />
          {CHAPTERS.map((c, i) => {
            const a = starts[i];
            const b = i + 1 < starts.length ? starts[i + 1] : 1;
            return (
              <span key={c.id} onPointerEnter={() => setHover(i)} className="absolute inset-y-0" style={{ left: `${pct(a * 100)}%`, width: `${pct((b - a) * 100)}%` }}>
                <span className={`absolute left-0 top-1/2 h-2 w-[2px] -translate-y-1/2 rounded-full ${i <= cur ? "bg-white" : "bg-white/30"}`} />
                {hover === i && (
                  <span className="pointer-events-none absolute -top-8 left-0 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-black">{c.t}</span>
                )}
              </span>
            );
          })}
        </div>

        <span className="shrink-0 text-[11px] tabular-nums text-white/50">{cur + 1}/{CHAPTERS.length}</span>
        <a href={sub} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#ff0033] px-3 py-1.5 text-[12px] font-semibold text-white transition-transform hover:scale-[1.03]">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" /></svg> Subscribe
        </a>
      </div>
    </motion.div>
  );
}
