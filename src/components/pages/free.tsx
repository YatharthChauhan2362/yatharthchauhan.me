"use client";

/*
  /free: "Free this week". Deal tickets sorted by deadline, filter by kind, live countdowns.
  Data: src/lib/free.ts (verified on official pages). Dates are computed after mount so the
  prerendered HTML never disagrees with the visitor's clock.
*/
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE } from "../motion";
import { Mark } from "../Logo";
import { In } from "../sections";
import { site } from "@/lib/site";
import { freeItems, FREE_UPDATED, type FreeItem, type FreeKind } from "@/lib/free";

const KINDS: ("All" | FreeKind)[] = ["All", "Voucher", "Credits", "Students", "Hackathon"];
const DAY = 86_400_000;
const fmtDate = (iso: string) => new Date(iso + "T00:00:00+05:30").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
/* days left until the end of the deadline day in IST; null = ongoing */
const daysLeft = (iso: string | null, now: number) => (iso ? Math.ceil((new Date(iso + "T23:59:59+05:30").getTime() - now) / DAY) : null);

function useNow() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now()); // eslint-disable-line react-hooks/set-state-in-effect -- clock only exists in the browser
    const id = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(id);
  }, []);
  return now;
}

const Arrow = () => <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden><path d="M3 8h10M9 4l4 4-4 4" /></svg>;

function Deadline({ item, now }: { item: FreeItem; now: number | null }) {
  if (!item.deadline) return <span className="rounded-full bg-[var(--soft)] px-3 py-1 text-[12px] font-medium">Ongoing</span>;
  const d = now === null ? null : daysLeft(item.deadline, now);
  const urgent = d !== null && d <= 3;
  return (
    <span className={`rounded-full px-3 py-1 text-[12px] font-medium tabular-nums ${urgent ? "bg-[var(--accent)] text-white" : "bg-[var(--soft)]"}`}>
      {d === null ? `Ends ${fmtDate(item.deadline)}` : d <= 0 ? "Ends today" : d === 1 ? "Ends tomorrow" : `${d} days left`}
    </span>
  );
}

function Ticket({ item, now, i }: { item: FreeItem; now: number | null; i: number }) {
  return (
    <motion.article layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: EASE, delay: Math.min(i, 6) * 0.05 }}
      className="mark-host group relative overflow-hidden rounded-[28px] bg-white ring-1 ring-black/[0.06]">
      <div className="grid gap-6 p-6 md:grid-cols-[1fr_auto] md:p-8">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--soft)]"><Mark name={item.mark} size={22} /></span>
            <span className="text-[13px] text-[var(--muted)]">{item.vendor} · {item.kind}</span>
            <Deadline item={item} now={now} />
          </div>
          <h2 className="display mt-5 text-[clamp(1.6rem,min(calc(2.6*var(--vw)),calc(4.16*var(--vh))),2.2rem)] leading-[1.05]">{item.title}</h2>
          <p className="mt-2 text-[17px] font-medium text-[var(--accent)]">{item.value}</p>
          <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-[var(--muted)]">{item.who}</p>
        </div>
        <div className="flex flex-row gap-6 text-[12px] text-[var(--muted)] md:flex-col md:items-end md:text-right">
          <p><span className="block text-[11px]">India</span><span className="font-medium text-[#0b0b0b]">{item.india}</span></p>
          {item.deadline && <p><span className="block text-[11px]">Deadline</span><span className="font-medium text-[#0b0b0b]">{fmtDate(item.deadline)}</span></p>}
          <p><span className="block text-[11px]">Checked</span><span className="font-medium text-[#0b0b0b]">{fmtDate(item.checked)}</span></p>
        </div>
      </div>
      {/* perforation */}
      <div className="relative h-0">
        <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-[var(--bg)]" />
        <span className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-[var(--bg)]" />
        <span className="absolute inset-x-6 top-0 border-t-2 border-dashed border-black/10" />
      </div>
      <div className="grid gap-5 p-6 md:grid-cols-[1fr_auto] md:items-end md:p-8">
        <ol className="space-y-2">
          {item.steps.map((s, k) => (
            <li key={k} className="flex gap-3 text-[14px] leading-snug">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--soft)] text-[11px] font-semibold tabular-nums">{k + 1}</span>{s}
            </li>
          ))}
          {item.note && <li className="pl-9 text-[13px] text-[var(--muted)]">{item.note}</li>}
        </ol>
        <a href={item.link} target="_blank" rel="noreferrer"
          className="inline-flex items-center justify-between gap-4 rounded-full bg-[#0b0b0b] py-3 pl-5 pr-2 text-[13px] font-medium text-white">
          {item.linkLabel}
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--accent)] transition-transform duration-300 group-hover:-rotate-45"><Arrow /></span>
        </a>
      </div>
    </motion.article>
  );
}

