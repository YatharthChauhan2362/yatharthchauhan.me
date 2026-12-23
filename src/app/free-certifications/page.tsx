import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/sections";
import { FreeThisWeek } from "@/components/pages/free";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta, breadcrumb, PERSON_ID } from "@/lib/seo";
import { freeItems, FREE_UPDATED } from "@/lib/free";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Free certification vouchers and cloud credits this week",
  "Free Microsoft, GitHub, Azure and Google Cloud offers, certification vouchers and AI hackathon credits, each checked on the official page by Yatharth Chauhan. Updated weekly.",
  "/free-certifications",
);

const list = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Free certification vouchers, cloud credits and AI perks",
  url: `${site.url}/free-certifications`,
  dateModified: FREE_UPDATED,
  author: { "@id": PERSON_ID },
  itemListElement: freeItems.map((x, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Offer",
      name: x.title,
      description: `${x.value}. ${x.who}`,
      price: "0",
      priceCurrency: "USD",
      url: x.link,
      offeredBy: { "@type": "Organization", name: x.vendor },
      ...(x.deadline ? { validThrough: x.deadline } : {}),
    },
  })),
};

export default function Free() {
  notFound(); // hidden for now: remove this line to show the page again
  return (
    <Shell world="free">
      <JsonLd data={[breadcrumb("Free certifications this week", "/free-certifications"), list]} />
      <FreeThisWeek />
    </Shell>
  );
}
