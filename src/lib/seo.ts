/*
  Structured data (schema.org JSON-LD) for search engines and AI answers.
  One Person entity with a stable @id; every page and organisation points at it, so
  Google, Bing and AI crawlers tie the site, the companies and the social profiles together.
  Facts come from site.ts, talks.ts and faq.ts only.
*/
import type { Metadata } from "next";
import { site, ventures, credentials } from "./site";
import type { QA } from "./faq";

const U = site.url;
/* Bump on each release; used for dateModified and the sitemap. */
export const SITE_UPDATED = "2026-11-12";
export const PERSON_ID = `${U}/#person`;
export const SITE_ID = `${U}/#website`;
export const abs = (path: string) => (path.startsWith("http") ? path : `${U}${path === "/" ? "" : path}`);

const sameAs = [
  site.links.linkedin,
  site.links.youtube,
  site.links.github,
  site.links.x,
  site.links.instagram,
  site.links.udemy,
  site.links.book,
];

export function personGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: site.name,
        url: U,
        image: abs("/img/yatharth.png"),
        email: `mailto:${site.email}`,
        jobTitle: "AI engineer",
        description: site.description,
        worksFor: { "@type": "Organization", name: "Ascendion", url: "https://ascendion.com" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "CHARUSAT (Charotar University of Science and Technology)" },
        address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
        knowsAbout: ["Artificial intelligence", "Agentic AI", "Large language models", "Claude", "AWS", "Microsoft Azure", "Google Cloud", "Kubernetes", "DevOps", "Terraform", "Cloud certification", "UX design", "Personal branding", "LinkedIn growth", "YouTube", "iOS and Android app development", "IT consulting", "Cloud management", "SaaS development", "Technical training", "Public speaking", "Corporate events", "Interview preparation", "Brand marketing", "Content marketing", "Blogging"],
        hasCredential: credentials.map((c) => ({ "@type": "EducationalOccupationalCredential", name: c })),
        sameAs,
      },
      ...ventures.map((v) => ({
        "@type": "Organization",
        "@id": `${v.href}#org`,
        name: v.name,
        url: v.href,
        logo: abs(v.logo),
        description: v.line,
        founder: { "@id": PERSON_ID },
      })),
      {
        "@type": "WebSite",
        "@id": SITE_ID,
        url: U,
        name: site.name,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": PERSON_ID },
      },
    ],
  };
}

export function profilePage() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: U,
    name: `${site.name} · ${site.tagline}`,
    isPartOf: { "@id": SITE_ID },
    mainEntity: { "@id": PERSON_ID },
    dateModified: SITE_UPDATED,
  };
}

export function breadcrumb(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: U },
      { "@type": "ListItem", position: 2, name, item: abs(path) },
    ],
  };
}

export function faqPage(items: QA[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
  };
}

export function brandService() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Personal brand review and management",
    serviceType: "Personal branding on LinkedIn, YouTube, Instagram and X",
    provider: { "@id": PERSON_ID },
    areaServed: "Worldwide",
    url: abs("/personal-brand"),
    offers: { "@type": "Offer", name: "Free 30 minute personal brand call", price: "0", priceCurrency: "INR", url: site.links.brandCall },
  };
}

const MONTHS: Record<string, string> = { Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06", Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12" };
const isoDate = (d: string) => {
  const m = d.match(/^(\d{1,2}) (\w{3}) (\d{4})$/);
  return m ? `${m[3]}-${MONTHS[m[2]]}-${m[1].padStart(2, "0")}` : null;
};

/* Past talks as Event entities. Undated sessions are skipped (schema needs a date). */
export function talkEvents(talks: { title: string; where: string; when: string; body: string; img: string }[]) {
  return talks
    .map((t) => ({ t, date: isoDate(t.when) }))
    .filter((x) => x.date)
    .map(({ t, date }) => ({
      "@context": "https://schema.org",
      "@type": "Event",
      name: t.title,
      startDate: date,
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: { "@type": "Place", name: t.where, address: t.where },
      description: t.body,
      image: abs(t.img),
      performer: { "@id": PERSON_ID },
      organizer: { "@type": "Organization", name: t.where.split(",")[0] },
    }));
}

/* Page metadata with a canonical URL and matching Open Graph / X card text. */
export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} · ${site.name}`, description, url: path, type: "website", siteName: site.name, locale: "en_IN" },
    twitter: { card: "summary_large_image", title: `${title} · ${site.name}`, description, creator: "@YatharthStories" },
  };
}
