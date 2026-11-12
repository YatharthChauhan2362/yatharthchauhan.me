"use client";

/*
  Sticky CTA pinned to the bottom of every page: one line, a round side button and the main
  button in the page accent. It stays out of the way of the hero: it slides in once the
  visitor scrolls past most of the first screen, and slides out while the footer or an
  on-page form (#invite) is on screen, since those already ask the same thing.
  Per-page copy and links: src/lib/cta.ts. Rendered by Shell.
*/
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { EASE } from "./motion";
import { Mark } from "./Logo";
import { stickyCtas } from "@/lib/cta";

export function StickyCta({ world }: { world: string }) {
  const c = stickyCtas[world];
  const show = useShow();
  if (!c) return null;
  return (
    <motion.div initial={false} animate={show ? { y: 0, opacity: 1 } : { y: 90, opacity: 0 }} transition={{ duration: 0.45, ease: EASE }}
      aria-hidden={!show} inert={!show}
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto flex max-w-[520px] items-center gap-2 rounded-full bg-white/95 p-1.5 pl-5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.08] backdrop-blur md:bottom-5">
      <p className="hidden flex-1 text-[13px] leading-tight sm:block">
        <span className="font-semibold">{c.lead}</span> <span className="text-[var(--muted)]">{c.rest}</span>
      </p>
      <a href={c.side.href} target="_blank" rel="noreferrer" aria-label={c.side.label}
        className="mark-host grid h-11 w-11 shrink-0 place-items-center rounded-full ring-1 ring-black/10 transition-colors hover:bg-[var(--soft)]">
        <Mark name={c.side.mark} size={20} />
      </a>
      <a href={c.href} target={c.href.startsWith("#") ? undefined : "_blank"} rel={c.sponsored ? "sponsored noopener" : "noreferrer"}
        className="group flex flex-1 items-center justify-between gap-3 rounded-full bg-[#0b0b0b] py-2 pl-5 pr-2 text-[13px] font-medium text-white sm:flex-none">
        {c.cta}
        <span className={`grid h-7 w-7 place-items-center rounded-full ${world === "home" ? "bg-[linear-gradient(135deg,#2b6bff,#7c5cff)]" : world === "youtube" ? "bg-[#ff0033]" : "bg-[var(--accent)]"} transition-transform duration-300 group-hover:-rotate-45`}>
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden><path d="M3 8h10M9 4l4 4-4 4" /></svg>
        </span>
      </a>
    </motion.div>
  );
}

/* past the hero, and no footer or on-page form in view */
function useShow() {
  const [past, setPast] = useState(false);
  const [blocked, setBlocked] = useState(false);
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setBlocked(seen.size > 0);
    });
    document.querySelectorAll("footer, #invite").forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);
  return past && !blocked;
}
