import type { Metadata } from "next";
import { pageMeta, breadcrumb, faqPage, brandService } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { BRAND_FAQ } from "@/lib/faq";
import { Shell } from "@/components/sections";
import { Connect } from "@/components/connect";
import { site } from "@/lib/site";
import { BrandHero, Analytics, Originals, Feed, Anatomy, Channels, Month, Faq, Plans, Offers, BrandClosing, StickyCta } from "@/components/pages/brand";

export const metadata: Metadata = pageMeta("Personal brand and LinkedIn growth", "Grow your personal brand on LinkedIn, YouTube, Instagram and X. Free 30 minute call with Yatharth Chauhan, who grew his LinkedIn to 2.13M+ impressions in a year.", "/personal-brand");

export default function PersonalBrand() {
  return (
    <Shell world="brand">
      <JsonLd data={[breadcrumb("Personal brand", "/personal-brand"), faqPage(BRAND_FAQ), brandService()]} />
      <BrandHero />
      <Analytics />
      <Originals />
      <Feed />
      <Anatomy />
      <Channels />
      <Month />
      <Faq />
      <Plans />
      <Offers />
      <Connect bookHref={site.links.brandCall} topic="Personal brand" />
      <BrandClosing />
      <StickyCta />
    </Shell>
  );
}
