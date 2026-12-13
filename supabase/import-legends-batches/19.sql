-- Classification only: preserve existing curated datasheet fields.
begin;
update public.rules_catalog set data=data || '{"legend":true,"sourcePublication":{"id":"000000356","name":"Space Marines (Warhammer Legends)","edition":"11","version":""},"legendsSource":{"name":"Wahapedia export","file":"Datasheets.csv","sourceId":"000000120","sourceUrl":"https://wahapedia.ru/wh40k11ed/factions/space-marines/Venerable-Dreadnought","sourcePublication":{"id":"000000356","name":"Space Marines (Warhammer Legends)","edition":"11","version":""},"retrievedAt":"2026-12-12"}}'::jsonb where key='unit:venerable-dreadnought-space-marines' and kind='unit';
commit;
