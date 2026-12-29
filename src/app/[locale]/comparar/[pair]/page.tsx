import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { loadDataset } from "@/lib/seo/comunas";
import { PAIRS, compareCopy, pairOf, pairSlug, pairsWith } from "@/lib/seo/compare";
import { RANKINGS } from "@/content/rankings";
import { asLocale, ldJson, localeUrl, pageMeta } from "@/lib/seo/site";
import TrialCta from "@/components/commerce/TrialCta";
import AddressSearch from "@/components/AddressSearch";

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => PAIRS.map(([a, b]) => ({ locale, pair: pairSlug(a, b) })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; pair: string }> }) {
  const { locale, pair } = await params;
  const ds = await loadDataset();
  const ab = pairOf(pair, ds);
  if (!ab) return {};
  const c = compareCopy(ab[0], ab[1], ds, asLocale(locale));
  return pageMeta({ locale, path: `/comparar/${pair}`, title: c.title, description: c.description, og: { c: ab[0].slug } });
}

export default async function ComparePage({ params }: { params: Promise<{ locale: string; pair: string }> }) {
  const { locale: raw, pair } = await params;
  setRequestLocale(raw);
  const l = asLocale(raw);
  const es = l === "es";
  const ds = await loadDataset();
  const ab = pairOf(pair, ds);
  if (!ab) notFound();
  const [A, B] = ab;
  const c = compareCopy(A, B, ds, l);
  const url = localeUrl(l, `/comparar/${pair}`);
  const name = (s: string) => ds.profiles.find((p) => p.slug === s)?.name ?? s;
  const more = [...pairsWith(A.slug), ...pairsWith(B.slug)].filter(([a, b], i, all) => pairSlug(a, b) !== pair && all.findIndex(([x, y]) => x === a && y === b) === i);
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "PROMETEO", item: localeUrl(l, "/") },
          { "@type": "ListItem", position: 2, name: es ? "Comparar comunas" : "Compare comunas", item: localeUrl(l, "/comparar") },
          { "@type": "ListItem", position: 3, name: `${A.name} vs ${B.name}`, item: url },
        ],
      },
      { "@type": "FAQPage", mainEntity: c.faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })) },
    ],
  };
  return (
    <article className="at-page sx-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <nav className="sx-crumbs" aria-label={es ? "Ruta" : "Breadcrumb"}>
        <Link href="/">PROMETEO</Link> / <Link href="/comparar">{es ? "Comparar comunas" : "Compare comunas"}</Link> / <span>{A.name} vs {B.name}</span>
      </nav>
      <p className="at-eyebrow">{es ? "Comparación de comunas" : "Comuna comparison"}</p>
      <h1>{c.title}</h1>
      <p className="at-lead">{c.lead}</p>

      <section className="sx-section">
        <h2>{es ? "En resumen" : "In short"}</h2>
        <ul className="sx-body">
          {c.verdict.map((v) => <li key={v}>{v}</li>)}
        </ul>
      </section>

      <div className="sx-scroll">
        <table className="sx-table sx-compare">
          <thead>
            <tr>
              <th>{es ? "Indicador" : "Indicator"}</th>
              <th><Link href={`/comunas/${A.slug}`}>{A.name}</Link></th>
              <th><Link href={`/comunas/${B.slug}`}>{B.name}</Link></th>
              <th>{es ? "Fuente" : "Source"}</th>
            </tr>
          </thead>
          <tbody>
            {c.rows.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                <td data-better={r.better === "a" ? "true" : undefined}>{r.a}</td>
                <td data-better={r.better === "b" ? "true" : undefined}>{r.b}</td>
                <td className="sx-muted">{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="sx-cta">
        <Link href={`/comunas/${A.slug}`} className="at-secondary">{es ? `Ficha de ${A.name}` : `${A.name} profile`}</Link>
        <Link href={`/comunas/${B.slug}`} className="at-secondary">{es ? `Ficha de ${B.name}` : `${B.name} profile`}</Link>
        <Link href="/pricing" className="at-primary">{es ? "Informe de una dirección" : "Report for an address"}</Link>
      </div>
      <AddressSearch from="compare" />
      <TrialCta />

      <section className="sx-section">
        <h2>{es ? "Preguntas frecuentes" : "Frequently asked questions"}</h2>
        {c.faq.map((x) => (
          <details key={x.q} className="sx-faq" open>
            <summary>{x.q}</summary>
            <p>{x.a}</p>
          </details>
        ))}
      </section>

      {more.length > 0 && (
        <section className="sx-section">
          <h2>{es ? "Otras comparaciones" : "More comparisons"}</h2>
          <ul className="sx-links">
            {more.map(([a, b]) => (
              <li key={a + b}><Link href={`/comparar/${pairSlug(a, b)}`}>{name(a)} {es ? "o" : "vs"} {name(b)}</Link></li>
            ))}
          </ul>
        </section>
      )}

      <section className="sx-section">
        <h2>Rankings</h2>
        <ul className="sx-links">
          {RANKINGS.map((r) => (
            <li key={r.slug}><Link href={`/rankings/${r.slug}`}>{r[l].short}</Link></li>
          ))}
        </ul>
      </section>

      <p className="sx-muted sx-note">
        {es
          ? "Promedios por comuna: dentro de cada una hay barrios muy distintos. Busca la dirección exacta en el mapa para ver precio por zona, riesgos y entorno del edificio. "
          : "Comuna averages: each comuna contains very different neighbourhoods. Search the exact address on the map to see zone price, hazards and the building's surroundings. "}
        <Link href="/methods">{es ? "Metodología" : "Methodology"}</Link>
      </p>
    </article>
  );
}
