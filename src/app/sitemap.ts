import type { MetadataRoute } from "next";
import { localeUrl, LOCALES } from "@/lib/seo/site";
import { loadDataset } from "@/lib/seo/comunas";
import { POSTS } from "@/content/blog";
import { RANKINGS } from "@/content/rankings";
import { PAIRS, pairSlug } from "@/lib/seo/compare";
import { LEGAL_DOCS } from "@/lib/legal/operator";

type Entry = MetadataRoute.Sitemap[number];

/**
 * Last real change of the data-driven pages (map data, comuna profiles, rankings). Bump it when the data or
 * the page templates change: a lastmod that moves on every build teaches search engines to ignore it.
 */
const DATA_UPDATED = "2026-12-08";

/**
 * Every indexable page in both languages, each <url> with its es/en/x-default alternates.
 * Only canonical URLs: no /es prefix, no trailing slash, no query strings; private pages are left out.
 */
const entries = (path: string, priority: number, changeFrequency: Entry["changeFrequency"], lastModified = DATA_UPDATED): Entry[] =>
  LOCALES.map((l) => ({
    url: localeUrl(l, path),
    lastModified,
    changeFrequency,
    priority: l === "es" ? priority : Math.round(priority * 8) / 10,
    alternates: { languages: { es: localeUrl("es", path), en: localeUrl("en", path), "x-default": localeUrl("es", path) } },
  }));

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const ds = await loadDataset();
  return [
    ...entries("/", 1, "weekly"),
    ...entries("/comunas", 0.9, "monthly"),
    ...ds.profiles.flatMap((p) => entries(`/comunas/${p.slug}`, 0.8, "monthly")),
    ...entries("/rankings", 0.8, "monthly"),
    ...RANKINGS.flatMap((r) => entries(`/rankings/${r.slug}`, 0.8, "monthly", r.updated)),
    ...entries("/comparar", 0.7, "monthly"),
    ...PAIRS.flatMap(([a, b]) => entries(`/comparar/${pairSlug(a, b)}`, 0.6, "monthly")),
    ...entries("/blog", 0.8, "weekly", POSTS[0]?.date),
    ...POSTS.flatMap((p) => entries(`/blog/${p.slug}`, 0.7, "monthly", p.updated ?? p.date)),
    ...entries("/trends", 0.6, "weekly"),
    ...entries("/pricing", 0.6, "monthly", "2026-11-30"),
    ...entries("/about", 0.5, "monthly", "2026-11-27"),
    ...entries("/methods", 0.5, "monthly", "2026-11-27"),
    ...entries("/partners", 0.4, "monthly", "2026-11-27"),
    ...LEGAL_DOCS.flatMap((d) => entries(`/legal/${d}`, 0.2, "yearly", "2026-11-23")),
  ];
}
