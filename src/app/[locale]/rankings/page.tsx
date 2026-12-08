import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { RANKINGS } from "@/content/rankings";
import { PAIRS, pairSlug } from "@/lib/seo/compare";
import { loadDataset } from "@/lib/seo/comunas";
import { asLocale, ldJson, localeUrl, pageMeta } from "@/lib/seo/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const es = asLocale(locale) === "es";
  return pageMeta({
    locale,
    path: "/rankings",
    title: es ? "Rankings de comunas de Santiago: seguridad, transporte, áreas verdes, precio y riesgos" : "Santiago comuna rankings: safety, transit, green space, price and hazards",
    description: es
      ? "Las 32 comunas del Gran Santiago ordenadas con datos oficiales: mejores para vivir, más seguras, mejor transporte, más verdes, departamentos más baratos y menor riesgo natural."
      : "All 32 Greater Santiago comunas ranked with official data: best to live in, safest, best transit, greenest, cheapest apartments and least natural hazard.",
  });
}

export default async function RankingsIndex({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  setRequestLocale(raw);
  const l = asLocale(raw);
  const es = l === "es";
  const ds = await loadDataset();
  const name = (s: string) => ds.profiles.find((p) => p.slug === s)?.name ?? s;
  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: es ? "Rankings de comunas de Santiago" : "Santiago comuna rankings",
    itemListElement: RANKINGS.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r[l].title, url: localeUrl(l, `/rankings/${r.slug}`) })),
  };
  return (
    <section className="at-page sx-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <p className="at-eyebrow">Rankings</p>
      <h1>{es ? "Rankings de comunas del Gran Santiago" : "Greater Santiago comuna rankings"}</h1>
      <p className="at-lead">
        {es
          ? "Cada ranking responde una pregunta concreta con fuentes oficiales (SII, CEAD, ENUSC, DTPM, MINVU, MMA, Sentinel-2) y se recalcula cuando actualizamos los datos."
          : "Each ranking answers one concrete question with official sources (SII, CEAD, ENUSC, DTPM, MINVU, Ministry of Environment, Sentinel-2) and is recomputed when we update the data."}
      </p>
      <div className="sx-posts">
        {RANKINGS.map((r) => (
          <article key={r.slug} className="sx-post-card">
            <h2><Link href={`/rankings/${r.slug}`}>{r[l].title}</Link></h2>
            <p>{r[l].description}</p>
          </article>
        ))}
      </div>
      <section className="sx-section">
        <h2>{es ? "Comparaciones de comunas" : "Comuna comparisons"}</h2>
        <ul className="sx-links">
          {PAIRS.map(([a, b]) => (
            <li key={a + b}><Link href={`/comparar/${pairSlug(a, b)}`}>{name(a)} {es ? "o" : "vs"} {name(b)}</Link></li>
          ))}
        </ul>
      </section>
      <p className="sx-note">
        <Link href="/comunas">{es ? "Fichas de las 32 comunas →" : "Profiles of all 32 comunas →"}</Link>
      </p>
    </section>
  );
}
