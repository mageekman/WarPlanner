-- Prepare shared gameplay entries when source content changes, not at sign-in.
-- Source and cache changes commit together. Personal rules are never copied here.
-- Block source writes during the one-time backfill; ordinary reads can continue.
lock table public.rules_catalog in share row exclusive mode;

create table public.runtime_catalog_entries (
 key text primary key,
 included boolean not null,
 entry jsonb,
 constraint runtime_catalog_entry_shape check (
  (not included and entry is null) or
  (included and entry is not null and jsonb_typeof(entry)='object' and entry->>'key'=key)
 )
);
create index runtime_catalog_entries_included_key_idx on public.runtime_catalog_entries(key) where included;
create table public.runtime_catalog_state (
 singleton boolean primary key default true check(singleton),
 version text not null,
 entry_count integer not null check(entry_count>=0),
 excluded_keys jsonb not null check(jsonb_typeof(excluded_keys)='array'),
 updated_at timestamptz not null default now()
);
alter table public.runtime_catalog_entries enable row level security;
alter table public.runtime_catalog_state enable row level security;
revoke all on public.runtime_catalog_entries,public.runtime_catalog_state from public,anon,authenticated;
grant select,insert,update,delete on public.runtime_catalog_entries to authenticated;
grant select,update on public.runtime_catalog_state to authenticated;
create policy "Signed in readers use prepared catalog entries" on public.runtime_catalog_entries for select to authenticated using ((select auth.uid()) is not null);
create policy "Signed in readers use prepared catalog version" on public.runtime_catalog_state for select to authenticated using ((select auth.uid()) is not null);
-- Writes are usable only by an admin while a trigger is executing. The browser
-- cannot edit the prepared data directly, including through the REST API.
create policy "Catalog triggers insert prepared entries" on public.runtime_catalog_entries for insert to authenticated with check(pg_trigger_depth()>0 and exists(select 1 from public.site_admins where user_id=(select auth.uid())));
create policy "Catalog triggers update prepared entries" on public.runtime_catalog_entries for update to authenticated using(pg_trigger_depth()>0 and exists(select 1 from public.site_admins where user_id=(select auth.uid()))) with check(pg_trigger_depth()>0 and exists(select 1 from public.site_admins where user_id=(select auth.uid())));
create policy "Catalog triggers delete prepared entries" on public.runtime_catalog_entries for delete to authenticated using(pg_trigger_depth()>0 and exists(select 1 from public.site_admins where user_id=(select auth.uid())));
create policy "Catalog triggers publish prepared version" on public.runtime_catalog_state for update to authenticated using(pg_trigger_depth()>0 and exists(select 1 from public.site_admins where user_id=(select auth.uid()))) with check(pg_trigger_depth()>0 and exists(select 1 from public.site_admins where user_id=(select auth.uid())));

insert into public.runtime_catalog_entries(key,included,entry)
select key,included,case when included then jsonb_build_object('key',key,'kind',kind,'faction',faction,'name',name,'enabled',enabled,'revision',revision,'data',public.runtime_catalog_data(data,kind)) end
from (select c.*,c.enabled and not(c.data ? 'sharedRuleId') and not(c.data ? 'sharedUnitId') and coalesce(c.data->>'siteExcluded','')<>'combat-patrol' as included from public.rules_catalog c) source;
insert into public.runtime_catalog_state(singleton,version,entry_count,excluded_keys)
select true,gen_random_uuid()::text,count(*) filter(where included),coalesce(jsonb_agg(key order by key) filter(where not included),'[]'::jsonb) from public.runtime_catalog_entries;

-- All functions remain SECURITY INVOKER. Existing source-table admin policies
-- authorize the caller; triggers have no elevated database privileges.
create function public.prepare_runtime_catalog_entry() returns trigger
language plpgsql security invoker set search_path='' as $$
declare active boolean;
begin
 if tg_op='DELETE' then delete from public.runtime_catalog_entries where key=old.key;return old;end if;
 if tg_op='UPDATE' and old.key is distinct from new.key then delete from public.runtime_catalog_entries where key=old.key;end if;
 active=new.enabled and not(new.data ? 'sharedRuleId') and not(new.data ? 'sharedUnitId') and coalesce(new.data->>'siteExcluded','')<>'combat-patrol';
 insert into public.runtime_catalog_entries(key,included,entry) values(new.key,active,case when active then jsonb_build_object('key',new.key,'kind',new.kind,'faction',new.faction,'name',new.name,'enabled',new.enabled,'revision',new.revision,'data',public.runtime_catalog_data(new.data,new.kind)) end)
 on conflict(key) do update set included=excluded.included,entry=excluded.entry;
 return new;
