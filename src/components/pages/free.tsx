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
import { Subscribe } from "../Subscribe";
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


function DeadlineText({ item, now }: { item: FreeItem; now: number | null }) {
  if (!item.deadline) return <span className="text-[var(--muted)]">Ongoing</span>;
  const d = now === null ? null : daysLeft(item.deadline, now);
  const urgent = d !== null && d <= 3;
  return (
    <span className={`tabular-nums ${urgent ? "font-semibold text-[var(--accent)]" : "text-[#0b0b0b]"}`}>
      {d === null ? `Ends ${fmtDate(item.deadline)}` : d <= 0 ? "Ends today" : d === 1 ? "Ends tomorrow" : `${d} days left`}
    </span>
  );
}

/* A coupon card: big logo, big value, title, deadline. Everything else opens on demand. */
function Coupon({ item, now, i }: { item: FreeItem; now: number | null; i: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.article layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.45, ease: EASE, delay: Math.min(i, 6) * 0.05 }}
      className="mark-host group flex flex-col rounded-[28px] bg-white p-7 ring-1 ring-black/[0.06] transition-shadow duration-500 hover:shadow-[0_30px_60px_-35px_rgba(0,0,0,0.3)]">
      <div className="flex items-start justify-between gap-4">
        <span className="grid h-16 w-16 place-items-center rounded-[20px] bg-[var(--soft)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105"><Mark name={item.mark} size={34} /></span>
        <span className="pt-1 text-[13px]"><DeadlineText item={item} now={now} /></span>
      </div>
      <p className="display mt-8 text-[56px] leading-none tracking-tight">{item.stub}</p>
      <p className="mt-2 text-[13px] text-[var(--muted)]">{item.stubLabel}</p>
      <h2 className="mt-6 text-[19px] font-semibold leading-snug tracking-tight">{item.title}</h2>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }} className="overflow-hidden">
            <div className="pt-4 text-[14px] leading-relaxed">
              <p className="text-[var(--muted)]">{item.who}</p>
              <ol className="mt-4 space-y-2">
                {item.steps.map((st, k) => <li key={k} className="flex gap-3"><span className="w-4 shrink-0 tabular-nums text-[var(--accent)]">{k + 1}</span>{st}</li>)}
              </ol>
              {item.note && <p className="mt-3 text-[13px] text-[var(--muted)]">{item.note}</p>}
              <p className="mt-4 text-[12px] text-[var(--muted)]">{item.india === "Yes" ? "Open in India · " : ""}Checked {fmtDate(item.checked)}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="mt-auto flex items-center justify-between gap-3 pt-7">
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="flex items-center gap-2 text-[14px] font-medium">
          {open ? "Close" : "How to claim"}
          <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.25 }} className="text-[18px] leading-none text-[var(--accent)]" aria-hidden>+</motion.span>
        </button>
        <a href={item.link} target="_blank" rel="noreferrer" aria-label={`${item.linkLabel} (official page)`}
          className="grid h-11 w-11 place-items-center rounded-full bg-[#0b0b0b] text-white transition-transform duration-300 hover:-rotate-45">→</a>
      </div>
    </motion.article>
  );
}

/* Next 30 days on one line: today on the left, each deadline as its logo on its day. */
const SPAN = 30;
function Timeline({ items, now }: { items: FreeItem[]; now: number | null }) {
  const dated = items.filter((x) => x.deadline);
  const ongoing = items.filter((x) => !x.deadline);
  return (
    <div className="w-full">
      <div className="relative h-[120px]">
        <div className="absolute inset-x-0 top-[78px] h-px bg-black/15" />
        <motion.div className="absolute left-0 top-[78px] h-px origin-left bg-[var(--accent)]" style={{ width: "100%" }}
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.4, ease: EASE, delay: 0.4 }} />
        <span className="absolute left-0 top-[72px] h-3 w-3 rounded-full bg-[var(--accent)]" />
        <span className="absolute left-0 top-[92px] text-[11px] font-medium">Today</span>
        <span className="absolute right-0 top-[92px] text-[11px] text-[var(--muted)]">+{SPAN} days</span>
        {now !== null && dated.map((x, i) => {
          const d = Math.max(0, Math.min(SPAN, daysLeft(x.deadline, now) ?? 0));
          return (
            <motion.div key={x.id} className="mark-host absolute top-0 flex -translate-x-1/2 flex-col items-center" style={{ left: `${(d / SPAN) * 100}%` }}
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 + i * 0.12, type: "spring", stiffness: 260, damping: 18 }}>
              <span className="whitespace-nowrap text-[11px] font-semibold tabular-nums">{d <= 0 ? "today" : `${d}d`}</span>
              <span className="mt-1.5 grid h-10 w-10 place-items-center rounded-full bg-white shadow-[0_8px_20px_-10px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.06]" title={x.title}><Mark name={x.mark} size={18} /></span>
              <span className="h-[14px] w-px bg-black/25" />
            </motion.div>
          );
        })}
      </div>
      {ongoing.length > 0 && (
        <p className="mark-host mt-3 flex flex-wrap items-center gap-2 text-[13px] text-[var(--muted)]">
          Always on:
          {ongoing.map((x) => <span key={x.id} className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[12px] text-[#0b0b0b] ring-1 ring-black/[0.06]"><Mark name={x.mark} size={13} />{x.vendor}</span>)}
        </p>
      )}
    </div>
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
            <div>
              <p className="mb-2 text-[13px] text-[var(--muted)]">
                {next && nextDays !== null ? <>Next one closes in <span className="font-semibold text-[#0b0b0b]">{nextDays <= 0 ? "less than a day" : nextDays === 1 ? "1 day" : `${nextDays} days`}</span>: {next.title}</> : "Deadlines in the next 30 days"}
              </p>
              <Timeline items={live} now={now} />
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
        <motion.div layout className="grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((x, i) => <Coupon key={x.id} item={x} now={now} i={i} />)}
          </AnimatePresence>
        </motion.div>
      </section>

      <section className="mx-auto max-w-[1180px] px-4 pb-28 md:px-6">
        <In>
          <div className="grid gap-6 rounded-[32px] bg-[var(--accent)] p-8 text-white md:grid-cols-[1.2fr_1fr] md:items-center md:p-12">
            <div>
              <h2 className="display text-[clamp(2rem,min(calc(3.6*var(--vw)),calc(5.76*var(--vh))),3.2rem)] leading-[1]">Get this list every Sunday</h2>
              <p className="mt-4 max-w-md text-[15px] text-white/85">Free Certs This Week: new vouchers, credits and deadlines in your inbox. Free stuff goes fast, so the WhatsApp channel gets them the day they open.</p>
              <div className="mt-6 max-w-md"><Subscribe tone="dark" /></div>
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
