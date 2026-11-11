/*
  FAQ answers shown on the page and repeated as FAQPage structured data, so search and
  AI answers quote the same words. Keep both in one place.
*/
export type QA = { q: string; a: string };

/* Personal brand page. Answers come from his packages deck and terms (Oct 2026). */
export const BRAND_FAQ: QA[] = [
  { q: "Is the call really free?", a: "Yes. 30 minutes, no card needed. If you want me to run your brand after it, that's a paid monthly plan and I'll tell you the price on the call." },
  { q: "How much of my time does it take?", a: "Not much. You approve each post before it goes out, and we have a strategy call every month (twice a month on Pro, weekly on Enterprise). I do the writing, design and replies." },
  { q: "Will the posts sound like me?", a: "They're written in your voice, from your own work and opinions. Every post gets two rounds of edits, and nothing goes live without your yes." },
  { q: "Can I stop anytime?", a: "Plans start with 3 months. After that you can cancel with 30 days' notice. Lite runs month to month." },
  { q: "Do you handle YouTube, Instagram and X too?", a: "Yes. LinkedIn is the core of every plan, and the other platforms are added on top. We pick what fits you on the call." },
  { q: "Who owns the content?", a: "You do. Your profiles, posts and leads stay yours, during the plan and after it." },
  { q: "Do you promise followers or sales?", a: "No. I promise the work, the schedule and honest monthly reports. No bots and no fake followers." },
];

/* Home page. The first two answers define who he is in one line each, for search and AI. */
export const HOME_FAQ: QA[] = [
  { q: "Who is Yatharth Chauhan?", a: "I'm an AI engineer at Ascendion in Bengaluru and the founder of Yatri Cloud, UImitra and Webxela. I build AI agents and cloud systems, train engineering teams, and teach cloud and AI to 26K+ people on LinkedIn and YouTube." },
  { q: "What is Yatri Cloud?", a: "A cloud certification platform I founded. It offers discounted exam vouchers, practice tests, training and 17 learner communities, and has helped 10,000+ engineers get certified." },
  { q: "Do you work with early-stage startups?", a: "Yes. Most projects start with an MVP or an AI feature on top of an existing product." },
  { q: "Can you train my team?", a: "Yes. I run corporate training and workshops on AWS, Azure and AI engineering." },
  { q: "How do I get a certification voucher?", a: "Book a call through Yatri Cloud. Discounts depend on the exam and current programs." },
  { q: "Do you take YouTube sponsorships?", a: "Yes. Dedicated videos, integrated segments and Shorts. Rates on request." },
  { q: "How do I get in touch?", a: "Book a call on Topmate, email contact@yatharthchauhan.me, or message me on WhatsApp at +91 97248 23602." },
];
