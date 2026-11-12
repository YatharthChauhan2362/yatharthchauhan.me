"use client";

/*
  Home "Start here": the three ways in, right after the hero, each with one proof line.
  Facts come from site.ts, free.ts and the training page.
*/
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";
import { EASE } from "./motion";
import { In } from "./sections";
import { Mark } from "./Logo";
import { Subscribe } from "./Subscribe";
import { site } from "@/lib/site";
import { freeItems } from "@/lib/free";

/* Three panels; the hovered (or tapped) one opens wider, like the stage photos on /training.
   Each shows a real visual: voucher stack, the real LinkedIn post screenshot, a real stage photo. */
const VOUCHERS = [
  { mark: "microsoft", big: "100%", small: "off an exam" },
  { mark: "azure", big: "$100", small: "Azure credit" },
  { mark: "gcp", big: "$300", small: "Cloud credit" },
];

function VoucherStack({ open }: { open: boolean }) {
  return (
    <div className="absolute inset-0 grid place-items-center">
      {VOUCHERS.map((v, k) => (
        <motion.div key={v.mark} className="mark-host absolute flex w-[190px] items-center gap-3 rounded-[16px] bg-white px-4 py-3 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.06]"
          animate={open ? { x: (k - 1) * 46, y: (1 - k) * 66, rotate: (k - 1) * 3 } : { x: (k - 1) * 8, y: (1 - k) * 9, rotate: (k - 1) * 3 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }} style={{ zIndex: k + 1 }}>
          <Mark name={v.mark} size={22} />
          <span className="leading-tight"><span className="block text-[22px] font-semibold tracking-tight">{v.big}</span><span className="text-[11px] text-[var(--muted)]">{v.small}</span></span>
          <span aria-hidden className="absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-[var(--soft)]" />
        </motion.div>
      ))}
    </div>
  );
}

const PANELS = [
  { title: "Free certifications this week", line: `${freeItems.length} vouchers and credits, checked on the official page`, proof: "10,000+ certified through Yatri Cloud", href: "/free-certifications", ext: false },
  { title: "Grow your personal brand", line: "Free 30 minute call on your LinkedIn, YouTube, Instagram and X", proof: "164,118 impressions on one post", href: site.links.brandCall, ext: true },
  { title: "Train your team", line: "Corporate training on AWS, Azure and AI engineering", proof: "500+ students at Azure AI Day, SMVEC", href: "/training", ext: false },
];

function Visual({ i, open }: { i: number; open: boolean }) {
  if (i === 0) return <VoucherStack open={open} />;
  if (i === 1)
    return (
      <div className="absolute inset-0 grid place-items-center px-6">
        <motion.div animate={{ scale: open ? 1 : 0.88, rotate: open ? 0 : -2 }} transition={{ type: "spring", stiffness: 180, damping: 20 }}
          className="w-full max-w-[360px] overflow-hidden rounded-[16px] bg-white p-2 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.06]">
          <Image src="/img/brand/li-post.png" alt="LinkedIn post analytics: 1,149 reactions, 146 comments, 137 reposts, 163,912 impressions" width={1100} height={288} className="h-auto w-full" />
        </motion.div>
      </div>
    );
  return (
    <motion.div className="absolute inset-0" animate={{ scale: open ? 1.04 : 1 }} transition={{ duration: 1.2, ease: EASE }}>
      <Image src="/img/mentor/smvec-stage.jpg" alt="Yatharth speaking to 500+ students at SMVEC" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
    </motion.div>
  );
}

export function StartHere() {
  const [on, setOn] = useState(0);
  return (
    <section className="mx-auto max-w-[1240px] px-4 pb-10 pt-6">
      <In>
        <div className="flex flex-col gap-2 md:h-[440px] md:flex-row">
          {PANELS.map((p, i) => {
            const open = on === i;
            const body = (
              <>
                <div className="relative h-[230px] overflow-hidden bg-[var(--soft)] md:h-auto md:flex-1"><Visual i={i} open={open} /></div>
                <div className="flex items-end justify-between gap-4 p-6">
                  <div className="min-w-0">
                    <p className="text-[12px] text-[var(--muted)]">{p.proof}</p>
                    <h2 className="mt-1 text-[22px] font-semibold leading-tight tracking-tight">{p.title}</h2>
                    <motion.p initial={false} animate={{ opacity: open ? 1 : 0, height: open ? "auto" : 0 }} transition={{ duration: 0.35, ease: EASE }}
                      className="overflow-hidden text-[14px] leading-relaxed text-[var(--muted)] md:max-w-[340px]"><span className="block pt-1.5">{p.line}</span></motion.p>
                  </div>
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-[18px] transition-all duration-500 ${open ? "-rotate-45 bg-[#0b0b0b] text-white" : "ring-1 ring-black/15"}`} aria-hidden>→</span>
                </div>
              </>
            );
            const cls = "group flex flex-col overflow-hidden rounded-[28px] bg-white ring-1 ring-black/[0.06] transition-[flex-grow] duration-700 ease-[cubic-bezier(.22,1,.36,1)] md:basis-0 md:[flex-grow:var(--g)]";
            const style = { ["--g" as string]: open ? 2.1 : 1 };
            return p.ext
              ? <a key={p.title} href={p.href} target="_blank" rel="noreferrer" onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} className={cls} style={style}>{body}</a>
              : <Link key={p.title} href={p.href} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} className={cls} style={style}>{body}</Link>;
          })}
        </div>
      </In>
    </section>
  );
}

/* Home newsletter band */
export function NewsletterBand() {
  return (
    <section className="mx-auto max-w-[1240px] px-4 pb-6">
      <In>
        <div className="grid gap-8 rounded-[32px] bg-[#0b0b0b] p-8 text-white md:grid-cols-[1.1fr_1fr] md:items-center md:p-12">
          <div>
            <h2 className="display text-[clamp(2rem,min(calc(3.6*var(--vw)),calc(5.76*var(--vh))),3.2rem)] leading-[1]">Free Certs This Week</h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/70">Every Sunday: free certification vouchers, cloud credits and the deadlines that matter, each checked on the official page. One email, no spam.</p>
          </div>
          <Subscribe tone="dark" />
        </div>
      </In>
    </section>
  );
}
