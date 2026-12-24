# AoS Order starter expansion

Status: approved for publication. Database migration `20261224054752_aos_order_factions` applied and verified. AoS remains admin only; no user records or access policies changed.

Approved batch: Cities of Sigmar, Sylvaneth and Lumineth Realm-lords.

## Coverage

| Faction | Indexed names | Units/terrain with selected prompts | Mapped formations | Quiz questions: unit / effect / timing |
|---|---:|---:|---:|---:|
| Cities of Sigmar | 30 | 6 | 5 | 8 / 18 / 18 |
| Sylvaneth | 22 | 7 | 6 | 12 / 24 / 24 |
| Lumineth Realm-lords | 25 | 6 | 4 | 7 / 12 / 12 |

The pilot now has eight factions and 231 unit identities. This is a curated starter index, not a complete catalogue. Manual builder inputs and GW text imports preserve unknown units for review. No points, model counts, equipment, keywords, regiment eligibility or army legality are inferred from the index.

List creation/import/edit/delete, Quick Guide, Learn to Play and all three army quiz types use the existing game-separated interfaces and gold theme. Existing account authorization, 40K code paths, device progress version and saved roster snapshots are preserved. Test fixtures use six synthetic unit entries per new army; their points and model counts are test inputs, not battle-profile claims.

### Cities of Sigmar

Army prompts cover Form Up! at the start of each round, Take Aim!, Sound the Attack!, Into Them, You Dogs! and Hurl Them Back!. Form Up! keeps the three different warscroll requirement, range/visibility and no-existing-orders condition. It is not assigned an invented army-wide once-per-round cap.

Mapped formations: Stalwart Guardians, Collegiate Exemplars, Zealous Hordes, Swift Reinforcements and Veteran Cannoneers. Older supplementary formations, including Fearless Exemplars, Thrall Warhost and Grudgebound War Throng, remain reference-only. Their keyword/transition compatibility is not certified by this pass.

Selected unit prompts: Freeguild Steelhelms, Freeguild Fusiliers, Freeguild Cavaliers, Freeguild Cavalier-Marshal, Alchemite Warforger and Ironweld Great Cannon. These preserve the order-dependent automatic/roll effects, Blackpowder Squire token, cavalry charge restrictions and arcane manipulation roll.

### Sylvaneth

Army prompts cover creeping-overgrowth token ranges, Fury of the Forest, The Land Awakens, Endless Growth, Reclaimed by Nature and Creeping Dread. The two commands keep their 1 CP costs and distinct own/enemy timings. The command-cost penalty is the first qualifying command while the target lacks nearby Hero support, not a blanket surcharge on every command.

Mapped formations: Outcasts, Followers of Kurnoth, Lords of the Clan, Glade Defenders, Wargrove of the Burgeoning and Wargrove of Everdusk. Spiteful Dusk is represented as the first qualifying enemy command each phase; a reaction command waits for its triggering ability to finish.

Selected units: Dryads, Tree-Revenants, Kurnoth Hunters with Greatswords, Treelord, Branchwych, Arch-Revenant and Awakened Wyldwood. The terrain adds its setup token, per-terrain/per-round spread reminder and nearby damage ability. Recorded use of Ever Growing is independent for each roster entry. The guide does not create replacement units, terrain or tokens automatically, and does not infer eligibility from notes.

### Lumineth Realm-lords

Depict Rune is one start-of-round army choice. Five reference cards explain Varinor, Alaithi, Ydriliqi, Oreali and Thalari and their conditional enhancements. The selected effect lasts that round; the inscription remains until removed or replaced. The rune references are excluded from quizzes to avoid suggesting five independent passive/round activations. Unit abilities can still use the inscription counts they actually specify.

Mapped formations: Warhost of Duality, Pilgrims of Haixiah, Aelementor Guardians and Scinari Council. Strike as One retains eligibility/fight-order limits; Power Through’s charge exception does not remove its other conditions; Unlimited spells retain the same-spell/same-target restriction.

Selected units: Vanari Auralan Wardens, Vanari Auralan Sentinels, Vanari Dawnriders, Vanari Bladelords, Scinari Cathallar and Alarith Stoneguard. Rune-specific prerequisites are retained. No unreviewed warscroll ability, magical lore or enhancement is generated.

## Sources

Original short study summaries were prepared from AoS fourth-edition community references on 24 December 2026 UTC:

- https://wahapedia.ru/aos4/factions/cities-of-sigmar/
- https://wahapedia.ru/aos4/factions/sylvaneth/
- https://wahapedia.ru/aos4/factions/lumineth-realm-lords/

The source manifest records these indexes and 19 individual unit/terrain pages with SHA-256 fingerprints. Raw pages are temporary working references and are not bundled. The sources list December 2026 update history. This is not a full official PDF comparison. Current official publications remain linked at https://www.warhammer-community.com/en-gb/downloads/warhammer-age-of-sigmar/ . Public access does not establish a redistribution licence; see CREDITS.md for existing rights limitations.

## Database and release

A local migration ending `_aos_order_factions.sql`, created with the installed Supabase CLI, extends only the existing faction allowlist from five to eight. It preserves all other JSON checks, RLS, owner/admin predicates, tombstones, revisions and 40K tables. Applied before frontend publication. Production verification confirms the expanded allowlist, RLS enabled and owner/admin checks on every AoS policy. Security advisors returned no findings.

Local PostgreSQL/WASM checks run the initial storage schema and both faction expansions in order, preserve an existing Seraphon row and verify all new factions save for the owning admin. Non-admin reads/writes, other-owner access, wrong-game records and deleted-list resurrection remain blocked.

## Validation

- Pure model/import/guide/quiz tests cover all six expanded factions and existing pilots, source identity, exact formation/list scoping, missing coverage, non-spoiler timing excerpts and independent per-unit use tracking.
- Browser checks at 390px and 1440px cover guide setup and expanded unit cards, all three quiz types, results, gold styling, non-admin rejection and overflow.
- The list workflow now creates and saves all eight factions with a synthetic backend, preserving existing edit, duplicate, delete, import-recovery and account-isolation checks.
- Application/game-switch/Learn to Play regressions, JavaScript syntax and site build are checked before handoff.
