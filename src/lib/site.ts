/*
  Single source of truth for facts on the site.
  Every number here comes from Yatharth's own files (LinkedIn audit 2026-10-17,
  YouTube channel.json, certifications export, resume). Update here, not in pages.
*/

export const site = {
  name: "Yatharth Chauhan",
  url: "https://www.yatharthchauhan.me", // www is the canonical host (apex 301s to it)
  tagline: "Founder, AI engineer, creator",
  description:
    "Yatharth Chauhan builds AI and cloud products, runs Yatri Cloud, UImitra and Webxela, and teaches 26K+ engineers on LinkedIn and YouTube.",
  email: "contact@yatharthchauhan.me",
  phone: "+91 97248 23602",
  footerLine: "Bengaluru · Gujarat · Online everywhere",
  links: {
    book: "https://topmate.io/yatharthchauhan",
    /* free 30 min personal brand review on Topmate; every personal-brand CTA books this.
       Own UTM tags so Topmate shows these bookings came from the website. */
    brandCall: "https://topmate.io/yatharthchauhan/2402412?utm_source=yatharthchauhan.me&utm_medium=website&utm_campaign=personal_brand",
    youtube: "https://www.youtube.com/@yatricloud",
    subscribe: "https://www.youtube.com/@yatricloud?sub_confirmation=1",
    linkedin: "https://linkedin.com/in/yatharth-chauhan",
    github: "https://github.com/YatharthChauhan2362",
    udemy: "https://www.udemy.com/user/yatharth-chauhan-8/",
    instagram: "https://www.instagram.com/yatharth.chauhan_yc/",
    x: "https://x.com/YatharthStories",
    yatricloud: "https://www.yatricloud.com",
    uimitra: "https://uimitra.com",
    webxela: "https://www.webxela.com",
    whatsapp: "https://whatsapp.com/channel/0029VakdAHIFHWq60yHA1Q0s",
    /* 1:1 WhatsApp chat with Yatharth (+91 97248 23602), opens with a short message filled in */
    whatsappChat: "https://wa.me/919724823602?text=" + encodeURIComponent("Hi Yatharth, I saw your personal brand page and want to know more."),
    certified: "https://certification.yatricloud.com",
    /* Yatri Cloud offers (Diwali AWS offer script, output/video-scripts/diwali-aws-exam-offer.md) */
    awsExamCall: "https://www.yatricloud.com/schedule/40min",
    atsResume: "https://www.yatricloud.com/schedule/ats-resume",
    reviews: "https://www.yatricloud.com/reviews",
  },
  /* mark = Logo.tsx name; stat only where a real number exists */
  socials: [
    { label: "LinkedIn", mark: "linkedin", handle: "yatharth-chauhan", href: "https://linkedin.com/in/yatharth-chauhan", stat: "26K+ followers", cta: "Follow" },
    { label: "YouTube", mark: "youtube", handle: "@yatricloud", href: "https://www.youtube.com/@yatricloud?sub_confirmation=1", stat: "13K+ subscribers", cta: "Subscribe" },
    { label: "Udemy", mark: "udemy", handle: "Yatharth Chauhan", href: "https://www.udemy.com/user/yatharth-chauhan-8/", stat: "Practice tests", cta: "View courses" },
    { label: "WhatsApp", mark: "whatsapp", handle: "Yatri Cloud channel", href: "https://whatsapp.com/channel/0029VakdAHIFHWq60yHA1Q0s", stat: "Free voucher alerts", cta: "Join" },
    { label: "GitHub", mark: "github", handle: "YatharthChauhan2362", href: "https://github.com/YatharthChauhan2362", stat: "Code and projects", cta: "Follow" },
    { label: "X", mark: "x", handle: "@YatharthStories", href: "https://x.com/YatharthStories", stat: "Short updates", cta: "Follow" },
    { label: "Instagram", mark: "instagram", handle: "@yatharth.chauhan_yc", href: "https://www.instagram.com/yatharth.chauhan_yc/", stat: "Behind the scenes", cta: "Follow" },
  ],
};

/* Each world = one page with its own palette. `color` is the accent shown in nav/home. */
export const worlds = [
  { href: "/youtube", short: "YouTube", label: "YouTube & creator", color: "#ff0033", world: "youtube" },
  { href: "/business", short: "Business", label: "For founders", color: "#1f3dff", world: "business" },
  { href: "/personal-brand", short: "Personal brand", label: "Personal brand", color: "#ff7ad9", world: "brand" },
  { href: "/developer", short: "Developer", label: "AI, cloud & DevOps", color: "#3dffa8", world: "developer" },
  { href: "/design", short: "Design", label: "UX & product design", color: "#ff5a1f", world: "design" },
  { href: "/training", short: "Training", label: "Training & speaking", color: "#ffc83d", world: "speaking" },
] as const;

