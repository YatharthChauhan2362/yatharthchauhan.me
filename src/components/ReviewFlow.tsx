"use client";

/*
  Review form on one page: stars, the review, the name shown and one consent tick.
  Submits to /api/review. Nothing shows on the site until it is approved in Supabase.
*/
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PRIVACY_VERSION } from "@/lib/privacy";

const FIELD = "w-full rounded-[20px] bg-white px-6 py-5 text-[20px] text-[#0b0b0b] ring-1 ring-black/10 outline-none transition focus:ring-2 focus:ring-[#0b0b0b] placeholder:text-[#0b0b0b]/35";

export function ReviewFlow() {
  const [rating, setRating] = useState(0);
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");
  const started = useRef(0);
  const trap = useRef<HTMLInputElement>(null);

  useEffect(() => { started.current = Date.now(); }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      const r = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating, text, name, consent, consentVersion: PRIVACY_VERSION, startedAt: started.current, company: trap.current?.value ?? "" }),
      });
      const body = await r.json().catch(() => ({}));
      if (!r.ok) return setErr(body.error || "Something went wrong. Please try again.");
      setDone(true);
    } catch {
      setErr("Couldn't reach the server. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="mx-auto flex min-h-[calc(60*var(--svh))] max-w-[720px] flex-col justify-center px-2 py-24">
        <h1 className="display text-[clamp(2.4rem,min(calc(5*var(--vw)),calc(8*var(--vh))),4.2rem)] leading-[1]">Thank you.</h1>
        <p className="mt-6 max-w-lg text-[18px] leading-relaxed text-[#0b0b0b]/75">I read every review before it goes live.</p>
        <Link href="/" className="mt-10 inline-flex w-fit rounded-full bg-[#0b0b0b] px-7 py-3.5 text-[15px] font-medium text-white">Back to the site</Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mx-auto flex max-w-[720px] flex-col gap-8 px-2 py-24">
      <h1 className="display text-[clamp(2rem,min(calc(4*var(--vw)),calc(6.4*var(--vh))),3.4rem)] leading-[1.05]">Leave a review</h1>

      <div role="radiogroup" aria-label="Rating" className="flex gap-2">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} star${n > 1 ? "s" : ""}`}
            onClick={() => setRating(n)}
            className={`text-[52px] leading-none transition md:text-[60px] ${n <= rating ? "text-[#f5b301]" : "text-black/15 hover:text-[#f5b301]/60"}`}>★</button>
        ))}
      </div>

      <textarea required rows={6} minLength={20} maxLength={1200} value={text} onChange={(e) => setText(e.target.value)}
        placeholder="What was it like?" className={`${FIELD} resize-none leading-snug`} />

      <input required minLength={2} maxLength={100} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)}
        placeholder="Your name" className={FIELD} />

      {/* honeypot: hidden from people, bots fill it */}
      <input ref={trap} name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      <label className="flex cursor-pointer items-start gap-4 rounded-[20px] bg-white p-6 text-[16px] leading-relaxed ring-1 ring-black/10">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-[#0b0b0b]" />
        <span>
          I agree that Yatharth may publish my review with my first name and the first letter of my surname. I can ask for it to be removed anytime. Read the <Link href="/privacy" target="_blank" className="underline underline-offset-2">privacy notice</Link>.
        </span>
      </label>

      {err && <p role="alert" className="text-[15px] text-red-600">{err}</p>}

      <div className="flex justify-end">
        <button type="submit" disabled={busy || rating === 0 || !consent} className="rounded-full bg-[#0b0b0b] px-8 py-3.5 text-[15px] font-medium text-white disabled:opacity-40">
          {busy ? "Sending…" : "Send review"}
        </button>
      </div>
    </form>
  );
}
