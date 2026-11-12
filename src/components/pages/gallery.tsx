"use client";

/*
  /gallery: photos from talks, events, the desk, swag and portraits.
  Hero: two film strips drifting in opposite directions (pause on hover).
  Then a filterable masonry wall; any photo opens a lightbox with arrows, keys and swipe.
  Closes on an invite. Data and captions: src/lib/gallery.ts.
*/
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { EASE } from "../motion";
import { In } from "../sections";
import { photos, ordered, FEATURED, GALLERY_CATS, src, type GalleryCat, type Photo } from "@/lib/gallery";

const STRIP_A = ["cd-pune-stage", "ai-conclave-keynote", "constellation-hi", "sql-meetup", "aws-summit", "student-session", "namma-summit", "agentic-workshop"];
const STRIP_B = ["yt-500k", "constellation", "cd-pune-audience", "aws-startups", "how-i-passed", "ai-conclave", "innovation-hub", "student-qa"];

function Strip({ slugs, reverse = false }: { slugs: string[]; reverse?: boolean }) {
  const list = slugs.map((s) => photos.find((p) => p.slug === s)).filter(Boolean) as Photo[];
  return (
    <div className="group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      {[0, 1].map((k) => (
        <div key={k} aria-hidden={k === 1}
          className={`flex shrink-0 gap-3 pr-3 group-hover:[animation-play-state:paused] motion-reduce:animate-none ${reverse ? "animate-[gal-right_70s_linear_infinite]" : "animate-[gal-left_70s_linear_infinite]"}`}>
          {list.map((p) => {
            const cls = "relative block h-[calc(26*var(--vh))] min-h-[160px] overflow-hidden rounded-[20px] md:h-[calc(30*var(--vh))]";
            const img = <Image src={src(p)} alt={k === 1 ? "" : p.alt} fill sizes="(min-width: 768px) 30vw, 60vw" className="object-cover transition-transform duration-700 hover:scale-105" />;
            /* the second copy only closes the loop: plain images, no links */
            return k === 0
              ? <a key={p.slug} href={`#photo-${p.slug}`} className={cls} style={{ aspectRatio: `${p.w} / ${p.h}` }}>{img}</a>
              : <span key={p.slug} className={cls} style={{ aspectRatio: `${p.w} / ${p.h}` }}>{img}</span>;
          })}
        </div>
      ))}
    </div>
  );
}

