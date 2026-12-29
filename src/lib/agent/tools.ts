/**
 * Read-only tools for AI agents. One definition serves the MCP server (/api/mcp), the plain JSON
 * endpoint (/api/open/<tool>) and the in-browser WebMCP tools (components/AgentTools.tsx).
 *
 * They return what the public pages already show: comuna aggregates with source, period and page URL.
 * The yearly price series belongs to the trends plan and must stay out, as must anything about one property.
 */
import { z } from "zod";
import { loadDataset, TYPE_KEYS, type Dataset, type Profile, type TypeKey } from "../seo/comunas.ts";
import { comunaCopy } from "../seo/comuna-copy.ts";
import { compareCopy, PAIRS, pairSlug } from "../seo/compare.ts";
import { shortAnswer } from "../seo/answers.ts";
import { localeUrl, slugify, type Locale } from "../seo/site.ts";
import { POSTS } from "../../content/blog/index.ts";
import { RANKINGS } from "../../content/rankings/index.ts";
import { INDICATORS, type IndicatorKey } from "./indicators.ts";

const language = z.enum(["es", "en"]).default("es").describe("Language of the texts and links: es (default) or en");
const comuna = z.string().min(2).max(60).describe("Comuna name, accents optional, e.g. Ñuñoa or Las Condes");
const indicator = z.enum(Object.keys(INDICATORS) as [IndicatorKey, ...IndicatorKey[]]);

export class ToolError extends Error {}

const ALIAS: Record<string, string> = { "santiago-centro": "santiago" };

function find(ds: Dataset, name: string): Profile {
  const s = slugify(name);
  const p = ds.profiles.find((x) => x.slug === (ALIAS[s] ?? s));
  if (!p) throw new ToolError(`No data for "${name}". PROMETEO covers these comunas of Greater Santiago: ${ds.profiles.map((x) => x.name).join(", ")}.`);
  return p;
}

const about = (ds: Dataset) => ({
  source: "PROMETEO (prometeo.land), from Chilean public data",
  price_period: `${ds.period[0]} to ${ds.period[1]}`,
  note: "Comuna-level figures; streets within a comuna differ. Prices are medians of recorded sales (SII), in UF, not asking prices.",
});

function valueOf(p: Profile, key: IndicatorKey): number | undefined {
  const id: string = INDICATORS[key].id;
  if ((TYPE_KEYS as readonly string[]).includes(id)) return p.types[id as TypeKey]?.med;
  return p.values[id];
}

/** a type median from a handful of sales is not worth ranking */
const MIN_SALES = 50;
const enoughSales = (p: Profile, key: IndicatorKey) => {
  const t = p.types[INDICATORS[key].id as TypeKey];
  return !t || t.n >= MIN_SALES;
};

const profileInput = z.object({ comuna, language });
const compareInput = z.object({ comuna_a: comuna, comuna_b: comuna, language });
const rankInput = z.object({
  indicator: indicator.describe(`What to rank by: ${Object.entries(INDICATORS).map(([k, v]) => `${k} (${v.about})`).join("; ")}`),
  order: z.enum(["highest", "lowest"]).describe("Which end of the list comes first"),
  limit: z.coerce.number().int().min(1).max(32).default(10),
  max_apartment_price: z.coerce.number().positive().optional().describe("Only comunas whose median apartment price is at or below this many UF per m²"),
  language,
});
const guidesInput = z.object({ query: z.string().max(200).default("").describe("Words to look for, in Spanish or English; empty lists the newest guides"), language });

async function profile(a: z.output<typeof profileInput>) {
  const ds = await loadDataset(), l = a.language as Locale, p = find(ds, a.comuna), c = comunaCopy(p, ds, l);
  return {
    comuna: p.name,
    url: localeUrl(l, `/comunas/${p.slug}`),
    map_url: localeUrl(l, `/?q=${encodeURIComponent(p.name)}`),
    summary: c.summary,
    sections: c.sections.map((s) => ({ title: s.title, facts: s.facts })),
    ...about(ds),
  };
}

async function compare(a: z.output<typeof compareInput>) {
  const ds = await loadDataset(), l = a.language as Locale, A = find(ds, a.comuna_a), B = find(ds, a.comuna_b);
  if (A === B) throw new ToolError("Give two different comunas.");
  const c = compareCopy(A, B, ds, l);
  const pair = PAIRS.find(([x, y]) => (x === A.slug && y === B.slug) || (x === B.slug && y === A.slug));
  return {
    comunas: [A.name, B.name],
    verdict: c.verdict,
    rows: c.rows.map((r) => ({ indicator: r.label, [A.name]: r.a, [B.name]: r.b, better: r.better === "a" ? A.name : r.better === "b" ? B.name : null, source: r.note })),
    url: pair ? localeUrl(l, `/comparar/${pairSlug(...pair)}`) : localeUrl(l, "/comparar"),
    pages: [A, B].map((p) => localeUrl(l, `/comunas/${p.slug}`)),
    ...about(ds),
  };
}

