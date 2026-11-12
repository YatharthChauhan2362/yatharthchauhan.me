import type { Metadata } from "next";
import { pageMeta, breadcrumb } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Shell } from "@/components/sections";
import { CanvasHero, Statement, ServiceDeck, Prototype, ToolBox, DesignClose } from "@/components/pages/design";
import { LogoWall, BrandSystems, MockupScene, MarketingRail, ScreensRail } from "@/components/pages/design-work";

export const metadata: Metadata = pageMeta("UX and product design", "UX and product design by Yatharth Chauhan through UImitra. Google UX Design certified. Figma, Framer, Adobe and AI design tools.", "/design");

export default function Design() {
  return (
    <Shell world="design">
      <JsonLd data={breadcrumb("Design", "/design")} />
      <CanvasHero />
      <Statement />
      <LogoWall />
      <BrandSystems />
      <MockupScene />
      <MarketingRail />
      <ScreensRail />
      <ServiceDeck />
      <Prototype />
      <ToolBox />
      <DesignClose />
    </Shell>
  );
}
