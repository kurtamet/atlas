/**
 * Free trial for new accounts: everything unlocked (trends, data, AI reports) for TRIAL_DAYS from the
 * first verified sign-in, at most TRIAL_DAILY_REPORTS AI reports per calendar day in Santiago.
 * One trial per e-mail (normalised like the database's public.normalize_email). The database also
 * enforces the daily cap (supabase/migrations/0005_trial.sql), so these helpers only mirror it.
 */
export const TRIAL_DAYS = 3;
export const TRIAL_DAILY_REPORTS = 10;
export const TZ = "America/Santiago";

/** start of the current calendar day in Santiago, as a UTC instant */
export function santiagoDayStart(now = new Date()): Date {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", { timeZone: TZ, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" })
      .formatToParts(now).map((p) => [p.type, p.value]),
  );
  const asUtc = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute, +parts.second);
  const offset = asUtc - Math.floor(now.getTime() / 1000) * 1000; // Santiago local minus UTC
  return new Date(Date.UTC(+parts.year, +parts.month - 1, +parts.day) - offset);
}

/** same rule as public.normalize_email: lower case, no +tag, Gmail without dots */
export function normalizeEmail(e: string): string {
  const [local = "", domain = ""] = e.trim().toLowerCase().split("@");
  const base = local.split("+")[0];
  return domain === "gmail.com" || domain === "googlemail.com" ? `${base.replaceAll(".", "")}@gmail.com` : `${base}@${domain}`;
}

/** whole days left, rounded up (2 days 1 hour -> 3) */
export const trialDaysLeft = (until: string | null, now = Date.now()) => (until ? Math.max(0, Math.ceil((Date.parse(until) - now) / 86_400_000)) : 0);
/** hours left, rounded up */
export const trialHoursLeft = (until: string | null, now = Date.now()) => (until ? Math.max(0, Math.ceil((Date.parse(until) - now) / 3_600_000)) : 0);
