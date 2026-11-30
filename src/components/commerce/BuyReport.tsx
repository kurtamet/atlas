"use client";
import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Modal from "./Modal";
import Consent from "./Consent";
import { ReportInfoButton } from "./ReportInfo";
import { startCheckout, type CheckoutError } from "./checkout";
import { useMe, refreshMe } from "@/lib/access";
import { requestReport } from "@/lib/report/client";
import { PACKS, PLANS, RETAIL_CLP, formatClp, perReport } from "@/lib/commerce/plans";
import type { ReportInput } from "@/lib/report/input";
import { track } from "@/lib/analytics";
import SignIn from "@/components/account/SignIn";
import { TRIAL_DAYS, TRIAL_DAILY_REPORTS } from "@/lib/commerce/trial";

/**
 * The step between "get the full report" and the report: uses what the user already has
 * (plan allowance, pack credit) or sells one report on the spot, without an account.
 */
export default function BuyReport({ title, makeInput, onClose, unitSlot }: { title: string; makeInput: () => ReportInput | null; onClose: () => void; unitSlot?: React.ReactNode }) {
  const t = useTranslations("buy");
  const tr = useTranslations("trial");
  const [trialForm, setTrialForm] = useState(false);
  const [activating, setActivating] = useState(false);
  const [trialErr, setTrialErr] = useState(false);
  const locale = useLocale();
  const { me } = useMe();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<CheckoutError | null>(null);
  const [agreed, setAgreed] = useState(false);
  const [missing, setMissing] = useState(false);
  const fmt = (n: number) => formatClp(n, locale);
  const bestPack = PACKS[0];
  useEffect(() => track("buy_dialog_open"), []);
  const cheapestPlan = PLANS[0];

  const generate = () => {
    const input = makeInput();
    if (!input) return;
    requestReport(input, locale);
    setTimeout(() => void refreshMe(), 4000);
    onClose();
  };
  const buySingle = async () => {
    if (!agreed) { setMissing(true); return; }
    const input = makeInput();
    if (!input) return;
    setBusy(true);
    setErr(null);
    const e = await startCheckout("single", locale, { input, title });
    if (e === "not_configured") { generate(); return; } // payments not live yet (local preview): open report as before
    if (e) { setErr(e); setBusy(false); }
  };

  const activate = async () => {
    setActivating(true);
    const r = await fetch("/api/trial", { method: "POST" }).catch(() => null);
    await refreshMe();
    setActivating(false);
    if (!r?.ok) setTrialErr(true);
  };

  const paid = Boolean(me?.canReport) || (me !== null && !me.configured);
  const guest = Boolean(me && !me.email && me.configured);
  const trialCapped = Boolean(me?.trialActive && me.trialReportsLeft === 0 && !paid);
  const source = me?.role === "admin" ? t("viaAdmin")
    : me?.trialActive && me.trialReportsLeft > 0 ? tr("viaTrial", { n: me.trialReportsLeft })
    : me?.plan && (me.planReportsLeft === null || me.planReportsLeft > 0) ? (me.planReportsLeft === null ? t("viaUnlimited") : t("viaPlan", { n: me.planReportsLeft }))
    : me && me.credits > 0 ? t("viaCredits", { n: me.credits }) : "";

  return (
    <Modal onClose={onClose} label={t("title")}>
      <div className="pm-buy">
        <span className="at-eyebrow">{t("eyebrow")} <ReportInfoButton /></span>
        <h2>{title}</h2>
        {unitSlot}
        {paid ? (
          <>
            <p className="pm-lead">{source || t("ready")}</p>
            <button type="button" className="at-primary pm-block" onClick={generate}>{t("generate")}</button>
          </>
        ) : (
          <>
            {trialCapped ? <p className="ac-error">{tr("dailyLimit", { n: TRIAL_DAILY_REPORTS })}</p> : <p className="pm-lead">{t("lead")}</p>}
            {guest && (
              <div className="pm-trial">
                <span className="pm-trial-badge">{tr("badge")}</span>
                <b>{tr("buyTitle", { days: TRIAL_DAYS })}</b>
                <p>{tr("buyText", { days: TRIAL_DAYS, n: TRIAL_DAILY_REPORTS })}</p>
                {trialForm ? <SignIn compact /> : <button type="button" className="at-primary pm-block" onClick={() => setTrialForm(true)}>{tr("cta")}</button>}
              </div>
            )}
            {me?.email && me.trialEligible && (
              <div className="pm-trial">
                <span className="pm-trial-badge">{tr("badge")}</span>
                <b>{tr("buyTitle", { days: TRIAL_DAYS })}</b>
                <p>{tr("pitch", { days: TRIAL_DAYS, n: TRIAL_DAILY_REPORTS })}</p>
                {trialErr ? <p className="ac-error">{tr("notEligible")}</p> : <button type="button" className="at-primary pm-block" disabled={activating} onClick={activate}>{activating ? tr("activating") : tr("activate")}</button>}
              </div>
            )}
            {guest && <p className="pm-or">{tr("buyOr")}</p>}
            <div className={guest ? "pm-offer" : "pm-offer pm-offer-main"}>
              <div>
                <b>{t("single")}</b>
                <small>{t("singleNote")}</small>
              </div>
              <button type="button" className={guest ? "at-secondary" : "at-primary"} disabled={busy} onClick={buySingle}>{busy ? t("redirecting") : t("pay", { price: fmt(RETAIL_CLP) })}</button>
            </div>
            <Consent kind="single" checked={agreed} missing={missing} onChange={setAgreed} />
            {err && <p className="ac-error">{t(`err_${err}`)}</p>}
            <p className="pm-or">{t("or")}</p>
            <Link href="/pricing" className="pm-offer">
              <div>
                <b>{t("plansTitle", { price: fmt(cheapestPlan.clp) })}</b>
                <small>{t("plansNote", { each: fmt(perReport(cheapestPlan.clp, cheapestPlan.reports!).each) })}</small>
              </div>
              <span className="pm-save">−{perReport(cheapestPlan.clp, cheapestPlan.reports!).savePct}%</span>
            </Link>
            <Link href="/pricing#packs" className="pm-offer">
              <div>
                <b>{t("packsTitle", { n: bestPack.credits, price: fmt(bestPack.clp) })}</b>
                <small>{t("packsNote", { each: fmt(perReport(PACKS[2].clp, PACKS[2].credits).each) })}</small>
              </div>
              <span className="pm-save">{t("upTo", { pct: perReport(PACKS[2].clp, PACKS[2].credits).savePct })}</span>
            </Link>
            {guest && <p className="pm-fine">{t("haveAccount")} <Link href="/account">{t("signIn")}</Link></p>}
          </>
        )}
        <p className="pm-fine">{t("trust")}</p>
      </div>
    </Modal>
  );
}
