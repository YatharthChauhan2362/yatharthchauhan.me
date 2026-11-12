"use client";

/*
  "Find me online": one bento tile per platform, each styled after its platform.
  Links and numbers come from site.socials; nothing here is hardcoded twice.
*/

import Image from "next/image";
import { motion, useTransform } from "motion/react";
import { useScrollProgress } from "./motion";
import { useRef } from "react";
import { Mark } from "./Logo";
import { In, Num } from "./sections";
import { site } from "@/lib/site";
import { useYT, fmt } from "./YTProvider";
import { ContactForm } from "./ContactForm";
import type { Topic } from "@/lib/contact";

const BRAND: Record<string, string> = {
  LinkedIn: "#0a66c2", YouTube: "#ff0033", Udemy: "#a435f0", WhatsApp: "#25d366", GitHub: "#0b0b0b", X: "#0b0b0b", Instagram: "#e1306c",
};

/* socials={false}: just the message form (the home page, whose footer already lists the profiles) */
export function Connect({ bookHref = site.links.book, topic, socials = true }: { bookHref?: string; topic?: Topic; socials?: boolean } = {}) {
  const yt = useYT();
  const stat = (label: string, fallback: string) =>
    label === "YouTube" ? `${fmt(yt.subs)} subscribers` : label === "LinkedIn" ? "26K+ followers" : fallback;
  if (!socials) {
    return (
      <section className="mx-auto max-w-[1100px] px-4 py-20">
        <In><ContactForm topic={topic} /></In>
      </section>
    );
  }
  return (
    <section className="mx-auto max-w-[1100px] px-4 py-28">
      <In>
        <h2 className="display mb-14 text-center text-[clamp(2rem,min(calc(3.6*var(--vw)),calc(5.76*var(--vh))),3.2rem)]">Find me online</h2>
      </In>
      <div className="grid gap-4 md:grid-cols-[0.9fr_1.4fr]">
        <In>
          <div className="flex h-full flex-col items-center justify-center rounded-[28px] bg-white px-8 py-10 text-center ring-1 ring-black/[0.05] shadow-[0_30px_60px_-40px_rgba(0,0,0,0.35)]">
            <span className="relative h-28 w-28 overflow-hidden rounded-full bg-gradient-to-b from-[#f4f8ff] to-[#dce8ff] ring-4 ring-white shadow-[0_12px_30px_-12px_rgba(0,0,0,0.35)]">
              <Image src="/img/gallery/portrait-blazer.jpg" alt="Yatharth Chauhan" fill sizes="112px" className="object-cover object-[50%_30%]" />
            </span>
            <p className="mt-5 text-[22px] font-semibold tracking-tight">Yatharth Chauhan</p>
            <p className="mt-1 text-[13px] text-[var(--muted)]">AI engineer · Founder, Yatri Cloud · AWS Community Builder</p>
            <div className="mt-6 grid w-full grid-cols-2 gap-2">
              <div className="rounded-2xl bg-[var(--soft)] py-3"><p className="text-[18px] font-semibold"><Num>26K+</Num></p><p className="text-[11px] text-[var(--muted)]">on LinkedIn</p></div>
              <div className="rounded-2xl bg-[var(--soft)] py-3"><p className="text-[18px] font-semibold"><Num>{fmt(yt.subs)}</Num></p><p className="text-[11px] text-[var(--muted)]">on YouTube</p></div>
            </div>
            <a href={bookHref} target="_blank" rel="noreferrer" className="mt-6 w-full rounded-full bg-[#0b0b0b] py-3 text-[14px] font-medium text-white transition-opacity hover:opacity-85">Book a call</a>
          </div>
        </In>
        <ul className="space-y-2">
          {site.socials.map((s, i) => (
            <In key={s.label} delay={i * 0.04}>
              <motion.a href={s.href} target="_blank" rel="noreferrer" whileHover="hover" initial="rest" animate="rest"
                className="group relative flex items-center gap-4 overflow-hidden rounded-[20px] bg-white px-5 py-4 ring-1 ring-black/[0.05]">
                <motion.span aria-hidden className="absolute inset-0" style={{ background: BRAND[s.label] }}
                  variants={{ rest: { opacity: 0 }, hover: { opacity: 0.07 } }} transition={{ duration: 0.25 }} />
                <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[var(--soft)] text-[#0b0b0b]">
                  <Mark name={s.mark} size={19} mono />
                </span>
                <span className="relative min-w-0 flex-1">
                  <span className="block text-[16px] font-medium tracking-tight">{s.label}</span>
                  <span className="block truncate text-[12px] text-[var(--muted)]">{s.handle}</span>
                </span>
                <span className="relative hidden text-[13px] text-[var(--muted)] sm:block">{stat(s.label, s.stat)}</span>
                <motion.span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full ring-1 ring-black/10"
                  variants={{ rest: { x: 0, backgroundColor: "rgba(0,0,0,0)", color: "#0b0b0b" }, hover: { x: 4, backgroundColor: BRAND[s.label], color: "#ffffff" } }}
                  transition={{ duration: 0.25 }}>
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden><path d="M3 8h10M9 4l4 4-4 4" /></svg>
                </motion.span>
              </motion.a>
            </In>
          ))}
        </ul>
      </div>
      <In className="mt-4"><ContactForm topic={topic} /></In>
    </section>
  );
}

/* LinkedIn banner ("Live with Passion") as a cinematic strip: scales up and settles as it scrolls in */
export function PassionBanner() {
  const ref = useRef<HTMLAnchorElement>(null);
  const scrollYProgress = useScrollProgress(ref, ["start end", "center center"]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [48, 28]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);
  return (
    <section className="mx-auto max-w-[1300px] px-3 py-10 md:px-6">
      <motion.a ref={ref} href={site.links.linkedin} target="_blank" rel="noreferrer" aria-label="Connect on LinkedIn"
        style={{ scale, borderRadius: radius }}
        className="group relative block aspect-[4/1] overflow-hidden bg-[#1b1b1b] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)]">
        <motion.div style={{ scale: imgScale }} className="absolute inset-0">
          <Image src="/img/banner-passion.png" alt="Yatharth Chauhan, Live with Passion, Yatri Cloud" fill sizes="(max-width: 1300px) 100vw, 1300px" className="object-cover" />
        </motion.div>
      </motion.a>
    </section>
  );
}
