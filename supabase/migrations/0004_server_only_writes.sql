-- Close the paywall bypass: until now authenticated users could insert,
-- update and delete their own scenarios / net_worth_checkins rows directly
-- through Supabase REST with their session token, skipping the API routes'
-- free-tier scenario limit and the premium-only check-in gate.
--
-- From here on, all writes go through the Next.js API routes, which use the
-- service-role client and always set user_id from the verified session.
-- Users keep read access to their own rows (RLS select policies unchanged).
--
-- Deploy order: the old app code writes with the user's session (breaks once
-- the revokes below run); the new code writes with the service role (needs the
-- grants below). Run the two `grant ... to service_role` statements first,
-- deploy the new code, then apply this whole file.
--
-- Safe to re-run: revoke/grant are idempotent and policies use IF EXISTS.

-- ---------------------------------------------------------------------------
-- scenarios
-- ---------------------------------------------------------------------------
revoke insert, update, delete on public.scenarios from authenticated, anon;

drop policy if exists "users can insert their own scenarios" on public.scenarios;
drop policy if exists "users can delete their own scenarios" on public.scenarios;
drop policy if exists "users can update their own scenarios" on public.scenarios;

-- Reads stay as before (own rows only, enforced by RLS).
grant select on public.scenarios to authenticated;

-- service_role (bypasses RLS) is now the only writer.
grant select, insert, update, delete on public.scenarios to service_role;

-- ---------------------------------------------------------------------------
-- net_worth_checkins
-- ---------------------------------------------------------------------------
revoke insert, update, delete on public.net_worth_checkins from authenticated, anon;

drop policy if exists "users can insert their own checkins" on public.net_worth_checkins;
drop policy if exists "users can delete their own checkins" on public.net_worth_checkins;

grant select on public.net_worth_checkins to authenticated;

grant select, insert, delete on public.net_worth_checkins to service_role;
