"use client";
import { useEffect, useState } from "react";
import Script from "next/script";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CONSENT_OPEN_EVENT, GA_ID, gaBootstrap, readConsent, saveConsent, track, type ConsentChoice } from "@/lib/analytics";

/** loads GA4 (when configured), shows the cookie notice and reports sign-ins coming back from the e-mail link */
export default function Analytics() {
  const t = useTranslations("consent");
  const [ask, setAsk] = useState(false);

  useEffect(() => {
    if (!GA_ID) return;
    queueMicrotask(() => setAsk(readConsent() === null));
    const reopen = () => setAsk(true);
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    // /api/auth/callback marks the landing page with ?signin=new|back: count it once, then drop the mark
    const url = new URL(window.location.href);
    const signin = url.searchParams.get("signin");
    if (signin) {
      setTimeout(() => track(signin === "new" ? "sign_up" : "login", { method: "email" }), 1500);
      url.searchParams.delete("signin");
      window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    }
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  if (!GA_ID) return null;
  const choose = (c: ConsentChoice) => {
    saveConsent(c);
    setAsk(false);
  };
  return (
    <>
      <Script id="ga-init" strategy="afterInteractive">{gaBootstrap(GA_ID)}</Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      {ask && (
        <div className="pm-cookie" role="dialog" aria-live="polite" aria-label={t("title")}>
          <p>
            {t("text")} <Link href="/legal/privacy">{t("more")}</Link>
          </p>
          <div className="pm-cookie-actions">
            <button type="button" className="at-secondary" onClick={() => choose("denied")}>{t("deny")}</button>
            <button type="button" className="at-primary" onClick={() => choose("granted")}>{t("accept")}</button>
          </div>
        </div>
      )}
    </>
  );
}

/** fires one analytics event when it mounts (used by server pages, e.g. a completed purchase) */
export function TrackOnce({ name, params = {} }: { name: string; params?: Record<string, string | number | undefined> }) {
  const key = JSON.stringify([name, params]);
  useEffect(() => {
    // gtag.js may still be loading: its queue keeps the event until then
    track(name, params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return null;
}

/** footer link that reopens the cookie notice */
export function CookieSettingsLink({ label }: { label: string }) {
  if (!GA_ID) return null;
  return (
    <button type="button" className="at-footer-btn" onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}>
      {label}
    </button>
  );
}
