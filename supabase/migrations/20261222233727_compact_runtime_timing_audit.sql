-- Staged performance maintenance; apply as database owner before the frontend release.
-- Does not edit rules_catalog or private/account records. Full Workshop audit data stays intact.
-- Gameplay consumers only read timingAudit.quizEligible and timingAudit.timingKeys.
begin;
set local lock_timeout = '5s';
set local statement_timeout = '60s';
lock table public.rules_catalog in share row exclusive mode;

create or replace function public.compact_runtime_timing_audit(entry_data jsonb)
returns jsonb language sql immutable security invoker set search_path='' as $function$
 select case when jsonb_typeof(entry_data->'timingAudit')='object' then
  (entry_data-'timingAudit') || jsonb_build_object('timingAudit',
   (select coalesce(jsonb_object_agg(key,value),'{}'::jsonb)
    from jsonb_each(entry_data->'timingAudit') where key in ('quizEligible','timingKeys')))
 else entry_data end;
$function$;

create or replace function public.runtime_catalog_gameplay_data(entry_data jsonb,entry_kind text)
returns jsonb language sql immutable security invoker set search_path='' as $function$
 select public.compact_runtime_timing_audit(public.runtime_catalog_data(entry_data,entry_kind));
$function$;
revoke all on function public.compact_runtime_timing_audit(jsonb),public.runtime_catalog_gameplay_data(jsonb,text) from public,anon;
grant execute on function public.compact_runtime_timing_audit(jsonb),public.runtime_catalog_gameplay_data(jsonb,text) to authenticated;

create or replace function public.prepare_runtime_catalog_entry()
returns trigger language plpgsql security invoker set search_path='' as $function$
declare active boolean;
begin
 if tg_op='DELETE' then delete from public.runtime_catalog_entries where key=old.key;return old;end if;
 if tg_op='UPDATE' and old.key is distinct from new.key then delete from public.runtime_catalog_entries where key=old.key;end if;
 active=new.enabled and not(new.data ? 'sharedRuleId') and not(new.data ? 'sharedUnitId') and coalesce(new.data->>'siteExcluded','')<>'combat-patrol';
 insert into public.runtime_catalog_entries(key,included,entry)
 values(new.key,active,case when active then jsonb_build_object('key',new.key,'kind',new.kind,'faction',new.faction,'name',new.name,'enabled',new.enabled,'revision',new.revision,'data',public.runtime_catalog_gameplay_data(new.data,new.kind)) end)
 on conflict(key) do update set included=excluded.included,entry=excluded.entry;
 return new;
end $function$;

update public.runtime_catalog_entries
set entry=jsonb_set(entry,'{data}',public.compact_runtime_timing_audit(entry->'data'))
where included and jsonb_typeof(entry->'data'->'timingAudit')='object';
-- Invalidate persistent caches atomically with the prepared-data change.
update public.runtime_catalog_state set version=gen_random_uuid()::text,updated_at=clock_timestamp() where singleton;
commit;
