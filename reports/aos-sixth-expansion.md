# Remaining AoS faction pilots

Approved for publication. The Daughters of Khaine, Idoneth Deepkin and Kharadron Overlords batch was published as `cd6bbcb`, with its storage migration applied and live assets verified. AoS remains administrator only. Migration `20261224230350_aos_remaining_current_factions.sql` is applied and verified in production: all 25 faction names are allowed, RLS is enabled, and all six owner/admin policies remain in place.

| Faction | Indexed entries | Reviewed units | Unit cards | Army/formation cards | Formations |
| --- | ---: | ---: | ---: | ---: | ---: |
| Fyreslayers | 20 | 6 | 9 | 9 | 4 |
| Disciples of Tzeentch | 34 | 6 | 10 | 13 | 6 |
| Hedonites of Slaanesh | 32 | 6 | 8 | 14 | 6 |
| Maggotkin of Nurgle | 35 | 6 | 9 | 10 | 4 |
| Ogor Mawtribes | 36 | 6 | 11 | 10 | 6 |
| Sons of Behemat | 11 | 6 | 19 | 11 | 6 |
| Helsmiths of Hashut | 16 | 6 | 10 | 9 | 6 |

The admin pilot reaches 25 factions and 663 faction/unit identities. These seven additions contain 184 index entries, with initial ability reviews for 42 units (76 native cards) and 76 army/formation cards. The other 142 indexed entries remain explicitly uncovered in Guided Play and are excluded from quiz questions. They can still be imported and edited without losing their names or original export. No claim of complete warscroll, battletome, points or tournament-legality coverage is made. Retired factions, Armies of Renown, regiment-specific variants, separate spell/prayer lores and enhancement tables are not added as extra supported factions or inferred rules.

The source manifest records seven faction pages and 184 individual community-reference URLs, page hashes, factual native-ability inventories and per-unit review status. Each reviewed unit has all of its distinct native ability names represented. Raw source prose, lore, images and full profiles are not shipped. Original concise summaries cover only the reviewed mechanics. This is not an official publication audit or a licence clearance. Source pages and wording should be rechecked against the user's actual current rules before play.

All seven factions support manual list construction, GW-format import, existing list actions, saved-list guide sessions and the three quiz types. New data uses faction-plus-unit keys: shared Grombrindal, Gaunt Summoner and Kragnos names never silently borrow another faction's mechanics. Existing reviewed versions remain unchanged. The established session version and review/use identifiers are preserved.

Timing and resources remain manual checks. Five Fyreslayer runes have independent once-per-battle marks and explicit shared once-per-round restrictions. Runemaster enhancements cost magmic tokens. Tzeentch tracks fate in its notes rather than CP; Imbued with Arcane Fire is correctly a CP cost, while Long in the Planning spends fate. Spell reactions include the combat-spell exception. Slaanesh retains shared per-actor Temptation restrictions, who chooses each option, non-Unique conditions, Paragon loss and the source's unusual excess-Paragon removal instruction. Nurgle keeps disease timing, target exclusions and restoration replacement. Ogor reminders preserve the same-roll reaction move, army-specific reserves and feeding choices. Sons retain distinct momentum states, group-roll checks, Rampage restrictions, per-army reserve return and profile references. Hashut keeps its refresh/allocation cap, non-Hobgrot restrictions, power-scaled effects and CP resupply.

The engine does not calculate resources, enforce all conditional restrictions, automatically apply benefits, resolve dice or determine legal targets. Passives stay in reference sections; active cards use printed timing. Battle Damaged cards stay out of quizzes. Quiz effects and timing clues mask names and timing giveaways; shared effects cannot be presented as exclusive ownership.

The applied migration extends only the existing AoS faction allowlist, retaining object validation, owner/admin RLS, revisions, tombstones, auth deletion and 40K isolation. Local PostgreSQL/WASM tests apply the migration chain and exercise all 25 factions, including regular-user and anonymous denial. Browser tests use synthetic data, never production accounts or saved lists.

Validation completed: syntax checks and the production build; all AoS data/import/guide/learning/quiz regressions, app loader, game switch and application tests; all 184 new index identities imported without unresolved matches; and the local PostgreSQL policy suite. Synthetic 390px and 1440px browser checks passed for all seven new guides and quizzes, all three question types, scoring, saved-list scope, gold styling, no horizontal overflow, no script errors and regular-user denial. List workflows passed for all 25 factions at both widths, including save/reload, duplicate-general safety, draft recovery, deletion, import popup, owner isolation and AoS-only table access. No live user data or authentication configuration was changed; the published storage migration only extends the faction allowlist.
