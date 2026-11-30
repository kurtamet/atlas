"use client";
import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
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
  const locale = useLocale();
  const pathname = usePathname();
  const { me } = useMe();
  const [open, setOpen] = useState(false);
  const current = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  const accountLabel = me && !me.email && me.configured ? t("nav.signIn") : t("nav.account");

  // the phone menu closes on a link tap (below) and on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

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
            <Link key={n.key} href={n.href} aria-current={current(n.href) ? "page" : undefined}>
              {t(`nav.${n.key}`)}
            </Link>
          ))}
        </nav>
        <Link href="/account" className="at-account" aria-current={pathname === "/account" ? "page" : undefined} aria-label={accountLabel}>
          <svg className="at-account-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          <span className="at-account-label">{accountLabel}</span>
          {me?.email && (me.plan || me.credits > 0) && <span className="pm-chip">{me.plan ? t(`nav.plan_${me.plan}`) : t("nav.credits", { n: me.credits })}</span>}
          {me?.email && !me.plan && me.trialActive && <span className="pm-chip pm-chip-trial">{trialHoursLeft(me.trialUntil) < 24 ? t("trial.chipHours", { n: trialHoursLeft(me.trialUntil) }) : t("trial.chipDays", { n: trialDaysLeft(me.trialUntil) })}</span>}
          {me && !me.email && me.configured && <span className="pm-chip pm-chip-trial">{t("nav.trialBadge")}</span>}
        </Link>
        <button type="button" className="at-burger" aria-expanded={open} aria-controls="at-menu" aria-label={t("nav.menu")} onClick={() => setOpen((o) => !o)}>
          <span /><span /><span />
        </button>
      </header>
      {open && (
        <>
          <div className="at-menu-backdrop" onClick={() => setOpen(false)} />
          <nav id="at-menu" className="at-menu" aria-label={t("nav.label")}>
            {NAV.map((n) => (
              <Link key={n.key} href={n.href} aria-current={current(n.href) ? "page" : undefined} onClick={() => setOpen(false)}>
                {t(`nav.${n.key}`)}
              </Link>
            ))}
            <Link href="/account" className="at-menu-account" aria-current={pathname === "/account" ? "page" : undefined} onClick={() => setOpen(false)}>
              {accountLabel}
              {me?.email && <small>{me.email}</small>}
            </Link>
            <div className="at-menu-foot">
              <Link href="/legal/terms" onClick={() => setOpen(false)}>{t("footer.terms")}</Link>
              <Link href="/legal/privacy" onClick={() => setOpen(false)}>{t("footer.privacy")}</Link>
              <span className="at-lang">
                {routing.locales.map((l) => (
                  <Link key={l} href={pathname} locale={l} aria-current={l === locale ? "true" : undefined}>{l.toUpperCase()}</Link>
                ))}
              </span>
            </div>
          </nav>
        </>
      )}
      <div className="at-note">
        <span>{t("note.left")}</span>
        <span>{t("note.right")}</span>
      </div>
    </>
  );
}
