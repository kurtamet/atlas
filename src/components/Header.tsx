"use client";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { useMe } from "@/lib/access";
import { trialDaysLeft, trialHoursLeft } from "@/lib/commerce/trial";

const NAV = [
  { href: "/", key: "explore" },
  { href: "/trends", key: "trends" },
  { href: "/comunas", key: "comunas" },
  { href: "/blog", key: "blog" },
  { href: "/pricing", key: "pricing" },
  { href: "/partners", key: "partners" },
  { href: "/about", key: "about" },
] as const;

export default function Header() {
  const t = useTranslations();
  const pathname = usePathname();
  const { me } = useMe();
  return (
    <>
      <header className="at-header">
        <Link href="/" className="at-wordmark" aria-label="PROMETEO">
          <strong>PROMETEO</strong>
          <div className="at-brand-rule" />
          <span>CHILE</span>
        </Link>
        <nav className="at-nav" aria-label={t("nav.label")}>
          {NAV.map((n) => (
            <Link key={n.key} href={n.href} aria-current={pathname === n.href || (n.href !== "/" && pathname.startsWith(`${n.href}/`)) ? "page" : undefined}>
              {t(`nav.${n.key}`)}
            </Link>
          ))}
        </nav>
        <Link href="/account" className="at-account" aria-current={pathname === "/account" ? "page" : undefined}>
          <span className="at-account-label">{me && !me.email && me.configured ? t("nav.signIn") : t("nav.account")}</span>
          {me?.email && (me.plan || me.credits > 0) && <span className="pm-chip">{me.plan ? t(`nav.plan_${me.plan}`) : t("nav.credits", { n: me.credits })}</span>}
          {me?.email && !me.plan && me.trialActive && <span className="pm-chip pm-chip-trial">{trialHoursLeft(me.trialUntil) < 24 ? t("trial.chipHours", { n: trialHoursLeft(me.trialUntil) }) : t("trial.chipDays", { n: trialDaysLeft(me.trialUntil) })}</span>}
          {me && !me.email && me.configured && <span className="pm-chip pm-chip-trial">{t("nav.trialBadge")}</span>}
        </Link>
      </header>
      <div className="at-note">
        <span>{t("note.left")}</span>
        <span>{t("note.right")}</span>
      </div>
    </>
  );
}
