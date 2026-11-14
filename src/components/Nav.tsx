"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { Mark } from "./Logo";
import { BrandMark } from "./Brand";
import { Frost } from "./hero";

function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () => setT(new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit" }));
    f();
    const id = setInterval(f, 30000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{t}</span>;
}

const ROLES = ["Yatharth", "AI engineer", "Founder", "YouTuber", "UX designer", "Trainer"];

/* Name in the pill: starts as "Yatharth", then rolls through his roles. Fixed width so the pill never resizes. */
function RoleName() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % ROLES.length), 2400);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-block h-[1.2em] w-[108px] overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={i} className={`absolute left-0 top-0 whitespace-nowrap ${i ? "text-black/60" : ""}`}
          initial={{ y: "100%", opacity: 0 }} animate={{ y: "0%", opacity: 1 }} exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
          {ROLES[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const SPRING = { type: "spring", stiffness: 380, damping: 38, mass: 0.9 } as const;

const MENU = [
  { href: "/youtube", short: "YouTube" },
  { href: "/business", short: "Business" },
  { href: "/personal-brand", short: "Personal brand" },
  { href: "/developer", short: "Developer" },
  { href: "/design", short: "Design" },
  { href: "/training", short: "Training" },
];

export function Nav() {
  const path = usePathname();
  /* on /personal-brand every booking button opens the free personal brand call */
  const bookHref = path?.startsWith("/personal-brand") ? site.links.brandCall : site.links.book;
  const [open, setOpen] = useState(false);
  const headRef = useRef<HTMLDivElement>(null);
  const [closedW, setClosedW] = useState(0);
  const [openW, setOpenW] = useState(640);
  const toggle = () => {
    if (!open) {
      setClosedW(headRef.current?.offsetWidth ?? 0); // width of the closed pill, the size we grow from and shrink back to
      setOpenW(Math.min(window.innerWidth * 0.92, 640));
    }
    setOpen((o) => !o);
  };

  return (
    <>
      {/* corner meta, scrolls away with the page */}
      <div className="absolute inset-x-0 top-0 z-30 hidden items-start justify-between px-8 pt-7 md:flex">
        <div className="relative isolate text-[14px] leading-tight">
          <Frost className="-inset-x-6 -inset-y-4" />
          <span>
            <span className="block font-medium">Bengaluru, India</span>
            <span className="block tabular-nums text-[var(--muted)]"><Clock /> IST</span>
          </span>
        </div>
        <div className="relative isolate flex gap-1.5">
          <Frost className="-inset-x-6 -inset-y-4" />
          {[
            { n: "linkedin", h: site.links.linkedin },
            { n: "youtube", h: site.links.subscribe },
            { n: "instagram", h: site.links.instagram },
            { n: "x", h: site.links.x },
            { n: "github", h: site.links.github },
          ].map((s) => (
            <a key={s.n} href={s.h} target="_blank" rel="noreferrer" aria-label={s.n} className="mark-host grid h-10 w-10 place-items-center rounded-full border border-black/15 transition-colors hover:bg-white">
              <Mark name={s.n} size={17} mono />
            </a>
          ))}
        </div>
      </div>

      {/* floating dark pill */}
      {/* full-width strip only centres the pill; it must not block clicks on the page under it */}
      <div className="pointer-events-none fixed inset-x-0 top-5 z-50 flex justify-center px-4">
        <motion.nav initial={false} animate={{ borderRadius: open ? 28 : 22 }} transition={SPRING} className="pointer-events-auto overflow-hidden bg-white/70 text-[#0b0b0b] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.25)] ring-1 ring-white/80 backdrop-blur-xl backdrop-saturate-150 [box-shadow:inset_0_1px_0_rgba(255,255,255,0.9),0_12px_40px_-12px_rgba(0,0,0,0.25)]">
          <motion.div ref={headRef} initial={false} animate={{ padding: open ? "16px 16px 8px 16px" : "6px 6px 6px 6px" }} transition={SPRING} className="flex items-center justify-between gap-6">
            <Link href="/" aria-label="Home" className="display flex items-center gap-2 pr-1 text-[17px] tracking-tight"
              onClick={(e) => {
                setOpen(false);
                /* already home: a link to the same page does nothing, so go back to the top */
                if (path === "/") { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }
              }}>
              <BrandMark size={30} ring="dark" />
              <RoleName />
            </Link>
            <div className="flex items-center gap-1">
              <a href={bookHref} target="_blank" rel="noreferrer" className={`rounded-full bg-[#0b0b0b] px-3.5 py-1.5 text-[12px] text-white transition-[opacity,background-color] hover:bg-black/80 ${open ? "pointer-events-none opacity-0" : "opacity-100"}`} tabIndex={open ? -1 : 0}>
                Book a call
              </a>
              <button onClick={toggle} aria-label="Menu" aria-expanded={open} className="grid h-8 w-8 place-items-center rounded-full bg-black/[0.06] outline-none transition-colors hover:bg-black/[0.1] focus-visible:ring-2 focus-visible:ring-black/30">
                <span className="relative block h-2.5 w-3.5">
                  <span className={`absolute left-0 h-px w-3.5 bg-[#0b0b0b] transition-transform duration-300 ${open ? "top-1 rotate-45" : "top-0"}`} />
                  <span className={`absolute left-0 h-px w-3.5 bg-[#0b0b0b] transition-transform duration-300 ${open ? "top-1 -rotate-45" : "top-2"}`} />
                </span>
              </button>
            </div>
          </motion.div>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div initial={{ height: 0, width: closedW, opacity: 0 }} animate={{ height: "auto", width: openW, opacity: 1, transition: { height: SPRING, width: SPRING, opacity: { duration: 0.25, delay: 0.08 } } }} exit={{ height: 0, width: closedW, opacity: 0, transition: { height: SPRING, width: SPRING, opacity: { duration: 0.15 } } }}
                className="overflow-hidden">
                <ul className="grid grid-cols-2 gap-1.5 px-3 pb-1.5 pt-2 md:grid-cols-3">
                  {MENU.map((w, i) => {
                    const on = path === w.href;
                    return (
                      <motion.li key={w.href} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 + i * 0.03, duration: 0.35 }}>
                        <Link href={w.href} onClick={() => setOpen(false)}
                          className={`group flex h-full items-center justify-between rounded-[14px] px-4 py-4 transition-colors ${on ? "bg-[#0b0b0b] text-white ring-1 ring-inset ring-black" : "bg-white/60 text-[#0b0b0b] ring-1 ring-inset ring-black/[0.06] hover:bg-white"}`}>
                          <span className="text-[16px] font-medium tracking-tight">{w.short}</span>
                          <span className={`text-[14px] transition-transform duration-300 group-hover:-rotate-45 ${on ? "text-white" : "text-black/25 group-hover:text-black"}`} aria-hidden>→</span>
                        </Link>
                      </motion.li>
                    );
                  })}
                  <motion.li className="col-span-full" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 + MENU.length * 0.03, duration: 0.35 }}>
                    <Link href="/free-certifications" onClick={() => setOpen(false)}
                      className={`group flex items-center justify-between rounded-[14px] py-3 pl-4 pr-3 transition-colors ${path === "/free-certifications" ? "bg-[#0b0b0b] text-white ring-1 ring-inset ring-black" : "bg-white/60 text-[#0b0b0b] ring-1 ring-inset ring-black/[0.06] hover:bg-white"}`}>
                      <span className="text-[16px] font-medium tracking-tight">Free this week</span>
                      <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${path === "/free-certifications" ? "bg-white text-black" : "bg-[#0d9488] text-white"}`}>Vouchers and credits</span>
                    </Link>
                  </motion.li>
                  <motion.li className="col-span-full grid gap-1.5 sm:grid-cols-2 md:grid-cols-3" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 + MENU.length * 0.03, duration: 0.35 }}>
                    <Link href="/art" onClick={() => setOpen(false)}
                      className={`group flex items-center justify-between h-full rounded-[14px] py-2.5 pl-4 pr-2.5 transition-colors ${path === "/art" ? "bg-[#0b0b0b] text-white ring-1 ring-inset ring-black" : "bg-white/60 text-[#0b0b0b] ring-1 ring-inset ring-black/[0.06] hover:bg-white"}`}>
                      <span className="text-[16px] font-medium tracking-tight">Art</span>
                      <span className="flex items-center" aria-hidden>
                        {["lion", "father", "cat", "mahadev"].map((s, k) => (
                          <span key={s} className="-ml-2 block [&:nth-child(n+3)]:hidden md:[&:nth-child(n+3)]:block h-9 w-9 overflow-hidden rounded-[8px] bg-white bg-cover bg-center ring-2 ring-white transition-transform duration-300 group-hover:-translate-y-0.5"
                            style={{ backgroundImage: `url(/art/thumb/${s}.jpg)`, rotate: `${(k - 1.5) * 5}deg`, transitionDelay: `${k * 40}ms` }} />
                        ))}
                      </span>
                    </Link>
                    <Link href="/gallery" onClick={() => setOpen(false)}
                      className={`group flex h-full items-center justify-between rounded-[14px] py-2.5 pl-4 pr-2.5 transition-colors ${path === "/gallery" ? "bg-[#0b0b0b] text-white ring-1 ring-inset ring-black" : "bg-white/60 text-[#0b0b0b] ring-1 ring-inset ring-black/[0.06] hover:bg-white"}`}>
                      <span className="text-[16px] font-medium tracking-tight">Gallery</span>
                      <span className="flex items-center" aria-hidden>
                        {["cd-pune-stage", "aws-summit", "constellation-hi", "yt-500k"].map((s, k) => (
                          <span key={s} className="-ml-2 block h-9 w-9 overflow-hidden rounded-[8px] bg-white bg-cover bg-center ring-2 ring-white transition-transform duration-300 group-hover:-translate-y-0.5 [&:nth-child(n+3)]:hidden md:[&:nth-child(n+4)]:hidden md:[&:nth-child(3)]:block"
                            style={{ backgroundImage: `url(/img/gallery/thumb/${s}.jpg)`, rotate: `${(k - 1.5) * 5}deg`, transitionDelay: `${k * 40}ms` }} />
                        ))}
                      </span>
                    </Link>
                    <Link href="/tools" onClick={() => setOpen(false)}
                      className={`mark-host group flex h-full items-center justify-between rounded-[14px] py-2.5 pl-4 pr-2.5 transition-colors ${path === "/tools" ? "bg-[#0b0b0b] text-white ring-1 ring-inset ring-black" : "bg-white/60 text-[#0b0b0b] ring-1 ring-inset ring-black/[0.06] hover:bg-white"}`}>
                      <span className="text-[16px] font-medium tracking-tight">How I&apos;d prepare</span>
                      <span className="flex items-center" aria-hidden>
                        {["kubernetes", "docker", "terraform", "linux"].map((m, k) => (
                          <span key={m} className="-ml-2 grid h-9 w-9 place-items-center rounded-full bg-white ring-2 ring-white shadow-[0_4px_10px_-6px_rgba(0,0,0,0.3)] transition-transform duration-300 group-hover:-translate-y-0.5 [&:nth-child(n+3)]:hidden"
                            style={{ transitionDelay: `${k * 40}ms` }}>
                            <Mark name={m} size={18} />
                          </span>
                        ))}
                      </span>
                    </Link>
                  </motion.li>
                </ul>
                <div className="mx-3 mt-1.5 flex items-center justify-between border-t border-black/[0.07] pb-3 pt-3">
                  <div className="flex gap-1">
                    {site.socials.map((s) => (
                      <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="grid h-8 w-8 place-items-center rounded-full text-black/45 transition-colors hover:bg-black/[0.06] hover:text-black">
                        <Mark name={s.mark} size={13} mono />
                      </a>
                    ))}
                  </div>
                  <a href={bookHref} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 rounded-full bg-[#0b0b0b] py-1.5 pl-4 pr-1.5 text-[13px] font-medium text-white">
                    Book a call
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-[12px] text-black transition-transform duration-300 group-hover:-rotate-45" aria-hidden>→</span>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      </div>
    </>
  );
}
