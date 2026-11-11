"use client";

/*
  /personal-brand sections. Creator feel: the page reads like a social profile.
  Every number comes from the LinkedIn audit (2026-10-17) or src/lib/site.ts.
*/

import Image from "next/image";
import { AnimatePresence, motion, useInView, useMotionValueEvent, useTransform } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { EASE, useScrollProgress } from "../motion";
import { Mark } from "../Logo";
import { Button, In, Num } from "../sections";
import { site, stats } from "@/lib/site";
import { BRAND_FAQ as FAQ } from "@/lib/faq";
import { monthly as ytMonthly, videos as ytVideos } from "@/lib/youtube";
import { useYT } from "@/components/YTProvider";

/* three.js loads only on the client, in its own chunk */

const fmt = (n: number) => n.toLocaleString("en-US");
const pct = (a: number, b: number) => `${Math.round((a / b) * 10000) / 100}%`;

/* hand-drawn LinkedIn style mark (simple-icons has no LinkedIn) */
export function In2({ size = 16, mono = false }: { size?: number; mono?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-label="LinkedIn" role="img">
      <rect width="24" height="24" rx="5" fill={mono ? "currentColor" : "#0a66c2"} />
      <path d="M6.5 9.5v8M6.5 6.2v.1M10.5 17.5v-8M10.5 13c0-2 1.2-3.6 3.2-3.6 1.9 0 2.8 1.3 2.8 3.4v4.7" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/* count up in en-US format so it matches LinkedIn */
function Count({ to, decimals = 0, suffix = "" }: { to: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  useEffect(() => {
    if (!seen || !ref.current) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1500);
      const v = to * (1 - Math.pow(1 - p, 4));
      if (ref.current) ref.current.textContent = v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to, decimals, suffix]);
  /* real number in the HTML (copy, search, no JS); it only counts up once on screen */
  return <span ref={ref} className="tabular-nums">{to.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix}</span>;
}

function Heading({ children, center = false }: { children: ReactNode; center?: boolean }) {
  return (
    <In><h2 className={`display max-w-2xl text-[clamp(2rem,min(calc(4*var(--vw)),calc(6.4*var(--vh))),3.4rem)] ${center ? "mx-auto text-center" : ""}`}>{children}</h2></In>
  );
}

/* ---------------- HERO: his LinkedIn profile as a visitor sees it ----------------
   Copied from linkedin.com/in/yatharth-chauhan (Nov 2026): banner, photo, headline,
   26,402 followers, 500+ connections. Activity shows his top post with the numbers from
   his post analytics (Oct 2026). Employer names stay off on purpose; Yatri Cloud only. */
const LI_BLUE = "#0a66c2";
const HEADLINE = "Founder @Yatri Cloud (50K+ Users, 5M+ Reach) | AWS Community Builder | Technical Trainer | 4x Claude Certified | 27x Azure | 50+ Cloud Certified | Helping to Build Personal Brand | Built Scalable AI Systems";

function ProfileCard() {
  return (
    <div className="relative mx-auto w-full max-w-[440px]">
      <motion.div initial={{ opacity: 0, y: 40, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 1.1, ease: EASE, delay: 0.2 }}
        className="relative overflow-hidden rounded-[22px] bg-[#f4f2ee] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.08]">
        {/* LinkedIn top bar */}
        <div className="flex h-11 items-center gap-2.5 border-b border-black/[0.08] bg-white px-3.5">
          <In2 size={22} />
          <span className="flex h-7 flex-1 items-center rounded-full bg-[#edf3f8] px-3 text-[11px] text-black/45">Search</span>
          <span className="relative h-6 w-6 overflow-hidden rounded-full"><Image src="/img/yatharth.png" alt="" fill sizes="24px" className="object-cover" /></span>
        </div>

        <div className="space-y-2 p-2.5">
          {/* profile */}
          <div className="relative overflow-hidden rounded-xl bg-white ring-1 ring-black/[0.08]">
            <div className="relative h-[92px] bg-[#1b1b1b]">
              <Image src="/img/banner-passion.png" alt="" fill sizes="440px" className="object-cover object-[70%_50%]" />
            </div>
            <div className="absolute left-4 top-[34px] h-[100px] w-[100px] overflow-hidden rounded-full bg-[#1f5fbf] ring-4 ring-white">
              <Image src="/img/yatharth.png" alt="Yatharth Chauhan" fill priority sizes="100px" className="object-cover" />
            </div>
            <div className="px-4 pb-4 pt-[58px]">
              <p className="flex items-baseline gap-2">
                <span className="text-[19px] font-semibold leading-tight tracking-tight">Yatharth Chauhan</span>
                <span className="text-[11px] text-black/55">He/Him</span>
              </p>
              <p className="mt-1 text-[12.5px] leading-[1.4] text-black/85">{HEADLINE}</p>
              <p className="mt-2 flex items-center gap-1.5 text-[11.5px] text-black/55">
                <span className="relative h-4 w-4 overflow-hidden rounded-[3px] ring-1 ring-black/10"><Image src="/img/logo-yatricloud.png" alt="" fill sizes="16px" className="object-contain" /></span>
                <span className="font-medium text-black/80">Yatri Cloud</span>
                <span>· Bengaluru, Karnataka, India</span>
              </p>
              <p className="mt-1.5 text-[12px] font-semibold" style={{ color: LI_BLUE }}>
                <Count to={26402} /> followers · 500+ connections
              </p>
              <div className="mt-3.5 flex gap-2">
                <a href={site.links.linkedin} target="_blank" rel="noreferrer" className="rounded-full px-4 py-1.5 text-[12.5px] font-semibold text-white transition-[filter] hover:brightness-90" style={{ background: LI_BLUE }}>Follow</a>
                <a href={site.links.linkedin} target="_blank" rel="noreferrer" className="rounded-full px-4 py-1.5 text-[12.5px] font-semibold ring-1 transition-colors hover:bg-[#0a66c2]/[0.06]" style={{ color: LI_BLUE, boxShadow: `inset 0 0 0 1px ${LI_BLUE}` }}>Message</a>
                <span className="rounded-full px-4 py-1.5 text-[12.5px] font-semibold text-black/60 ring-1 ring-black/40">More</span>
              </div>
            </div>
          </div>

          {/* activity: his top post */}
          <div className="rounded-xl bg-white p-4 ring-1 ring-black/[0.08]">
            <div className="flex items-baseline justify-between">
              <p className="text-[15px] font-semibold tracking-tight">Activity</p>
              <p className="text-[11px] font-semibold" style={{ color: LI_BLUE }}>26,402 followers</p>
            </div>
            <div className="mt-3 flex gap-2.5">
              <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full"><Image src="/img/yatharth.png" alt="" fill sizes="36px" className="object-cover" /></span>
              <div className="min-w-0">
                <p className="text-[11px] text-black/55">Yatharth Chauhan posted this</p>
                <p className="mt-0.5 text-[12.5px] font-medium leading-snug">Again I received a FREE Microsoft Certification Voucher. Here I explained how...</p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between gap-3 border-t border-black/[0.06] pt-2.5 text-[11px] text-black/55">
              <span>1,149 reactions · 146 comments · 137 reposts</span>
              <span className="shrink-0 whitespace-nowrap font-semibold text-black/80"><Count to={164118} /> impressions</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function BrandHero() {
  return (
    <section className="sheet relative mx-2 mt-2 overflow-hidden md:mx-3">
      <div aria-hidden className="absolute -right-40 top-20 h-[640px] w-[640px] rounded-full bg-[radial-gradient(closest-side,rgba(224,66,143,0.16),transparent)]" />
      <div className="relative mx-auto grid max-w-[1240px] items-center gap-16 px-5 pb-20 pt-32 md:min-h-[calc(100*var(--svh))] md:grid-cols-[1.1fr_1fr] md:px-12 md:pt-28">
        <div>
          <h1 className="display text-[clamp(2.9rem,min(calc(6.6*var(--vw)),calc(10.56*var(--vh))),6rem)] leading-[0.95]">
            {["Post what", "you know.", <span key="c" className="text-[var(--accent)]">Get found.</span>].map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.05em]">
                <motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.15 + i * 0.1 }}>{line}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-6 max-w-sm text-[15px] leading-relaxed text-[var(--muted)]">
            I grew my LinkedIn to 2.13M impressions in a year. Book a free call and I&apos;ll show you how to do the same, or run it for you.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }} className="mt-8 flex flex-wrap items-center gap-5">
            <Button href={site.links.brandCall}><span className="inline-flex items-center gap-2"><In2 size={15} />Book a free call</span></Button>
            <div className="flex items-center gap-2">
              {[<Mark key="yt" name="youtube" size={18} />, <Mark key="ig" name="instagram" size={18} />, <Mark key="x" name="x" size={16} />].map((m, i) => (
                <span key={i} className="bubble grid h-10 w-10 place-items-center">{m}</span>
              ))}
            </div>
          </motion.div>
        </div>
        <div className="px-6 md:px-10">
          <ProfileCard />
        </div>
      </div>
    </section>
  );
}

