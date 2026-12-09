import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  async headers() {
    // Keep the admin out of search results (robots.txt only stops crawling).
    const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    // Files from public/ rarely change: browsers and Cloudflare keep them
    // for 30 days instead of Vercel's default 4 hours.
    const month = [{ key: "Cache-Control", value: "public, max-age=2592000" }];
    const publicFiles = [
      "/logo.svg",
      "/garen.webp",
      "/shako.webp",
      "/top_moments_short.webm",
    ];
    return [
      ...publicFiles.map((source) => ({ source, headers: month })),
      { source: "/admin", headers: noindex },
      { source: "/admin/:path*", headers: noindex },
    ];
  },
};

export default withNextIntl(nextConfig);
