import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import { SmoothScroll } from "@/components/motion";
import { site } from "@/lib/site";
import { getYouTube } from "@/lib/yt";
import { YTProvider } from "@/components/YTProvider";
import { JsonLd } from "@/components/JsonLd";
import { personGraph } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import "./iphone.css";

const display = Inter_Tight({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} · ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: ["Yatharth Chauhan", "AI engineer", "Yatri Cloud", "UImitra", "Webxela", "AWS Community Builder", "Claude Certified Architect", "SAP Joule Studio Developer", "cloud certification", "corporate trainer", "personal branding", "LinkedIn growth", "Bengaluru"],
  openGraph: { title: site.name, description: site.description, url: site.url, siteName: site.name, type: "profile", locale: "en_IN" },
  twitter: { card: "summary_large_image", title: site.name, description: site.description, creator: "@YatharthStories" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const yt = await getYouTube();
  return (
    <html lang="en" className={display.variable} suppressHydrationWarning>
      <body className="min-h-[calc(100*var(--vh))]">
        <JsonLd data={personGraph()} />
        <SmoothScroll />
        <YTProvider value={yt}>{children}</YTProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
