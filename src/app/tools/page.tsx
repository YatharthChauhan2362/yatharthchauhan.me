import type { Metadata } from "next";
import { Shell } from "@/components/sections";
import { ToolsPage } from "@/components/pages/tools";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta, breadcrumb } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "How to prepare for CKA, CKAD, CKS and KCSA",
  "Yatharth Chauhan's step by step plan for Kubernetes certifications and DevOps, from Linux basics to Kubestronaut, with the exact course for each step.",
  "/tools",
);

export default function Tools() {
  return (
    <Shell world="tools">
      <JsonLd data={[breadcrumb("How I'd prepare", "/tools")]} />
      <ToolsPage />
    </Shell>
  );
}
