import type { Metadata } from "next";
import { pageMeta, breadcrumb } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Shell } from "@/components/sections";
import { CanvasHero, Statement, DragGallery, ServiceDeck, Prototype, ToolBox, DesignClose } from "@/components/pages/design";

export const metadata: Metadata = pageMeta("UX and product design", "UX and product design by Yatharth Chauhan through UImitra. Google UX Design certified. Figma, Framer, Adobe and AI design tools.", "/design");

export default function Design() {
  return (
    <Shell world="design">
      <JsonLd data={breadcrumb("Design", "/design")} />
      <CanvasHero />
      <Statement />
      <DragGallery />
      <ServiceDeck />
      <Prototype />
      <ToolBox />
      <DesignClose />
    </Shell>
  );
}
