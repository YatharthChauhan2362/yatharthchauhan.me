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
    { label: "YouTube", mark: "youtube", handle: "@yatricloud", href: "https://www.youtube.com/@yatricloud?sub_confirmation=1", stat: "12.8K+ subscribers", cta: "Subscribe" },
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

export const stats = {
  linkedinFollowers: 26000,
  linkedinImpressions: 2.13, // million, last 365 days
  topPost: 164118,
  ytSubs: 12700,
  ytViews: 936014,
  ytVideos: 194,
  ytViews365: 565984,
  ytSubs365: 6386,
  credentials: 70,
  microsoftCerts: 21,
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
    line: "Engineering company for AI, web, SaaS, mobile and cloud. Makers of XelaCore, an autonomous workflow engine.",
    tags: ["AI", "SaaS", "Cloud"],
    note: "Gujarat and Bengaluru",
    color: "#3dffa8",
  },
];

export const credentials = [
  "AWS Community Builder",
  "Claude Certified Architect · Professional",
  "Claude Developer · Foundations",
  "AWS Generative AI Developer · Professional",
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

export const work = [
  { name: "FetchTails", kind: "Pet care app + website", client: "YTP Pvt Ltd", href: "https://fetchtails.com", img: "/img/fetchtails.jpg" },
  { name: "Yatri School", kind: "Learning platform", client: "Yatri Cloud", href: "https://school.yatricloud.com", img: "/img/yatri-school-dashboard.jpg" },
  { name: "Yatri Draw", kind: "Diagramming tool", client: "Yatri Cloud", href: "https://draw.yatricloud.com", img: "/img/yatri-draw.jpg" },
  { name: "LetMe", kind: "Property lettings, UK", client: "Dorset", href: "https://letme.com", img: "/img/site-letme.jpg" },
  { name: "Career Space", kind: "Careers website", client: "Career Space", href: "https://careerspace.co.in", img: "/img/site-careerspace.jpg" },
  { name: "DSE MBA (HRD)", kind: "Department portal", client: "Delhi School of Economics", href: "https://dsembahrd.in", img: "/img/site-dsembahrd.jpg" },
  { name: "PrintAlliance", kind: "Print network, US", client: "PrintAlliance", href: "https://printalliance.net", img: "/img/site-printalliance.jpg" },
];

/*
  Testimonials: paste real reviews here (name, role, quote). Sections render a
  proof wall from `stats` until this list has entries. Never add made-up quotes.
*/
export type Testimonial = { quote: string; name: string; role: string; world?: string };
export const testimonials: Testimonial[] = [];
