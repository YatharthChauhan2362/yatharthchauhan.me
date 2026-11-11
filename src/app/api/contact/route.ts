/*
  Contact form -> email to Yatharth via Resend (https://resend.com/docs/api-reference/emails/send-email).
  Env: RESEND_API_KEY (required), CONTACT_TO (default site.email), CONTACT_FROM (default
  "Yatharth Chauhan website <hello@yatharthchauhan.me>", the domain must be verified in Resend).
  The visitor's address goes in reply_to only: this route never emails anyone but Yatharth,
  so it can't be used to send mail to strangers.
*/
import { site } from "@/lib/site";

const TOPICS = ["A project", "Training for my team", "Personal brand", "YouTube sponsorship", "Something else"] as const;

const LIMIT = { name: 100, email: 200, message: 4000 };
const EMAIL = /^[^\s@<>()]+@[^\s@<>()]+\.[^\s@<>()]{2,}$/;
const hits = new Map<string, number[]>(); // best effort per instance: 5 messages per IP per 10 minutes

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\r/g, "").trim().slice(0, max) : "");
const json = (body: object, status = 200) => Response.json(body, { status });

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return json({ error: "Too many messages. Please try again in a few minutes." }, 429);

  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return json({ error: "Bad request." }, 400);
  }

  // bots: filled the hidden field, or submitted faster than a person can type
  if (clean(data.company, 200) || now - Number(data.startedAt) < 3000) return json({ ok: true });

  const name = clean(data.name, LIMIT.name);
  const email = clean(data.email, LIMIT.email).replace(/\n/g, "");
  const message = clean(data.message, LIMIT.message);
  const topic = (TOPICS as readonly string[]).includes(String(data.topic)) ? String(data.topic) : "Something else";
  const page = clean(data.page, 100);
  if (!name || !EMAIL.test(email) || message.length < 10) return json({ error: "Please add your name, a valid email and a short message." }, 400);

  const key = process.env.RESEND_API_KEY;
  if (!key) return json({ error: `Email isn't set up yet. Please write to ${site.email} instead.` }, 503);

  const subject = `${topic}: message from ${name.replace(/\n/g, " ")}`;
  const text = `${message}\n\n---\nFrom: ${name} <${email}>\nTopic: ${topic}\nPage: ${page || "/"}`;
  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.6;color:#0b0b0b">
<p style="white-space:pre-wrap;margin:0 0 20px">${esc(message)}</p>
<hr style="border:none;border-top:1px solid #e5e5e5">
<p style="color:#666;font-size:13px;margin:12px 0 0">From <b>${esc(name)}</b> &lt;${esc(email)}&gt;<br>Topic: ${esc(topic)}<br>Page: ${esc(page || "/")}</p></div>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Yatharth Chauhan website <hello@yatharthchauhan.me>",
      to: [process.env.CONTACT_TO || site.email],
      reply_to: email,
      subject,
      text,
      html,
    }),
  });
  if (!res.ok) {
    console.error("resend failed", res.status, (await res.text()).slice(0, 300));
    return json({ error: `Couldn't send right now. Please write to ${site.email} instead.` }, 502);
  }
  hits.set(ip, [...recent, now]);
  return json({ ok: true });
}