import { totals365 } from "./youtube";

export const stats = {
  linkedinFollowers: 26000,
  linkedinImpressions: 2.13, // million, last 365 days
  topPost: 164118,
  ytSubs: 13000,
  ytViews: 1040730, // live API, 2026-12-14
  ytVideos: 199,
  ytViews365: totals365.views, // from src/lib/youtube.ts (npm run sync:youtube)
  ytSubs365: totals365.subs,
  credentials: 71, // 70 + SAP Certified Joule Studio Developer (C_JSD), confirmed by Yatharth 2026-12-22
  microsoftCerts: 27, // 27x Azure, confirmed by Yatharth 2026-12-14
  claudeCerts: 4,
  yatriCertified: 10000, // Yatri Cloud site claim
  communities: 17,
  learners: "1M+", // given by Yatharth, 2026-11-12: learners across cloud, AI, DevOps and startup sessions
  stages: 250, // given by Yatharth, 2026-11-12: talks, workshops and training sessions
};

export const ventures = [
  {
    name: "Yatri Cloud",
    href: "https://www.yatricloud.com",
    logo: "/img/logo-yatricloud.png",
    icon: "/img/logo-yatricloud.png",
    role: "Founder",
    line: "Cloud certification platform. Discounted exam vouchers, practice tests, training, and 17 learner communities.",
    tags: ["EdTech", "Cloud", "Community"],
    note: "Accepted into Anthropic's Claude for Startups, 2026",
    color: "#2b6bff",
  },
  {
    name: "UImitra",
    href: "https://uimitra.com",
    logo: "/img/logo-uimitra.svg",
    icon: "/img/logo-uimitra-icon.svg",
    role: "Founder",
    line: "Design and growth studio. Brand, UI/UX, websites, SaaS and AI integration for small teams.",
    tags: ["Design", "Branding", "Growth"],
    note: "UI meets trust. UX meets Mitra.",
    color: "#ff5a1f",
  },
  {
    name: "Webxela",
    href: "https://www.webxela.com",
    logo: "/img/logo-webxela-white.svg",
    icon: "/img/webxela-icon.svg", // Webxela's own site icon (webxela.com/icon.svg): white X on blue
    role: "Founder & principal architect",
    line: "AI and IT engineering company that ships AI to production for clients. Makers of Okodo and Meetora.",
    tags: ["AI", "SaaS", "Cloud"],
    note: "Bengaluru and Gujarat",
    color: "#3dffa8",
  },
];

export const credentials = [
  "AWS Community Builder",
  "Claude Certified Architect · Professional",
  "Claude Developer · Foundations",
  "AWS Generative AI Developer · Professional",
  "SAP Certified · Joule Studio Developer",
  "AZ-305 Solutions Architect Expert",
  "AZ-400 DevOps Engineer Expert",
  "SC-100 Cybersecurity Architect",
  "AZ-500 Security Engineer",
  "AZ-700 Network Engineer",
  "AI-102 Azure AI Engineer",
  "DP-100 Data Scientist",
  "DP-203 Data Engineer",
  "GitHub Agentic AI Developer",
  "Redis Cloud Operator",
  "Neo4j Certified Professional",
  "Google UX Design",
  "Ex-Gold Microsoft Learn Student Ambassador",
];

