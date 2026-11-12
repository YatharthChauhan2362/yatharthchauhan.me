"use client";

/*
  Minimal section kit. Light canvas, white sheets, tiny uppercase labels, real logos.
  Pages compose these; --accent is the only thing that changes per world.
*/

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useTransform, type MotionValue } from "motion/react";
import { useRef, useState, type ReactNode } from "react";
import { Counter, Marquee, EASE, useScrollProgress } from "./motion";
import { Mark } from "./Logo";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { StickyCta } from "./StickyCta";
import { LeadModal } from "./LeadModal";
import { site, testimonials } from "@/lib/site";

/* ---------- shell ---------- */
export function Shell({ world = "home", children }: { world?: string; children: ReactNode }) {
  return (
    <div data-world={world} className="relative min-h-[calc(100*var(--vh))] overflow-x-clip bg-[var(--bg)] text-[var(--ink)]">
      <Nav />
      <main className="relative z-10">{children}</main>
      <Footer />
      <StickyCta world={world} />
      <LeadModal world={world} />
    </div>
  );
}

export function Sheet({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`sheet relative mx-2 my-2 overflow-hidden md:mx-3 ${className}`}>
      {children}
    </section>
  );
}

export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`label text-center ${className}`}>{children}</p>;
}

export function Arrow({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

/* ---------- buttons ---------- */
export function Button({ href, children, tone = "dark" }: { href: string; children: ReactNode; tone?: "dark" | "light" }) {
  const ext = href.startsWith("http") || href.startsWith("mailto");
  const pill = tone === "dark" ? "bg-[#0b0b0b] text-white" : "bg-white text-[#0b0b0b] ring-1 ring-black/10";
  const inner = (
    <>
      <span className={`rounded-full px-5 py-3 text-[13px] font-medium ${pill}`}>{children}</span>
      <span className="grid h-[42px] w-[42px] place-items-center rounded-full bg-[var(--accent)] text-white transition-transform duration-300 group-hover:translate-x-1 group-hover:-rotate-45">
        <Arrow />
      </span>
    </>
  );
  const c = "group inline-flex items-center gap-1";
  return ext ? (
    <a href={href} target="_blank" rel="noreferrer" className={c}>{inner}</a>
  ) : (
    <Link href={href} className={c}>{inner}</Link>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const ext = href.startsWith("http");
  return (
    <a href={href} target={ext ? "_blank" : undefined} rel="noreferrer" className="label inline-block border-b border-current pb-0.5 transition-opacity hover:opacity-60">
      {children}
    </a>
  );
}

/* Numbers inside sentences: same blue-to-violet gradient everywhere on the site */
export function Num({ children }: { children: ReactNode }) {
  return <span className="bg-gradient-to-r from-[#2b6bff] to-[#7c5cff] bg-clip-text text-transparent">{children}</span>;
}

/* ---------- reveal ---------- */
export function In({ children, delay = 0, className = "", y = 24 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, ease: EASE, delay }}>
      {children}
    </motion.div>
  );
}

/* words go from gray to ink as they scroll through the viewport */
export function ReadOut({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const scrollYProgress = useScrollProgress(ref, ["start 80%", "end 50%"]);
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} p={scrollYProgress} r={[i / words.length, (i + 1) / words.length]}>{w}</Word>
      ))}
    </p>
  );
}
function Word({ children, p, r }: { children: string; p: MotionValue<number>; r: [number, number] }) {
  const opacity = useTransform(p, r, [0.18, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/* ---------- inner page hero (Signal style) ---------- */
export function PageHero({ title, sub, cta, ctaHref = site.links.book, children }: { eyebrow?: string; title: string; sub: string; cta: string; ctaHref?: string; children?: ReactNode }) {
  return (
    <div className="px-5 pb-6 pt-36 md:pt-44">
      <In delay={0.05}><h1 className="display mx-auto max-w-4xl text-center text-[clamp(2.6rem,min(calc(6.4*var(--vw)),calc(10.24*var(--vh))),5.6rem)]">{title}</h1></In>
      <In delay={0.1}><p className="mx-auto mt-6 max-w-md text-center text-[15px] leading-relaxed text-[var(--muted)]">{sub}</p></In>
      <In delay={0.15} className="mt-8 flex justify-center"><Button href={ctaHref}>{cta}</Button></In>
      {children ? <In delay={0.25} className="mx-auto mt-16 max-w-[1180px]">{children}</In> : null}
    </div>
  );
}

/* ---------- floating logo bubbles ---------- */
export function Bubbles({ items }: { items: { name: string; x: string; y: string; size: number }[] }) {
  return (
    <>
      {items.map((b, i) => (
        <motion.div key={b.name + i} className="bubble absolute grid place-items-center" style={{ left: b.x, top: b.y, width: b.size, height: b.size }}
          initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 180, damping: 18, delay: i * 0.06 }}>
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4 + (i % 3), repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}>
            <Mark name={b.name} size={Math.round(b.size * 0.38)} />
          </motion.div>
        </motion.div>
      ))}
    </>
  );
}

