-- Fix for 0005_trial.sql: the server (secret key = service_role) must be allowed to start a trial
-- and to read/write trial_claims (new Supabase projects do not grant this automatically).
-- Run once in Supabase → SQL Editor. Safe to re-run.
grant execute on function public.start_trial(uuid) to service_role;
grant all on public.trial_claims to service_role;
revoke all on public.trial_claims from anon, authenticated;