async function rank(a: z.output<typeof rankInput>) {
  const ds = await loadDataset(), l = a.language as Locale, ind: { about: string; unit: string; source: string; ranking?: string } = INDICATORS[a.indicator];
  const cap = a.max_apartment_price;
  const rows = ds.profiles
    .filter((p) => valueOf(p, a.indicator) !== undefined && enoughSales(p, a.indicator) && (cap === undefined || (p.types.Hd !== undefined && p.types.Hd.med <= cap)))
    .sort((x, y) => (valueOf(x, a.indicator)! - valueOf(y, a.indicator)!) * (a.order === "lowest" ? 1 : -1))
    .slice(0, a.limit);
  return {
    indicator: a.indicator,
    meaning: ind.about,
    unit: ind.unit,
    data_source: ind.source,
    results: rows.map((p, i) => ({ position: i + 1, comuna: p.name, value: Math.round(valueOf(p, a.indicator)! * 100) / 100, median_apartment_price_uf_m2: p.types.Hd?.med ?? null, url: localeUrl(l, `/comunas/${p.slug}`) })),
    url: localeUrl(l, ind.ranking ? `/rankings/${ind.ranking}` : "/comunas"),
    ...about(ds),
  };
}

async function guides(a: z.output<typeof guidesInput>) {
  const ds = await loadDataset(), l = a.language as Locale;
  const pages = [
    ...RANKINGS.map((r) => ({ slug: r.slug, path: `/rankings/${r.slug}`, es: r.es, en: r.en, tags: "" })),
    ...POSTS.map((p) => ({ slug: p.slug, path: `/blog/${p.slug}`, es: p.es, en: p.en, tags: p.tags.join(" ") })),
  ];
  const words = slugify(a.query).split("-").filter((w) => w.length > 2);
  const score = (g: (typeof pages)[number]) => {
    const head = slugify(`${g.es.title} ${g.en.title} ${g.tags}`), text = slugify(`${g.es.description} ${g.en.description}`);
    return words.reduce((s, w) => s + (head.includes(w) ? 3 : 0) + (text.includes(w) ? 1 : 0), 0);
  };
  const hits = words.length ? pages.map((g) => ({ g, s: score(g) })).filter((x) => x.s > 0).sort((x, y) => y.s - x.s).map((x) => x.g) : pages.slice(RANKINGS.length);
  return {
    results: hits.slice(0, 6).map((g) => ({ title: g[l].title, answer: shortAnswer(g.slug, ds, l) ?? g[l].description, url: localeUrl(l, g.path) })),
    source: about(ds).source,
  };
}

interface AgentTool<S extends z.ZodObject = z.ZodObject> { title: string; description: string; input: S; run: (args: z.output<S>) => Promise<Record<string, unknown>> }
const tool = <S extends z.ZodObject>(t: AgentTool<S>) => t as unknown as AgentTool;

export const TOOLS: Record<string, AgentTool> = {
  get_comuna_profile: tool({
    title: "Comuna profile",
    description: "Facts about one comuna of Greater Santiago, Chile: median sale price per m² by property type, public transport, walkable services, noise, vegetation, air, flood, landslide and seismic zones, and crime, with sources and a page to cite.",
    input: profileInput,
    run: profile,
  }),
  compare_comunas: tool({
    title: "Compare two comunas",
    description: "Two comunas of Greater Santiago side by side: prices, safety, transit, environment and natural hazards, with the better value marked on each row.",
    input: compareInput,
    run: compare,
  }),
  rank_comunas: tool({
    title: "Rank comunas",
    description: "The comunas of Greater Santiago ordered by one indicator (price, safety, transit, green space, noise, flood risk and others), optionally under a maximum apartment price. Use it for questions like where is it safest, cheapest or greenest.",
    input: rankInput,
    run: rank,
  }),
  find_guides: tool({
    title: "Find guides and rankings",
    description: "Articles and rankings about buying property in Santiago, Chile, such as finding a property's SII rol, buying off-plan, flood zones or night noise. Returns the short answer and the link.",
    input: guidesInput,
    run: guides,
  }),
};

