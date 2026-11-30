"use client";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useMe } from "@/lib/access";
import { TRIAL_DAYS, TRIAL_DAILY_REPORTS } from "@/lib/commerce/trial";

/** "try everything free for 3 days" box for content pages; hidden for accounts that can no longer start a trial */
export default function TrialCta() {
  const t = useTranslations("trial");
  const { me } = useMe();
  if (me && (!me.configured || (me.email && !me.trialEligible))) return null;
  return (
    <aside className="pm-trial pr-trial">
      <div>
        <span className="pm-trial-badge">{t("badge")}</span>
        <h2>{t("headline", { days: TRIAL_DAYS })}</h2>
        <p>{t("pitch", { days: TRIAL_DAYS, n: TRIAL_DAILY_REPORTS })}</p>
      </div>
      <div>
        <Link href="/account" className="at-primary pm-block">{me?.email ? t("activate") : t("ctaSignedOut")}</Link>
        <p className="pm-fine">{t("short", { days: TRIAL_DAYS })}</p>
      </div>
    </aside>
  );
}

/** one line under a "full report" button: the trial offer for visitors, or what is left of a running trial */
export function TrialHint() {
  const t = useTranslations("trial");
  const { me } = useMe();
  if (!me || !me.configured || me.plan) return null;
  if (me.trialActive) return <p className="pm-trial-hint">{t("viaTrial", { n: me.trialReportsLeft })}</p>;
  if (me.email && !me.trialEligible) return null;
  return <p className="pm-trial-hint">{t("short", { days: TRIAL_DAYS })}</p>;
}
