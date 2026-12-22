-- Recovery only, after compact-runtime-timing-audit.sql was applied.
-- Restore full prepared gameplay data without touching source/Workshop records.
-- Reapply compact-runtime-timing-audit.sql to enable compaction again.
begin;
set local lock_timeout = '5s';
set local statement_timeout = '60s';
lock table public.rules_catalog in share row exclusive mode;
create or replace function public.runtime_catalog_gameplay_data(entry_data jsonb,entry_kind text)
returns jsonb language sql immutable security invoker set search_path='' as $function$
 select public.runtime_catalog_data(entry_data,entry_kind);
$function$;
update public.runtime_catalog_entries e
set entry=jsonb_set(e.entry,'{data}',public.runtime_catalog_data(c.data,c.kind))
from public.rules_catalog c where e.key=c.key and e.included;
update public.runtime_catalog_state set version=gen_random_uuid()::text,updated_at=clock_timestamp() where singleton;
commit;
