"use client";

/* "Free Certs This Week" signup. Posts to /api/subscribe. `tone` dark sits on ink or accent. */
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { PRIVACY_VERSION } from "@/lib/privacy";

export function Subscribe({ tone = "light", compact = false }: { tone?: "light" | "dark"; compact?: boolean }) {
  const path = usePathname();
  const started = useRef(0);
  useEffect(() => { started.current = Date.now(); }, []);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  const dark = tone === "dark";

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    try {
      const r = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: f.get("email"), company: f.get("company"), consent: f.get("consent") === "yes", consentVersion: PRIVACY_VERSION, page: path, startedAt: started.current }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || "Something went wrong.");
      setState("done");
    } catch (x) {
      setMsg(x instanceof Error ? x.message : "Something went wrong.");
      setState("error");
    }
  }

  if (state === "done")
    return <p className={`text-[15px] font-medium ${dark ? "text-white" : ""}`}>You&apos;re in. Check your inbox for a welcome email.</p>;
  return (
    <form onSubmit={submit} className="w-full">
      <div className={`flex w-full items-center gap-1.5 rounded-full p-1.5 ${dark ? "bg-white/10 ring-1 ring-white/20" : "bg-white ring-1 ring-black/10"}`}>
        <label htmlFor={`sub-${compact ? "c" : "f"}`} className="sr-only">Your email</label>
        <input id={`sub-${compact ? "c" : "f"}`} name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@email.com"
          className={`min-w-0 flex-1 bg-transparent px-4 py-2.5 text-[15px] outline-none ${dark ? "text-white placeholder:text-white/50" : "placeholder:text-black/35"}`} />
        <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
        <button type="submit" disabled={state === "sending"}
          className={`shrink-0 rounded-full px-5 py-2.5 text-[14px] font-medium transition-opacity disabled:opacity-60 ${dark ? "bg-white text-black" : "bg-[#0b0b0b] text-white"}`}>
          {state === "sending" ? "Joining…" : "Join free"}
        </button>
      </div>
      <label className={`mt-2.5 flex items-start gap-2 px-2 text-[12px] leading-snug ${dark ? "text-white/70" : "text-[var(--muted)]"}`}>
        <input type="checkbox" name="consent" value="yes" required className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-current" />
        <span>Send me the weekly email. I can unsubscribe anytime. <a href="/privacy" target="_blank" className="underline underline-offset-2">Privacy notice</a></span>
      </label>
      <p className={`mt-1.5 px-2 text-[12px] ${state === "error" ? "text-[#e5484d]" : dark ? "text-white/60" : "text-[var(--muted)]"}`} role="status">
        {state === "error" ? msg : <>Every Sunday. Free vouchers, credits and deadlines. Unsubscribe anytime, or use <a href={site.links.whatsapp} target="_blank" rel="noreferrer" className="underline underline-offset-2">WhatsApp</a>.</>}
      </p>
    </form>
  );
}