/* ---------------- ANALYTICS BENTO ---------------- */
const ENGAGE = [
  { l: "Link visits", v: 56202 },
  { l: "Reactions", v: 21532 },
  { l: "Saves", v: 16751 },
  { l: "Sends", v: 5108 },
  { l: "Comments", v: 4253 },
];
const AUDIENCE = [
  { l: "Entry level", v: 37 },
  { l: "IT services", v: 34 },
  { l: "At 10,001+ companies", v: 22 },
  { l: "Software engineers", v: 13 },
  { l: "In Bengaluru", v: 10 },
];

/* Cumulative LinkedIn impressions, Oct 2025 to Oct 2026, traced from his content
   performance chart (x 0 to 1 across the year, y in millions). Shape only. */
const CURVE: [number, number][] = [
  [0, 0.01], [0.1, 0.04], [0.11, 0.07], [0.13, 0.17], [0.16, 0.22], [0.21, 0.27], [0.26, 0.32], [0.31, 0.35], [0.33, 0.37],
  [0.41, 0.39], [0.43, 0.42], [0.47, 0.48], [0.51, 0.52], [0.58, 0.53], [0.59, 0.66], [0.62, 0.69], [0.65, 0.82], [0.67, 0.96],
  [0.69, 1.08], [0.71, 1.3], [0.73, 1.45], [0.76, 1.62], [0.79, 1.7], [0.82, 1.73], [0.83, 1.82], [0.88, 1.85], [0.89, 1.96],
  [0.94, 1.99], [1, 2.03],
];
const curvePath = (w: number, h: number, max = 2.2) =>
  CURVE.map(([x, y], i) => `${i ? "L" : "M"}${(x * w).toFixed(1)} ${(h - (y / max) * h).toFixed(1)}`).join(" ");

function Tile({ children, className = "", tone = "white" }: { children: ReactNode; className?: string; tone?: "white" | "accent" }) {
  const t = tone === "accent" ? "bg-[var(--accent)] text-white" : "bg-white ring-1 ring-black/[0.05]";
  return (
    <In className={className}>
      <div className={`relative h-full overflow-hidden rounded-[24px] p-6 ${t}`}>{children}</div>
    </In>
  );
}

function Ring({ value, on }: { value: number; on: boolean }) {
  const r = 52;
  return (
    <svg viewBox="0 0 120 120" className="h-28 w-28 -rotate-90" aria-hidden>
      <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="12" />
      <motion.circle cx="60" cy="60" r={r} fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: on ? value / 100 : 0 }} transition={{ duration: 1.6, ease: EASE }} />
    </svg>
  );
}

