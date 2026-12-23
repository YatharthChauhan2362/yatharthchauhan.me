import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/sections";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { PRIVACY_VERSION } from "@/lib/privacy";

/*
  Privacy notice under India's Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025
  (rule 3: an itemised description of the personal data and purposes, how to withdraw consent,
  how to exercise rights and how to complain to the Data Protection Board). Plain words, one
  page. Keep it in step with what the code actually collects: src/components/ContactForm.tsx,
  src/components/Subscribe.tsx, src/app/api/*, Vercel Analytics. Bump PRIVACY_VERSION on change.
*/
export const metadata: Metadata = pageMeta("Privacy notice", "What personal data yatharthchauhan.me collects, why, how long it is kept and how to access, correct or erase it under India's DPDP Act, 2023.", "/privacy");

const ROWS = [
  { what: "Contact form", data: "Your name, email address, the topic you pick, your message, and the page you sent it from.", why: "To read and reply to your message.", keep: "Until your request is handled, then deleted within 12 months, or sooner if you ask." },
  { what: "Review form", data: "Your rating, your review, your name, your email address, how we worked together, and your consent.", why: "To publish your review with your first name and surname initial, and to confirm it is you. Your email is never shown.", keep: "Until a review is removed on your request, then deleted. Declined or unpublished reviews are deleted within 12 months." },
  { what: "Free Certs This Week signup", data: "Your email address.", why: "To send the weekly email you asked for.", keep: "Until you unsubscribe or withdraw consent, then deleted." },
  { what: "Spam and abuse protection", data: "Your IP address and, for the thank-you email, your email address, held only in server memory.", why: "To limit how many messages one address can send and avoid repeat emails.", keep: "At most 24 hours, never written to storage." },
  { what: "Site statistics", data: "Anonymous page views and performance figures from Vercel Analytics and Speed Insights. No cookies, no personal profile.", why: "To see which pages work and keep the site fast.", keep: "As set by Vercel; it cannot identify you." },
];

const H = "display mt-14 text-[clamp(1.5rem,min(calc(2.4*var(--vw)),calc(3.84*var(--vh))),2rem)] leading-tight";
const P = "mt-4 max-w-2xl text-[15px] leading-relaxed text-[#0b0b0b]/80";

export default function Privacy() {
  return (
    <Shell>
      <article className="sheet mx-2 mt-2 px-5 pb-24 pt-32 md:mx-3 md:px-12 md:pt-40">
        <div className="mx-auto max-w-[900px]">
          <h1 className="display text-[clamp(2.6rem,min(calc(5.4*var(--vw)),calc(8.64*var(--vh))),4.6rem)] leading-[0.95]">Privacy notice</h1>
          <p className="mt-4 text-[14px] text-[var(--muted)]">Version {PRIVACY_VERSION}. This notice follows India&apos;s Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025.</p>
          <p className={P}>
            This site belongs to {site.name} (&quot;I&quot;), who decides why and how your personal data is used here, so I am the Data Fiduciary. I only collect what you type into a form, and only after you tick the consent box next to it.
          </p>

          <h2 className={H}>What I collect and why</h2>
          <div className="mt-6 overflow-hidden rounded-[22px] ring-1 ring-black/[0.08]">
            {ROWS.map((r, i) => (
              <div key={r.what} className={`grid gap-2 bg-white p-5 md:grid-cols-[180px_1fr_1fr_1fr] md:gap-6 ${i ? "border-t border-black/[0.06]" : ""}`}>
                <p className="text-[15px] font-semibold">{r.what}</p>
                <p className="text-[14px] text-[#0b0b0b]/80"><span className="block text-[11px] text-[var(--muted)]">Data</span>{r.data}</p>
                <p className="text-[14px] text-[#0b0b0b]/80"><span className="block text-[11px] text-[var(--muted)]">Purpose</span>{r.why}</p>
                <p className="text-[14px] text-[#0b0b0b]/80"><span className="block text-[11px] text-[var(--muted)]">Kept for</span>{r.keep}</p>
              </div>
            ))}
          </div>
          <p className={P}>I do not sell your data, use it for advertising, or build profiles. I do not use advertising or tracking cookies.</p>

          <h2 className={H}>Who helps me process it</h2>
          <p className={P}>
            Vercel hosts the site and Resend delivers email. They process data only on my instructions, and their servers may be outside India. Links to YouTube, LinkedIn, WhatsApp, Topmate, KodeKloud and other sites take you to services with their own privacy policies.
          </p>

          <h2 className={H}>Your rights</h2>
          <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[#0b0b0b]/80">
            <li>Get a summary of the personal data I hold about you and how it is used.</li>
            <li>Have it corrected, completed, updated or erased.</li>
            <li>Withdraw your consent at any time, as easily as you gave it. Withdrawing does not affect what was done before.</li>
            <li>Nominate someone to exercise these rights for you if you die or cannot act.</li>
            <li>Raise a grievance with me, and if you are not satisfied, complain to the Data Protection Board of India.</li>
          </ul>
          <p className={P}>
            To use any of these, email <a href={`mailto:${site.email}?subject=${encodeURIComponent("Privacy request")}`} className="font-medium underline underline-offset-4">{site.email}</a> with the subject &quot;Privacy request&quot;. To unsubscribe from the weekly email, reply &quot;unsubscribe&quot; to any issue. I reply within 7 days and act within 30 days.
          </p>

          <h2 className={H}>Grievances</h2>
          <p className={P}>
            Contact for privacy questions and grievances: {site.name}, <a href={`mailto:${site.email}`} className="underline underline-offset-4">{site.email}</a>, Bengaluru, Karnataka, India.
          </p>

          <h2 className={H}>Testimonials and photos</h2>
          <p className={P}>
            Testimonials on this site were posted publicly by their authors on Yatri Cloud&apos;s reviews page; only the first name and the first letter of the surname are shown here. Event photos show public sessions. If you appear in either and want it removed, write to me and I will take it down.
          </p>

          <h2 className={H}>Children</h2>
          <p className={P}>This site is not meant for anyone under 18, and I do not knowingly collect their data. If you are under 18, please do not use the forms.</p>

          <h2 className={H}>Security and breaches</h2>
          <p className={P}>
            Forms are sent over HTTPS, inputs are checked and limited, and only I can read the messages. If a breach affects your data, I will tell you and the Data Protection Board as the DPDP Rules require.
          </p>

          <h2 className={H}>Changes</h2>
          <p className={P}>If this notice changes in a way that matters, the version date above changes and I will ask for fresh consent where needed.</p>
          <p className="mt-14 text-[13px] text-[var(--muted)]"><Link href="/" className="underline underline-offset-4">Back to home</Link></p>
        </div>
      </article>
    </Shell>
  );
}
