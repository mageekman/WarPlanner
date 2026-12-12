-- Database-owner maintenance only, after the prepared_runtime_catalog migration.
-- Use after intentionally changing runtime_catalog_data() or repairing a cache.
-- The shared source is locked against writes; player reads remain available.
begin;
lock table public.rules_catalog in share row exclusive mode;
delete from public.runtime_catalog_entries;
insert into public.runtime_catalog_entries(key,included,entry)
select key,included,case when included then jsonb_build_object('key',key,'kind',kind,'faction',faction,'name',name,'enabled',enabled,'revision',revision,'data',public.runtime_catalog_data(data,kind)) end
from (select c.*,c.enabled and not(c.data ? 'sharedRuleId') and not(c.data ? 'sharedUnitId') and coalesce(c.data->>'siteExcluded','')<>'combat-patrol' as included from public.rules_catalog c) source;
update public.runtime_catalog_state set version=gen_random_uuid()::text,
 entry_count=(select count(*) from public.runtime_catalog_entries where included),
 excluded_keys=(select coalesce(jsonb_agg(key order by key),'[]'::jsonb) from public.runtime_catalog_entries where not included),updated_at=clock_timestamp() where singleton;
analyze public.runtime_catalog_entries;
commit;
