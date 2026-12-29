import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { RANKINGS, rankingBySlug } from "@/content/rankings";
import { POSTS } from "@/content/blog";
import Markdown from "@/components/blog/Markdown";
import { loadDataset } from "@/lib/seo/comunas";
import { dataTable } from "@/lib/seo/tables";
import { faqOf } from "@/lib/seo/plain";
import { asLocale, ldJson, localeUrl, pageMeta } from "@/lib/seo/site";
import { longDate } from "@/lib/seo/format";
import TrialCta from "@/components/commerce/TrialCta";
import AddressSearch from "@/components/AddressSearch";
import ShortAnswer from "@/components/ShortAnswer";
import { shortAnswer } from "@/lib/seo/answers";

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => RANKINGS.map((r) => ({ locale, slug: r.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const r = rankingBySlug(slug);
  if (!r) return {};
  const t = r[asLocale(locale)];
  return pageMeta({ locale, path: `/rankings/${slug}`, title: t.seoTitle ?? t.title, description: t.seoDescription ?? t.description, modifiedTime: r.updated });
}

export default async function RankingPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  setRequestLocale(raw);
  const l = asLocale(raw);
  const es = l === "es";
  const r = rankingBySlug(slug);
  if (!r) notFound();
  const t = r[l];
  const ds = await loadDataset();
  const url = localeUrl(l, `/rankings/${slug}`);
  const faq = faqOf(t.body, ds, l);
  const tableKey = t.body.match(/\{\{table:([\w-]+)\}\}/)?.[1];
  const table = tableKey ? dataTable(tableKey, ds, l) : null;
  const posts = POSTS.filter((p) => t.body.includes(`/blog/${p.slug}`)).concat(POSTS.filter((p) => !t.body.includes(`/blog/${p.slug}`))).slice(0, 3);
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "PROMETEO", item: localeUrl(l, "/") },
          { "@type": "ListItem", position: 2, name: "Rankings", item: localeUrl(l, "/rankings") },
          { "@type": "ListItem", position: 3, name: t.short, item: url },
        ],
      },
      ...(table
        ? [{
            "@type": "ItemList",
            name: t.title,
            url,
            itemListElement: table.rows
              .map((row) => row.find((c) => typeof c !== "string"))
              .filter((c): c is { text: string; href: string } => !!c && typeof c !== "string")
              .map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.text, url: localeUrl(l, c.href) })),
          }]
        : []),
      ...(faq.length ? [{ "@type": "FAQPage", mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })) }] : []),
    ],
  };
  return (
    <article className="at-page sx-page sx-article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <nav className="sx-crumbs" aria-label={es ? "Ruta" : "Breadcrumb"}>
        <Link href="/">PROMETEO</Link> / <Link href="/rankings">Rankings</Link> / <span>{t.short}</span>
      </nav>
      <p className="at-eyebrow">
        {es ? "Ranking · actualizado el " : "Ranking · updated "}
        <time dateTime={r.updated}>{longDate(l, r.updated)}</time>
      </p>
      <h1>{t.title}</h1>
      <p className="at-lead">{t.description}</p>
      <ShortAnswer text={shortAnswer(slug, ds, l)} l={l} />
      <div className="sx-body">
        <Markdown source={t.body} ds={ds} l={l} />
      </div>
      <AddressSearch from="ranking" />
      <TrialCta />
      <section className="sx-section">
        <h2>{es ? "Otros rankings" : "More rankings"}</h2>
        <ul className="sx-links">
          {RANKINGS.filter((x) => x.slug !== slug).map((x) => (
            <li key={x.slug}><Link href={`/rankings/${x.slug}`}>{x[l].title}</Link></li>
          ))}
          <li><Link href="/comparar">{es ? "Comparar dos comunas lado a lado" : "Compare two comunas side by side"}</Link></li>
        </ul>
      </section>
      <section className="sx-section">
        <h2>{es ? "Lecturas relacionadas" : "Related reading"}</h2>
        <ul className="sx-links">
          {posts.map((p) => (
            <li key={p.slug}><Link href={`/blog/${p.slug}`}>{p[l].title}</Link></li>
          ))}
        </ul>
      </section>
      <p className="sx-muted sx-note">
        {es
          ? "Cita libremente estas cifras mencionando a PROMETEO (prometeo.land) como fuente. Las tablas se recalculan cuando actualizamos los datos. Contacto: "
          : "Feel free to quote these figures citing PROMETEO (prometeo.land) as the source. Tables are recomputed when we update the data. Contact: "}
        <a href="mailto:hola@prometeo.land">hola@prometeo.land</a> · <Link href="/methods">{es ? "Metodología" : "Methodology"}</Link>
      </p>
    </article>
  );
}
