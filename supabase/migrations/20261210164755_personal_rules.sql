-- Personal rules are separate from the shared, admin-managed catalog.
create table public.personal_rules (
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 rule_id uuid not null default gen_random_uuid(),
 data jsonb not null check (jsonb_typeof(data)='object' and data ?& array['name','summary'] and octet_length(data::text)<=30000
  and jsonb_typeof(data->'name')='string' and char_length(data->>'name') between 1 and 180
  and jsonb_typeof(data->'summary')='string' and char_length(data->>'summary') between 1 and 12000),
 revision bigint not null default 1 check(revision>0),
 primary key(user_id,rule_id)
);
alter table public.personal_rules enable row level security;
revoke all on public.personal_rules from public,anon,authenticated;
grant select,insert,update,delete on public.personal_rules to authenticated;
create policy "Read own personal rules" on public.personal_rules for select to authenticated using ((select auth.uid())=user_id);
create policy "Create own personal rules" on public.personal_rules for insert to authenticated with check ((select auth.uid())=user_id);
create policy "Edit own personal rules" on public.personal_rules for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create policy "Delete own personal rules" on public.personal_rules for delete to authenticated using ((select auth.uid())=user_id);
