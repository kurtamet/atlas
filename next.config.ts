import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  // /api/trends reads the precomputed comuna files from disk; ship them with the serverless function
  // (as do the embed card and the comuna social images, which render on demand)
  outputFileTracingIncludes: {
    "/api/trends": ["./public/data/*.json", "./public/data/*.geojson"],
    "/embed/[slug]": ["./public/data/*.json", "./public/data/*.geojson"],
    "/api/mcp": ["./public/data/*.json", "./public/data/*.geojson"],
    "/api/open/[tool]": ["./public/data/*.json", "./public/data/*.geojson"],
    "/og": ["./public/data/*.json", "./public/data/*.geojson"],
  },
  // open data for AI agents: crawlable, but not a search result
  async headers() {
    return [{ source: "/api/open/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] }, { source: "/api/open", headers: [{ key: "X-Robots-Tag", value: "noindex" }] }];
  },
  // Google crawled URLs it read out of old page payloads (a chart's React key "/comunas/nunoa1", the price
  // suffix "/mes"); send those to the real pages instead of leaving 404s
  async redirects() {
    return [
      { source: "/comunas/:slug([a-z-]*[a-z])(\\d+)", destination: "/comunas/:slug", permanent: true },
      { source: "/en/comunas/:slug([a-z-]*[a-z])(\\d+)", destination: "/en/comunas/:slug", permanent: true },
      { source: "/mes", destination: "/pricing", permanent: true },
      { source: "/month", destination: "/en/pricing", permanent: true },
    ];
  },
};

export default createNextIntlPlugin()(nextConfig);
