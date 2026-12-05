"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { site, worlds, ventures } from "@/lib/site";
import { Newsletter, Arrow } from "./sections";
import { Subscribe } from "./Subscribe";
import { BrandMark } from "./Brand";
import { Mark } from "./Logo";
import { EASE, useScrollProgress } from "./motion";

function useClock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () => setT(new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit" }));
    f();
    const id = setInterval(f, 30000);
    return () => clearInterval(id);
  }, []);
  return t;
}

function CopyEmail() {
  const [done, setDone] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard?.writeText(site.email).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        });
      }}
      className="group inline-flex items-center gap-3 rounded-full px-5 py-3 text-[14px] text-black/75 ring-1 ring-black/10 transition-colors hover:text-black hover:ring-black/30"
    >
      {site.email}
      <span className="text-[12px] text-black/40 transition-colors group-hover:text-black/70">{done ? "Copied" : "Copy"}</span>
    </button>
  );
}

/* White flows into the site's blue-to-violet gradient, slightly deeper at the very bottom */
const FOOT_BG = [
  "linear-gradient(to bottom, #ffffff 0%, rgba(255,255,255,0.96) 12%, rgba(255,255,255,0.78) 24%, rgba(255,255,255,0.5) 34%, rgba(255,255,255,0.24) 44%, rgba(255,255,255,0.08) 54%, rgba(255,255,255,0) 64%)",
  "linear-gradient(90deg, #2b6bff 0%, #4f66ff 40%, #7c5cff 100%)",
].join(", ");

