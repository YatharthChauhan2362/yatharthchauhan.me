import type { Metadata } from "next";
import { pageMeta, breadcrumb } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Shell } from "@/components/sections";
import { ArtRoom, ArtHero, Spotlight, ProcessScrub, ArtIndex, ArtClose } from "@/components/pages/art";

export const metadata: Metadata = pageMeta("Art", "Pencil, colour pencil and digital sketches by Yatharth Chauhan, drawn between 2020 and 2021. Follow new work on Instagram at ycart.studio.", "/art");

export default function Art() {
  return (
    <Shell world="art">
      <JsonLd data={breadcrumb("Art", "/art")} />
      <ArtRoom>
        <ArtHero />
        <Spotlight />
        <ProcessScrub />
        <ArtIndex />
        <ArtClose />
      </ArtRoom>
    </Shell>
  );
}
