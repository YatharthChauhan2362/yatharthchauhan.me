import type { MetadataRoute } from "next";
import { site, worlds } from "@/lib/site";
import { SITE_UPDATED } from "@/lib/seo";

/* Every page on the site. Home first, then the worlds, then art. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date(SITE_UPDATED);
  const pages = ["/", ...worlds.map((w) => w.href), "/free-certifications", "/tools", "/work", "/gallery", "/art", "/privacy"];
  return pages.map((p) => ({
    url: p === "/" ? site.url : `${site.url}${p}`,
    lastModified: now,
    changeFrequency: p === "/" || p === "/youtube" || p === "/free-certifications" ? "weekly" : "monthly",
    priority: p === "/" ? 1 : p === "/art" ? 0.5 : 0.8,
  }));
}
