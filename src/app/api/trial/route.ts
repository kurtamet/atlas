import { NextResponse } from "next/server";
import { currentAccount, startTrial } from "@/lib/supabase/server";

/**
 * POST /api/trial: starts the free trial for the signed-in user (the database allows one per e-mail and
 * none after a plan or pack). Normally it starts by itself at the first sign-in; this covers accounts
 * that were already signed in. A form post (account page) is redirected back with ?trial=started|used.
 */
export async function POST(req: Request) {
  const a = await currentAccount();
  const form = (req.headers.get("content-type") ?? "").includes("form");
  if (!a) return form ? NextResponse.redirect(new URL("/account", req.url), 303) : NextResponse.json({ error: "sign in" }, { status: 401 });
  const until = a.trialUntil ?? (a.role === "admin" ? null : await startTrial(a.user.id));
  const ok = Boolean(until && Date.parse(until) > Date.now());
  if (form) {
    const ref = new URL(req.headers.get("referer") ?? "/account", req.url);
    const back = new URL(ref.origin === new URL(req.url).origin ? `${ref.pathname}${ref.search}` : "/account", req.url);
    back.searchParams.set("trial", ok ? "started" : "used");
    return NextResponse.redirect(back, 303);
  }
  return NextResponse.json({ trialUntil: ok ? until : null }, { status: ok ? 200 : 409 });
}
