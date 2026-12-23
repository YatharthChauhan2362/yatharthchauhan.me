"use client";

/*
  Review form, one question per screen (the same pattern as the gift portal survey): a big
  question, one answer control, Back and Continue, Enter moves on. Stars and the "worked
  together" choice advance on tap. Submits to /api/review. Nothing shows on the site until
  Yatharth approves it.
*/
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { EASE } from "./motion";
import { PRIVACY_VERSION } from "@/lib/privacy";
import { WORKED_WITH } from "@/lib/review-form";

type Draft = { rating: number; text: string; worked: string; name: string; email: string; consent: boolean };
const EMPTY: Draft = { rating: 0, text: "", worked: "", name: "", email: "", consent: false };
const EMAIL = /^[^\s@<>()]+@[^\s@<>()]+\.[^\s@<>()]{2,}$/;

type Step = { id: string; question: string; ok: (d: Draft) => boolean; error: string };
const STEPS: Step[] = [
  { id: "rating", question: "How would you rate working with me?", ok: (d) => d.rating > 0, error: "Tap a star." },
  { id: "text", question: "What was it like?", ok: (d) => d.text.trim().length >= 20, error: "Write at least a sentence." },
  { id: "worked", question: "How did we work together?", ok: (d) => d.worked !== "", error: "Pick one." },
  { id: "name", question: "What name should I show?", ok: (d) => d.name.trim().length >= 2, error: "Add the name you want shown." },
  { id: "email", question: "Where can I reach you?", ok: (d) => EMAIL.test(d.email.trim()), error: "Add a valid email." },
  { id: "consent", question: "One last tick.", ok: (d) => d.consent, error: "Tick the box so I can publish it." },
];

const FIELD = "w-full rounded-[20px] bg-white px-6 py-5 text-[22px] text-[#0b0b0b] ring-1 ring-black/10 outline-none transition focus:ring-2 focus:ring-[#0b0b0b] placeholder:text-[#0b0b0b]/35 md:text-[28px]";