/*
  Work, live sites first, then private builds (no public link; demos on request).
  img / phone: desktop (1440x900) and phone (390x844) screenshots of the live site, Playwright, 2026-12-05.
  cover: mockup for /work cards (browser + phone on the brand tint). Private builds use their
  architecture diagrams (work/bmdigital-advantagehq-ai-engineer/pdf-images).
  featured: shown on the home stage, in this order, with `line` (from the product's own site or Yatharth's notes).
*/
export type WorkGroup = "Products" | "Client sites" | "Private builds";
export type Work = {
  name: string; kind: string; client: string; group: WorkGroup; tint: string; cover: string;
  href?: string; img?: string; phone?: string; featured?: boolean; line?: string;
};
const shot = (k: string, phone = true) => ({ img: `/img/work-shot/${k}.jpg`, cover: `/img/work-cover/${k}.jpg`, ...(phone ? { phone: `/img/work-shot/${k}-m.jpg` } : {}) });
export const work: Work[] = [
  { name: "Okodo", kind: "Business email on your own domain", client: "Webxela", group: "Products", tint: "#f2c94c", href: "https://okodo.webxela.com", ...shot("okodo"), featured: true,
    line: "Mailboxes and shared inboxes on your own domain, plus a new sign-up address for every tool with its code ready to copy." },
  { name: "Meetora", kind: "Booking pages and calendar sync", client: "Webxela", group: "Products", tint: "#e8603c", href: "https://meetora.webxela.com", ...shot("meetora"), featured: true,
    line: "People pick a free time from your link. The meeting lands in both calendars, on your own server." },
  { name: "Nishaan", kind: "Trademark watch for law firms", client: "Yatri Cloud", group: "Products", tint: "#2b5bd7", href: "https://nishaan.yatricloud.com", ...shot("nishaan"), featured: true,
    line: "Reads the weekly trademark journal, flags clashes with their deadlines and drafts the paperwork for a lawyer to check." },
  { name: "Yatri Studio", kind: "AI video editing agent", client: "Yatri Cloud", group: "Products", tint: "#ff4d8d", href: "https://studio.yatricloud.com", ...shot("studio"), featured: true,
    line: "Copies the edit of a reel you like onto your own clips after you approve the plan. Your videos never leave your machine." },
  { name: "Yatri Playbook", kind: "Guides from a screen recording", client: "Yatri Cloud", group: "Products", tint: "#1f6bff", href: "https://playbook.yatricloud.com", ...shot("playbook"), featured: true,
    line: "Record a task once and get a step-by-step guide with screenshots, ready to share as a link, slides or PDF." },
  { name: "Yatri Cloud", kind: "Training site with AI study help", client: "Yatri Cloud", group: "Products", tint: "#1f6bff", href: "https://www.yatricloud.com", ...shot("yatricloud") },
  { name: "FetchTails", kind: "Pet care app + website", client: "YTP Pvt Ltd", group: "Client sites", tint: "#ff8a00", href: "https://fetchtails.com", ...shot("fetchtails"), featured: true,
    line: "Pet care app and website for consultations, grooming, training, walking, daycare and boarding." },
  { name: "Yatri School", kind: "Learning platform", client: "Yatri Cloud", group: "Products", tint: "#1f6bff", href: "https://school.yatricloud.com", ...shot("school") },
  { name: "Yatri Draw", kind: "Diagramming tool", client: "Yatri Cloud", group: "Products", tint: "#6965db", href: "https://draw.yatricloud.com", ...shot("draw", false) },
  { name: "Yatri Chat", kind: "Private AI chat", client: "Yatri Cloud", group: "Products", tint: "#1f6bff", href: "https://chat.yatricloud.com", ...shot("chat") },
  { name: "LetMe", kind: "Property lettings, UK", client: "Dorset", group: "Client sites", tint: "#f5a300", href: "https://letme.com", ...shot("letme") },
  { name: "Talavishiraaj Groups", kind: "Engineering, AI and research firm", client: "Talavishiraaj Groups", group: "Client sites", tint: "#b8862b", href: "https://talavishiraajgroups.com", ...shot("talavishiraaj") },
  { name: "SSV Classes", kind: "Coaching class website and app", client: "Shree Siddhivinayak Classes", group: "Client sites", tint: "#2b5bd7", href: "https://siddhivinayakclasses.org", ...shot("siddhivinayak") },
  { name: "Career Space", kind: "Careers website", client: "Career Space", group: "Client sites", tint: "#2a3a8c", href: "https://careerspace.co.in", ...shot("careerspace") },
  { name: "DSE MBA (HRD)", kind: "Department portal", client: "Delhi School of Economics", group: "Client sites", tint: "#8b1a1a", href: "https://dsembahrd.in", ...shot("dse") },
  { name: "PrintAlliance", kind: "Print network, US", client: "PrintAlliance", group: "Client sites", tint: "#e3262f", href: "https://printalliance.net", ...shot("printalliance") },
  { name: "Creator reel pipeline", kind: "n8n and Claude Code, client work", client: "Client", group: "Private builds", tint: "#5b6bff", cover: "/img/work-cover/reels.jpg" },
  { name: "Yatri Leads", kind: "Lead finder and inbox", client: "Yatri Cloud", group: "Private builds", tint: "#5b6bff", cover: "/img/work-cover/leads.jpg" },
  { name: "Content research agent", kind: "Drafts posts from official pages", client: "Yatri Cloud", group: "Private builds", tint: "#5b6bff", cover: "/img/work-cover/content-agent.jpg" },
  { name: "Resume maker", kind: "Tailors a resume to a job", client: "Yatri Cloud", group: "Private builds", tint: "#5b6bff", cover: "/img/work-cover/resume.jpg" },
  { name: "Question generator", kind: "Practice questions from exam guides", client: "Yatri Cloud", group: "Private builds", tint: "#5b6bff", cover: "/img/work-cover/question-gen.jpg" },
];
export const featuredWork = work.filter((w) => w.featured);
export const liveWork = work.filter((w): w is Work & { href: string } => Boolean(w.href));

/*
  Testimonials: paste real reviews here (name, role, quote). Sections render a
  proof wall from `stats` until this list has entries. Never add made-up quotes.
*/
export type Testimonial = { quote: string; name: string; role: string; world?: string };
export const testimonials: Testimonial[] = [];
