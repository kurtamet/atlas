import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { loadDataset } from "@/lib/seo/comunas";
import { PAIRS, pairSlug } from "@/lib/seo/compare";
import { asLocale, ldJson, localeUrl, pageMeta } from "@/lib/seo/site";
import { fmt } from "@/lib/seo/format";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const es = asLocale(locale) === "es";
  return pageMeta({
    locale,
    path: "/comparar",
    title: es ? "Comparar comunas de Santiago: precio, seguridad, transporte y entorno" : "Compare Santiago comunas: price, safety, transit and surroundings",
    description: es
      ? "Comparaciones lado a lado de las comunas que más se evalúan al comprar en Santiago: Ñuñoa o Providencia, Las Condes o Vitacura, La Florida o Peñalolén y más, con datos del SII y fuentes oficiales."
      : "Side-by-side comparisons of the comunas people weigh most when buying in Santiago: Ñuñoa or Providencia, Las Condes or Vitacura, La Florida or Peñalolén and more, with SII and official data.",
  });
}

export default async function CompareIndex({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  setRequestLocale(raw);
  const l = asLocale(raw);
  const es = l === "es";
  const ds = await loadDataset();
  const by = (s: string) => ds.profiles.find((p) => p.slug === s);
  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: es ? "Comparaciones de comunas de Santiago" : "Santiago comuna comparisons",
    itemListElement: PAIRS.map(([a, b], i) => ({ "@type": "ListItem", position: i + 1, name: `${by(a)?.name} vs ${by(b)?.name}`, url: localeUrl(l, `/comparar/${pairSlug(a, b)}`) })),
  };
  return (
    <section className="at-page sx-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <p className="at-eyebrow">{es ? "Comparar comunas" : "Compare comunas"}</p>
      <h1>{es ? "¿Esta comuna o la otra? Comparaciones con datos" : "This comuna or that one? Data comparisons"}</h1>
      <p className="at-lead">
        {es
          ? "Las parejas de comunas que más se comparan al buscar vivienda en Santiago, lado a lado: precio real del m², seguridad, transporte, áreas verdes, ruido y riesgos naturales."
          : "The comuna pairs people compare most when house-hunting in Santiago, side by side: actual price per m², safety, transit, green space, noise and natural hazards."}
      </p>
      <div className="sx-scroll">
        <table className="sx-table">
          <thead>
            <tr>
              <th>{es ? "Comparación" : "Comparison"}</th>
              <th>{es ? "Deptos UF/m²" : "Apts UF/m²"}</th>
              <th>{es ? "Índice general" : "Overall score"}</th>
            </tr>
          </thead>
          <tbody>
            {PAIRS.map(([a, b]) => {
              const A = by(a), B = by(b);
              if (!A || !B) return null;
              return (
                <tr key={a + b}>
                  <th scope="row"><Link href={`/comparar/${pairSlug(a, b)}`}>{A.name} {es ? "o" : "vs"} {B.name}</Link></th>
                  <td>{A.types.Hd ? fmt(l, A.types.Hd.med, 1) : "–"} / {B.types.Hd ? fmt(l, B.types.Hd.med, 1) : "–"}</td>
                  <td>{A.values.QX00 ?? "–"} / {B.values.QX00 ?? "–"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="sx-note">
        <Link href="/rankings">{es ? "Rankings de comunas →" : "Comuna rankings →"}</Link> · <Link href="/comunas">{es ? "Fichas de las 32 comunas →" : "Profiles of all 32 comunas →"}</Link>
      </p>
    </section>
  );
}
