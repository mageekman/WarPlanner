-- Add three Order factions to the admin-only AoS pilot. Keep all existing owner/admin policies and guards.
begin;
alter table public.aos_army_lists drop constraint aos_army_lists_army_check;
alter table public.aos_army_lists add constraint aos_army_lists_army_check check (jsonb_typeof(army)='object' and army ?& array['gameSystem','faction','name','units','limit'] and army->>'gameSystem'='aos' and army->>'faction' in ('Seraphon','Stormcast Eternals','Slaves to Darkness','Soulblight Gravelords','Gloomspite Gitz','Cities of Sigmar','Sylvaneth','Lumineth Realm-lords') and jsonb_typeof(army->'name')='string' and char_length(army->>'name') between 1 and 120 and case when jsonb_typeof(army->'units')='array' then jsonb_array_length(army->'units') between 1 and 200 else false end and case when jsonb_typeof(army->'limit')='number' then (army->>'limit')::numeric between 1 and 10000 and trunc((army->>'limit')::numeric)=(army->>'limit')::numeric else false end);
commit;
