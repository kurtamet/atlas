import "server-only";
import { adminClient } from "@/lib/supabase/server";
import type { ReportInput } from "./input";
import type { ReportAI } from "./schema";

export type PaidWith = "subscription" | "credit" | "single" | "admin" | "preview" | "trial";

/**
 * Keeps a generated report: in the user's account, or (guest single purchase) without a user,
 * reachable through its purchase. Records what paid for it. Returns the saved id, or null.
 */
export async function saveReport(input: ReportInput, ai: ReportAI, source: "claude" | "rules", userId: string | null, paidWith: PaidWith): Promise<string | null> {
  const db = adminClient();
  if (!db) return null;
  const [lng, lat] = input.object.lngLat;
  const { data, error } = await db.from("reports").insert({
    user_id: userId,
    title: input.object.title,
    comuna: input.object.comuna,
    location: `SRID=4326;POINT(${lng} ${lat})`,
    locale: input.locale,
    source,
    paid_with: paidWith,
    input,
    ai,
  }).select("id").single();
  if (error) { console.error("report: save failed", error.message); return null; }
  return data.id as string;
}

/**
 * Free trial: books the report before it is generated (an empty row paid by the trial). The database
 * trigger refuses it past the daily cap or after the trial; returns the row id, or null when refused.
 */
export async function reserveTrialReport(input: ReportInput, userId: string): Promise<string | null> {
  const db = adminClient();
  if (!db) return null;
  const [lng, lat] = input.object.lngLat;
  const { data, error } = await db.from("reports").insert({
    user_id: userId,
    title: input.object.title,
    comuna: input.object.comuna,
    location: `SRID=4326;POINT(${lng} ${lat})`,
    locale: input.locale,
    source: "rules",
    paid_with: "trial",
    input,
    ai: {},
  }).select("id").single();
  if (error) { console.warn("report: trial reservation refused", error.message); return null; }
  return data.id as string;
}

/** fills a booked report; a rule draft is re-labelled so it does not count against the trial */
export async function finishReport(id: string, ai: ReportAI, source: "claude" | "rules", paidWith: PaidWith): Promise<void> {
  const { error } = (await adminClient()?.from("reports").update({ ai, source, paid_with: paidWith }).eq("id", id)) ?? {};
  if (error) console.error("report: finish failed", error.message);
}

export async function dropReport(id: string): Promise<void> {
  await adminClient()?.from("reports").delete().eq("id", id);
}
