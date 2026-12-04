-- Tracks where visits come from, specifically so AI-assistant referral
-- traffic (ChatGPT, Perplexity, Gemini, Copilot, Claude, and Google's
-- AI-generated result surfaces where they pass a referrer) is visible
-- somewhere, since no third-party analytics is installed on this site yet.

create table if not exists public.ai_referrals (
  id uuid primary key default gen_random_uuid(),
  referrer_domain text,
  landing_path text not null,
  user_agent text,
  created_at timestamptz not null default now()
);

create index if not exists ai_referrals_created_at_idx on public.ai_referrals(created_at);
create index if not exists ai_referrals_referrer_domain_idx on public.ai_referrals(referrer_domain);

alter table public.ai_referrals enable row level security;

-- Written only by the /api/track-referral route using the service role key
-- (bypasses RLS); no direct client access, no public read policy.
grant select, insert on public.ai_referrals to service_role;
