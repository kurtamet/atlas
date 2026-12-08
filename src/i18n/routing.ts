import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["es", "en"],
  defaultLocale: "es",
  localePrefix: "as-needed",
  // no redirect by browser language or cookie: every URL serves one fixed language, so search engines
  // never see "/" as a redirect and the es/en versions are linked by hreflang instead
  localeDetection: false,
});
