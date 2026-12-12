-- Historical bootstrap projection. For the prepared server cache, apply
-- migrations/20261212025841_prepared_runtime_catalog.sql after this script.
-- Do not reapply this bootstrap over the prepared functions; use
-- rebuild-prepared-runtime-catalog.sql when changing projection logic.
-- Read-only gameplay projection. Full editing records remain behind the existing catalog policies.
-- Apply with the database owner; no table data, RLS policies or write functions are changed.
create or replace function public.runtime_catalog_data(entry_data jsonb, entry_kind text)
returns jsonb language sql immutable security invoker set search_path='' as $function$
 select (entry_data - 'importSource' - 'mechanicsDetails' - 'summaryAudit' - 'classificationAudit' - 'sequenceAudit') ||
 case when entry_data ? 'importSource' then jsonb_build_object('importSource',
  case when entry_kind='rule' and not(entry_data ? 'summaryAudit')
   and not (coalesce(('{"expanded-adrenal-infusions-eldritch-raiders-aeldari": "ANHRATHE INFANTRY unit enhancement: this unit may perform Fade Back without spending a Battle Focus token, even if another unit has already used it in the phase. This use does not prevent other units from using Fade Back in that phase.", "expanded-exotic-munitions-eldritch-raiders-aeldari": "This unit’s ranged weapons gain Anti-MONSTER 5+ and Anti-VEHICLE 5+.", "expanded-impeding-fire-eldritch-raiders-aeldari": "One enemy unit that is visible and within 36\" of this unit. That unit gets -2 to their charge roll this phase.", "expanded-no-prey-too-big-eldritch-raiders-aeldari": "For this phase, this unit gets +1 to Wound when the attack’s Strength is below the target''s Toughness.", "expanded-nomads-of-the-hidden-way-path-of-the-outcast-aeldari": "After a friendly RANGERS or SHROUD RUNNERS unit shoots, it makes a D6″ Normal move. It cannot charge or embark for the rest of that turn.", "expanded-ruthless-killers-eldritch-raiders-aeldari": "Add 1 to this unit’s Damage.\nLasts for this phase.", "expanded-veterans-of-the-void-eldritch-raiders-aeldari": "Anhrathe units can have enhancements added to their unit. Only 1 enhancement per unit.", "expanded-yriels-own-aeldari": "Friendly AELDARI units can charge after Advancing. Friendly ANHRATHE, RANGERS and SHROUD RUNNERS units may re-roll their Advance rolls when selected to Advance.", "psychic-dominion-grand-coven-thousand-sons": "Enemy weapons with Psychic get Hazardous, and your unit gets a 4+ Feel No Pain to Psychic attacks.", "regenerating-monstrosities-thousand-sons": "At the start of the phase, if it is the Command phase.\nOne model in this unit regains 3 lost wounds.", "walker": "After the Walkers shoot, choose an enemy they hit. Friendly Aeldari attacks against it improve AP by 1 until this phase ends."}'::jsonb ->> (entry_data->>'id')) = (entry_data->>'summary'),false) and coalesce(('{"walker": "eda39b9e89a353f81f4730ff9176d547", "expanded-yriels-own-aeldari": "e50778a7f095b5dfd00d38ac66b9a8ee", "regenerating-monstrosities-thousand-sons": "c8af20d3252e4cecffc47cba4d1df457", "psychic-dominion-grand-coven-thousand-sons": "61d77b586810d542ddbfa34ed6dc67de", "expanded-impeding-fire-eldritch-raiders-aeldari": "8731e3d10c6dde6961ffa9e8fcbc93fb", "expanded-no-prey-too-big-eldritch-raiders-aeldari": "bfb2a24fe93f1421dd70ea1c4cebf131", "expanded-exotic-munitions-eldritch-raiders-aeldari": "3cb01bff1b838285dd9b600556564278", "expanded-ruthless-killers-eldritch-raiders-aeldari": "5b72bf73b4bfb71964e26f322ea0ed05", "expanded-adrenal-infusions-eldritch-raiders-aeldari": "c22b6dcdea61fa5b34b2ab2c13221e80", "expanded-veterans-of-the-void-eldritch-raiders-aeldari": "61b35df24135dd8c0c91b1269052d28b", "expanded-nomads-of-the-hidden-way-path-of-the-outcast-aeldari": "5f57e88c7c5bb4f5f1e67a45c40d00ae"}'::jsonb ->> (entry_data->>'id')) = md5((entry_data->'importSource')::text),false)) then entry_data->'importSource'
  else jsonb_strip_nulls(jsonb_build_object(
   'sourceId',entry_data->'importSource'->'sourceId',
   'record',jsonb_strip_nulls(jsonb_build_object(
    'id',entry_data->'importSource'->'record'->'id',
    'detachment_id',entry_data->'importSource'->'record'->'detachment_id',
    'game_modes',entry_data->'importSource'->'record'->'game_modes',
    'profiles',case when not(entry_data ? 'profiles') then entry_data->'importSource'->'record'->'profiles' end)),
   'stratagem',case when coalesce(entry_data->>'timingOverride','false')<>'true' then entry_data->'importSource'->'stratagem' end)) end)
 else '{}'::jsonb end;