export function Analytics() {
  const max = ENGAGE[0].v;
  /* one in-view trigger per block: tiny bars each with their own observer could miss */
  const ref = useRef<HTMLDivElement>(null);
  const on = useInView(ref, { once: true, amount: 0.25 });
  const W = 600, H = 150;
  return (
    <section className="mx-auto max-w-[1200px] px-4 py-28">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <Heading>My last 365 days</Heading>
        <p className="text-[13px] text-[var(--muted)]">From my LinkedIn analytics, 17 Oct 2026</p>
      </div>
      <div ref={ref} className="grid gap-2 md:grid-cols-4">
        <Tile tone="accent" className="md:col-span-2 md:row-span-2">
          <div className="flex h-full flex-col gap-6">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-[14px] font-medium opacity-80">Impressions</p>
                <p className="display mt-3 text-[clamp(3.6rem,min(calc(7*var(--vw)),calc(11.2*var(--vh))),6.4rem)] leading-none"><Count to={stats.linkedinImpressions} decimals={2} suffix="M" /></p>
              </div>
              <div className="relative grid shrink-0 place-items-center">
                <Ring value={70} on={on} />
                <p className="absolute text-[20px] font-semibold">70%</p>
              </div>
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="mt-auto h-[clamp(90px,calc(14*var(--vh)),150px)] w-full overflow-visible" aria-hidden>
              <motion.path d={`${curvePath(W, H)} L${W} ${H} L0 ${H} Z`} fill="rgba(255,255,255,0.14)"
                initial={{ opacity: 0 }} animate={{ opacity: on ? 1 : 0 }} transition={{ duration: 1, delay: 1.1 }} />
              <motion.path d={curvePath(W, H)} fill="none" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0 }} animate={{ pathLength: on ? 1 : 0 }} transition={{ duration: 1.8, ease: EASE, delay: 0.2 }} />
            </svg>
            <div className="flex items-end justify-between gap-4 text-[13px]">
              <p className="max-w-[260px] opacity-85">70% came from people who did not follow me yet.</p>
              <p className="shrink-0 opacity-70">Oct 2025 to Oct 2026</p>
            </div>
          </div>
        </Tile>
        <Tile>
          <p className="text-[14px] font-medium text-[var(--muted)]">Followers</p>
          <p className="display mt-8 text-[44px] leading-none"><Count to={26080} /></p>
          <p className="mt-2 text-[13px] font-medium text-[var(--accent)]">+143% in a year</p>
        </Tile>
        <Tile>
          <p className="text-[14px] font-medium text-[var(--muted)]">Members reached</p>
          <p className="display mt-8 text-[44px] leading-none"><Count to={562764} /></p>
          <p className="mt-2 text-[13px] text-[var(--muted)]">Unique people</p>
        </Tile>
        <Tile className="md:col-span-2">
          <p className="mb-5 text-[14px] font-medium text-[var(--muted)]">What people did</p>
          <ul className="space-y-3">
            {ENGAGE.map((e, i) => (
              <li key={e.l} className="grid grid-cols-[96px_1fr_64px] items-center gap-3 text-[13px]">
                <span>{e.l}</span>
                <span className="h-2 overflow-hidden rounded-full bg-[var(--soft)]">
                  <motion.span className="block h-full origin-left rounded-full bg-[var(--accent)]" style={{ width: pct(e.v, max), opacity: 1 - i * 0.15 }}
                    initial={{ scaleX: 0 }} animate={{ scaleX: on ? 1 : 0 }} transition={{ duration: 1, ease: EASE, delay: 0.3 + i * 0.08 }} />
                </span>
                <span className="text-right font-medium tabular-nums">{fmt(e.v)}</span>
              </li>
            ))}
          </ul>
        </Tile>
        <Tile className="md:col-span-4">
          <div className="grid gap-6 md:grid-cols-[170px_1fr] md:items-center">
            <div>
              <p className="text-[16px] font-semibold tracking-tight">Who reads my posts</p>
              <p className="mt-1 text-[13px] text-[var(--muted)]">Share of my audience</p>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 md:grid-cols-5">
              {AUDIENCE.map((a, i) => (
                <div key={a.l}>
                  <p className="display text-[40px] leading-none"><Count to={a.v} suffix="%" /></p>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--soft)]">
                    <motion.div className="h-full origin-left rounded-full bg-[var(--accent)]" style={{ width: `${a.v * 2}%` }}
                      initial={{ scaleX: 0 }} animate={{ scaleX: on ? 1 : 0 }} transition={{ duration: 1, delay: 0.5 + i * 0.06, ease: EASE }} />
                  </div>
                  <p className="mt-2 text-[13px] text-[var(--muted)]">{a.l}</p>
                </div>
              ))}
            </div>
          </div>
        </Tile>
      </div>
    </section>
  );
}

/* ---------------- FEED + WINNERS VS LOSERS ---------------- */
const TOP = [
  { reach: 164118, hook: "Again I received a FREE Microsoft Certification Voucher. Here I explained how...", mark: "microsoft", proof: "Certification voucher" },
  { reach: 103928, hook: "100% FREE Redis certifications are now available.", mark: "redis", proof: "Free certification" },
  { reach: 94692, hook: "I am eligible to get FREE Microsoft Exam Vouchers through AI Skills Fest 2026", mark: "microsoft", proof: "AI Skills Fest 2026" },
  { reach: 59569, hook: "I just received a 100% Microsoft Certification Exam Discount Voucher", mark: "microsoft", proof: "100% discount voucher" },
];
const LOW = [
  { l: "ChatGPT Plus offer", v: 4721 },
  { l: "Gemma competition", v: 2552 },
  { l: "Anthropic startup credits", v: 2480 },
  { l: "Cloudflare startup credits", v: 1734 },
];

function FeedPost({ p }: { p: (typeof TOP)[number] }) {
  return (
    <div className="flex h-[244px] flex-col rounded-2xl bg-white p-4 ring-1 ring-black/[0.06]">
      <div className="flex items-center gap-2.5">
        <span className="relative h-9 w-9 overflow-hidden rounded-full"><Image src="/img/yatharth-founder.webp" alt="" fill sizes="36px" className="object-cover" /></span>
        <div className="min-w-0 flex-1">
          <p className="text-[12px] font-semibold leading-tight">Yatharth Chauhan</p>
          <p className="truncate text-[10px] text-[var(--muted)]">Founder, Yatri Cloud</p>
        </div>
        <In2 size={14} />
      </div>
      <p className="mt-3 line-clamp-3 text-[13px] font-medium leading-snug">{p.hook}</p>
      <div className="mt-3 flex items-center gap-3 rounded-xl bg-[#fdf0f6] p-3">
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-white"><Mark name={p.mark} size={20} /></span>
        <div className="flex-1 space-y-1.5">
          <p className="text-[11px] font-semibold">{p.proof}</p>
          <span className="block h-1.5 w-3/4 rounded-full bg-black/10" />
        </div>
      </div>
      <div className="mt-auto flex items-center justify-between border-t border-black/[0.06] pt-2.5 text-[11px]">
        <span className="text-[var(--muted)]">Like · Comment · Repost</span>
        <span className="font-semibold text-[var(--accent)]">{fmt(p.reach)}</span>
      </div>
    </div>
  );
}

/* Signature: scroll the page and you scroll the phone. Each post takes over the right side. */
/* iPhone 14 Pro mockup from devices.css (MIT, pure CSS, src/app/iphone.css), scaled down.
   The screen content flips in 3D on every scroll step. */
