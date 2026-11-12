/*
  "Free Certs This Week" email signup. Same protections as the contact form: honeypot,
  3s minimum, size cap, per-IP rate limit. Saves the address to the Resend audience when
  configured, always tells Yatharth, and sends the subscriber one fixed welcome email.
*/
import { site } from "@/lib/site";
import { EMAIL_RE, OWNER, addToAudience, limiter, sendEmail } from "@/lib/mailer";

const perIp = limiter(5, 10 * 60_000);
const welcomed = limiter(1, 86_400_000);
const json = (body: object, status = 200) => Response.json(body, { status });

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  let data: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > 2000) return json({ error: "Bad request." }, 413);
    data = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error();
  } catch {
    return json({ error: "Bad request." }, 400);
  }
  const started = Number(data.startedAt), now = Date.now();
  if (data.company || !Number.isFinite(started) || now - started < 3000 || started > now) return json({ ok: true });

  const email = typeof data.email === "string" ? data.email.replace(/[\u0000-\u001f\u007f\s]+/g, "").toLowerCase().slice(0, 200) : "";
  const from = typeof data.page === "string" && /^\/[a-z0-9\-/]*$/i.test(data.page) ? data.page : "/";
  if (!EMAIL_RE.test(email)) return json({ error: "Please enter a valid email." }, 400);
  // DPDP Act 2023 s.6: consent by a clear affirmative action (the unticked checkbox)
  if (data.consent !== true) return json({ error: "Please tick the box to agree to the weekly email." }, 400);
  const consentVersion = typeof data.consentVersion === "string" ? data.consentVersion.slice(0, 20) : "unknown";
  if (!process.env.RESEND_API_KEY) return json({ error: `Signup isn't set up yet. Join the WhatsApp channel instead.` }, 503);
  if (!perIp(ip)) return json({ error: "Too many tries. Please wait a few minutes." }, 429);

  const saved = await addToAudience(email);
  const own = await sendEmail({
    to: [OWNER()],
    subject: `New subscriber: ${email}`,
    text: `${email} joined Free Certs This Week from ${site.url}${from}.\nSaved to Resend audience: ${saved ? "yes" : "no (add them by hand)"}.\nConsent: given ${new Date().toISOString()} under privacy notice ${consentVersion}.`,
  });
  if (!own.ok && !saved) {
    console.error("subscribe failed", own.status, own.error);
    return json({ error: "Couldn't sign you up right now. Please try again later." }, 502);
  }
  if (welcomed(email)) {
    await sendEmail({
      to: [email],
      reply_to: site.email,
      subject: "You're in: Free Certs This Week",
      text: `Hi,\n\nThanks for joining Free Certs This Week. Every Sunday I send free certification vouchers, cloud credits and deadlines, each checked on the official page.\n\nThis week's list is already up: ${site.url}/free-certifications\n\nIf you didn't sign up, reply and I'll remove you.\n\nYatharth Chauhan\n${site.url}\n\nTo unsubscribe, reply \"unsubscribe\" to any email. Privacy notice: ${site.url}/privacy`,
    });
  }
  return json({ ok: true });
}
