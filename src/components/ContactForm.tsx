"use client";

/* "Send me a message": posts to /api/contact, which emails Yatharth through Resend.
   Pages pass their own topics and copy. With `topicCopy`, the heading, line and placeholder
   follow the picked topic (the lead pop-up uses this). A sent message is tracked as a
   "Lead" event in Vercel Analytics with its topic and page. */
import { useEffect, useId, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { EASE } from "./motion";
import { site } from "@/lib/site";
import { DEFAULT_TOPICS, TOPIC_COPY, type Topic } from "@/lib/contact";
import { PRIVACY_VERSION } from "@/lib/privacy";

type State = "idle" | "sending" | "sent" | "error";

type Props = {
  topic?: Topic;
  topics?: Topic[];
  title?: string;
  line?: string;
  placeholder?: string;
  topicCopy?: boolean;
  autoFocus?: boolean;
  aside?: React.ReactNode; // extra content under the contact lines, left column
};

export function ContactForm({ topic, topics = DEFAULT_TOPICS, title = "Send me a message", line = "It goes straight to my inbox. I usually reply within two working days.", placeholder = "What do you have in mind?", topicCopy = false, autoFocus = false, aside }: Props) {
  const path = usePathname();
  const id = useId(); // unique field ids, so two forms on one page never clash
  const started = useRef(0);
  useEffect(() => { started.current = Date.now(); }, []);
  const [state, setState] = useState<State>("idle");
  const [err, setErr] = useState("");
  const [pick, setPick] = useState<Topic>(topic ?? topics[0]);
  const copy = topicCopy ? TOPIC_COPY[pick] : { title, line, placeholder };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    setErr("");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(f), consent: f.get("consent") === "yes", consentVersion: PRIVACY_VERSION, topic: pick, page: path, startedAt: started.current }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || "Something went wrong.");
      setState("sent");
      track("Lead", { topic: pick, page: path });
    } catch (x) {
      setErr(x instanceof Error ? x.message : "Something went wrong.");
      setState("error");
    }
  }

  const field = "w-full rounded-2xl bg-[var(--soft)] px-4 py-3.5 text-[15px] outline-none ring-1 ring-transparent transition-shadow placeholder:text-black/35 focus:bg-white focus:ring-black/15";
  return (
    <div className="relative overflow-hidden rounded-[28px] bg-white p-6 ring-1 ring-black/[0.05] shadow-[0_30px_60px_-40px_rgba(0,0,0,0.35)] md:p-10">
      <AnimatePresence mode="wait" initial={false}>
        {state === "sent" ? (
          <motion.div key="sent" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }} className="py-10 text-center">
            <p className="display text-[clamp(1.8rem,min(calc(3*var(--vw)),calc(4.8*var(--vh))),2.6rem)]">Message sent</p>
            <p className="mx-auto mt-3 max-w-sm text-[15px] text-[var(--muted)]">Thanks. I read every message and usually reply within two working days.</p>
            <button type="button" onClick={() => { setState("idle"); started.current = Date.now(); }} className="mt-6 text-[14px] font-medium underline decoration-black/20 underline-offset-4 hover:decoration-black">Send another</button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
            <div>
              <h3 className="pr-12 md:pr-0 display text-[clamp(1.8rem,min(calc(3*var(--vw)),calc(4.8*var(--vh))),2.6rem)] leading-[1.02]">{copy.title}</h3>
              <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-[var(--muted)]">{copy.line}</p>
              <p className="mt-6 text-[13px] text-[var(--muted)]">Or email <a href={`mailto:${site.email}`} className="font-medium text-[#0b0b0b] underline decoration-black/20 underline-offset-4">{site.email}</a></p>
              <p className="mt-2 text-[13px] text-[var(--muted)]">Or call <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="font-medium text-[#0b0b0b] underline decoration-black/20 underline-offset-4">{site.phone}</a> · <a href={`https://wa.me/${site.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="font-medium text-[#0b0b0b] underline decoration-black/20 underline-offset-4">WhatsApp</a></p>
              {aside}
            </div>
            <div className="grid gap-2.5">
              <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="What is it about?">
                {topics.map((t) => (
                  <button key={t} type="button" role="radio" aria-checked={pick === t} onClick={() => setPick(t)}
                    className={`rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors ${pick === t ? "bg-[#0b0b0b] text-white" : "bg-[var(--soft)] text-black/70 hover:bg-black/[0.07]"}`}>{t}</button>
                ))}
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                <label className="sr-only" htmlFor={`${id}-name`}>Your name</label>
                <input id={`${id}-name`} autoFocus={autoFocus} name="name" required maxLength={100} autoComplete="name" placeholder="Your name" className={field} />
                <label className="sr-only" htmlFor={`${id}-email`}>Your email</label>
                <input id={`${id}-email`} name="email" type="email" required maxLength={200} autoComplete="email" placeholder="Your email" className={field} />
              </div>
              <label className="sr-only" htmlFor={`${id}-message`}>Message</label>
              <textarea id={`${id}-message`} name="message" required minLength={10} maxLength={4000} rows={5} placeholder={copy.placeholder} className={`${field} resize-none`} />
              {/* DPDP consent: unticked by default, required, says what and why, links the notice */}
              <label className="flex items-start gap-2.5 text-[12px] leading-snug text-[var(--muted)]">
                <input type="checkbox" name="consent" value="yes" required className="mt-0.5 h-4 w-4 shrink-0 accent-[#0b0b0b]" />
                <span>I agree that Yatharth may use my name, email and message to reply to me, as set out in the <a href="/privacy" target="_blank" className="underline underline-offset-2">privacy notice</a>. I can withdraw this anytime.</span>
              </label>
              {/* honeypot: hidden from people, bots fill it */}
              <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="min-h-[20px] text-[13px] text-[#c0392b]" role="status">{state === "error" ? err : ""}</p>
                <button type="submit" disabled={state === "sending"}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#0b0b0b] py-3 pl-6 pr-3 text-[14px] font-medium text-white transition-opacity disabled:opacity-60">
                  {state === "sending" ? "Sending…" : "Send message"}
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--accent)] transition-transform duration-300 group-hover:-rotate-45">
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden><path d="M3 8h10M9 4l4 4-4 4" /></svg>
                  </span>
                </button>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
