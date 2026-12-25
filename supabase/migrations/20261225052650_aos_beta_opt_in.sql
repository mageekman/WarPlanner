-- Optional, account-owned AoS beta acknowledgement. No administrator grants.
-- Existing AoS data and every 40K policy remain untouched.
begin;
create table public.aos_beta_memberships (
 user_id uuid primary key references auth.users(id) on delete cascade,
 agreement_version text not null check (agreement_version='aos-beta-v1'),
 joined_at timestamptz not null default now()
);
alter table public.aos_beta_memberships enable row level security;
revoke all on public.aos_beta_memberships from public,anon,authenticated;
grant select,delete on public.aos_beta_memberships to authenticated;
grant insert(user_id,agreement_version) on public.aos_beta_memberships to authenticated;
create policy "Read own AoS beta membership" on public.aos_beta_memberships for select to authenticated using (user_id=(select auth.uid()));
create policy "Join AoS beta for own account" on public.aos_beta_memberships for insert to authenticated with check (user_id=(select auth.uid()) and agreement_version='aos-beta-v1');
create policy "Leave own AoS beta membership" on public.aos_beta_memberships for delete to authenticated using (user_id=(select auth.uid()));
drop policy "Admin reads own AoS lists" on public.aos_army_lists;
create policy "Participants read own AoS lists" on public.aos_army_lists for select to authenticated using (user_id=(select auth.uid()) and ((select exists(select 1 from public.site_admins where user_id=(select auth.uid()))) or (select exists(select 1 from public.aos_beta_memberships where user_id=(select auth.uid()) and agreement_version='aos-beta-v1')))) ;
drop policy "Admin creates own AoS lists" on public.aos_army_lists;
create policy "Participants create own AoS lists" on public.aos_army_lists for insert to authenticated with check (user_id=(select auth.uid()) and ((select exists(select 1 from public.site_admins where user_id=(select auth.uid()))) or (select exists(select 1 from public.aos_beta_memberships where user_id=(select auth.uid()) and agreement_version='aos-beta-v1'))));
drop policy "Admin edits own AoS lists" on public.aos_army_lists;
create policy "Participants edit own AoS lists" on public.aos_army_lists for update to authenticated using (user_id=(select auth.uid()) and ((select exists(select 1 from public.site_admins where user_id=(select auth.uid()))) or (select exists(select 1 from public.aos_beta_memberships where user_id=(select auth.uid()) and agreement_version='aos-beta-v1')))) with check (user_id=(select auth.uid()) and ((select exists(select 1 from public.site_admins where user_id=(select auth.uid()))) or (select exists(select 1 from public.aos_beta_memberships where user_id=(select auth.uid()) and agreement_version='aos-beta-v1'))));
drop policy "Admin deletes own AoS lists" on public.aos_army_lists;
create policy "Participants delete own AoS lists" on public.aos_army_lists for delete to authenticated using (user_id=(select auth.uid()) and ((select exists(select 1 from public.site_admins where user_id=(select auth.uid()))) or (select exists(select 1 from public.aos_beta_memberships where user_id=(select auth.uid()) and agreement_version='aos-beta-v1')))) ;
drop policy "Admin reads own AoS tombstones" on public.aos_deleted_army_lists;
create policy "Participants read own AoS tombstones" on public.aos_deleted_army_lists for select to authenticated using (user_id=(select auth.uid()) and ((select exists(select 1 from public.site_admins where user_id=(select auth.uid()))) or (select exists(select 1 from public.aos_beta_memberships where user_id=(select auth.uid()) and agreement_version='aos-beta-v1'))));
drop policy "AoS deletion trigger records own IDs" on public.aos_deleted_army_lists;
create policy "AoS deletion trigger records own IDs" on public.aos_deleted_army_lists for insert to authenticated with check (pg_trigger_depth()>0 and (user_id=(select auth.uid()) and ((select exists(select 1 from public.site_admins where user_id=(select auth.uid()))) or (select exists(select 1 from public.aos_beta_memberships where user_id=(select auth.uid()) and agreement_version='aos-beta-v1')))));
commit;