/* One word at a time, full width: "yatharth" flips into "chauhan" and back. */
const NAME_WORDS = [
  { w: "yatharth", size: "text-[calc(28*var(--vw))]" },
  { w: "chauhan", size: "text-[calc(26.8*var(--vw))]" },
];
function GiantName() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.2 });
  const [k, setK] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const id = setInterval(() => setK((v) => (v + 1) % NAME_WORDS.length), 3200);
    return () => clearInterval(id);
  }, [seen]);
  const { w, size } = NAME_WORDS[k];
  const mid = (w.length - 1) / 2;
  return (
    <div ref={ref} className="flex justify-center [perspective:900px]">
      <AnimatePresence mode="wait">
        <motion.p key={w} className={`display flex select-none whitespace-nowrap font-semibold leading-[0.9] tracking-[-0.06em] ${size}`}>
          {w.split("").map((c, i) => {
            const dist = Math.abs(i - mid);
            return (
              <motion.span key={i}
                className="-mb-[0.22em] inline-block origin-bottom bg-gradient-to-b from-white/[0.55] via-white/[0.3] to-white/[0.12] bg-clip-text pb-[0.22em] text-transparent"
                initial={{ rotateX: -95, y: "35%", opacity: 0 }}
                animate={seen ? { rotateX: 0, y: "0%", opacity: 1 } : { rotateX: -95, y: "35%", opacity: 0 }}
                exit={{ rotateX: 95, y: "-25%", opacity: 0, transition: { duration: 0.45, ease: EASE, delay: dist * 0.04 } }}
                transition={{ duration: 0.9, ease: EASE, delay: dist * 0.06 }}>
                {c}
              </motion.span>
            );
          })}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

export function Footer() {
  const path = usePathname();
  const bookHref = path?.startsWith("/personal-brand") ? site.links.brandCall : site.links.book;
  const ref = useRef<HTMLElement>(null);
  const scrollYProgress = useScrollProgress(ref, ["start end", "end end"]);
  const nameY = useTransform(scrollYProgress, [0.3, 1], ["40%", "0%"]);
  const time = useClock();

  return (
    <footer ref={ref} className="relative z-10 px-2 pb-2 md:px-3 md:pb-3">
      <div className="sheet relative overflow-hidden rounded-[40px] text-[#0b0b0b]">
        {/* CTA row */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-black/[0.07] px-8 py-14 md:flex-row md:items-end md:px-14">
          <h2 className="display max-w-xl text-[clamp(2.2rem,min(calc(4.4*var(--vw)),calc(7.04*var(--vh))),3.8rem)] font-medium leading-[1.02]">
            Have a project in mind? <span className="text-black/30">Let&apos;s talk.</span>
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <a href={bookHref} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-3 rounded-full bg-[#0b0b0b] py-3 pl-5 pr-3 text-[14px] font-medium text-white">
              Book a call
              <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-black transition-transform duration-300 group-hover:-rotate-45"><Arrow className="h-3 w-3" /></span>
            </a>
            <a href="#contact" className="inline-flex items-center rounded-full px-5 py-3 text-[14px] font-medium ring-1 ring-black/15 transition-colors hover:bg-black/[0.04]">Send a message</a>
            <CopyEmail />
          </div>
        </div>

        {/* columns */}
        <div className="grid gap-12 px-8 pb-14 pt-14 md:grid-cols-[1.3fr_0.8fr_1fr_1fr] md:px-14">
          <div>
            <div className="flex items-center gap-3">
              <BrandMark size={44} />
              <div>
                <p className="text-[15px] font-medium">{site.name}</p>
                <p className="text-[12px] text-black/45">Founder · AI engineer · Creator</p>
              </div>
            </div>
            <p className="mt-10 text-[20px] font-medium leading-snug tracking-tight">Free Certs This Week</p>
            <p className="mt-1 text-[13px] text-black/50">Free vouchers, credits and deadlines in your inbox every Sunday.</p>
            <div className="mt-4 max-w-sm"><Subscribe compact /></div>
            <div className="mt-4 max-w-sm [&_a:first-child]:!bg-[#0b0b0b] [&_a:first-child]:!text-white [&_a]:!text-black [&_a]:!normal-case [&_a]:!text-[13px] [&_a]:!tracking-normal">
              <Newsletter />
            </div>
          </div>

          <div>
            <p className="text-[13px] text-black/40">Pages</p>
            <ul className="mt-5 space-y-2.5 text-[14px]">
              <li><Link href="/" className="text-black/70 transition-colors hover:text-black">Home</Link></li>
              {worlds.map((w) => (
                <li key={w.href}>
                  <Link href={w.href} className="text-black/70 transition-colors hover:text-black">{w.label}</Link>
                </li>
              ))}
              <li><Link href="/free-certifications" className="text-black/70 transition-colors hover:text-black">Free this week</Link></li>
              <li><Link href="/work" className="text-black/70 transition-colors hover:text-black">Work</Link></li>
              <li><Link href="/gallery" className="text-black/70 transition-colors hover:text-black">Gallery</Link></li>
              <li><Link href="/art" className="text-black/70 transition-colors hover:text-black">Art</Link></li>
              <li><Link href="/privacy" className="text-black/70 transition-colors hover:text-black">Privacy</Link></li>
              <li><Link href="/tools" className="text-black/70 transition-colors hover:text-black">How I&apos;d prepare</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[13px] text-black/40">Companies</p>
            <ul className="mt-5 space-y-3">
              {ventures.map((v) => (
                <li key={v.name}>
                  <a href={v.href} target="_blank" rel="noreferrer" className="group flex items-center gap-3">
                    <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-xl bg-[var(--soft)] p-2 ring-1 ring-black/[0.06] transition-colors group-hover:bg-white group-hover:ring-black/15">
                      <Image src={v.icon} alt="" width={22} height={22}
                        className="h-[22px] w-[22px] rounded-[5px] object-contain transition duration-300" />
                    </span>
                    <span>
                      <span className="block text-[14px] text-black/85 transition-colors group-hover:text-black">{v.name}</span>
                      <span className="block text-[11px] text-black/40">{v.tags.join(" · ")}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[13px] text-black/40">Elsewhere</p>
            <div className="mt-5 grid max-w-[260px] grid-cols-4 gap-2">
              {site.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} title={s.label}
                  className="grid aspect-square place-items-center rounded-2xl text-black/60 ring-1 ring-black/10 transition-colors hover:bg-[var(--soft)] hover:text-black hover:ring-black/20">
                  <Mark name={s.mark} size={16} mono />
                </a>
              ))}
            </div>
            <p className="mt-6 text-[13px] text-black/45">
              Bengaluru, India · <span suppressHydrationWarning>{time}</span> IST
            </p>
          </div>
        </div>

        {/* light flows into black, then the giant name */}
        <div className="text-white" style={{ background: FOOT_BG }}>
        {/* giant name: one word at a time, letters flip in from the centre outward */}
        <div className="relative overflow-hidden px-2 pb-[calc(6*var(--vw))] pt-16" aria-hidden>
          <motion.div style={{ y: nameY }}>
            <GiantName />
          </motion.div>
        </div>

        <div className="relative flex items-center justify-between border-t border-white/40 px-8 py-5 text-[12px] text-white/85 md:px-14">
          <span>© 2026 {site.name}</span>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="inline-flex items-center gap-2 transition-colors hover:text-white">
            Back to top <Arrow className="h-3 w-3 -rotate-90" />
          </button>
        </div>
        </div>
      </div>
    </footer>
  );
}