function PhoneMock({ active }: { active: number }) {
  const post = TOP[active];
  return (
    <div className="relative mx-auto h-[540px] w-[266px] md:h-[620px] md:w-[306px]">
      <div className="absolute left-0 top-0 origin-top-left scale-[0.62] md:scale-[0.714]">
        <div className="device device-iphone-14-pro device-silver">
          <div className="device-frame">
            <div className="device-screen relative overflow-hidden [perspective:1400px]" style={{ background: "#f3f2ef" }}>
              <div className="flex items-center justify-between px-10 pt-5 text-[17px] font-semibold">
                <span>9:41</span>
                <span className="h-[13px] w-[27px] rounded-[4px] border-2 border-black/60 p-[2px]"><span className="block h-full w-3/4 rounded-[1px] bg-black" /></span>
              </div>
              <div className="mx-4 mt-8 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_1px_0_rgba(0,0,0,0.05)]">
                <In2 size={26} /><span className="h-7 flex-1 rounded-lg bg-[#eef3f8]" />
                <span className="relative h-9 w-9 overflow-hidden rounded-full"><Image src="/img/yatharth.png" alt="" fill sizes="36px" className="object-cover" /></span>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={active} className="mx-4 mt-4 origin-top [backface-visibility:hidden] [zoom:1.4]"
                  initial={{ rotateX: -75, opacity: 0, y: 30 }} animate={{ rotateX: 0, opacity: 1, y: 0 }} exit={{ rotateX: 75, opacity: 0, y: -30 }}
                  transition={{ duration: 0.45, ease: EASE }}>
                  {post ? <FeedPost p={post} /> : <LowPosts />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div className="device-stripe" />
          <div className="device-header" />
          <div className="device-sensors" />
          <div className="device-btns" />
          <div className="device-power" />
          <div className="device-home" />
        </div>
      </div>
    </div>
  );
}

function LowPosts() {
  return (
    <div className="rounded-2xl bg-white p-4 ring-1 ring-black/[0.06]">
      <p className="text-[12px] font-semibold">News and deal posts</p>
      {LOW.map((l) => (
        <p key={l.l} className="mt-2 flex justify-between text-[11px]"><span className="truncate text-[var(--muted)]">{l.l}</span><span className="tabular-nums">{fmt(l.v)}</span></p>
      ))}
    </div>
  );
}

export function Feed() {
  const ref = useRef<HTMLElement>(null);
  const scrollYProgress = useScrollProgress(ref, ["start start", "end end"]);
  const [active, setActive] = useState(0);
  const steps = TOP.length + 1;
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(steps - 1, Math.max(0, Math.floor(v * steps * 0.999)))));
  const max = TOP[0].reach;
  const post = TOP[active];
  return (
    <section ref={ref} className="relative mx-2 h-[calc(480*var(--vh))] md:mx-3">
      <div className="sheet sticky top-2 flex h-[calc(calc(100*var(--svh))-16px)] items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-[1200px] items-center gap-6 px-5 md:grid-cols-[380px_1fr] md:gap-16 md:px-12">
          {/* iPhone mockup (devices.css, MIT): the screen flips to the next post on every scroll step */}
          <PhoneMock active={active} />

          {/* story */}
          <div className="relative min-h-[260px] md:min-h-[440px]">
            <h2 className="display max-w-lg text-[clamp(1.6rem,min(calc(3.2*var(--vw)),calc(5.12*var(--vh))),2.8rem)]">My best posts all had one topic.</h2>
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.45, ease: EASE }} className="mt-6 md:mt-12">
                {post ? (
                  <>
                    <p className="display text-[clamp(3.4rem,min(calc(9*var(--vw)),calc(14.4*var(--vh))),8.5rem)] text-[var(--accent)] tabular-nums">{fmt(post.reach)}</p>
                    <p className="mt-1 text-[13px] text-[var(--muted)]">impressions</p>
                    <p className="mt-4 max-w-md text-[15px] font-medium leading-snug md:mt-6 md:text-[18px]">&ldquo;{post.hook}&rdquo;</p>
                    <div className="mt-5 flex items-center gap-3">
                      <span className="h-2 w-40 overflow-hidden rounded-full bg-[var(--soft)] md:w-64">
                        <motion.span className="block h-full origin-left rounded-full bg-[var(--accent)]" style={{ width: pct(post.reach, max) }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, ease: EASE }} />
                      </span>
                      <span className="text-[11px] text-[var(--muted)]">{active === 0 ? "my best post" : `${pct(post.reach, max)} of my best`}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="display text-[clamp(3.4rem,min(calc(9*var(--vw)),calc(14.4*var(--vh))),8.5rem)] text-black/20 tabular-nums">&lt;5K</p>
                    <p className="mt-1 text-[13px] text-[var(--muted)]">impressions each</p>
                    <p className="mt-4 max-w-md text-[15px] font-medium leading-snug md:mt-6 md:text-[18px]">News and startup deal posts. Same account, a tiny slice of the reach.</p>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
            <div className="mt-8 flex gap-1.5">
              {Array.from({ length: steps }).map((_, i) => (
                <span key={i} className={`h-1 rounded-full transition-all duration-500 ${i === active ? "w-8 bg-[var(--accent)]" : "w-3 bg-black/15"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- POST ANATOMY ----------------
   The 59,569-impression post, split into its four parts. Pick a part (or let it cycle)
   and only that part of the post stays lit. LinkedIn blue, one accent. */
const LI = "#0a66c2";
const PARTS = [
  { t: "Hook", b: "First person. One clear win in the first line." },
  { t: "Steps", b: "Short numbered lines anyone can follow." },
  { t: "Proof", b: "A screenshot, so people trust it." },
  { t: "Ask", b: "One keyword in the comments. Reply to all of them." },
];

export function Anatomy() {
  /* Desktop: the section pins and scroll walks through the four parts (last 15% of the
     scroll holds on Ask before the page moves on). Phones: parts cycle on a timer. */
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(0);
  const [paused, setPaused] = useState(false);
  const p = useScrollProgress(ref, ["start start", "end end"]);
  const n = PARTS.length;
  const local = useTransform(p, (v) => { const x = Math.min(0.9999, v / 0.85) * n; return x - Math.floor(x); });
  const pinned = () => window.matchMedia("(min-width: 1024px)").matches;
  useMotionValueEvent(p, "change", (v) => { if (pinned()) setOn(Math.min(n - 1, Math.floor(Math.min(0.9999, v / 0.85) * n))); });
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => { if (!pinned()) setOn((v) => (v + 1) % n); }, 2800);
    return () => clearInterval(id);
  }, [paused, n]);
  const part = (i: number, children: ReactNode, cls = "") => (
    <motion.div animate={{ opacity: on === i ? 1 : 0.28 }} transition={{ duration: 0.35 }}
      className={`relative rounded-xl transition-shadow duration-300 ${on === i ? "shadow-[0_0_0_2px_#0a66c2]" : ""} ${cls}`}>{children}</motion.div>
  );
  return (
    <section ref={ref} className="relative lg:h-[calc(300*var(--svh))]">
     <div className="lg:sticky lg:top-0 lg:flex lg:h-[calc(100*var(--svh))] lg:items-center">
     <div className="mx-auto w-full max-w-[1100px] px-4 py-28 md:px-6 lg:py-0">
      <In><h2 className="display mb-14 text-[clamp(2.2rem,min(calc(4*var(--vw)),calc(6.4*var(--vh))),3.6rem)]">Anatomy of a <Num>59K+</Num> post</h2></In>
      <div className="grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
        <ol className="border-t border-black/[0.08]">
          {PARTS.map((pt, i) => (
            <li key={pt.t} className="relative border-b border-black/[0.08]">
              <button onClick={() => setOn(i)} className="flex w-full items-baseline gap-5 py-5 text-left">
                <span className="w-6 text-[12px] tabular-nums transition-colors" style={{ color: on === i ? LI : "rgba(0,0,0,0.3)" }}>0{i + 1}</span>
                <span className="flex-1">
                  <span className={`block text-[22px] font-medium tracking-tight transition-colors ${on === i ? "text-[#0b0b0b]" : "text-black/30"}`}>{pt.t}</span>
                  <motion.span initial={false} animate={{ height: on === i ? "auto" : 0, opacity: on === i ? 1 : 0 }} transition={{ duration: 0.3, ease: EASE }}
                    className="block overflow-hidden text-[14px] text-[var(--muted)]"><span className="block pt-1">{pt.b}</span></motion.span>
                </span>
              </button>
              {on === i && <motion.span aria-hidden className="absolute inset-x-0 -bottom-px hidden h-[2px] origin-left lg:block" style={{ background: LI, scaleX: local }} />}
            </li>
          ))}
        </ol>

        <In delay={0.1}>
          <div className="mx-auto max-w-[440px] rounded-[24px] bg-white p-5 shadow-[0_40px_80px_-50px_rgba(0,0,0,0.4)] ring-1 ring-black/[0.06]">
            <div className="flex items-center gap-3">
              <span className="relative h-10 w-10 overflow-hidden rounded-full"><Image src="/img/yatharth.png" alt="" fill sizes="40px" className="object-cover" /></span>
              <span className="flex-1">
                <span className="block text-[14px] font-semibold leading-tight">Yatharth Chauhan</span>
                <span className="block text-[11px] text-[var(--muted)]">Founder, Yatri Cloud · 20h</span>
              </span>
              <In2 size={16} />
            </div>
            <div className="mt-4 space-y-2.5">
              {part(0, <p className="px-3 py-2.5 text-[15px] font-medium leading-snug">I just received a 100% Microsoft Certification Exam Discount Voucher</p>)}
              {part(1, <div className="space-y-2.5 px-3 py-3">{["78%", "90%", "64%"].map((w, k) => (
                <div key={k} className="flex items-center gap-2"><span className="w-3 text-[11px] text-black/40">{k + 1}.</span><span className="h-2 rounded-full bg-black/[0.08]" style={{ width: w }} /></div>
              ))}</div>)}
              {part(2, <div className="m-0 rounded-xl bg-[var(--soft)] p-4">
                <p className="flex items-center gap-2 text-[11px] font-semibold"><Mark name="microsoft" size={12} /> Microsoft Learn</p>
                <p className="mt-2 text-[11px] text-[var(--muted)]">Exam discount voucher</p>
                <p className="text-[34px] font-semibold leading-none tracking-tight" style={{ color: LI }}>100% off</p>
              </div>)}
              {part(3, <p className="px-3 py-2.5 text-[13px]">Comment <span className="font-semibold" style={{ color: LI }}>#freevoucher</span> and I&apos;ll send you the guide.</p>)}
            </div>
            <div className="mt-4 flex justify-between border-t border-black/[0.06] pt-3 text-[12px] text-[var(--muted)]">
              <span><span className="font-semibold text-[#0b0b0b]">59,569</span> impressions</span>
              <span>68 comments in 20 hours</span>
            </div>
          </div>
        </In>
      </div>
     </div>
     </div>
    </section>
  );
}

/* ---------------- THE ORIGINALS: the untouched LinkedIn screenshots ---------------- */
type CardId = "chart" | "post" | "who";
const ORIGINAL: Record<CardId, { src: string; w: number; h: number; alt: string }> = {
  chart: { src: "/img/brand/li-impressions.png", w: 1074, h: 944, alt: "LinkedIn screenshot: 2,034,341 impressions, up 218% on the prior 365 days" },
  post: { src: "/img/brand/li-post.png", w: 1100, h: 288, alt: "LinkedIn screenshot: 1,149 reactions, 146 comments, 137 reposts, 163,912 impressions" },
  who: { src: "/img/brand/li-discovery.png", w: 1084, h: 498, alt: "LinkedIn screenshot: 89% of impressions from outside my network, 84,311 members reached" },
};

export function Originals() {
  const shot = (id: CardId, caption: string, cls = "") => {
    const o = ORIGINAL[id];
    return (
      <a href={o.src} target="_blank" rel="noreferrer" className={`group block ${cls}`}>
        <div className="overflow-hidden rounded-[20px] bg-white p-3 ring-1 ring-black/[0.06] transition-shadow duration-500 group-hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.3)] md:p-4">
          <Image src={o.src} alt={o.alt} width={o.w} height={o.h} sizes="(min-width: 768px) 50vw, 92vw" className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]" />
        </div>
        <p className="mt-3 text-[13px] text-[var(--muted)]">{caption}</p>
      </a>
    );
  };
  return (
    <section className="mx-auto max-w-[1200px] px-4 pb-28">
      <div className="mb-10 grid gap-4 md:grid-cols-2 md:items-end">
        <In><h2 className="display text-[clamp(2rem,min(calc(3.6*var(--vw)),calc(5.76*var(--vh))),3.2rem)]">Straight from my LinkedIn analytics</h2></In>
        <p className="max-w-sm text-[14px] leading-relaxed text-[var(--muted)] md:justify-self-end">Screenshots from Oct 2026, nothing edited. The numbers kept growing after I took them, so a few figures on this page are a little higher. Click any one to open it full size.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-[1.05fr_1fr] md:items-start">
        <In>{shot("chart", "Content performance: impressions over the last 365 days")}</In>
        <div className="grid gap-6">
          <In delay={0.08}>{shot("post", "My best post: 1,149 reactions, 146 comments, 137 reposts")}</In>
          <In delay={0.16}>{shot("who", "Who saw that post: 89% from outside my network")}</In>
        </div>
      </div>
    </section>
  );
}

/* ---------------- A MONTH WITH ME: four steps light up the jobs they cover ----------------
   Services, steps and prices come from his LinkedIn packages deck (Oct 2026). */
const STEPS = [
  { w: "Week 1", t: "Audit", d: "I go through your profile, your page and your competitors. You get a short list of fixes." },
  { w: "Week 2", t: "Plan", d: "We set your goal, your topics and a posting calendar. You approve it before anything goes out." },
  { w: "From week 3", t: "Post and reply", d: "I write, design and post, then answer the comments and DMs that come in." },
  { w: "Every month", t: "Report", d: "Plain numbers, your best posts and the plan for next month." },
];
const JOBS = [
  { n: "Profile makeover", d: "Photo, banner, headline, About, Featured", s: 0 },
  { n: "Content strategy", d: "What to post and why", s: 1 },
  { n: "Follower growth", d: "The right people only", s: 1 },
  { n: "Post writing", d: "In your voice, plain words", s: 2 },
  { n: "Post design", d: "Carousels, images, short videos", s: 2 },
  { n: "Comments and replies", d: "Fast, and in the right threads", s: 2 },
  { n: "Lead handling", d: "Every enquiry tracked", s: 2 },
  { n: "Monthly report", d: "Readable in two minutes", s: 3 },
  { n: "YouTube and Instagram", d: "As add-ons", s: 3 },
];
const STEP_MS = 3200;

export function Month() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.3 });
  const [step, setStep] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (!seen || held) return;
    const id = setInterval(() => setStep((v) => (v + 1) % STEPS.length), STEP_MS);
    return () => clearInterval(id);
  }, [seen, held]);
  return (
    <section ref={ref} className="sheet relative mx-2 overflow-hidden md:mx-3">
      <div className="mx-auto max-w-[1200px] px-5 py-24 md:px-12">
        <div className="mb-12 grid gap-4 md:grid-cols-2 md:items-end">
          <Heading>I can run your LinkedIn for you</Heading>
          <p className="max-w-sm text-[14px] leading-relaxed text-[var(--muted)] md:justify-self-end">
            Your personal profile, your company page or both. One plan and one report every month.
          </p>
        </div>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <ol className="space-y-2">
            {STEPS.map((s, i) => {
              const on = i === step;
              return (
                <li key={s.t}>
                  <button type="button" onClick={() => { setStep(i); setHeld(true); }} aria-pressed={on}
                    className={`relative w-full overflow-hidden rounded-[20px] p-5 text-left transition-colors duration-500 ${on ? "bg-[#0b0b0b] text-white" : "bg-[var(--soft)] hover:bg-black/[0.06]"}`}>
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="text-[20px] font-semibold tracking-tight">{s.t}</p>
                      <p className={`text-[12px] ${on ? "text-white/60" : "text-[var(--muted)]"}`}>{s.w}</p>
                    </div>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: EASE }}
                          className="max-w-md overflow-hidden text-[14px] leading-relaxed text-white/75">
                          <span className="block pt-2">{s.d}</span>
                        </motion.p>
                      )}
                    </AnimatePresence>
                    {on && !held && seen && (
                      <motion.span key={`bar-${step}`} className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[var(--accent)]"
                        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: STEP_MS / 1000, ease: "linear" }} />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {JOBS.map((j, i) => {
              const on = j.s === step;
              return (
                <motion.div key={j.n} animate={{ scale: on ? 1 : 0.97, opacity: on ? 1 : 0.55 }} transition={{ duration: 0.5, ease: EASE }}
                  className={`relative flex min-h-[124px] flex-col justify-between rounded-[18px] p-4 transition-colors duration-500 ${on ? "bg-[var(--accent)] text-white" : "bg-[var(--soft)]"}`}>
                  <p className={`text-[12px] tabular-nums ${on ? "text-white/70" : "text-[var(--muted)]"}`}>{String(i + 1).padStart(2, "0")}</p>
                  <div>
                    <p className="text-[15px] font-semibold leading-tight tracking-tight">{j.n}</p>
                    <p className={`mt-1 text-[12px] leading-snug ${on ? "text-white/80" : "text-[var(--muted)]"}`}>{j.d}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- CHANNELS: four platforms, one plan ----------------
   LinkedIn and YouTube carry real numbers (LinkedIn audit, YouTube Analytics snapshot in
   src/lib/youtube.ts, live subscriber count). Instagram and X have no numbers to show,
   so they describe how the work is done instead. */
const YT_TOP = ytVideos[0];
function YouTubeBars() {
  const ref = useRef<HTMLDivElement>(null);
  const on = useInView(ref, { once: true, amount: 0.4 });
  const max = Math.max(...ytMonthly.map((m) => m.subs));
  return (
    <div ref={ref} className="flex h-24 items-end gap-[3px]" aria-label="New YouTube subscribers each month for the last 12 months">
      {ytMonthly.slice(-12).map((m, i) => (
        <motion.span key={m.m} className="w-full origin-bottom rounded-[3px] bg-[#ff0033]" style={{ height: `${Math.max(6, (m.subs / max) * 100)}%`, opacity: m.subs === max ? 1 : 0.35 }}
          initial={{ scaleY: 0 }} animate={{ scaleY: on ? 1 : 0 }} transition={{ duration: 0.7, delay: i * 0.04, ease: EASE }} />
      ))}
    </div>
  );
}

const HOW = {
  instagram: ["Reels cut from your long videos and talks", "Carousels reworked from your best LinkedIn posts", "Captions, hashtags and a posting time that fits", "Comments and DMs answered"],
  x: ["Short threads made from each LinkedIn post", "Daily replies to people in your field", "A pinned post that sends people to your offer", "Profile and bio written to match LinkedIn"],
};

export function Channels() {
  const yt = useYT();
  return (
    <section className="mx-auto max-w-[1200px] px-4 py-28">
      <div className="mb-12 grid gap-4 md:grid-cols-2 md:items-end">
        <Heading>Four platforms, one plan</Heading>
        <p className="max-w-sm text-[14px] leading-relaxed text-[var(--muted)] md:justify-self-end">
          LinkedIn is where most of the work happens. The same ideas get reshaped for YouTube, Instagram and X, so one plan feeds all four.
        </p>
      </div>
      <div className="grid gap-2 md:grid-cols-2">
        <In>
          <div className="mark-host flex h-full flex-col rounded-[24px] bg-white p-6 ring-1 ring-black/[0.05]">
            <div className="flex items-center gap-2.5"><In2 size={20} /><p className="text-[16px] font-semibold">LinkedIn</p><p className="text-[13px] text-[var(--muted)]">· my main channel</p></div>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div><p className="display text-[40px] leading-none"><Count to={stats.linkedinImpressions} decimals={2} suffix="M+" /></p><p className="mt-2 text-[13px] text-[var(--muted)]">impressions in a year</p></div>
              <div><p className="display text-[40px] leading-none">26K+</p><p className="mt-2 text-[13px] text-[var(--muted)]">followers, +143% in a year</p></div>
            </div>
            <p className="mt-auto pt-8 text-[13px] text-[var(--muted)]">Proof above, straight from my analytics.</p>
          </div>
        </In>
        <In delay={0.06}>
          <a href={site.links.youtube} target="_blank" rel="noreferrer" className="mark-host group flex h-full flex-col rounded-[24px] bg-white p-6 ring-1 ring-black/[0.05]">
            <div className="flex items-center gap-2.5"><Mark name="youtube" size={20} /><p className="text-[16px] font-semibold">YouTube</p><p className="text-[13px] text-[var(--muted)]">· growing every month</p></div>
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div><p className="display text-[32px] leading-none">{fmt(yt.subs)}</p><p className="mt-2 text-[12px] text-[var(--muted)]">subscribers</p></div>
              <div><p className="display text-[32px] leading-none">+{fmt(stats.ytSubs365)}</p><p className="mt-2 text-[12px] text-[var(--muted)]">new in 12 months</p></div>
              <div><p className="display text-[32px] leading-none">{fmt(stats.ytViews365)}</p><p className="mt-2 text-[12px] text-[var(--muted)]">views in 12 months</p></div>
            </div>
            <div className="mt-6"><YouTubeBars /><p className="mt-2 text-[11px] text-[var(--muted)]">New subscribers each month, last 12 months</p></div>
            <p className="mt-5 border-t border-black/[0.06] pt-4 text-[13px]"><span className="font-semibold">{fmt(YT_TOP.views)} views</span> <span className="text-[var(--muted)]">on &ldquo;{YT_TOP.title}&rdquo;</span></p>
          </a>
        </In>
        {([["instagram", "Instagram", HOW.instagram], ["x", "X", HOW.x]] as const).map(([mark, name, list], i) => (
          <In key={mark} delay={0.12 + i * 0.06}>
            <div className="mark-host flex h-full flex-col rounded-[24px] bg-[var(--soft)] p-6">
              <div className="flex items-center gap-2.5"><Mark name={mark} size={18} /><p className="text-[16px] font-semibold">{name}</p><p className="text-[13px] text-[var(--muted)]">· how I run it for you</p></div>
              <ul className="mt-6 space-y-3">
                {list.map((x, k) => (
                  <li key={x} className="flex gap-3 text-[14px]"><span className="w-5 shrink-0 text-[12px] tabular-nums text-[var(--muted)]">0{k + 1}</span>{x}</li>
                ))}
              </ul>
            </div>
          </In>
        ))}
      </div>
    </section>
  );
}

/* ---------------- FAQ: what people ask before they book ----------------
   Answers come from his packages deck and terms (Oct 2026). */


export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto max-w-[900px] px-4 py-28">
      <div className="mb-10"><Heading>Before you book</Heading></div>
      <div className="border-t border-black/[0.08]">
        {FAQ.map((f, i) => {
          const on = open === i;
          return (
            <div key={f.q} className="border-b border-black/[0.08]">
              <button type="button" onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="flex w-full items-center justify-between gap-6 py-5 text-left">
                <span className="text-[18px] font-medium tracking-tight">{f.q}</span>
                <motion.span animate={{ rotate: on ? 45 : 0 }} transition={{ duration: 0.3, ease: EASE }} className="grid h-8 w-8 shrink-0 place-items-center rounded-full ring-1 ring-black/10" aria-hidden>
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M8 3v10M3 8h10" /></svg>
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }} className="overflow-hidden">
                    <p className="max-w-2xl pb-6 text-[15px] leading-relaxed text-[var(--muted)]">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------- MONTHLY PLANS ----------------
   No prices on the site: Yatharth shares them on a free call. Plan contents come from
   his LinkedIn packages deck (Oct 2026). */
const PLANS = [
  { name: "Starter", for: "Solo founders and small shops", posts: 4, lead: "", pts: ["Profile makeover: headline, About, Featured", "1 carousel a month", "Hashtags and best posting time", "Weekly comment replies", "Monthly report"] },
  { name: "Growth", for: "Small companies that want leads", posts: 12, lead: "Everything in Starter, plus", pts: ["Company page setup", "2 carousels a month", "Daily comment replies", "Lead tracking and DM templates", "Competitor watch", "Monthly strategy call"], pick: true },
  { name: "Pro", for: "Teams that sell on LinkedIn", posts: 20, lead: "Everything in Growth, plus", pts: ["2 profiles and a page", "4 carousels, 2 short videos, polls", "Premium or Sales Navigator run for you", "2 strategy calls a month"] },
  { name: "Enterprise", for: "Big brands and leadership teams", posts: 28, lead: "Everything in Pro, plus", pts: ["Up to 5 leadership profiles", "8 carousels and 4 videos a month", "Lead lists and CRM handoff", "Weekly calls", "Team training every quarter"] },
];
const PROMISES = ["Free profile audit before you start", "Nothing goes live without your yes", "You own your profile, posts and leads", "No bots and no fake followers"];

export function Plans() {
  return (
    <section id="plans" className="mx-auto max-w-[1240px] scroll-mt-24 px-4 py-28">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <Heading>Monthly plans</Heading>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[var(--muted)]">Pick the size that fits. We agree the price on a free call, after I have looked at your profile.</p>
        </div>
        <Button href={site.links.brandCall}>Book a free call</Button>
      </div>
      <div className="grid gap-2 md:grid-cols-2 xl:grid-cols-4">
        {PLANS.map((p, i) => {
          const dark = !!p.pick;
          return (
            <In key={p.name} delay={i * 0.07} className="h-full">
              <div className={`group relative flex h-full flex-col rounded-[24px] p-6 transition-transform duration-500 hover:-translate-y-1.5 ${dark ? "bg-[#0b0b0b] text-white" : "bg-white ring-1 ring-black/[0.06]"}`}>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[18px] font-semibold tracking-tight">{p.name}</p>
                  {p.pick && <p className="rounded-full bg-[var(--accent)] px-2.5 py-1 text-[11px] font-medium">Most chosen</p>}
                </div>
                <p className={`mt-1 text-[13px] ${dark ? "text-white/60" : "text-[var(--muted)]"}`}>{p.for}</p>
                <p className={`display mt-8 text-[56px] leading-none ${dark ? "text-[var(--accent)]" : ""}`}><Count to={p.posts} /></p>
                <p className={`mt-1 text-[13px] ${dark ? "text-white/60" : "text-[var(--muted)]"}`}>posts a month, written and designed</p>
                <div className={`my-6 border-t border-dashed ${dark ? "border-white/15" : "border-black/10"}`} />
                {p.lead && <p className={`mb-3 text-[12px] font-medium ${dark ? "text-white/60" : "text-[var(--muted)]"}`}>{p.lead}</p>}
                <ul className="flex-1 space-y-2.5">
                  {p.pts.map((x) => (
                    <li key={x} className="flex gap-2.5 text-[13px] leading-snug">
                      <svg viewBox="0 0 16 16" className="mt-[3px] h-3 w-3 shrink-0 text-[var(--accent)]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 8.5 6.5 12 13 4.5" /></svg>
                      {x}
                    </li>
                  ))}
                </ul>
                <a href={site.links.brandCall} target="_blank" rel="noreferrer"
                  className={`mt-8 flex items-center justify-between rounded-full py-3 pl-5 pr-2 text-[13px] font-medium ${dark ? "bg-white text-black" : "bg-[#0b0b0b] text-white"}`}>
                  Book a free call
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--accent)] text-white transition-transform duration-300 group-hover:-rotate-45">
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden><path d="M3 8h10M9 4l4 4-4 4" /></svg>
                  </span>
                </a>
              </div>
            </In>
          );
        })}
      </div>
      <In delay={0.1}>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-4 rounded-[24px] bg-[var(--soft)] px-6 py-5">
          <p className="text-[14px]">
            <span className="font-semibold">Just starting?</span>{" "}
            <span className="text-[var(--muted)]">Lite is one profile makeover, 2 posts a month and monthly tips, month to month.</span>
          </p>
          <a href={site.links.brandCall} target="_blank" rel="noreferrer" className="text-[13px] font-medium underline decoration-black/20 underline-offset-4 hover:decoration-black">Ask about Lite</a>
        </div>
      </In>
      <div className="mt-10 grid gap-x-8 gap-y-3 border-t border-black/[0.08] pt-8 sm:grid-cols-2 lg:grid-cols-4">
        {PROMISES.map((x) => <p key={x} className="text-[14px] font-medium">{x}</p>)}
      </div>
      <p className="mt-6 max-w-3xl text-[12px] leading-relaxed text-[var(--muted)]">
        The call is free. Having me run your brand is a paid monthly plan: minimum 3 months, then cancel with 30 days&apos; notice. I can&apos;t promise follower counts or sales. I can promise the work, the schedule and honest reports.
      </p>
      <p className="mt-3 text-[13px] text-[var(--muted)]">
        Not ready for a call? <a href={site.links.whatsapp} target="_blank" rel="noreferrer" className="font-medium text-[#0b0b0b] underline decoration-black/20 underline-offset-4 hover:decoration-black">Join my WhatsApp channel</a> for free vouchers and AI updates every week.
      </p>
    </section>
  );
}

/* ---------------- OFFERS: tickets ---------------- */
const OFFERS = [
  { name: "Personal brand call", big: "Free", tag: "30 min", points: ["LinkedIn, YouTube, Instagram and X", "Your profiles reviewed live", "A clear plan to grow"], cta: "Book a free call", href: site.links.brandCall },
  { name: "Profile review", big: "45 min", tag: "On Topmate", points: ["Headline and about", "Banner and featured", "Written notes"], cta: "Book review", href: site.links.book },
  { name: "Done for you", big: "Monthly", tag: "4 plans", points: ["Posts written and designed", "Comments and DMs handled", "Plain monthly report"], cta: "See plans", href: "#plans" },
];

export function Offers() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 pb-28">
      <div className="mb-12"><Heading>Pick a starting point</Heading></div>
      <div className="grid gap-3 md:grid-cols-3">
        {OFFERS.map((o, i) => (
          <In key={o.name} delay={i * 0.08}>
            <a href={o.href} {...(o.href.startsWith("#") ? {} : { target: "_blank", rel: "noreferrer" })} className="group relative flex h-full flex-col overflow-hidden rounded-[24px] bg-white ring-1 ring-black/[0.06] transition-transform duration-500 hover:-translate-y-1.5">
              <div className={`p-6 ${i === 0 ? "bg-[var(--accent)] text-white" : ""}`}>
                <div className="flex items-center justify-between">
                  <p className="text-[14px] font-medium opacity-80">{o.name}</p>
                  <p className="rounded-full px-2.5 py-1 text-[11px] font-medium ring-1 ring-current/30">{o.tag}</p>
                </div>
                <p className="display mt-10 text-[52px]">{o.big}</p>
              </div>
              {/* perforation */}
              <div className="relative h-0">
                <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-[var(--bg)]" />
                <span className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-[var(--bg)]" />
                <span className="absolute inset-x-5 top-0 border-t-2 border-dashed border-black/10" />
              </div>
              <ul className="flex-1 space-y-2.5 p-6 pt-7">
                {o.points.map((x) => (
                  <li key={x} className="flex items-center gap-2.5 text-[13px]"><span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />{x}</li>
                ))}
              </ul>
              <span className="mx-6 mb-6 flex items-center justify-between rounded-full bg-[#0b0b0b] py-3 pl-5 pr-2 text-[13px] font-medium text-white">
                {o.cta}
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--accent)] transition-transform duration-300 group-hover:-rotate-45">
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden><path d="M3 8h10M9 4l4 4-4 4" /></svg>
                </span>
              </span>
            </a>
          </In>
        ))}
      </div>
    </section>
  );
}

/* ---------------- CLOSING ---------------- */
/* Closing: pink sheet, large cutout portrait with a soft shadow and a faded bottom edge. */
const CUT_MASK = "linear-gradient(to bottom, #000 86%, transparent 100%), linear-gradient(to right, transparent 6%, #000 20%, #000 64%, transparent 84%)";
export function BrandClosing() {
  return (
    <section id="brand-closing" className="relative mx-2 mb-2 overflow-hidden rounded-[40px] bg-[var(--accent)] text-white md:mx-3">
      <div aria-hidden className="absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:14px_14px]" />
      <div aria-hidden className="absolute -right-20 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.28),transparent)]" />
      <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 px-6 pt-10 md:grid-cols-[1fr_1.1fr] md:px-12 md:pt-6">
        <div className="py-6 md:py-0">
          <h2 className="display text-[clamp(2.6rem,min(calc(5.4*var(--vw)),calc(8.64*var(--vh))),5rem)] leading-[0.98]">Start with a free call</h2>
          <p className="mt-5 max-w-sm text-[15px] text-white/80">30 minutes on your LinkedIn, YouTube, Instagram and X. You leave with a clear plan to grow.</p>
          <a href={site.links.brandCall} target="_blank" rel="noreferrer" className="group mt-8 flex w-fit items-center gap-3 rounded-full bg-white py-3 pl-6 pr-3 text-[14px] font-medium text-black">
            Book a free call
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#0b0b0b] text-white transition-transform duration-300 group-hover:-rotate-45">
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden><path d="M3 8h10M9 4l4 4-4 4" /></svg>
            </span>
          </a>
          <a href={site.links.whatsappChat} target="_blank" rel="noreferrer" className="mt-4 flex w-fit items-center gap-2.5 text-[14px] text-white/90 transition-colors hover:text-white">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white/15"><Mark name="whatsapp" size={15} mono /></span>
            Or message me on WhatsApp: <span className="font-semibold">{site.phone}</span>
          </a>
        </div>
        <motion.div initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease: EASE }}
          className="relative mx-auto -mb-1 h-[460px] w-full max-w-[680px] self-end md:h-[600px]" style={{ maskImage: CUT_MASK, WebkitMaskImage: CUT_MASK, maskComposite: "intersect", WebkitMaskComposite: "source-in" }}>
          <Image src="/img/yatharth-cutout.png" alt="Yatharth Chauhan" fill sizes="680px"
            className="object-contain object-bottom [filter:drop-shadow(0_30px_40px_rgba(70,0,40,0.35))_brightness(1.06)_contrast(1.04)]" />
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- STICKY CTA: free call + WhatsApp, pinned to the bottom ----------------
   Always on screen, so a visitor can book or message from anywhere on the page. */
export function StickyCta() {
  return (
        <motion.div initial={{ y: 90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, ease: EASE, delay: 0.8 }}
          className="fixed inset-x-3 bottom-3 z-[60] mx-auto flex max-w-[520px] items-center gap-2 rounded-full bg-white/95 p-1.5 pl-5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.08] backdrop-blur md:bottom-5">
          <p className="hidden flex-1 text-[13px] leading-tight sm:block">
            <span className="font-semibold">Free 30 min call</span> <span className="text-[var(--muted)]">on your personal brand</span>
          </p>
          <a href={site.links.whatsappChat} target="_blank" rel="noreferrer" aria-label={`Chat on WhatsApp, ${site.phone}`}
            className="mark-host grid h-11 w-11 shrink-0 place-items-center rounded-full ring-1 ring-black/10 transition-colors hover:bg-[var(--soft)]">
            <Mark name="whatsapp" size={20} />
          </a>
          <a href={site.links.brandCall} target="_blank" rel="noreferrer"
            className="group flex flex-1 items-center justify-between gap-3 rounded-full bg-[#0b0b0b] py-2 pl-5 pr-2 text-[13px] font-medium text-white sm:flex-none">
            Book a free call
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--accent)] transition-transform duration-300 group-hover:-rotate-45">
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden><path d="M3 8h10M9 4l4 4-4 4" /></svg>
            </span>
          </a>
        </motion.div>
  );
}
