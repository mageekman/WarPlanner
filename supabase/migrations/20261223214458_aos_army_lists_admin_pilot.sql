-- Staged admin pilot storage. Independent of all existing 40K tables.
begin;
create table public.aos_army_lists (
 user_id uuid not null references auth.users(id) on delete cascade,
 list_id text not null check (char_length(list_id) between 1 and 160),
 army jsonb not null check (jsonb_typeof(army)='object' and army ?& array['gameSystem','faction','name','units','limit'] and army->>'gameSystem'='aos' and army->>'faction' in ('Seraphon','Stormcast Eternals') and jsonb_typeof(army->'name')='string' and char_length(army->>'name') between 1 and 120 and case when jsonb_typeof(army->'units')='array' then jsonb_array_length(army->'units') between 1 and 200 else false end and case when jsonb_typeof(army->'limit')='number' then (army->>'limit')::numeric between 1 and 10000 and trunc((army->>'limit')::numeric)=(army->>'limit')::numeric else false end),
 warnings jsonb not null default '[]'::jsonb check (jsonb_typeof(warnings)='array'),
 renames jsonb not null default '{}'::jsonb check (jsonb_typeof(renames)='object'),
 revision bigint not null default 1 check (revision>0),
 updated_at timestamptz not null default now(),
 primary key(user_id,list_id)
);
create table public.aos_deleted_army_lists (
 user_id uuid not null references auth.users(id) on delete cascade,
 list_id text not null check (char_length(list_id) between 1 and 160),
 deleted_at timestamptz not null default now(),primary key(user_id,list_id)
);
alter table public.aos_army_lists enable row level security;
alter table public.aos_deleted_army_lists enable row level security;
revoke all on public.aos_army_lists,public.aos_deleted_army_lists from anon,authenticated;
grant select,insert,update,delete on public.aos_army_lists to authenticated;
grant select,insert on public.aos_deleted_army_lists to authenticated;
create policy "Admin reads own AoS lists" on public.aos_army_lists for select to authenticated using (user_id=(select auth.uid()) and exists(select 1 from public.site_admins where user_id=(select auth.uid())));
create policy "Admin creates own AoS lists" on public.aos_army_lists for insert to authenticated with check (user_id=(select auth.uid()) and exists(select 1 from public.site_admins where user_id=(select auth.uid())));
create policy "Admin edits own AoS lists" on public.aos_army_lists for update to authenticated using (user_id=(select auth.uid()) and exists(select 1 from public.site_admins where user_id=(select auth.uid()))) with check (user_id=(select auth.uid()) and exists(select 1 from public.site_admins where user_id=(select auth.uid())));
create policy "Admin deletes own AoS lists" on public.aos_army_lists for delete to authenticated using (user_id=(select auth.uid()) and exists(select 1 from public.site_admins where user_id=(select auth.uid())));
create policy "Admin reads own AoS tombstones" on public.aos_deleted_army_lists for select to authenticated using (user_id=(select auth.uid()) and exists(select 1 from public.site_admins where user_id=(select auth.uid())));
create policy "AoS deletion trigger records own IDs" on public.aos_deleted_army_lists for insert to authenticated with check (pg_trigger_depth()>0 and user_id=(select auth.uid()) and exists(select 1 from public.site_admins where user_id=(select auth.uid())));
create function public.record_deleted_aos_army_list() returns trigger language plpgsql security invoker set search_path='' as $$
declare violated text;
begin
 insert into public.aos_deleted_army_lists(user_id,list_id) values(old.user_id,old.list_id) on conflict(user_id,list_id) do nothing;
 return old;
exception when foreign_key_violation then
 -- During auth-user deletion the parent is already gone; no marker is needed.
 -- Only this exact owner FK is exempt. Other integrity failures still abort.
 get stacked diagnostics violated=constraint_name;
 if violated<>'aos_deleted_army_lists_user_id_fkey' then raise;end if;
 return old;
end $$;
create function public.lock_deleted_aos_army_list() returns trigger language plpgsql security invoker set search_path='' as $$
begin
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('aos:'||old.user_id::text||':'||old.list_id,0));return old;
end $$;
create function public.reject_deleted_aos_army_list() returns trigger language plpgsql security invoker set search_path='' as $$
begin
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('aos:'||new.user_id::text||':'||new.list_id,0));
 if exists(select 1 from public.aos_deleted_army_lists where user_id=new.user_id and list_id=new.list_id) then raise exception 'saved_list_deleted';end if;return new;
end $$;
revoke all on function public.record_deleted_aos_army_list(),public.lock_deleted_aos_army_list(),public.reject_deleted_aos_army_list() from public,anon,authenticated;
create trigger lock_deleted_aos_army_list before delete on public.aos_army_lists for each row execute function public.lock_deleted_aos_army_list();
create trigger record_deleted_aos_army_list after delete on public.aos_army_lists for each row execute function public.record_deleted_aos_army_list();
create trigger reject_deleted_aos_army_list before insert or update on public.aos_army_lists for each row execute function public.reject_deleted_aos_army_list();
commit;
