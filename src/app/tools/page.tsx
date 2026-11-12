import type { Metadata } from "next";
import { Shell } from "@/components/sections";
import { ToolsPage } from "@/components/pages/tools";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta, breadcrumb, faqPage } from "@/lib/seo";
import { prepGoals } from "@/lib/tools";

export const metadata: Metadata = pageMeta(
  "How to prepare for CKA, CKAD, CKS and KCSA",
  "Yatharth Chauhan's step by step plan for Kubernetes certifications and DevOps, from Linux basics to Kubestronaut, with the exact course for each step.",
  "/tools",
);

/* One FAQ entry per goal, so search and AI answers can quote the plan as written. */
const faq = faqPage(prepGoals.map((g) => ({
  q: g.q,
  a: `${g.intro} ${g.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.body}`).join(" ")}`,
})));

export default function Tools() {
  return (
    <Shell world="tools">
      <JsonLd data={[breadcrumb("How I'd prepare", "/tools"), faq]} />
      <ToolsPage />
    </Shell>
  );
}
