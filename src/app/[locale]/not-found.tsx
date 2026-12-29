import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import AddressSearch from "@/components/AddressSearch";

/** a dead link still leads somewhere: the address box and the main sections */
export default async function NotFound() {
  const t = await getTranslations({ locale: await getLocale(), namespace: "notFound" });
  return (
    <section className="at-page sx-page">
      <title>{`${t("title")} · PROMETEO`}</title>
      <p className="at-eyebrow">404</p>
      <h1>{t("title")}</h1>
      <p className="at-lead">{t("lead")}</p>
      <AddressSearch from="404" />
      <ul className="sx-links">
        <li><Link href="/">{t("map")}</Link></li>
        <li><Link href="/comunas">{t("comunas")}</Link></li>
        <li><Link href="/rankings">{t("rankings")}</Link></li>
        <li><Link href="/blog">{t("blog")}</Link></li>
      </ul>
    </section>
  );
}
