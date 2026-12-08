"use client";
import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

/**
 * ES / EN switch with the canonical URL of each version ("/blog", "/en/blog"). next-intl's Link would
 * write "/es/blog" for the default locale, a redirect that search engines report as a non-indexed page.
 * Plain anchors also reload the page, so the new language's messages load cleanly.
 */
export default function LangLinks({ className = "at-lang", label }: { className?: string; label?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const path = pathname === "/" ? "" : pathname;
  return (
    <span className={className} aria-label={label}>
      {routing.locales.map((l) => (
        <a key={l} href={l === routing.defaultLocale ? path || "/" : `/${l}${path}`} hrefLang={l} aria-current={l === locale ? "true" : undefined}>
          {l.toUpperCase()}
        </a>
      ))}
    </span>
  );
}
