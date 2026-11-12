/*
  "Free this week": free certification vouchers, cloud credits, student offers and AI hackathon
  perks. Every item is checked on its official page; `checked` is that date. Update this file
  from the weekly trend scout (LinkedIn/references/free-this-week-*.json), verified items only.
  Items whose deadline has passed hide themselves on the page.
*/
export type FreeKind = "Voucher" | "Credits" | "Students" | "Hackathon";
export type FreeItem = {
  id: string;
  title: string;
  vendor: string;
  mark: string; // Logo.tsx name
  kind: FreeKind;
  value: string; // the headline benefit, short
  stub: string; // big number on the coupon stub
  stubLabel: string; // what the number means
  who: string;
  india: "Yes" | "Check eligibility";
  deadline: string | null; // ISO date (inclusive, IST) or null = ongoing
  steps: string[];
  link: string;
  linkLabel: string;
  checked: string; // ISO date
  note?: string;
};

export const FREE_UPDATED = "2026-11-12";

export const freeItems: FreeItem[] = [
  {
    id: "ms-ai-agent-voucher",
    title: "Microsoft exam voucher, last call",
    vendor: "Microsoft",
    mark: "microsoft",
    kind: "Voucher",
    value: "100% off AB-100, AB-900 or AB-620",
    stub: "100%",
    stubLabel: "off a Microsoft exam",
    who: "Winners of the Microsoft AI Agent Skills Sweepstakes (July 2026). Check your inbox and spam for an email from MindHub Pro by Pearson VUE.",
    india: "Yes",
    deadline: "2026-11-30",
    steps: ["Find the voucher email from MindHub Pro by Pearson VUE", "Book AB-100, AB-900 or AB-620 on Pearson VUE", "Sit the exam by November 30, 2026. Booking alone doesn't count."],
    link: "https://learn.microsoft.com/en-us/credentials/support/microsoft-ai-agent-skills-sweepstakes-faq",
    linkLabel: "Microsoft Learn FAQ",
    checked: "2026-11-12",
  },
  {
    id: "epic-ai-megajam",
    title: "Epic AI MegaJam perks",
    vendor: "Epic Games",
    mark: "unrealengine",
    kind: "Hackathon",
    value: "$25 Claude API credits, $30 fal, $50 Cursor and Grok Bot, Tripo, Meshy and more",
    stub: "$25",
    stubLabel: "Claude API credits + more",
    who: "Anyone 18+ with an Epic Games account who joins the jam and builds with Unreal Engine or UEFN. Grants up to $50,000 and a Best Student Project prize.",
    india: "Yes",
    deadline: "2026-11-15",
    steps: ["Join the jam on itch.io", "Claim the partner perks from the email (Claude credits claimable until Nov 27)", "Submit by Nov 15, 8:59 PM EST with a 30 to 60 second gameplay video"],
    link: "https://itch.io/jam/2026-epic-ai-megajam",
    linkLabel: "Jam page on itch.io",
    checked: "2026-11-12",
    note: "The $25 Claude API credit lasts 90 days after you claim it.",
  },
  {
    id: "github-copilot-students",
    title: "GitHub Copilot free for students",
    vendor: "GitHub",
    mark: "github",
    kind: "Students",
    value: "Copilot Student, no card needed",
    stub: "Free",
    stubLabel: "Copilot for students",
    who: "Verified students on GitHub Education. GitHub rechecks eligibility every month.",
    india: "Yes",
    deadline: null,
    steps: ["Get verified on GitHub Education", "Open github.com/settings/education/benefits", "Activate Copilot Student. It can take a few days; don't buy a paid plan while you wait."],
    link: "https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-students",
    linkLabel: "GitHub Docs",
    checked: "2026-11-12",
  },
  {
    id: "azure-for-students",
    title: "Azure for Students",
    vendor: "Microsoft Azure",
    mark: "azure",
    kind: "Students",
    value: "$100 Azure credit for 12 months, no card",
    stub: "$100",
    stubLabel: "Azure credit",
    who: "Full-time university students. Renew every year while you're a student. One account per person.",
    india: "Yes",
    deadline: null,
    steps: ["Sign up with your university email", "Use the $100 credit within 12 months", "Renew yearly while you're a student"],
    link: "https://azure.microsoft.com/en-us/free/students",
    linkLabel: "Azure for Students",
    checked: "2026-11-12",
  },
  {
    id: "google-cloud-trial",
    title: "Google Cloud free trial",
    vendor: "Google Cloud",
    mark: "gcp",
    kind: "Credits",
    value: "$300 credit for 90 days, plus an always-on free tier",
    stub: "$300",
    stubLabel: "Google Cloud credit",
    who: "New customers who never paid for Google Cloud, Maps Platform or Firebase. Not usable for Gemini API in AI Studio.",
    india: "Yes",
    deadline: null,
    steps: ["Sign up for the Google Cloud Free Trial", "Spend the $300 within 90 days; you aren't billed during the trial", "Keep using Free Tier limits after (e.g. BigQuery 1 TiB queries a month)"],
    link: "https://docs.cloud.google.com/free/docs/free-cloud-features",
    linkLabel: "Google Cloud docs",
    checked: "2026-11-12",
  },
];
