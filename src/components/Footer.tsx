"use client";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import LangLinks from "./LangLinks";
import { OPERATOR } from "@/lib/legal/operator";
import { CookieSettingsLink } from "./Analytics";

export default function Footer() {
  const t = useTranslations("footer");
  const pathname = usePathname();
  return (
    <footer className="at-footer" data-explore={pathname === "/" ? "true" : undefined}>
      <span>{t("tagline")} · © {new Date().getFullYear()} {OPERATOR.name}</span>
      <div className="at-footer-links">
        <Link href="/comunas">{t("comunas")}</Link>
        <Link href="/rankings">{t("rankings")}</Link>
        <Link href="/comparar">{t("compare")}</Link>
        <Link href="/blog">{t("blog")}</Link>
        <Link href="/about">{t("about")}</Link>
        <Link href="/methods">{t("methods")}</Link>
        <Link href="/partners">{t("api")}</Link>
        <Link href="/legal/terms">{t("terms")}</Link>
        <Link href="/legal/privacy">{t("privacy")}</Link>
        <Link href="/legal/refunds">{t("refunds")}</Link>
        <CookieSettingsLink label={t("cookies")} />
        <a href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a>
        <LangLinks label={t("language")} />
      </div>
    </footer>
  );
}