export function FreeThisWeek() {
  const now = useNow();
  const [kind, setKind] = useState<(typeof KINDS)[number]>("All");
  /* soonest deadline first, ongoing last; expired items drop out once the clock is known */
  const live = useMemo(() => {
    const list = freeItems.filter((x) => now === null || !x.deadline || (daysLeft(x.deadline, now) ?? 1) >= 0);
    return list.sort((a, b) => (a.deadline ?? "9999").localeCompare(b.deadline ?? "9999"));
  }, [now]);
  const shown = kind === "All" ? live : live.filter((x) => x.kind === kind);
  const next = live.find((x) => x.deadline);
  const nextDays = next && now !== null ? daysLeft(next.deadline, now) : null;

  return (
    <>
      <section className="sheet relative mx-2 mt-2 overflow-hidden px-5 pb-16 pt-32 md:mx-3 md:px-12 md:pb-20 md:pt-40">
        <div aria-hidden className="absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_22%,transparent),transparent)]" />
        <div className="relative mx-auto grid max-w-[1180px] gap-10 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <h1 className="display text-[clamp(3rem,min(calc(7*var(--vw)),calc(11.2*var(--vh))),6.6rem)] leading-[0.92]">
              {["Free", <span key="w" className="text-[var(--accent)]">this week.</span>].map((l, i) => (
                <span key={i} className="block overflow-hidden pb-[0.04em]">
                  <motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.1 + i * 0.1 }}>{l}</motion.span>
                </span>
              ))}
            </h1>
            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-[var(--muted)]">
              Free certification vouchers, cloud credits and AI perks. I check every one on the official page before it goes up.
            </p>
            <p className="mt-4 text-[13px] text-[var(--muted)]">Updated {fmtDate(FREE_UPDATED)} · {live.length} offers</p>
          </div>
          <In delay={0.2}>
            <div className="rounded-[28px] bg-[#0b0b0b] p-7 text-white">
              <p className="text-[13px] text-white/60">Next deadline</p>
              {next ? (
                <>
                  <p className="display mt-3 text-[clamp(2.4rem,min(calc(4.4*var(--vw)),calc(7*var(--vh))),3.8rem)] leading-none tabular-nums text-[var(--accent)]">
                    {nextDays === null ? fmtDate(next.deadline!) : nextDays <= 0 ? "Today" : nextDays === 1 ? "1 day" : `${nextDays} days`}
                  </p>
                  <p className="mt-3 text-[15px] font-medium">{next.title}</p>
                  <p className="mt-1 text-[13px] text-white/60">{next.vendor} · ends {fmtDate(next.deadline!)}</p>
                </>
              ) : <p className="mt-3 text-[15px]">No deadlines this week. Ongoing offers below.</p>}
              <a href={site.links.whatsapp} target="_blank" rel="noreferrer" className="mt-6 flex items-center justify-between rounded-full bg-white py-2.5 pl-5 pr-2 text-[13px] font-medium text-black">
                Get new ones first on WhatsApp
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--accent)] text-white"><Arrow /></span>
              </a>
            </div>
          </In>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-4 py-16 md:px-6">
        <div className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 md:mx-0 md:px-0" role="tablist" aria-label="Filter offers">
          {KINDS.map((k) => {
            const n = k === "All" ? live.length : live.filter((x) => x.kind === k).length;
            const on = kind === k;
            return (
              <button key={k} type="button" role="tab" aria-selected={on} onClick={() => setKind(k)} disabled={n === 0}
                className={`relative shrink-0 rounded-full px-4 py-2.5 text-[13px] font-medium transition-colors disabled:opacity-35 ${on ? "text-white" : "bg-white ring-1 ring-black/[0.06] hover:bg-[var(--soft)]"}`}>
                {on && <motion.span layoutId="free-pill" className="absolute inset-0 rounded-full bg-[#0b0b0b]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="relative">{k} <span className={on ? "text-white/60" : "text-[var(--muted)]"}>{n}</span></span>
              </button>
            );
          })}
        </div>
        <motion.div layout className="grid gap-3">
          <AnimatePresence mode="popLayout">
            {shown.map((x, i) => <Ticket key={x.id} item={x} now={now} i={i} />)}
          </AnimatePresence>
        </motion.div>
      </section>

      <section className="mx-auto max-w-[1180px] px-4 pb-28 md:px-6">
        <In>
          <div className="grid gap-6 rounded-[32px] bg-[var(--accent)] p-8 text-white md:grid-cols-[1.2fr_1fr] md:items-center md:p-12">
            <div>
              <h2 className="display text-[clamp(2rem,min(calc(3.6*var(--vw)),calc(5.76*var(--vh))),3.2rem)] leading-[1]">Free stuff goes fast</h2>
              <p className="mt-4 max-w-md text-[15px] text-white/85">New vouchers and credits land on my WhatsApp channel and YouTube first, usually the day they open.</p>
            </div>
            <div className="flex flex-wrap gap-2 md:justify-end">
              <a href={site.links.whatsapp} target="_blank" rel="noreferrer" className="mark-host inline-flex items-center gap-2.5 rounded-full bg-white px-5 py-3 text-[14px] font-medium text-black"><Mark name="whatsapp" size={16} />WhatsApp channel</a>
              <a href={site.links.subscribe} target="_blank" rel="noreferrer" className="mark-host inline-flex items-center gap-2.5 rounded-full bg-black/20 px-5 py-3 text-[14px] font-medium text-white ring-1 ring-white/30"><Mark name="youtube" size={16} mono />YouTube</a>
            </div>
          </div>
        </In>
        <p className="mx-auto mt-6 max-w-2xl text-center text-[12px] leading-relaxed text-[var(--muted)]">
          I don&apos;t sell or resell vouchers. Offers change quickly, so the official page always wins. Spotted one that ended or a new one?{" "}
          <a href={`mailto:${site.email}`} className="underline underline-offset-4">Tell me</a>.
        </p>
      </section>
    </>
  );
}
