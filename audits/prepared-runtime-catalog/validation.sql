-- Run inside BEGIN/ROLLBACK after installing the migration in the same transaction
-- (or against the installed schema). Fixtures and source history are rolled back.
select set_config('test.runtime_admin',(select user_id::text from public.site_admins limit 1),true);
select set_config('test.runtime_reader',(select id::text from auth.users where id not in(select user_id from public.site_admins) limit 1),true);

do $$ declare invalid integer; expected_count integer; actual_count integer; begin
 select count(*) into invalid from public.rules_catalog r full join public.runtime_catalog_entries c using(key)
 where r.key is null or c.key is null or c.included is distinct from (r.enabled and not(r.data ? 'sharedRuleId') and not(r.data ? 'sharedUnitId') and coalesce(r.data->>'siteExcluded','')<>'combat-patrol')
 or (c.included and c.entry is distinct from jsonb_build_object('key',r.key,'kind',r.kind,'faction',r.faction,'name',r.name,'enabled',r.enabled,'revision',r.revision,'data',public.runtime_catalog_data(r.data,r.kind)));
 if invalid<>0 then raise exception 'Prepared/source mismatch: %',invalid;end if;
 select count(*) into expected_count from public.runtime_catalog_entries where included;
 select entry_count into actual_count from public.runtime_catalog_state where singleton;
 if expected_count<>actual_count then raise exception 'Manifest count is inconsistent';end if;
 if has_table_privilege('anon','public.runtime_catalog_entries','SELECT') or has_function_privilege('anon','public.runtime_catalog_manifest()','EXECUTE') then raise exception 'Anonymous catalog access was granted';end if;
 if exists(select 1 from pg_proc where pronamespace='public'::regnamespace and proname in ('prepare_runtime_catalog_entry','publish_runtime_catalog_version','clear_prepared_runtime_catalog') and prosecdef) then raise exception 'Cache triggers unexpectedly elevate privileges';end if;
end $$;

select set_config('request.jwt.claim.sub',current_setting('test.runtime_reader'),true);
set local role authenticated;
do $$ declare n integer; manifest jsonb; page jsonb; total integer:=0; t timestamptz; begin
 t=clock_timestamp();manifest=public.runtime_catalog_manifest();perform set_config('test.runtime_prepared_manifest_ms',(extract(epoch from clock_timestamp()-t)*1000)::text,true);
 if manifest->>'format'<>'1' or jsonb_typeof(manifest->'excludedKeys')<>'array' then raise exception 'Client manifest format changed';end if;
 t=clock_timestamp();perform public.runtime_catalog_page(manifest->>'version',500,500);
 perform set_config('test.runtime_prepared_page_ms',(extract(epoch from clock_timestamp()-t)*1000)::text,true);
 t=clock_timestamp();for start in 0..greatest(0,((manifest->>'count')::integer-1)/500) loop
  page=public.runtime_catalog_page(manifest->>'version',start*500,500);total=total+jsonb_array_length(page->'rows');
 end loop;
 perform set_config('test.runtime_prepared_full_ms',(extract(epoch from clock_timestamp()-t)*1000)::text,true);
 perform set_config('test.runtime_prepared_total',total::text,true);
 if total<>(manifest->>'count')::integer then raise exception 'Paged catalog is incomplete';end if;
 update public.runtime_catalog_entries set included=false,entry=null;get diagnostics n=row_count;if n<>0 then raise exception 'Reader can change cached rules';end if;
 update public.runtime_catalog_state set version='forged';get diagnostics n=row_count;if n<>0 then raise exception 'Reader can change catalog version';end if;
 begin perform public.runtime_catalog_page('outdated-version',0,500);raise exception 'Stale version was accepted';exception when serialization_failure then null;end;
 begin perform public.runtime_catalog_page(manifest->>'version',-1,500);raise exception 'Invalid page was accepted';exception when raise_exception then if sqlerrm='Invalid page was accepted' then raise;end if;end;
end $$;
reset role;

