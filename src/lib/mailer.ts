/*
  Small Resend helpers shared by /api/contact and /api/subscribe.
  RESEND_API_KEY sends mail. Adding subscribers to an audience needs a full-access key and
  RESEND_AUDIENCE_ID; without them, new subscribers are emailed to Yatharth so none are lost.
*/
import { site } from "./site";

export const FROM = () => process.env.CONTACT_FROM || "Yatharth Chauhan <hello@yatharthchauhan.me>";
export const OWNER = () => process.env.CONTACT_TO || site.email;
export const EMAIL_RE = /^[^\s@<>()]+@[^\s@<>()]+\.[^\s@<>()]{2,}$/;

export async function sendEmail(body: Record<string, unknown>) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { ok: false, status: 503, error: "no key" };
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM(), ...body }),
  });
  return { ok: r.ok, status: r.status, error: r.ok ? "" : (await r.text()).slice(0, 300) };
}

/* Adds an email to the Resend audience. Returns false if not configured or not allowed. */
export async function addToAudience(email: string) {
  const key = process.env.RESEND_API_KEY, aud = process.env.RESEND_AUDIENCE_ID;
  if (!key || !aud) return false;
  const r = await fetch(`https://api.resend.com/audiences/${aud}/contacts`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ email, unsubscribed: false }),
  });
  if (!r.ok) console.error("resend audience failed", r.status, (await r.text()).slice(0, 200));
  return r.ok;
}

/* Best-effort limiter per server instance: max `n` hits per key in `ms`. */
export function limiter(n: number, ms: number) {
  const m = new Map<string, number[]>();
  return (key: string, now = Date.now()) => {
    const recent = (m.get(key) ?? []).filter((t) => now - t < ms);
    if (recent.length >= n) return false;
    m.set(key, [...recent, now]);
    return true;
  };
}