/* ---------- service accordion stack (Aigenix style) ---------- */
export type Service = { title: string; body: string; tags: string[]; mark?: string };
export function ServiceStack({ items }: { items: Service[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="mx-auto w-full max-w-[460px] overflow-hidden rounded-[22px] bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.25)] ring-1 ring-black/[0.06]">
      {items.map((s, i) => (
        <div key={s.title} className={i ? "border-t border-black/[0.06]" : ""}>
          <button onClick={() => setOpen(i)} onMouseEnter={() => setOpen(i)} className="flex w-full items-center gap-3 px-6 py-5 text-left">
            {s.mark ? <Mark name={s.mark} size={18} /> : <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />}
            <span className="flex-1 text-[19px] font-medium tracking-tight">{s.title}</span>
            <span className="flex gap-1">
              {items.map((_, k) => (
                <span key={k} className={`h-1 w-1 rounded-full ${k === i ? "bg-black" : "bg-black/20"}`} />
              ))}
            </span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }} className="overflow-hidden">
                <p className="px-6 text-[12px] leading-relaxed text-[var(--muted)]">{s.body}</p>
                <div className="flex flex-wrap gap-1.5 px-6 pb-6 pt-4">
                  {s.tags.map((t) => (
                    <span key={t} className="label rounded-full px-2.5 py-1 text-[9px] ring-1 ring-black/10">{t}</span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

/* ---------- expertise rows (Signal style) ---------- */
export function Rows({ items }: { items: { title: string; body: string; meta: string }[] }) {
  return (
    <div className="border-t border-black/[0.08]">
      {items.map((r, i) => (
        <In key={r.title} delay={i * 0.04}>
          <div className="group grid gap-2 border-b border-black/[0.08] py-7 md:grid-cols-[1fr_1.2fr_auto] md:gap-10">
            <h3 className="text-[22px] font-medium tracking-tight transition-colors group-hover:text-[var(--accent)]">{r.title}</h3>
            <p className="max-w-sm text-[13px] leading-relaxed text-[var(--muted)]">{r.body}</p>
            <p className="text-[12px] font-medium md:text-right">{r.meta}</p>
          </div>
        </In>
      ))}
    </div>
  );
}

/* ---------- section intro: label left, heading right ---------- */
export function Intro({ label, title, className = "" }: { label: string; title: ReactNode; className?: string }) {
  return (
    <div className={`mb-12 grid gap-4 md:grid-cols-[1fr_2fr] ${className}`}>
      <p className="flex items-center gap-2 text-[12px]"><Spark /> {label}</p>
      <In><h2 className="display max-w-2xl text-[clamp(2rem,min(calc(3.6*var(--vw)),calc(5.76*var(--vh))),3.2rem)]">{title}</h2></In>
    </div>
  );
}
export function Spark() {
  return (
    <svg viewBox="0 0 12 12" className="h-3 w-3 text-[var(--accent)]" aria-hidden>
      <path d="M6 0c.4 3.5 2.1 5.6 6 6-3.9.4-5.6 2.5-6 6-.4-3.5-2.1-5.6-6-6 3.9-.4 5.6-2.5 6-6Z" fill="currentColor" />
    </svg>
  );
}

/* ---------- stat trio ---------- */
export function StatTrio({ items }: { items: { value: number; suffix?: string; decimals?: number; label: string }[] }) {
  return (
    <div className={`grid gap-12 ${items.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
      {items.map((s, i) => (
        <In key={s.label} delay={i * 0.08} className="text-center">
          <p className="display text-[clamp(3.2rem,min(calc(5.6*var(--vw)),calc(8.96*var(--vh))),5rem)]"><Counter to={s.value} suffix={s.suffix} decimals={s.decimals} /></p>
          <p className="label mx-auto mt-4 max-w-[200px]">{s.label}</p>
        </In>
      ))}
    </div>
  );
}

/* ---------- logo cards (awards style) ---------- */
export function LogoCards({ items }: { items: { mark: string; label: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
      {items.map((c, i) => (
        <In key={c.label} delay={(i % 4) * 0.05}>
          <div className="flex aspect-[4/3] flex-col items-center justify-center gap-5 rounded-2xl bg-white p-4 text-center shadow-[0_20px_40px_-30px_rgba(0,0,0,0.3)] ring-1 ring-black/[0.04] transition-transform duration-500 hover:-translate-y-1">
            <Mark name={c.mark} size={44} />
            <p className="label max-w-[160px] leading-snug">{c.label}</p>
          </div>
        </In>
      ))}
    </div>
  );
}

/* ---------- sticky image + list (featured works) ---------- */
export function WorkShowcase({ items }: { items: { name: string; kind: string; href: string; img?: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const scrollYProgress = useScrollProgress(ref, ["start center", "end center"]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.max(0, Math.min(items.length - 1, Math.floor(v * items.length)))));
  const cur = items[active];
  return (
    <div ref={ref} className="grid gap-10 md:grid-cols-2">
      <div className="top-28 hidden h-[calc(70*var(--vh))] md:sticky md:block">
        <div className="relative h-full overflow-hidden rounded-[28px] bg-[var(--soft)]">
          <AnimatePresence mode="popLayout">
            <motion.div key={active} className="absolute inset-0" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease: EASE }}>
              {cur.img ? (
                <Image src={cur.img} alt={cur.name} fill sizes="50vw" className="object-cover object-top" />
              ) : (
                <div className="dots grid h-full place-items-center">
                  <p className="display text-6xl text-black/15">{cur.name}</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="flex flex-col justify-center py-[calc(10*var(--vh))] md:py-[calc(20*var(--vh))]">
        {items.map((w, i) => (
          <a key={w.name} href={w.href} target="_blank" rel="noreferrer" onMouseEnter={() => setActive(i)} className="block">
            <span className={`display block text-center text-[clamp(2.4rem,min(calc(4.6*var(--vw)),calc(7.36*var(--vh))),4.2rem)] transition-colors duration-500 ${i === active ? "text-[var(--ink)]" : "text-black/20"}`}>
              {w.name}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

/* ---------- process: numbered steps ---------- */
export function Steps({ items }: { items: { title: string; body: string }[] }) {
  const words = ["One", "Two", "Three", "Four", "Five"];
  return (
    <div className="grid gap-2 md:grid-cols-4">
      {items.map((s, i) => (
        <In key={s.title} delay={i * 0.07}>
          <div className="flex h-full min-h-[240px] flex-col justify-between rounded-[24px] bg-white p-6 ring-1 ring-black/[0.05]">
            <div className="flex items-center justify-between">
              <p className="label">{s.title}</p>
              <p className="text-[11px] text-[var(--muted)]">0{i + 1}</p>
            </div>
            <div>
              <p className="display text-4xl font-medium">{words[i]}</p>
              <p className="label mt-4 leading-relaxed text-[var(--muted)]">{s.body}</p>
            </div>
          </div>
        </In>
      ))}
    </div>
  );
}

/* ---------- pricing ---------- */
export type Plan = { name: string; price: string; unit?: string; blurb: string; points: string[]; href: string; cta: string; featured?: boolean };
export function Pricing({ plans }: { plans: Plan[] }) {
  return (
    <div className={`grid gap-2 ${plans.length === 2 ? "md:grid-cols-2" : plans.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
      {plans.map((p, i) => (
        <In key={p.name} delay={i * 0.06}>
          <div className={`flex h-full flex-col rounded-[28px] p-7 ${p.featured ? "bg-[var(--accent)] text-white" : "bg-white ring-1 ring-black/[0.06]"}`}>
            <p className="label">{p.name}</p>
            <p className="display mt-10 text-[40px]">
              {p.price}
              {p.unit ? <span className="ml-1 text-[13px] font-normal tracking-normal opacity-60">{p.unit}</span> : null}
            </p>
            <p className="label mt-3 leading-relaxed opacity-70">{p.blurb}</p>
            <ul className="mt-8 flex-1 space-y-2.5">
              {p.points.map((x) => (
                <li key={x} className="label flex gap-2"><span>+</span>{x}</li>
              ))}
            </ul>
            <a href={p.href} target="_blank" rel="noreferrer" className={`label mt-10 block rounded-full py-3.5 text-center transition-opacity hover:opacity-80 ${p.featured ? "bg-white text-black" : "bg-black text-white"}`}>
              {p.cta}
            </a>
          </div>
        </In>
      ))}
    </div>
  );
}

/* ---------- FAQ pills ---------- */
export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="mx-auto max-w-[560px] space-y-2">
      {items.map((it, i) => (
        <div key={it.q} className="overflow-hidden rounded-[18px] bg-white ring-1 ring-black/[0.06]">
          <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-medium">
            {it.q}
            <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="text-lg font-light text-[var(--muted)]">+</motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }} className="overflow-hidden px-5 pb-5 text-[13px] leading-relaxed text-[var(--muted)]">
                {it.a}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

/* ---------- tilted accent band (Signal style) ---------- */
export function Band({ text }: { text: string }) {
  return (
    <div className="relative z-20 py-10">
      <div className="-rotate-2 bg-[var(--accent)] py-4 text-white">
        <Marquee speed={3}>
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="display flex items-center whitespace-nowrap px-6 text-[clamp(1.6rem,min(calc(3*var(--vw)),calc(4.8*var(--vh))),2.6rem)] font-medium">
              {text}
              <svg viewBox="0 0 12 12" className="ml-12 h-6 w-6" aria-hidden><path d="M6 0c.4 3.5 2.1 5.6 6 6-3.9.4-5.6 2.5-6 6-.4-3.5-2.1-5.6-6-6 3.9-.4 5.6-2.5 6-6Z" fill="currentColor" /></svg>
            </span>
          ))}
        </Marquee>
      </div>
    </div>
  );
}

/* ---------- metric bento (case study) ---------- */
export function Metrics({ items, img, children }: { items: { big: string; title: string; body: string }[]; img?: string; children?: ReactNode }) {
  return (
    <div className="grid gap-2 md:grid-cols-[1.4fr_1fr]">
      <div className="relative min-h-[360px] overflow-hidden rounded-[28px] bg-[var(--soft)]">
        {img ? <Image src={img} alt="" fill sizes="60vw" className="object-cover object-top" /> : children ?? <div className="dots h-full" />}
      </div>
      <div className="grid gap-2">
        {items.map((m, i) => (
          <In key={m.title} delay={i * 0.06}>
            <div className={`flex h-full min-h-[140px] flex-col justify-between rounded-[22px] p-5 ${i === 0 ? "bg-[var(--accent)] text-white" : "bg-white ring-1 ring-black/[0.05]"}`}>
              <div className="flex items-start justify-between">
                <p className="display text-[34px] font-medium">{m.big}</p>
                <span className="opacity-60"><Spark /></span>
              </div>
              <div>
                <p className="text-[13px] font-medium">{m.title}</p>
                <p className="text-[12px] opacity-60">{m.body}</p>
              </div>
            </div>
          </In>
        ))}
      </div>
    </div>
  );
}

/* ---------- testimonials (renders only real ones from site.ts) ---------- */
export function Testimonials({ world }: { world?: string }) {
  const list = testimonials.filter((t) => !world || !t.world || t.world === world);
  const [i, setI] = useState(0);
  if (!list.length) return null;
  const t = list[i % list.length];
  return (
    <div className="mx-auto max-w-2xl text-center">
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
          <p className="display text-[clamp(1.4rem,min(calc(2.4*var(--vw)),calc(3.84*var(--vh))),2rem)] font-medium leading-tight">&ldquo;{t.quote}&rdquo;</p>
          <p className="label mt-8">{t.name}</p>
          <p className="label mt-1 text-[var(--muted)]">{t.role}</p>
        </motion.div>
      </AnimatePresence>
      {list.length > 1 && <button onClick={() => setI(i + 1)} className="label mt-8 border-b border-current">Next</button>}
    </div>
  );
}

/* ---------- closing CTA ---------- */
export function Closing({ title, sub, cta = "Book a call", href = site.links.book }: { title: string; sub?: string; cta?: string; href?: string }) {
  return (
    <div className="px-5 py-28 text-center md:py-36">
      <In><h2 className="display mx-auto max-w-3xl text-[clamp(2.4rem,min(calc(5.4*var(--vw)),calc(8.64*var(--vh))),4.6rem)]">{title}</h2></In>
      {sub ? <p className="mx-auto mt-6 max-w-sm text-[14px] leading-relaxed text-[var(--muted)]">{sub}</p> : null}
      <div className="mt-10 flex justify-center"><Button href={href}>{cta}</Button></div>
    </div>
  );
}

export function Newsletter() {
  const action = process.env.NEXT_PUBLIC_NEWSLETTER_ACTION;
  if (!action) {
    return (
      <div className="flex flex-wrap gap-2">
        <a href={site.links.whatsapp} target="_blank" rel="noreferrer" className="label rounded-full bg-black px-4 py-3 text-white">Join on WhatsApp</a>
        <a href={site.links.telegram} target="_blank" rel="noreferrer" className="label rounded-full px-4 py-3 ring-1 ring-black/15">Join on Telegram</a>
      </div>
    );
  }
  return (
    <form action={action} method="post" target="_blank" className="flex rounded-full bg-white/10 p-1 ring-1 ring-white/15">
      <label htmlFor="nl" className="sr-only">Email</label>
      <input id="nl" name="email" type="email" required placeholder="you@email.com" className="min-w-0 flex-1 bg-transparent px-4 text-[13px] outline-none" />
      <button className="label rounded-full bg-white px-4 py-3 text-black">Subscribe</button>
    </form>
  );
}
