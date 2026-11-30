-- PROMETEO: 3-day free trial for new accounts.
-- Everything unlocked (trends, data, AI reports) for 3 days from the first verified sign-in,
-- at most 10 AI reports per calendar day (America/Santiago). One trial per e-mail, ever.
-- Run once in Supabase → SQL Editor after 0001–0004. Safe to re-run.

alter table public.profiles add column if not exists trial_until timestamptz;

-- one trial per e-mail: survives account deletion; the e-mail is normalised (case, +tags, Gmail dots)
create table if not exists public.trial_claims (
  email_norm text primary key,
  user_id uuid references public.profiles (id) on delete set null,
  started_at timestamptz not null default now()
);
alter table public.trial_claims enable row level security;
-- no policies: only the server (secret key) reads or writes it

create or replace function public.normalize_email(e text) returns text
language sql immutable set search_path = '' as $$
  select case
    when split_part(lower(trim(e)), '@', 2) in ('gmail.com', 'googlemail.com')
      then replace(split_part(split_part(lower(trim(e)), '@', 1), '+', 1), '.', '') || '@gmail.com'
    else split_part(split_part(lower(trim(e)), '@', 1), '+', 1) || '@' || split_part(lower(trim(e)), '@', 2)
  end;
$$;

-- starts the trial once per account and e-mail; never for an account that already had a plan or a pack
-- (a guest single report bought before signing up does not count).
-- Returns the trial end (existing or new) or null when the account is not eligible.
create or replace function public.start_trial(uid uuid) returns timestamptz
language plpgsql security definer set search_path = '' as $$
declare
  p record;
  norm text;
  until timestamptz;
begin
  select id, email, trial_until into p from public.profiles where id = uid for update;
  if not found or p.email is null then return null; end if;
  if p.trial_until is not null then return p.trial_until; end if;
  if exists (select 1 from public.subscriptions where user_id = uid)
     or exists (select 1 from public.purchases where user_id = uid and status = 'paid' and kind in ('pack', 'subscription')) then
    return null;
  end if;
  norm := public.normalize_email(p.email);
  insert into public.trial_claims (email_norm, user_id) values (norm, uid) on conflict (email_norm) do nothing;
  if not found then return null; end if;
  until := now() + interval '3 days';
  update public.profiles set trial_until = until where id = uid;
  return until;
end $$;
revoke all on function public.start_trial(uuid) from public, anon, authenticated;
grant execute on function public.start_trial(uuid) to service_role;
grant all on public.trial_claims to service_role;

-- reports may be paid by the trial
alter table public.reports drop constraint if exists reports_paid_with_check;
alter table public.reports add constraint reports_paid_with_check check (paid_with in ('subscription', 'credit', 'single', 'admin', 'preview', 'trial'));

-- hard limit in the database too: a trial report needs an active trial and fewer than 10 today (Santiago time)
create or replace function public.check_trial_report() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  day_start timestamptz := date_trunc('day', now() at time zone 'America/Santiago') at time zone 'America/Santiago';
begin
  if new.paid_with <> 'trial' then return new; end if;
  if not exists (select 1 from public.profiles where id = new.user_id and trial_until > now()) then
    raise exception 'trial expired' using errcode = 'P0001';
  end if;
  perform pg_advisory_xact_lock(hashtext('trial:' || new.user_id::text));
  if (select count(*) from public.reports where user_id = new.user_id and paid_with = 'trial' and created_at >= day_start) >= 10 then
    raise exception 'trial daily limit' using errcode = 'P0001';
  end if;
  return new;
end $$;

drop trigger if exists reports_trial_limit on public.reports;
create trigger reports_trial_limit before insert on public.reports
  for each row execute function public.check_trial_report();
