/*
  Review form -> email to Yatharth (same Resend path as /api/contact). Nothing is published here:
  a review only goes live after Yatharth approves it. The reviewer's email is never shown.
  Consent (DPDP Act 2023 s.6) is required and the notice version is written into the email.
*/
import { site } from "@/lib/site";
import { ownerEmail } from "@/lib/email";
import { limiter } from "@/lib/mailer";
import { WORKED_WITH } from "@/lib/review-form";
import { addReview, displayName } from "@/lib/review-store";

const LIMIT = { name: 100, email: 200, text: 1200 };
const EMAIL = /^[^\s@<>()]+@[^\s@<>()]+\.[^\s@<>()]{2,}$/;
const MAX_BODY = 8_000; // bytes; the form never needs more
const allow = limiter(3, 60 * 60_000); // best effort per instance: 3 reviews per IP per hour
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\r/g, "").trim().slice(0, max) : "");
const line = (v: string) => v.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim();
const json = (body: object, status = 200) => Response.json(body, { status });

export async function POST(req: Request) {
  const ip = req.headers.get("x-real-ip")?.trim() || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allow(ip)) return json({ error: "Too many reviews from this connection. Please try again later." }, 429);
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY) return json({ error: "Review is too long." }, 413);

  let data: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY) return json({ error: "Review is too long." }, 413);
    data = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("not an object");
  } catch {
    return json({ error: "Bad request." }, 400);
  }

  // bots: filled the hidden field, or submitted faster than a person can type
  const now = Date.now();
  const started = Number(data.startedAt);
  if (clean(data.company, 200) || !Number.isFinite(started) || now - started < 3000 || started > now) return json({ ok: true });

  const rating = Number(data.rating);
  const text = clean(data.text, LIMIT.text);
  const name = line(clean(data.name, LIMIT.name));
  const email = line(clean(data.email, LIMIT.email)).toLowerCase();
  const worked = (WORKED_WITH as readonly string[]).includes(String(data.worked)) ? String(data.worked) : "";
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return json({ error: "Pick a rating from 1 to 5 stars." }, 400);
  if (text.length < 20) return json({ error: "Write at least a sentence about your experience." }, 400);
  if (!name) return json({ error: "Add the name you want shown." }, 400);
  if (!EMAIL.test(email)) return json({ error: "Add a valid email so I can confirm it's you." }, 400);
  if (!worked) return json({ error: "Tell me how we worked together." }, 400);
  // DPDP Act 2023 s.6: only with consent given by a clear affirmative action
  if (data.consent !== true) return json({ error: "Please tick the consent box so I can publish your review." }, 400);
  const consentVersion = typeof data.consentVersion === "string" ? data.consentVersion.slice(0, 20) : "unknown";

  const key = process.env.RESEND_API_KEY;
  if (!key) return json({ error: `Email isn't set up yet. Please write to ${site.email} instead.` }, 503);

  // stored as pending: it goes live only once it is approved in Supabase
  try {
    await addReview({ display_name: displayName(name), email, rating, body: text, worked_with: worked, consent_version: consentVersion });
  } catch (e) {
    console.error("review store failed", e);
    return json({ error: `Couldn't save right now. Please write to ${site.email} instead.` }, 502);
  }

  const from = process.env.CONTACT_FROM || "Yatharth Chauhan <hello@yatharthchauhan.me>";
  const to = process.env.CONTACT_TO || site.email;
  const own = ownerEmail({
    name,
    email,
    topic: "Review",
    message: `${"★".repeat(rating)}${"☆".repeat(5 - rating)} (${rating}/5), worked together: ${worked}\n\n${text}\n\nSaved as pending. Approve in Supabase (site_reviews) to show it as "${displayName(name)}".`,
    page: "/review",
    consent: consentVersion,
  });
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], reply_to: email, subject: own.subject, html: own.html, text: own.text }),
  });
  if (!res.ok) {
    console.error("resend failed", res.status, (await res.text()).slice(0, 300));
    return json({ error: `Couldn't send right now. Please write to ${site.email} instead.` }, 502);
  }
  return json({ ok: true });
}
