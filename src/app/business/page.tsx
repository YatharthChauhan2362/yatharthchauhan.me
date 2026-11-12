import type { Metadata } from "next";
import { pageMeta, breadcrumb } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Shell } from "@/components/sections";
import { BizHero, Ventures, Services, CaseStudy, WorkIndex, ProjectRun, YatriPath, Engagement, FounderNote, Booking } from "@/components/pages/business";
import { Countries } from "@/components/Countries";

export const metadata: Metadata = pageMeta("For founders", "MVPs, SaaS and AI products for startups, built by Yatharth Chauhan's companies Webxela and UImitra. Book a strategy call.", "/business");

export default function Business() {
  return (
    <Shell world="business">
      <JsonLd data={breadcrumb("For founders", "/business")} />
      <BizHero />
      <Ventures />
      <Services />
      <CaseStudy />
      <YatriPath />
      <WorkIndex />
      <Countries />
      <ProjectRun />
      <Engagement />
      <FounderNote />
      <Booking />
    </Shell>
  );
}
