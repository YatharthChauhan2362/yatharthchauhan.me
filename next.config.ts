import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }] },
  cacheComponents: true,
  /* Security headers on every response. HSTS comes from Vercel (2 years). A full CSP is left
     out on purpose: JSON-LD, YouTube embeds and Vercel Analytics need inline/3rd-party scripts. */
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Only this site and webxela.com (the founder section on /about-us shows it live) may frame it.
          // X-Frame-Options has no allow-list, so frame-ancestors alone controls framing.
          { key: "Content-Security-Policy", value: "frame-ancestors 'self' https://www.webxela.com https://webxela.com" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/speaking", destination: "/training", permanent: true },
      { source: "/mentor", destination: "/training", permanent: true },
      { source: "/free", destination: "/free-certifications", permanent: true },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