select set_config('request.jwt.claim.sub',current_setting('test.runtime_admin'),true);
set local role authenticated;
do $$ declare n integer; before_version text; after_version text; prepared jsonb; begin
 update public.runtime_catalog_entries set included=false,entry=null;get diagnostics n=row_count;if n<>0 then raise exception 'Admin can directly forge cache without a source write';end if;
 before_version=public.runtime_catalog_manifest()->>'version';
 insert into public.rules_catalog(key,kind,faction,name,data,enabled) values
 ('faction:prepared-cache-test','faction','','Prepared cache test','{"id":"prepared-cache-test","name":"Prepared cache test"}',true),
 ('faction:prepared-cache-disabled','faction','','Disabled cache test','{"id":"prepared-cache-disabled","name":"Disabled cache test"}',false),
 ('rule:prepared-cache-alias','rule','','Shared alias test','{"id":"prepared-cache-alias","sharedRuleId":"prepared-cache-test"}',true),
 ('rule:prepared-cache-patrol','rule','','Patrol exclusion test','{"id":"prepared-cache-patrol","siteExcluded":"combat-patrol"}',true);
 after_version=public.runtime_catalog_manifest()->>'version';if before_version=after_version then raise exception 'Insert did not invalidate version';end if;
 if not exists(select 1 from public.runtime_catalog_entries where key='faction:prepared-cache-test' and included and (entry->>'revision')::integer=1) then raise exception 'Admin INSERT did not prepare an entry';end if;
 if exists(select 1 from public.runtime_catalog_entries where key in('faction:prepared-cache-disabled','rule:prepared-cache-alias','rule:prepared-cache-patrol') and included) then raise exception 'Excluded entry was published';end if;
 if not ((public.runtime_catalog_manifest()->'excludedKeys') ? 'rule:prepared-cache-alias') then raise exception 'Excluded alias missing from manifest';end if;
 update public.rules_catalog set name='Updated cache test',data=data||'{"name":"Updated cache test"}' where key='faction:prepared-cache-test';
 select c.entry into prepared from public.runtime_catalog_entries c where c.key='faction:prepared-cache-test';
 if prepared->>'name'<>'Updated cache test' or (prepared->>'revision')::integer<>2 then raise exception 'Edited rule did not reach prepared cache';end if;
 if public.runtime_catalog_manifest()->>'version'=after_version then raise exception 'Update did not invalidate version';end if;
 if not exists(select 1 from public.rules_catalog_history where key='faction:prepared-cache-test' and revision=1) then raise exception 'Source history was not preserved';end if;
 update public.rules_catalog set enabled=false where key='faction:prepared-cache-test';
 if exists(select 1 from public.runtime_catalog_entries where key='faction:prepared-cache-test' and included) then raise exception 'Disabled rule remained active';end if;
 update public.rules_catalog set enabled=true where key in('faction:prepared-cache-test','faction:prepared-cache-disabled');
 if (select count(*) from public.runtime_catalog_entries where key in('faction:prepared-cache-test','faction:prepared-cache-disabled') and included)<>2 then raise exception 'Bulk changes did not prepare both entries';end if;
end $$;
reset role;
-- A database-owner delete is also reflected. Normal clients have no source DELETE grant.
delete from public.rules_catalog_history where key='faction:prepared-cache-test';
delete from public.rules_catalog where key='faction:prepared-cache-test';
do $$ begin if exists(select 1 from public.runtime_catalog_entries where key='faction:prepared-cache-test') then raise exception 'Deleted source remained cached';end if;end $$;

select jsonb_build_object('validation','PASS: full source equality, reader isolation, admin trigger-only writes, insert/edit/disable/reenable/bulk/delete refresh, history, version invalidation, exclusions and client format',
 'prepared_page_ms',current_setting('test.runtime_prepared_page_ms')::numeric,
 'prepared_full_catalog_ms',current_setting('test.runtime_prepared_full_ms')::numeric,
 'prepared_entries',current_setting('test.runtime_prepared_total')::integer) as result;

-- Exercise the reset handler through an empty temporary source, not the live
-- source table. All prepared tables here are themselves unpublished/rolled back.
create temporary table prepared_reset_probe(id integer);
create trigger reset_probe after truncate on prepared_reset_probe for each statement execute function public.clear_prepared_runtime_catalog();
truncate prepared_reset_probe;
do $$ begin if exists(select 1 from public.runtime_catalog_entries) or (select entry_count from public.runtime_catalog_state where singleton)<>0 then raise exception 'Owner reset left stale cached entries';end if;end $$;