function Lightbox({ list, i, setI }: { list: Photo[]; i: number | null; setI: (i: number | null) => void }) {
  const p = i === null ? null : list[i];
  const step = useCallback((d: number) => setI(i === null ? null : (i + d + list.length) % list.length), [i, list.length, setI]);
  useEffect(() => {
    if (i === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setI(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { html.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [i, step, setI]);
  if (typeof document === "undefined") return null;
  /* portal: <main> is its own stacking layer (z-10), so the overlay must live on <body> to sit above the nav and the sticky bar */
  return createPortal(
    <AnimatePresence>
      {p && (
        <motion.div key="lb" className="fixed inset-0 z-[90] flex flex-col bg-[#0b0b0b]/95 text-white" role="dialog" aria-modal="true" aria-label={p.alt}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <div className="flex items-center justify-between px-5 py-4 text-[13px] text-white/60">
            <span className="tabular-nums">{String(i! + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}</span>
            <button type="button" onClick={() => setI(null)} aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-[18px] hover:bg-white/20">×</button>
          </div>
          <div className="relative flex-1">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div key={p.slug} className="absolute inset-0 px-4 md:px-24"
                initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.35, ease: EASE }}
                drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.4}
                onDragEnd={(_, info) => { if (info.offset.x < -80) step(1); else if (info.offset.x > 80) step(-1); }}>
                <div className="relative h-full w-full">
                  <Image src={src(p)} alt={p.alt} fill sizes="100vw" className="object-contain" draggable={false} />
                </div>
              </motion.div>
            </AnimatePresence>
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-[20px] hover:bg-white/20 md:grid">←</button>
            <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute right-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-[20px] hover:bg-white/20 md:grid">→</button>
          </div>
          <div className="px-5 py-5 text-center">
            <p className="text-[16px] font-medium">{p.alt}</p>
            {(p.where || p.story) && <p className="mx-auto mt-1 max-w-xl text-[13px] text-white/60">{[p.where, p.story].filter(Boolean).join(" · ")}</p>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export function GalleryPage() {
  const [cat, setCat] = useState<"all" | GalleryCat>("all");
  const [open, setOpen] = useState<number | null>(null);
  const [more, setMore] = useState(false);
  const list = useMemo(() => (cat === "all" ? (more ? ordered : ordered.slice(0, FEATURED.length)) : photos.filter((p) => p.cat === cat)), [cat, more]);

  /* film strip links (#photo-<slug>) open the lightbox on the full list */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href^='#photo-']");
      if (!a) return;
      e.preventDefault();
      const slug = a.getAttribute("href")!.slice(7);
      setCat("all");
      setMore(true);
      setOpen(ordered.findIndex((p) => p.slug === slug));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <section className="sheet relative mx-2 mt-2 overflow-hidden pb-10 pt-32 md:mx-3 md:pb-14 md:pt-40">
        <div className="mx-auto mb-12 max-w-[1240px] px-5 md:mb-16 md:flex md:items-end md:justify-between md:gap-10 md:px-12">
          <h1 className="display text-[clamp(3rem,min(calc(7*var(--vw)),calc(11.2*var(--vh))),6.6rem)] leading-[0.92]">
            {["Stages, rooms", <span key="a" className="text-[var(--accent)]">and swag.</span>].map((l, i) => (
              <span key={i} className="block overflow-hidden pb-[0.04em]">
                <motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.1 + i * 0.1 }}>{l}</motion.span>
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-sm text-[16px] leading-relaxed text-[var(--muted)] md:mt-0 md:pb-3">
            Talks I gave, events I went to, the desk where I record and the kit people sent home with me.
          </p>
        </div>
        <div className="space-y-3">
          <Strip slugs={STRIP_A} />
          <Strip slugs={STRIP_B} reverse />
        </div>
      </section>

      <section className="mx-auto max-w-[1300px] px-3 py-16 md:px-6 md:py-24">
        <div className="-mx-3 mb-8 flex gap-2 overflow-x-auto px-3 md:mx-0 md:flex-wrap md:px-0" role="tablist" aria-label="Filter photos">
          {[{ id: "all" as const, label: "All" }, ...GALLERY_CATS].map((c) => {
            const n = c.id === "all" ? photos.length : photos.filter((p) => p.cat === c.id).length;
            const on = cat === c.id;
            return (
              <button key={c.id} type="button" role="tab" aria-selected={on} onClick={() => setCat(c.id)}
                className={`relative shrink-0 rounded-full px-4 py-2.5 text-[13px] font-medium transition-colors ${on ? "text-white" : "bg-white ring-1 ring-black/[0.06] hover:bg-[var(--soft)]"}`}>
                {on && <motion.span layoutId="gal-pill" className="absolute inset-0 rounded-full bg-[#0b0b0b]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="relative">{c.label} <span className={on ? "text-white/60" : "text-[var(--muted)]"}>{n}</span></span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="columns-2 gap-3 md:columns-3 lg:columns-4">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.button key={p.slug} type="button" layout onClick={() => setOpen(i)} aria-label={`Open: ${p.alt}`}
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.45, ease: EASE, delay: Math.min(i, 8) * 0.03 }}
                className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-[20px] bg-[var(--soft)] text-left">
                <Image src={src(p)} alt={p.alt} width={p.w} height={p.h} sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.04]" />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/70 to-transparent p-4 pt-10 text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="block text-[14px] font-medium leading-snug">{p.alt}</span>
                  {p.where && <span className="block text-[12px] text-white/70">{p.where}</span>}
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
        {cat === "all" && !more && (
          <div className="mt-8 text-center">
            <button type="button" onClick={() => setMore(true)}
              className="rounded-full bg-[#0b0b0b] px-6 py-3 text-[14px] font-medium text-white transition-transform hover:scale-[1.03]">
              Show all {photos.length} photos
            </button>
          </div>
        )}
      </section>

      <section className="mx-auto max-w-[1180px] px-4 pb-24 md:px-6">
        <In>
          <div className="grid gap-6 overflow-hidden rounded-[32px] bg-[#0b0b0b] text-white md:grid-cols-[1.2fr_1fr]">
            <div className="p-8 md:p-12">
              <h2 className="display text-[clamp(2rem,min(calc(3.6*var(--vw)),calc(5.76*var(--vh))),3.2rem)] leading-[1]">Want me at your event?</h2>
              <p className="mt-4 max-w-md text-[15px] text-white/70">Talks, workshops and hands-on sessions on cloud, AI and DevOps.</p>
              <div className="mt-8 flex flex-wrap gap-2">
                <a href="#contact-speak" className="rounded-full bg-white px-5 py-3 text-[14px] font-medium text-black">Invite me to speak</a>
                <a href="#contact-sponsor" className="rounded-full px-5 py-3 text-[14px] font-medium text-white ring-1 ring-white/30">Sponsor a session</a>
              </div>
            </div>
            <div className="relative min-h-[240px]">
              <Image src={src("cd-pune-audience")} alt="The audience at AWS Community Day Pune" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
            </div>
          </div>
        </In>
      </section>

      <Lightbox list={list} i={open} setI={setOpen} />
    </>
  );
}
