# AoS coverage follow-up

Released 25 December 2026. The Khazalite account-save migration is applied to production.

## Implemented

- Added 320 faction/unit identities, including a separate Khazalite Holds catalog and 118 new optional Legends entries.
- All 161 catalog names in the original audit are now represented. Missing or incompatible rules are held explicitly rather than guessed.
- Added the 86 source-matched army upgrades, the missing terrain aliases/entries, and distinct Seraphon faction-pack choices. Four unqualified Seraphon options remain held because the current profile names and battletome effects do not agree.
- Completed all 18 partial faction manifestation lores, covering 54 warscroll identities including the generated Abyssal Tendril. Added Forbidden Power, Morbid Conjuration and Twilit Sorceries.
- Matched 917 indexed identities to official profile metadata. References show base models, points and reinforcement restrictions; imported or manually entered values are never rewritten.
- Recognises 78 named Regiments of Renown with explicit host and member links. All have reviewed native/additional rule mappings where applicable. Gotrek uses his own warscroll; no extra regiment effect is invented.
- Allied native rules retain their original faction. Allied casters do not unlock host lores, and host enhancements are held for allied members. Forged or loose membership links do not unlock their native rules.
- Legends are off by default in unit search and quizzes. Saved/imported Legends remain visible, with an older-wording notice in the guide.
- Added bearer/category restrictions, named-model conditional caster permissions, caster-keyword checks, shared-ability quiz safeguards and model/token/timing redaction.

## Original faction checklist

| Faction | Original missing names represented | With active native rules | Original missing options represented | Manifestation lores completed |
|---|---:|---:|---:|---:|
| Seraphon | 10/10 | 10 | 7/7 | 0 |
| Stormcast Eternals | 30/30 | 30 | 4/4 | 1 |
| Slaves to Darkness | 18/18 | 10 | 8/8 | 1 |
| Soulblight Gravelords | 9/9 | 9 | 3/3 | 1 |
| Gloomspite Gitz | 4/4 | 4 | 4/4 | 1 |
| Cities of Sigmar | 42/42 | 42 | 6/6 | 0 |
| Sylvaneth | 3/3 | 3 | 3/3 | 1 |
| Lumineth Realm-lords | 3/3 | 3 | 3/3 | 1 |
| Skaven | 6/6 | 6 | 3/3 | 1 |
| Nighthaunt | 2/2 | 2 | 3/3 | 1 |
| Ironjawz | 2/2 | 2 | 3/3 | 1 |
| Kruleboyz | 2/2 | 2 | 3/3 | 1 |
| Ossiarch Bonereapers | 3/3 | 3 | 3/3 | 1 |
| Flesh-eater Courts | 5/5 | 5 | 3/3 | 1 |
| Blades of Khorne | 4/4 | 2 | 3/3 | 1 |
| Daughters of Khaine | 2/2 | 2 | 3/3 | 1 |
| Idoneth Deepkin | 2/2 | 2 | 3/3 | 1 |
| Kharadron Overlords | 2/2 | 2 | 3/3 | 0 |
| Fyreslayers | 0/0 | 0 | 0/0 | 1 |
| Disciples of Tzeentch | 2/2 | 2 | 4/4 | 1 |
| Hedonites of Slaanesh | 2/2 | 2 | 3/3 | 1 |
| Maggotkin of Nurgle | 2/2 | 2 | 3/3 | 0 |
| Ogor Mawtribes | 2/2 | 2 | 3/3 | 0 |
| Sons of Behemat | 2/2 | 2 | 9/9 | 0 |
| Helsmiths of Hashut | 2/2 | 2 | 3/3 | 0 |

Khazalite Holds is added separately: 39 indexed identities, four formations, five lores and nine enhancement/upgrade choices. The legacy Ghyran Runeson remains a reference instead of borrowing current Khazalite rules.

## Deliberate holds and remaining limits

- Aspiring Deathbringer and Exalted Deathbringer: no verified native warscroll found. These are reference-only and excluded from quizzes.
- Eight Slaves to Darkness daemon entries belong to Legion of the First Prince. Its replacement army context needs its own review; they are not enabled as unrestricted daemon allies.
- Existing source-version holds are retained. Selecting a qualified faction-pack version does not silently replace a battletome rule.
- Iron March Immolator and Linebreaker Cogforts are reference-only until their separate Army of Renown context is supported.
- The Khazalite copy of the legacy Ghyran Runeson still has the Fyreslayers keyword, so its current Khazalite guide effects are held. Existing Fyreslayers lists are preserved.
- Compact profile cells are not a complete legality engine. Unknown sizes, composition exceptions, future Legends dates and group changes still require checking against the linked publication.
- Re-ran the retained real GW exports and synthetic all-faction tests. No new real exports were invented. Real-export coverage outside the supplied samples remains a follow-up requiring actual exports.
- The larger profile comparison also resolved the Darkoath Fellriders/Wilderfiend names as aliases and added the Aqshy Infernal Enrapturess and Wight King on Skeletal Steed. Wight King and Wight Lord remain separate identities because their rules differ.
- All profile names in the reviewed official tables now resolve to an indexed identity or documented alias. This verifies the reviewed snapshot, not every possible army-building exception.
- The Khazalite account-save migration is applied and verified in production. Beta membership and owner access policies are preserved.

## Validation

See the accompanying implementation source manifest for per-rule headers, native inventories, source URLs and hashes. Desktop and mobile browser checks use synthetic accounts and an in-memory backend; no user records were edited. The deployed schema change only extends the faction allowlist.

- Repository suite: 157 test files passed. The final targeted coverage suite passed all 19 tests.
- Syntax checks and GitHub Pages build passed.
- Local PostgreSQL checks passed for all 26 faction names, beta membership, account isolation, opt-out/rejoin and deletion.
- Full-app browser checks passed at 390px and 1440px for account-saved lists, Guided Play, quiz setup and Legends controls, with no JavaScript errors or horizontal overflow.
