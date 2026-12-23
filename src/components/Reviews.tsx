"use client";

/*
  Learner reviews: approved submissions from Supabase (via ReviewsSection) plus the list in src/lib/reviews.ts. One big quote that changes
  on its own every 6s in a random order (reviews that name Yatharth are picked twice as often),
  with the next ones peeking as small cards. Order is shuffled after mount so the server HTML
  and the first client render match. Hover or focus holds it; arrows step by hand.
*/
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EASE } from "./motion";
import { In } from "./sections";
import type { Review } from "@/lib/reviews";
import { site } from "@/lib/site";

const FLAG: Record<string, string> = { India: "🇮🇳", Canada: "🇨🇦", "South Africa": "🇿🇦", "United Kingdom": "🇬🇧", "United States": "🇺🇸" };
const initials = (n: string) => n.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

export function Reviews({ title = "Testimonials", items: reviews }: { title?: string; items: Review[] }) {
  const reduce = useReducedMotion();
  const [order, setOrder] = useState<number[]>(() => reviews.map((_, i) => i));
  const [k, setK] = useState(0);
  const [hold, setHold] = useState(false);

  /* weighted shuffle after mount: named reviews appear earlier on average */
  useEffect(() => {
    const keyed = reviews.map((r, i) => ({ i, w: Math.random() * (r.named ? 0.5 : 1) }));
    setOrder(keyed.sort((a, b) => a.w - b.w).map((x) => x.i)); // eslint-disable-line react-hooks/set-state-in-effect -- random order only in the browser
  }, [reviews]);
  useEffect(() => {
    if (hold || reduce) return;
    const id = setTimeout(() => setK((v) => (v + 1) % order.length), 6000);
    return () => clearTimeout(id);
  }, [k, hold, reduce, order.length]);

  const r = reviews[order[k]];
  const next = useMemo(() => [1, 2, 3].map((d) => reviews[order[(k + d) % order.length]]), [k, order, reviews]);
  const five = reviews.filter((x) => x.rating === 5).length;

  return (
    <section className="mx-auto max-w-[1240px] px-4 py-20 md:px-6 md:py-28"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)} onPointerLeave={() => setHold(false)}
      onFocusCapture={() => setHold(true)} onBlurCapture={() => setHold(false)}>
      <In className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <h2 className="display text-[clamp(2.2rem,min(calc(4.4*var(--vw)),calc(7.04*var(--vh))),3.8rem)] leading-[1]">{title}</h2>
        <p className="max-w-sm text-[15px] text-[var(--muted)]">
          <span className="mr-1 tracking-[0.1em] text-[#f5b301]" aria-hidden>★★★★★</span>{five} five-star reviews from people I worked with. More on <a href={site.links.reviews} target="_blank" rel="noreferrer" className="underline underline-offset-4">Yatri Cloud</a>.
          {" "}<Link href="/review" className="underline underline-offset-4">Leave a review</Link>
        </p>
      </In>
      <div className="grid gap-3 md:grid-cols-[1.6fr_1fr]">
        <div className="relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[32px] bg-white p-7 ring-1 ring-black/[0.06] md:p-10">
          <span aria-hidden className="absolute -right-4 -top-10 select-none text-[220px] leading-none text-[#f5b301]/20">&ldquo;</span>
          <AnimatePresence mode="wait">
            <motion.figure key={r.name + r.date} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.5, ease: EASE }} className="relative flex h-full flex-col justify-between gap-8">
              <blockquote className="text-[clamp(1.2rem,min(calc(2*var(--vw)),calc(3.2*var(--vh))),1.6rem)] font-medium leading-snug tracking-tight">{r.text}</blockquote>
              <figcaption className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#0b0b0b] text-[13px] font-semibold text-white">{initials(r.name)}</span>
                <span>
                  <span className="block text-[15px] font-semibold">{r.name}</span>
                  <span className="flex items-center gap-2 text-[13px] text-[var(--muted)]">{r.country && <>{FLAG[r.country] ?? ""} {r.country} </>}<span className="tracking-[0.1em] text-[#f5b301]" aria-label={`${r.rating} out of 5`}>{"★".repeat(r.rating)}</span></span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
          <div className="relative mt-8 flex items-center justify-between gap-4">
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-black/[0.06]">
              {!hold && !reduce && <motion.span key={k} className="block h-full origin-left rounded-full bg-[#0b0b0b]" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 6, ease: "linear" }} />}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => setK((v) => (v - 1 + order.length) % order.length)} aria-label="Previous review" className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-black/15">←</button>
              <button type="button" onClick={() => setK((v) => (v + 1) % order.length)} aria-label="Next review" className="grid h-10 w-10 place-items-center rounded-full bg-[#0b0b0b] text-white">→</button>
            </div>
          </div>
        </div>
        <div className="grid gap-3">
          <AnimatePresence initial={false} mode="popLayout">
            {next.map((x, i) => (
              <motion.button key={x.name + x.date} type="button" layout onClick={() => setK((v) => (v + i + 1) % order.length)}
                initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.45, ease: EASE }}
                className="rounded-[22px] bg-[var(--soft)] p-5 text-left ring-1 ring-black/[0.04] transition-colors hover:bg-white">
                <span className="line-clamp-2 block text-[14px] leading-relaxed">{x.text}</span>
                <span className="mt-2 flex items-center gap-1.5 text-[12px] text-[var(--muted)]"><span className="text-[#f5b301]" aria-hidden>{"★".repeat(x.rating)}</span>{x.name}{x.country && <> · {FLAG[x.country] ?? ""} {x.country}</>}</span>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
