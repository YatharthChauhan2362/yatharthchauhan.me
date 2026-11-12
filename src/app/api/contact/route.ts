/*
  Contact form -> email to Yatharth via Resend (https://resend.com/docs/api-reference/emails/send-email).
  Env: RESEND_API_KEY (required), CONTACT_TO (default site.email), CONTACT_FROM (default
  "Yatharth Chauhan website <hello@yatharthchauhan.me>", the domain must be verified in Resend).
  The visitor's address goes in reply_to only: this route never emails anyone but Yatharth,
  so it can't be used to send mail to strangers.
*/
import { site } from "@/lib/site";
import { ownerEmail, visitorEmail } from "@/lib/email";
import { TOPICS } from "@/lib/contact";

const LIMIT = { name: 100, email: 200, message: 4000 };
const EMAIL = /^[^\s@<>()]+@[^\s@<>()]+\.[^\s@<>()]{2,}$/;
const hits = new Map<string, number[]>(); // best effort per instance: 5 messages per IP per 10 minutes
const thanked = new Map<string, number>(); // one thank-you per address per day
let thanksHour = { start: 0, n: 0 }; // and at most 20 thank-yous an hour per instance
const MAX_BODY = 16_000; // bytes; the form never needs more

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\r/g, "").trim().slice(0, max) : "");
/* one line, no control characters (names and emails end up in subjects and headers) */
const line = (v: string) => v.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim();
const json = (body: object, status = 200) => Response.json(body, { status });

export async function POST(req: Request) {
  // x-real-ip is set by Vercel's edge to the connecting client and can't be supplied by the caller
  const ip = req.headers.get("x-real-ip")?.trim() || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return json({ error: "Too many messages. Please try again in a few minutes." }, 429);

  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY) return json({ error: "Message is too long." }, 413);
  let data: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY) return json({ error: "Message is too long." }, 413);
    data = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("not an object");
  } catch {
    return json({ error: "Bad request." }, 400);
  }

  // bots: filled the hidden field, or submitted faster than a person can type
  // a missing or invalid start time counts as a bot too
  const started = Number(data.startedAt);
  if (clean(data.company, 200) || !Number.isFinite(started) || now - started < 3000 || started > now) return json({ ok: true });

  const name = line(clean(data.name, LIMIT.name));
  const email = line(clean(data.email, LIMIT.email)).toLowerCase();
  const message = clean(data.message, LIMIT.message);
  const topic = (TOPICS as readonly string[]).includes(String(data.topic)) ? String(data.topic) : "Something else";
  // only a plain site path, so the link in the email can never point to another domain
  const rawPage = clean(data.page, 100);
  const page = /^\/[a-z0-9\-/]*$/i.test(rawPage) ? rawPage : "/";
  if (!name || !EMAIL.test(email) || message.length < 10) return json({ error: "Please add your name, a valid email and a short message." }, 400);
  // DPDP Act 2023 s.6: process only with consent given by a clear affirmative action
  if (data.consent !== true) return json({ error: "Please tick the consent box so I can reply to you." }, 400);
  const consentVersion = typeof data.consentVersion === "string" ? data.consentVersion.slice(0, 20) : "unknown";

  const key = process.env.RESEND_API_KEY;
  if (!key) return json({ error: `Email isn't set up yet. Please write to ${site.email} instead.` }, 503);

  const from = process.env.CONTACT_FROM || "Yatharth Chauhan <hello@yatharthchauhan.me>";
  const to = process.env.CONTACT_TO || site.email;
  const send = (body: object) =>
    fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

  const own = ownerEmail({ name, email, topic, message, page, consent: consentVersion });
  const res = await send({ from, to: [to], reply_to: email, subject: own.subject, html: own.html, text: own.text });
  if (!res.ok) {
    console.error("resend failed", res.status, (await res.text()).slice(0, 300));
    return json({ error: `Couldn't send right now. Please write to ${site.email} instead.` }, 502);
  }
  // thank-you to the visitor: fixed text only, once per address per day, capped per hour,
  // so the form can't be used to mail strangers. A failure here doesn't fail the request.
  if (now - thanksHour.start > 3_600_000) thanksHour = { start: now, n: 0 };
  if (now - (thanked.get(email) ?? 0) > 86_400_000 && thanksHour.n < 20) {
    thanked.set(email, now);
    thanksHour.n++;
    const thanks = visitorEmail({ topic });
    const r2 = await send({ from, to: [email], reply_to: site.email, subject: thanks.subject, html: thanks.html, text: thanks.text });
    if (!r2.ok) console.error("resend thank-you failed", r2.status, (await r2.text()).slice(0, 300));
  }
  hits.set(ip, [...recent, now]);
  return json({ ok: true });
}