export function ReviewFlow() {
  const [i, setI] = useState(0);
  const [d, setD] = useState<Draft>(EMPTY);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [fail, setFail] = useState("");
  const started = useRef(0);
  const trap = useRef<HTMLInputElement>(null);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  useEffect(() => { started.current = Date.now(); }, []);
  useEffect(() => { inputRef.current?.focus(); }, [i]);

  const step = STEPS[i];
  const last = i === STEPS.length - 1;
  const set = (patch: Partial<Draft>) => { setD((v) => ({ ...v, ...patch })); setErr(""); };

  const next = () => {
    if (!step.ok(d)) return setErr(step.error);
    if (last) return submit();
    setI((v) => v + 1);
  };
  const back = () => { setErr(""); setI((v) => Math.max(0, v - 1)); };

  async function submit() {
    setBusy(true);
    setFail("");
    try {
      const r = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...d, consent: d.consent, consentVersion: PRIVACY_VERSION, startedAt: started.current, company: trap.current?.value ?? "" }),
      });
      const body = await r.json().catch(() => ({}));
      if (!r.ok) return setFail(body.error || "Something went wrong. Please try again.");
      setDone(true);
    } catch {
      setFail("Couldn't reach the server. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="mx-auto flex min-h-[calc(60*var(--svh))] max-w-[720px] flex-col justify-center px-2 py-24">
        <h1 className="display text-[clamp(2.4rem,min(calc(5*var(--vw)),calc(8*var(--vh))),4.2rem)] leading-[1]">Thank you.</h1>
        <p className="mt-6 max-w-lg text-[18px] leading-relaxed text-[#0b0b0b]/75">I read every review before it goes live. If it is approved, it appears in the reviews on this site.</p>
        <Link href="/" className="mt-10 inline-flex w-fit rounded-full bg-[#0b0b0b] px-7 py-3.5 text-[15px] font-medium text-white">Back to the site</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-[calc(60*var(--svh))] max-w-[720px] flex-col px-2 py-24">
      <p className="text-[14px] text-[#0b0b0b]/50">{i + 1} of {STEPS.length}</p>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-black/[0.06]">
        <motion.div className="h-full origin-left rounded-full bg-[#0b0b0b]" animate={{ scaleX: (i + 1) / STEPS.length }} transition={{ duration: 0.4, ease: EASE }} />
      </div>

      <form className="mt-14 flex flex-1 flex-col" onSubmit={(e) => { e.preventDefault(); next(); }} noValidate>
        {/* honeypot: hidden from people, bots fill it */}
        <input ref={trap} name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
        <AnimatePresence mode="wait">
          <motion.div key={step.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35, ease: EASE }}>
            <h1 className="display text-[clamp(2rem,min(calc(4*var(--vw)),calc(6.4*var(--vh))),3.4rem)] leading-[1.05]">{step.question}</h1>

            <div className="mt-10">
              {step.id === "rating" && (
                <div className="flex gap-2" role="radiogroup" aria-label="Rating">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button key={n} type="button" role="radio" aria-checked={d.rating === n} aria-label={`${n} star${n > 1 ? "s" : ""}`}
                      onClick={() => { set({ rating: n }); setTimeout(() => setI((v) => v + 1), 220); }}
                      className={`text-[52px] leading-none transition md:text-[64px] ${n <= d.rating ? "text-[#f5b301]" : "text-black/15 hover:text-[#f5b301]/60"}`}>★</button>
                  ))}
                </div>
              )}

              {step.id === "text" && (
                <textarea ref={(el) => { inputRef.current = el; }} rows={6} value={d.text} maxLength={1200} onChange={(e) => set({ text: e.target.value })}
                  onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) next(); }}
                  placeholder="The session, the call, the help you got" className={`${FIELD} resize-none leading-snug`} />
              )}

              {step.id === "worked" && (
                <div className="grid gap-3" role="radiogroup" aria-label="How we worked together">
                  {WORKED_WITH.map((w) => (
                    <button key={w} type="button" role="radio" aria-checked={d.worked === w}
                      onClick={() => { set({ worked: w }); setTimeout(() => setI((v) => v + 1), 220); }}
                      className={`rounded-[18px] px-6 py-4 text-left text-[18px] transition md:text-[20px] ${d.worked === w ? "bg-[#0b0b0b] text-white" : "bg-white ring-1 ring-black/10 hover:ring-black/30"}`}>{w}</button>
                  ))}
                </div>
              )}

              {step.id === "name" && (
                <input ref={(el) => { inputRef.current = el; }} value={d.name} maxLength={100} autoComplete="name" onChange={(e) => set({ name: e.target.value })}
                  placeholder="Your name" className={FIELD} />
              )}

              {step.id === "email" && (
                <input ref={(el) => { inputRef.current = el; }} type="email" value={d.email} maxLength={200} autoComplete="email" onChange={(e) => set({ email: e.target.value })}
                  placeholder="you@example.com" className={FIELD} />
              )}

              {step.id === "consent" && (
                <label className="flex cursor-pointer items-start gap-4 rounded-[20px] bg-white p-6 text-[17px] leading-relaxed ring-1 ring-black/10">
                  <input type="checkbox" checked={d.consent} onChange={(e) => set({ consent: e.target.checked })} className="mt-1 h-5 w-5 shrink-0 accent-[#0b0b0b]" />
                  <span>
                    I agree that Yatharth may publish my review with my first name and the first letter of my surname, and may use my email to confirm it&apos;s me. I can ask for it to be removed anytime. Read the <Link href="/privacy" target="_blank" className="underline underline-offset-2">privacy notice</Link>.
                  </span>
                </label>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {(err || fail) && <p role="alert" className="mt-6 text-[15px] text-red-600">{err || fail}</p>}

        <div className="mt-auto flex items-center justify-between gap-4 pt-12">
          {i > 0 ? (
            <button type="button" onClick={back} className="rounded-full px-6 py-3.5 text-[15px] font-medium ring-1 ring-black/15">Back</button>
          ) : <span />}
          {step.id !== "rating" && step.id !== "worked" && (
            <button type="submit" disabled={busy} className="rounded-full bg-[#0b0b0b] px-8 py-3.5 text-[15px] font-medium text-white disabled:opacity-50">
              {busy ? "Sending…" : last ? "Send review" : "Continue"}
            </button>
          )}
        </div>
        {(step.id === "name" || step.id === "email") && <p className="mt-4 text-right text-[13px] text-[#0b0b0b]/45">Press Enter to continue</p>}
      </form>
    </div>
  );
}
