-- Prepared for operator review; not applied. Reduces eleven inspected stable summaries only.
-- Full Workshop source records stay unchanged. Exact summary guards preserve legacy enrichment after edits.
begin;
lock table public.rules_catalog in share row exclusive mode;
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

delete from public.runtime_catalog_entries;
insert into public.runtime_catalog_entries(key,included,entry)
select key,included,case when included then jsonb_build_object('key',key,'kind',kind,'faction',faction,'name',name,'enabled',enabled,'revision',revision,'data',public.runtime_catalog_data(data,kind)) end
from (select c.*,c.enabled and not(c.data ? 'sharedRuleId') and not(c.data ? 'sharedUnitId') and coalesce(c.data->>'siteExcluded','')<>'combat-patrol' as included from public.rules_catalog c) source;
update public.runtime_catalog_state set version=gen_random_uuid()::text,
 entry_count=(select count(*) from public.runtime_catalog_entries where included),
 excluded_keys=(select coalesce(jsonb_agg(key order by key),'[]'::jsonb) from public.runtime_catalog_entries where not included),updated_at=clock_timestamp() where singleton;
analyze public.runtime_catalog_entries;
commit;
