import type { Metadata } from "next";
import { Shell } from "@/components/sections";
import { GalleryPage } from "@/components/pages/gallery";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta, breadcrumb, PERSON_ID, abs } from "@/lib/seo";
import { photos, src } from "@/lib/gallery";

export const metadata: Metadata = pageMeta(
  "Gallery: talks, events and swag",
  "Photos of Yatharth Chauhan on stage at AWS Community Day Pune, at AWS Summit Bengaluru, AWS AI Conclave and GitHub Constellation, at his YouTube desk, and the swag from AWS, Microsoft and LinkedIn.",
  "/gallery",
);

const gallery = {
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  name: "Yatharth Chauhan: talks, events and swag",
  url: abs("/gallery"),
  author: { "@id": PERSON_ID },
  image: photos.map((p) => ({ "@type": "ImageObject", contentUrl: abs(src(p)), name: p.alt, width: p.w, height: p.h })),
};

export default function Gallery() {
  return (
    <Shell world="gallery">
      <JsonLd data={[breadcrumb("Gallery", "/gallery"), gallery]} />
      <GalleryPage />
    </Shell>
  );
}
