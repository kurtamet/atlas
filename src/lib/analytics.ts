/**
 * Web analytics (Google Analytics 4 with Consent Mode v2).
 *
 * Analytics cookies are set only after the visitor accepts them in the cookie notice; until then
 * Google receives cookieless, anonymous pings only. Events never carry personal data
 * (no e-mail, no address, no rol): just what kind of thing happened and the comuna.
 */
/** GA4 web stream "prometeo.land" (public measurement id; an env value overrides it, empty string disables) */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-4BK8HVW503";

export const CONSENT_KEY = "pm-consent";
export type ConsentChoice = "granted" | "denied";
/** fired on window to reopen the cookie notice (footer link) */
export const CONSENT_OPEN_EVENT = "pm-consent-open";

type Gtag = (...args: unknown[]) => void;
const gtag = (): Gtag | undefined => (typeof window === "undefined" ? undefined : (window as unknown as { gtag?: Gtag }).gtag);

export function track(name: string, params: Record<string, string | number | undefined> = {}): void {
  try {
    gtag()?.("event", name, params);
  } catch {
    /* analytics must never break the site */
  }
}

export function readConsent(): ConsentChoice | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: ConsentChoice): void {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    /* private mode: the choice lasts for this page only */
  }
  gtag()?.("consent", "update", { analytics_storage: choice });
}

/** inline bootstrap: consent defaults must be queued before the GA config */
export const gaBootstrap = (id: string) => `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
var c=null;try{c=localStorage.getItem(${JSON.stringify(CONSENT_KEY)});}catch(e){}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:c==='granted'?'granted':'denied'});
gtag('js',new Date());gtag('config',${JSON.stringify(id)});`;