$function$;

create or replace function public.runtime_catalog_manifest()
returns jsonb language plpgsql stable security invoker set search_path='' as $function$
declare manifest jsonb;
begin
 if auth.uid() is null then raise exception using errcode='42501',message='Sign in to load rules.'; end if;
 select jsonb_build_object('format',1,'version',md5(coalesce(string_agg(c.key||':'||c.revision::text,',' order by c.key),'')),
  'count',count(*) filter(where c.enabled and not(c.data ? 'sharedRuleId') and not(c.data ? 'sharedUnitId') and coalesce(c.data->>'siteExcluded','')<>'combat-patrol'),
  'excludedKeys',coalesce(jsonb_agg(c.key order by c.key) filter(where not c.enabled or c.data ? 'sharedRuleId' or c.data ? 'sharedUnitId' or c.data->>'siteExcluded'='combat-patrol'),'[]'::jsonb))
 into manifest from public.rules_catalog c;
 return manifest;
end $function$;

create or replace function public.runtime_catalog_page(expected_version text, page_start integer, page_size integer default 500)
returns jsonb language plpgsql stable security invoker set search_path='' as $function$
declare manifest jsonb; entries jsonb;
begin
 if page_start<0 or page_start is null or page_size not between 1 and 1000 or page_size is null then raise exception 'Invalid catalog page.'; end if;
 manifest=public.runtime_catalog_manifest();
 if expected_version is distinct from manifest->>'version' then raise exception using errcode='40001',message='The rules catalog changed while loading. Please retry.'; end if;
 select coalesce(jsonb_agg(jsonb_build_object('key',c.key,'kind',c.kind,'faction',c.faction,'name',c.name,'enabled',c.enabled,'revision',c.revision,'data',public.runtime_catalog_data(c.data,c.kind)) order by c.key),'[]'::jsonb)
 into entries from (select * from public.rules_catalog r where r.enabled and not(r.data ? 'sharedRuleId') and not(r.data ? 'sharedUnitId') and coalesce(r.data->>'siteExcluded','')<>'combat-patrol' order by r.key offset page_start limit page_size) c;
 return jsonb_build_object('version',manifest->>'version','rows',entries);
end $function$;

revoke all on function public.runtime_catalog_data(jsonb,text) from public,anon;
revoke all on function public.runtime_catalog_manifest() from public,anon;
revoke all on function public.runtime_catalog_page(text,integer,integer) from public,anon;
grant execute on function public.runtime_catalog_data(jsonb,text),public.runtime_catalog_manifest(),public.runtime_catalog_page(text,integer,integer) to authenticated;