end $$;
create function public.publish_runtime_catalog_version() returns trigger
language plpgsql security invoker set search_path='' as $$
begin
 -- Lock publication after source/cache row edits, then take a fresh snapshot
 -- for totals. A waiting writer must include the previous writer's commit.
 perform singleton from public.runtime_catalog_state where singleton for update;
 if not found then raise exception 'Prepared catalog version is missing.';end if;
 update public.runtime_catalog_state set version=gen_random_uuid()::text,
  entry_count=(select count(*) from public.runtime_catalog_entries where included),
  excluded_keys=(select coalesce(jsonb_agg(key order by key),'[]'::jsonb) from public.runtime_catalog_entries where not included),updated_at=clock_timestamp()
 where singleton;
 return null;
end $$;
revoke all on function public.prepare_runtime_catalog_entry(),public.publish_runtime_catalog_version() from public,anon,authenticated;
create trigger prepare_runtime_catalog_entry after insert or update or delete on public.rules_catalog for each row execute function public.prepare_runtime_catalog_entry();
create trigger publish_runtime_catalog_version after insert or update or delete on public.rules_catalog for each statement execute function public.publish_runtime_catalog_version();

-- Owner-only source resets must not leave stale prepared rows behind.
create function public.clear_prepared_runtime_catalog() returns trigger
language plpgsql security invoker set search_path='' as $$
begin
 delete from public.runtime_catalog_entries;
 update public.runtime_catalog_state set version=gen_random_uuid()::text,entry_count=0,excluded_keys='[]'::jsonb,updated_at=clock_timestamp() where singleton;
 return null;
end $$;
revoke all on function public.clear_prepared_runtime_catalog() from public,anon,authenticated;
create trigger clear_prepared_runtime_catalog after truncate on public.rules_catalog for each statement execute function public.clear_prepared_runtime_catalog();

create or replace function public.runtime_catalog_manifest()
returns jsonb language plpgsql stable security invoker set search_path='' as $$
declare manifest jsonb;
begin
 if auth.uid() is null then raise exception using errcode='42501',message='Sign in to load rules.';end if;
 select jsonb_build_object('format',1,'version',version,'count',entry_count,'excludedKeys',excluded_keys) into manifest from public.runtime_catalog_state where singleton;
 if manifest is null then raise exception 'Prepared rules are unavailable. Please retry.';end if;
 return manifest;
end $$;
create or replace function public.runtime_catalog_page(expected_version text,page_start integer,page_size integer default 500)
returns jsonb language plpgsql stable security invoker set search_path='' as $$
declare stored_version text; entries jsonb;
begin
 if auth.uid() is null then raise exception using errcode='42501',message='Sign in to load rules.';end if;
 if page_start<0 or page_start is null or page_size not between 1 and 1000 or page_size is null then raise exception 'Invalid catalog page.';end if;
 select version into stored_version from public.runtime_catalog_state where singleton;
 if stored_version is null then raise exception 'Prepared rules are unavailable. Please retry.';end if;
 if expected_version is distinct from stored_version then raise exception using errcode='40001',message='The rules catalog changed while loading. Please retry.';end if;
 select coalesce(jsonb_agg(c.entry order by c.key),'[]'::jsonb) into entries from (select key,entry from public.runtime_catalog_entries where included order by key offset page_start limit page_size) c;
 return jsonb_build_object('version',stored_version,'rows',entries);
end $$;
revoke all on function public.runtime_catalog_manifest(),public.runtime_catalog_page(text,integer,integer) from public,anon;
grant execute on function public.runtime_catalog_manifest(),public.runtime_catalog_page(text,integer,integer) to authenticated;
analyze public.runtime_catalog_entries;
analyze public.runtime_catalog_state;
