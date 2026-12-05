import type { Metadata } from "next";
import { Shell } from "@/components/sections";
import { WorkPage } from "@/components/pages/work";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta, breadcrumb, PERSON_ID, abs } from "@/lib/seo";
import { work } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Work: products, client sites and AI builds",
  "Products, client websites and AI builds by Yatharth Chauhan: Okodo, Meetora, Nishaan, Yatri Studio, Yatri Playbook, FetchTails and more, with live links.",
  "/work",
);

const list = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Work by Yatharth Chauhan",
  url: abs("/work"),
  author: { "@id": PERSON_ID },
  itemListElement: work.map((w, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: { "@type": "CreativeWork", name: w.name, description: w.kind, image: abs(w.cover), ...(w.href ? { url: w.href } : {}) },
  })),
};

export default function Work() {
  return (
    <Shell world="work">
      <JsonLd data={[breadcrumb("Work", "/work"), list]} />
      <WorkPage />
    </Shell>
  );
}
