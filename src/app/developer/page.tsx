import type { Metadata } from "next";
import { pageMeta, breadcrumb } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Shell } from "@/components/sections";
import { DevHero, Aava, Stack, AiStack, MobileApps, GitLog, Certs, Tests, Hire, DevClosing } from "@/components/pages/developer";

export const metadata: Metadata = pageMeta("AI engineer, cloud and DevOps", "Yatharth Chauhan, AI engineer, founder of Yatri Cloud and AWS Community Builder: agentic AI, cloud, DevOps, Kubernetes and iOS and Android apps. 70 credentials.", "/developer");

export default function Developer() {
  return (
    <Shell world="developer">
      <JsonLd data={breadcrumb("Developer", "/developer")} />
      <DevHero />
      <MobileApps />
      <Aava />
      <GitLog />
      <Stack />
      <AiStack />
      <Certs />
      <Tests />
      <Hire />
      <DevClosing />
    </Shell>
  );
}
