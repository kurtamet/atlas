import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/site";

/**
 * Only the API is closed to crawlers, except /api/open: read-only comuna data meant for AI agents (noindex header). Account, admin and report pages stay crawlable on purpose: they carry a
 * noindex meta tag, and Google can only see that tag if robots.txt lets it fetch the page. Blocking them here made
 * every header link to /account show up in Search Console as "Blocked by robots.txt".
 */
const PRIVATE = ["/api/"];
const PUBLIC = ["/", "/api/open"];

/**
 * AI assistants and answer engines are welcome explicitly (GEO): being read by them is how PROMETEO gets cited.
 * A crawler follows only its most specific group, so each group repeats the private paths.
 */
const AI_BOTS = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User",
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot", "Applebot-Extended",
  "Bingbot", "DuckAssistBot", "Meta-ExternalAgent", "MistralAI-User", "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: PUBLIC, disallow: PRIVATE }, { userAgent: AI_BOTS, allow: PUBLIC, disallow: PRIVATE }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
