/*
  Contact form emails. Table layout with inline styles so they render the same in Gmail,
  Outlook and Apple Mail. Light theme, Inter Tight with system fallbacks, one accent.
  ownerEmail: the message, sent to Yatharth. visitorEmail: a fixed thank-you to the sender,
  never repeating what they typed (so the form can't be used to mail arbitrary text).
*/
import { site } from "./site";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const FONT = "'Inter Tight',-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";
const INK = "#0b0b0b", MUTED = "#6b6b6b", LINE = "#ececec", SOFT = "#f4f4f4", ACCENT = "#2b6bff";
const AVATAR = `${site.url}/img/yatharth.png`;

function shell(preheader: string, body: string, note = "") {
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title></title></head>
<body style="margin:0;padding:0;background:#efefef;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#efefef;padding:32px 12px;font-family:${FONT};color:${INK}">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:24px;overflow:hidden">
${body}
</table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px">
<tr><td align="center" style="padding:26px 8px 0">${socials()}</td></tr>
<tr><td style="padding:14px 8px 0;font-size:12px;line-height:1.7;color:${MUTED};text-align:center">
<b style="color:${INK}">Yatharth Chauhan</b> · AI engineer at Ascendion · Founder of
<a href="${site.links.yatricloud}" style="color:${MUTED}">Yatri Cloud</a>, <a href="${site.links.uimitra}" style="color:${MUTED}">UImitra</a> and <a href="${site.links.webxela}" style="color:${MUTED}">Webxela</a><br>
<a href="${site.url}" style="color:${MUTED}">yatharthchauhan.me</a> · Bengaluru, India${note ? `<br><span style="color:#9a9a9a">${note}</span>` : ""}
</td></tr></table>
</td></tr></table></body></html>`;
}

const SOCIALS: [string, string, string][] = [
  ["linkedin", "LinkedIn", site.links.linkedin],
  ["youtube", "YouTube", site.links.youtube],
  ["instagram", "Instagram", site.links.instagram],
  ["x", "X", site.links.x],
  ["github", "GitHub", site.links.github],
  ["whatsapp", "WhatsApp channel", site.links.whatsapp],
];
/* PNG icons in /public/email: Gmail and Outlook don't render SVG */
const socials = () =>
  `<table role="presentation" cellpadding="0" cellspacing="0"><tr>${SOCIALS.map(([k, label, href]) =>
    `<td style="padding:0 4px"><a href="${href}" title="${label}"><img src="${site.url}/email/${k}.png" width="32" height="32" alt="${label}" style="display:block;border:0"></a></td>`).join("")}</tr></table>`;

/* Sign-off: photo, name, what he does, where to find him */
const signature = () => `
<table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td style="padding-right:14px;vertical-align:top"><img src="${AVATAR}" width="52" height="52" alt="Yatharth Chauhan" style="display:block;border-radius:50%;background:#dce8ff"></td>
<td style="font-size:13px;line-height:1.55;color:${MUTED}">
<b style="font-size:15px;color:${INK}">Yatharth Chauhan</b><br>
AI engineer at Ascendion · Founder, <a href="${site.links.yatricloud}" style="color:${MUTED}">Yatri Cloud</a><br>
AWS Community Builder · Claude Certified Architect<br>
<a href="${site.url}" style="color:${INK};font-weight:600">yatharthchauhan.me</a>
</td></tr></table>`;

const header = (title: string, sub: string) => `
<tr><td style="padding:28px 32px 0">
<table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td style="padding-right:12px"><img src="${AVATAR}" width="44" height="44" alt="Yatharth Chauhan" style="display:block;border-radius:50%;background:#dce8ff"></td>
<td style="font-size:15px;font-weight:600;line-height:1.3">Yatharth Chauhan<br><span style="font-size:12px;font-weight:400;color:${MUTED}">AI engineer · Founder, Yatri Cloud</span></td>
</tr></table></td></tr>
<tr><td style="padding:28px 32px 0">
<div style="font-size:28px;line-height:1.1;font-weight:600;letter-spacing:-0.03em">${title}</div>
<div style="margin-top:10px;font-size:15px;line-height:1.6;color:${MUTED}">${sub}</div>
</td></tr>`;

const button = (href: string, label: string, dark = true) =>
  `<a href="${href}" style="display:inline-block;padding:13px 22px;border-radius:999px;font-size:14px;font-weight:600;text-decoration:none;${dark ? `background:${INK};color:#ffffff` : `background:${SOFT};color:${INK}`}">${label}</a>`;

export type Msg = { name: string; email: string; topic: string; message: string; page: string };

export function ownerEmail(m: Msg) {
  const when = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
  const first = esc(m.name.split(" ")[0] || m.name);
  const reply = `mailto:${encodeURIComponent(m.email)}?subject=${encodeURIComponent(`Re: ${m.topic}`)}`;
  const html = shell(`${m.name}: ${m.message.slice(0, 90)}`, `
${header("New message from your website", `${esc(m.name)} wrote to you about <b style="color:${INK}">${esc(m.topic)}</b>.`)}
<tr><td style="padding:24px 32px 0">
<div style="display:inline-block;padding:6px 12px;border-radius:999px;background:${ACCENT};color:#ffffff;font-size:12px;font-weight:600">${esc(m.topic)}</div>
<div style="margin-top:14px;padding:20px 22px;border-radius:18px;background:${SOFT};font-size:15px;line-height:1.65;white-space:pre-wrap">${esc(m.message)}</div>
</td></tr>
<tr><td style="padding:20px 32px 0">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${LINE};border-radius:18px">
<tr><td style="padding:16px 20px;font-size:14px;line-height:1.7">
<span style="color:${MUTED}">Name</span>&nbsp;&nbsp;<b>${esc(m.name)}</b><br>
<span style="color:${MUTED}">Email</span>&nbsp;&nbsp;<a href="mailto:${esc(m.email)}" style="color:${INK}">${esc(m.email)}</a><br>
<span style="color:${MUTED}">Page</span>&nbsp;&nbsp;<a href="${site.url}${esc(m.page || "/")}" style="color:${INK}">${esc(m.page || "/")}</a><br>
<span style="color:${MUTED}">Sent</span>&nbsp;&nbsp;${esc(when)} IST
</td></tr></table></td></tr>
<tr><td style="padding:24px 32px 32px">${button(reply, `Reply to ${first}`)}</td></tr>`);
  const text = `New message from your website\n\n${m.message}\n\n---\nName: ${m.name}\nEmail: ${m.email}\nTopic: ${m.topic}\nPage: ${m.page || "/"}\nSent: ${when} IST`;
  return { subject: `${m.topic}: ${m.name}`, html, text };
}

export function visitorEmail(m: Pick<Msg, "name" | "topic">) {
  const first = esc(m.name.split(" ")[0] || m.name);
  const brand = m.topic === "Personal brand";
  const next = brand
    ? `If you'd like to talk sooner, book a free 30 minute call. I'll look at your profiles before we speak.`
    : `If it's urgent, book a call or message me on WhatsApp.`;
  const html = shell(`Thanks, I got your message about ${m.topic}.`, `
${header(`Thanks, ${first}. I got your message.`, `It's about <b style="color:${INK}">${esc(m.topic)}</b>. I read every message myself and usually reply within two working days, from <a href="mailto:${site.email}" style="color:${INK}">${site.email}</a>.`)}
<tr><td style="padding:22px 32px 0;font-size:15px;line-height:1.6;color:${MUTED}">${next}</td></tr>
<tr><td style="padding:20px 32px 0">
${button(brand ? site.links.brandCall : site.links.book, brand ? "Book a free call" : "Book a call")}&nbsp;
${button(site.links.whatsappChat, "WhatsApp me", false)}
</td></tr>
<tr><td style="padding:28px 32px 32px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${LINE}"><tr><td style="padding-top:20px;font-size:14px;line-height:1.7;color:${MUTED}">
While you wait: free certification vouchers and AI updates on my <a href="${site.links.whatsapp}" style="color:${INK}">WhatsApp channel</a> and <a href="${site.links.youtube}" style="color:${INK}">YouTube</a>.<br><br>
Talk soon,</td></tr>
<tr><td style="padding-top:16px">${signature()}</td></tr></table>
</td></tr>`, "You're getting this because you sent a message on yatharthchauhan.me.");
  const text = `Thanks, ${m.name.split(" ")[0] || m.name}. I got your message about ${m.topic}.\n\nI read every message myself and usually reply within two working days, from ${site.email}.\n\n${brand ? `Book a free 30 minute call: ${site.links.brandCall}` : `Book a call: ${site.links.book}`}\nWhatsApp: ${site.links.whatsappChat}\n\nTalk soon,\nYatharth Chauhan\nAI engineer at Ascendion · Founder, Yatri Cloud\n${site.url} · ${site.links.linkedin}`;
  return { subject: "Thanks, I got your message", html, text };
}
