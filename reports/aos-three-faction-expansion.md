# AoS starter expansion: Slaves to Darkness, Soulblight Gravelords and Gloomspite Gitz

Status: approved for publication. Database migration `20261224044030_aos_three_more_factions` applied and verified. AoS remains admin only; no user records or access policies changed.

## Player experience

The existing list builder, GW-app text importer, saved lists, Quick Guide, Learn to Play and practice quiz now accept all five pilot factions. The gold interface, guide rule categories, unit-name card titles and source links are preserved. The faction selector remains independent of 40K. Existing guide session versions/progress keys are unchanged.

| Added faction | Indexed unit names | Units with selected guide prompts | Standard formations mapped | Quiz questions: unit / effect / timing |
|---|---:|---:|---:|---:|
| Slaves to Darkness | 32 | 6 | 6 | 6 / 19 / 19 |
| Soulblight Gravelords | 26 | 6 | 6 | 8 / 20 / 20 |
| Gloomspite Gitz | 37 | 6 | 6 | 9 / 18 / 18 |

The index now has 154 unit identities. These are curated starter indexes, not complete faction catalogues. Unknown imports are kept for review. Points and model counts remain manual/imported values, never inferred from the name index. Named variations, Legends options and Armies of Renown that are not indexed remain reference-only; their presence in a free-text list does not add rules automatically.

## Rules scope

- Slaves to Darkness: Eye of the Gods, Pledge to Chaos and all four pledges, Dark Apotheosis and six standard formations. Eye of the Gods has one deployment choice and action reminders for its actual combat/own-end-turn point gains; reminder copies are excluded from quizzes.
- Soulblight: Ancient Burial Sites, grave reserves/arrivals, Deathly Invocation, Endless Legions, The Hunger and six standard formations. Endless Legions retains both players' movement timing, the battle-round cap and the closer own-turn placement's charge restriction. The retired Legions of Ulfenkarn supplement formation is not mapped.
- Gloomspite: the changing lunar face, Creeping Gloom, all five keyword-dependent moon benefits and six standard formations. Moon benefits are a single reference; the mandatory face decision is at the start of each round. The random Move replacement keeps fixed additions.
- Each new faction has selected prompts for the six units recorded in `tests/fixtures/aos/expansion-pilot.json`. This is not complete ability coverage even for those units. Enhancements, lores, list legality, keyword checks, resources, terrain placement and replacements remain player-checked.
- New once-per-unit battle limits use the roster entry ID so two copies do not share a single recorded use. Army-wide limits stay shared. These controls record reminders; they do not enforce eligibility or spend CP.
- Quiz timing excerpts remove the timing being tested, and unit/ability name redaction still applies. Each question requires four distinct choices. Saved-list questions and unit distractors remain within that list; unsupported formations have no invented questions.

## References and provenance

Original concise summaries were prepared from the following AoS fourth-edition community references and 18 linked warscroll pages, retrieved 24 December 2026 UTC. The source pages list December 2026 rules/profile updates. This does not claim a full comparison with current official PDFs.

- https://wahapedia.ru/aos4/factions/slaves-to-darkness/
- https://wahapedia.ru/aos4/factions/soulblight-gravelords/
- https://wahapedia.ru/aos4/factions/gloomspite-gitz/
- Official publication check: https://www.warhammer-community.com/en-gb/downloads/warhammer-age-of-sigmar/

The companion `aos-three-faction-sources.json` records URLs and SHA-256 fingerprints. No full source prose, lore, images, profiles, points or model counts are bundled. Public accessibility is not treated as a licence grant; existing content-rights limitations in CREDITS.md remain.

## Storage and release

Applied before frontend publication: `supabase/migrations/20261224044030_aos_three_more_factions.sql`. It replaces only `aos_army_lists_army_check` to allow the three additional faction strings. It preserves the game marker, field/size/points-limit checks, all rows, owner/admin RLS, tombstones, revision guards, permissions and 40K tables. The historical initial migration/schema is unchanged; a clean setup must run the initial migration and this follow-up in order.

Local PostgreSQL/WASM verification applies the original schema, creates an existing Seraphon row, applies the follow-up and verifies all new factions can save as their owning administrator. It rejects ordinary-user writes and retains the original policy, tombstone and account deletion checks. Production verification confirms the expanded faction constraint, RLS enabled on both AoS tables and administrator checks present in every AoS policy.

## Verification

- Faction model/import/session/quiz tests cover source identities, unknown coverage, faction/formation isolation, redaction, four choices, timing excerpts and independent repeated-unit usage.
- Browser checks at 390px and 1440px cover new-faction guide setup/unit-card expansion, all three quiz types, grading, saved-list scope, gold styling, non-admin denial and horizontal overflow.
- The existing list workflow is extended to create/save/reload all five factions, alongside edit/delete/duplicate/import recovery and ownership checks.
- Existing Seraphon/Stormcast guide and application/game-switch regressions remain part of release validation.

The fixture rosters and browser accounts are synthetic. Their sample points/model counts are test inputs, not battle-profile claims.
