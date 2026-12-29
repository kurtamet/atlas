"use client";
import { useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { track } from "@/lib/analytics";

const plain = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/**
 * Address box for pages people land on from search: goes straight to the object card on the map.
 * A real GET form, so it also works before the scripts load and for agents that only submit forms.
 * On a comuna page the comuna is added to the query, so "Irarrázaval 3000" is looked up in the right place.
 */
export default function AddressSearch({ comuna, from }: { comuna?: string; from: "comuna" | "ranking" | "article" | "compare" | "404" }) {
  const t = useTranslations("addressSearch");
  const locale = useLocale();
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = input.current?.value.trim() ?? "";
    if (!text) { input.current?.focus(); return; }
    track("content_search", { from, comuna });
    const q = comuna && !plain(text).includes(plain(comuna)) ? `${text}, ${comuna}` : text;
    router.push(`/?q=${encodeURIComponent(q)}`);
  }

  return (
    <form className="sx-search" role="search" action={locale === "en" ? "/en" : "/"} method="get" onSubmit={onSubmit}>
      <label htmlFor="sx-q">{comuna ? t("labelIn", { comuna }) : t("label")}</label>
      <div>
        <input ref={input} id="sx-q" name="q" type="text" required autoComplete="street-address" enterKeyHint="search" placeholder={t("placeholder")} />
        <button type="submit" className="at-primary">{t("submit")}</button>
      </div>
      <p>{t("hint")}</p>
    </form>
  );
}
