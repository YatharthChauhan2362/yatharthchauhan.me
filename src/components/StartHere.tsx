/*
  Home "Start here": the three ways in, right after the hero, each with one proof line.
  Facts come from site.ts, free.ts and the training page.
*/
import Link from "next/link";
import { In, Num } from "./sections";
import { Mark } from "./Logo";
import { Subscribe } from "./Subscribe";
import { site } from "@/lib/site";
import { freeItems } from "@/lib/free";

/* Start here: one white sheet, three equal columns split by hairlines. Each leads with a real
   proof number (shared gradient), then the offer and a text link. Hover lifts the column. */
const PANELS = [
  { n: "10,000+", unit: "engineers certified through Yatri Cloud", title: "Free certifications this week", line: `${freeItems.length} free vouchers and credits, each checked on the official page.`, cta: "See the list", href: "/free-certifications", ext: false },
  { n: "164K+", unit: "impressions on one LinkedIn post", title: "Grow your personal brand", line: "A free 30 minute call on your LinkedIn, YouTube, Instagram and X.", cta: "Book a free call", href: site.links.brandCall, ext: true },
  { n: "500+", unit: "students at one Azure AI Day talk", title: "Train your team", line: "Corporate training and workshops on AWS, Azure and AI engineering.", cta: "Plan a training", href: "/training", ext: false },
];

/* Current paid offer from Yatri Cloud. Ends 30 Nov 2026 (then 50% off stays, see the script). */
/* checked when the page is built (hourly revalidate), not on every render */
const OFFER_LIVE = Date.now() < new Date("2026-11-30T23:59:59+05:30").getTime();

const EXAMS = ["Cloud Practitioner", "AI Practitioner", "Solutions Architect Associate", "Developer Associate", "CloudOps Engineer Associate", "Data Engineer Associate", "Machine Learning Engineer Associate"];

/* The exam "ticket": what you get, as an object, not a paragraph */
function ExamTicket() {
  return (
    <div className="relative mx-auto w-full max-w-[440px] [perspective:1200px]">
      <div className="mark-host relative rotate-[-3deg] overflow-hidden rounded-[28px] bg-white shadow-[0_40px_80px_-40px_rgba(0,0,0,0.4)] ring-1 ring-black/[0.06] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:rotate-0 group-hover:scale-[1.02]">
        <div className="flex items-center justify-between px-7 pt-7">
          <Mark name="aws" size={64} />
          <span className="rounded-full bg-[var(--soft)] px-3 py-1.5 text-[12px] font-medium">Booked for you</span>
        </div>
        <p className="px-7 pt-6 text-[13px] text-[var(--muted)]">Any one of</p>
        <div className="flex flex-wrap gap-1.5 px-7 pt-2.5">
          {EXAMS.map((e) => <span key={e} className="rounded-full px-3 py-1.5 text-[12.5px] font-medium ring-1 ring-black/10">{e}</span>)}
        </div>
        <div className="relative mt-7 h-0">
          <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-[var(--bg)]" />
          <span className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-[var(--bg)]" />
          <span className="absolute inset-x-6 top-0 border-t-2 border-dashed border-black/10" />
        </div>
        <div className="flex items-end justify-between px-7 pb-7 pt-6">
          <div>
            <p className="text-[13px] text-[var(--muted)]">Included free</p>
            <p className="mt-1 text-[20px] font-semibold tracking-tight">ATS resume</p>
          </div>
          <p className="text-right"><span className="block text-[13px] text-[var(--muted)] line-through">₹2,999</span><span className="display text-[34px] leading-none">₹0</span></p>
        </div>
      </div>
    </div>
  );
}

function OfferBar() {
  return (
    <div className="group border-b border-black/[0.07]">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-6 py-16 md:grid-cols-[1.1fr_1fr] md:px-10 md:py-20">
        <div>
          <p className="text-[13px] text-[var(--muted)]">Until 30 Nov · first 50 people</p>
          <h2 className="display mt-4 text-[clamp(2.4rem,min(calc(4.6*var(--vw)),calc(7.4*var(--vh))),4.4rem)] leading-[0.98]">
            Your AWS exam, <span className="text-[var(--accent)]">booked for you.</span>
          </h2>
          <p className="mt-5 max-w-[420px] text-[16px] leading-relaxed text-[var(--muted)]">One 40 minute call. I pick the right exam with you and book it at our biggest discount.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={site.links.awsExamCall} target="_blank" rel="noreferrer" className="group/b inline-flex items-center gap-3 rounded-full bg-[#0b0b0b] py-3 pl-6 pr-2.5 text-[15px] font-medium text-white">
              Book the exam call
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--accent)] transition-transform duration-300 group-hover/b:-rotate-45" aria-hidden>→</span>
            </a>
            <a href={site.links.atsResume} target="_blank" rel="noreferrer" className="text-[14px] font-medium underline decoration-black/20 underline-offset-4 hover:decoration-black">Only the resume, ₹1,499</a>
          </div>
        </div>
        <ExamTicket />
      </div>
    </div>
  );
}

export function StartHere() {
  return (
    <section className="sheet mx-2 mt-2 overflow-hidden md:mx-3">
      {OFFER_LIVE && <OfferBar />}
      <div className="mx-auto grid max-w-[1240px] md:grid-cols-3">
        {PANELS.map((p, i) => {
          const body = (
            <>
              <p className="display text-[clamp(2.6rem,min(calc(4.4*var(--vw)),calc(7*var(--vh))),4rem)] leading-none"><Num>{p.n}</Num></p>
              <p className="mt-2 text-[13px] text-[var(--muted)]">{p.unit}</p>
              <h2 className="mt-10 text-[22px] font-semibold leading-tight tracking-tight">{p.title}</h2>
              <p className="mt-2 max-w-[320px] text-[14px] leading-relaxed text-[var(--muted)]">{p.line}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium">
                {p.cta}
                <span className="grid h-8 w-8 place-items-center rounded-full ring-1 ring-black/15 transition-all duration-300 group-hover:-rotate-45 group-hover:bg-[#0b0b0b] group-hover:text-white group-hover:ring-[#0b0b0b]" aria-hidden>→</span>
              </span>
            </>
          );
          const cls = `group block px-6 py-12 transition-colors duration-300 hover:bg-[var(--soft)] md:px-10 md:py-16 ${i ? "border-t border-black/[0.07] md:border-l md:border-t-0" : ""}`;
          return (
            <In key={p.title} delay={i * 0.08}>
              {p.ext ? <a href={p.href} target="_blank" rel="noreferrer" className={cls}>{body}</a> : <Link href={p.href} className={cls}>{body}</Link>}
            </In>
          );
        })}
      </div>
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
