# AoS expansion: Skaven, Nighthaunt, Ironjawz and Kruleboyz

Status: approved for publication. Migration `20261224063811_aos_skaven_nighthaunt_orruks` applied and verified. AoS remains admin only; no user records or access policies changed.

## Scope

The next batch adds Skaven and Nighthaunt, plus Ironjawz and Kruleboyz as separate factions. The current community references do not have a single standard Orruk Warclans faction page; their faction rules and unit indexes are separate. The mixed Big Waaagh! Army of Renown is outside this pilot. An ambiguous combined faction name is rejected rather than guessed.

| Faction | Curated names | Units/terrain with selected prompts | Mapped formations | Questions: unit / effect / timing |
|---|---:|---:|---:|---:|
| Skaven | 39 | 7 | 7 | 11 / 23 / 23 |
| Nighthaunt | 29 | 7 | 6 | 10 / 20 / 20 |
| Ironjawz | 18 | 6 | 6 | 8 / 16 / 16 |
| Kruleboyz | 18 | 6 | 6 | 9 / 21 / 21 |

The pilot now has twelve faction choices and 335 indexed unit identities. The builder and GW text importer use the new indexes; unknown names remain visible for review. This is not complete unit or warscroll coverage. Points/model counts remain explicit input/import data, not inferred defaults. Fixture rosters use six synthetic entries per army; their test values do not claim current battle profiles.

## Army coverage

- **Skaven:** tunnel deployment/arrival, enemy-hero-phase movement, retreat damage exception, and round-start Gnawhole placement. All seven listed standard formations have selected prompts. Kill-Pack retains the source's unusual deployment/once-per-turn wording rather than inventing a battle-wide use cap. Selected unit prompts cover Clanrats, Stormvermin, Rat Ogors, Grey Seer, Clawlord, Warlock Engineer and Gnawhole. Gnawhole relocation and the 1 CP end-of-own-turn replacement command retain their distinct placement restrictions.
- **Nighthaunt:** Ethereal explicitly excludes Nagash; negative save modifiers are ignored, not positive modifiers. Ethereal Translocation retains its 1 CP cost and unengaged target; Mounting Dread uses battle-round control-score reduction. Sepulchral Apparitions adds terrain at deployment with the stated spacing. All six standard formations have prompts. Selected units: Chainrasps, Grimghast Reapers, Bladegheist Revenants, Spirit Hosts, Guardian of Souls, Knight of Shrouds and Nexus of Grief. Chilling Horde is once per battle for the army, shared across duplicate Chainrasps entries.
- **Ironjawz:** Mighty Destroyers is either hero phase; Ironjawz Waaagh! is the own charge phase, once per turn for the army but each chosen Hero only once per battle. Chosen-Hero eligibility is a manual check, not an army-wide once-per-battle toggle. All six formations are mapped; Mightiest Destroyers distinguishes the Megaboss warscroll from Megaboss on Maw-Krusha. Selected units: Ardboyz, Brutes, Brute Ragerz, Gore-gruntas, Megaboss and Warchanter.
- **Kruleboyz:** Dirty Trick thresholds are 2+, 3+, 4+, then 5+ for the fourth and later uses that battle round. A round-start action reminder resets the manual tally; it is excluded from quizzes. Individual tricks retain their targets, current timings and usage limits. Light Finga changes Sneaky Sneakin' to two uses while preserving target/roll restrictions. All six formations are mapped. Selected units: Gutrippaz, Man-skewer Boltboyz, Monsta-killaz, Killaboss with Stab-grot, Swampcalla Shaman with Pot-grot and Beast-skewer Killbow. Token removal, reaction timing, non-Hero restrictions and ward/save distinctions are retained.

The guide does not spend CP, maintain tokens, verify Hero uses, create replacements/terrain, validate keywords or infer rules from notes. Enhancements, lores, manifests, Legends variations, Armies of Renown and unreviewed abilities remain reference-only. Existing per-device guide versions and progress keys are preserved.

## Import/name handling and quiz safety

The canonical warscroll is **Swampcalla Shaman with Pot-grot**. The faction reference also uses **Swampcalla Shaman and Pot-grot** in links. That verified alias is accepted by search/manual entry/import and resolves to the same faction-scoped catalog identity while preserving the original export. The alias is also included in quiz redaction.

Man-skewer Boltboyz and Beast-skewer Killbow both have **Pick 'Em Off** with the same effect and timing. The quiz retains a single effect question and a single timing question, and does not ask which one of those units uniquely has it. This general shared-title deduplication preserves exact list scope and existing spoiler redaction. Name-based questions with conflicting effects/timings remain excluded by the prior safeguards.

## Sources and rights scope

The fourth-edition faction references below and 26 individual warscroll/terrain pages were consulted on 24 December 2026 UTC. The indexes list December 2026 rules/profile updates. Original short study summaries and effect-only timing excerpts were written from these references; source prose, lore, images, numeric unit profiles, points and model counts are not bundled.

- https://wahapedia.ru/aos4/factions/skaven/
- https://wahapedia.ru/aos4/factions/nighthaunt/
- https://wahapedia.ru/aos4/factions/ironjawz/
- https://wahapedia.ru/aos4/factions/kruleboyz/
- Official publication check: https://www.warhammer-community.com/en-gb/downloads/warhammer-age-of-sigmar/

The companion `aos-third-sources.json` contains URLs and SHA-256 fingerprints. No full official PDF comparison or underlying rights clearance is claimed. Public availability is not permission to reproduce protected source content; see CREDITS.md for existing limitations.

## Storage/release

A local CLI-created migration ending `_aos_skaven_nighthaunt_orruks.sql` extends only the existing faction allowlist from eight to twelve. It preserves all other JSON checks, owner/admin RLS, permissions, revisions, deletion tombstones and 40K tables. Applied before frontend publication. Production checks confirm the expanded faction allowlist, RLS enabled and owner/admin predicates on every AoS policy. Security advisors returned no findings.

The local PostgreSQL/WASM check applies all AoS migrations in order, preserves an existing Seraphon row and verifies all added factions can save for their owning administrator. Ordinary-user writes, other-owner reads/writes, wrong-game records and deleted-list resurrection remain blocked.

## Validation

- Expanded model/import/guide/quiz tests cover all factions, canonical/alias identities, missing coverage, list/formation isolation, shared army limits, timing excerpts and the shared-ability ambiguity case.
- Browser checks at 390px and 1440px cover the four new factions' guide setup/unit-card expansion, three quiz types, scoring, gold styling, non-admin denial and overflow.
- List workflow covers creating, saving and reopening all twelve factions, plus prior edit/delete/duplicate/import recovery and ownership checks, using synthetic accounts/backend only.
- Existing application, authentication, game-switch and Learn to Play regressions, syntax checks and the site build are included in handoff validation.
