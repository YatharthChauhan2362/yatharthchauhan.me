import type { Metadata } from "next";
import { pageMeta, breadcrumb } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Shell } from "@/components/sections";
import { Premiere, Counter, MostWatched, Audience, Sponsor, Scrubber } from "@/components/pages/youtube";
import { getYouTube } from "@/lib/yt";
import { fmt } from "@/lib/format";

export async function generateMetadata(): Promise<Metadata> {
  const yt = await getYouTube();
  return pageMeta("YouTube creator and sponsorships", `Yatharth Chauhan's YouTube channel Yatri Cloud: ${fmt(yt.subs)} subscribers and ${fmt(yt.views)} views of free certification vouchers and AI tools. Sponsorships and media kit.`, "/youtube");
}

export default function YouTube() {
  return (
    <Shell world="youtube">
      <JsonLd data={breadcrumb("YouTube", "/youtube")} />
      <Premiere />
      <Counter />
      <MostWatched />
      <Audience />
      <Sponsor />
      <Scrubber />
    </Shell>
  );
}
