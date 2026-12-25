# Expanded native abilities for the seven additional AoS factions

Approved for admin-only publication. AoS remains administrator only. No database migration or authentication change is needed: the existing faction allowlist and owner/admin policies already cover this batch.

The seven factions now have native-ability coverage for all 184 indexed faction/unit identities: 423 cards, up from 76 cards for 42 units. This adds 142 reviewed units and 347 cards. The existing 76 army/formation reminders are retained. The index remains curated; this does not imply every historical warscroll, separate spell/prayer lore, enhancement, Armies of Renown variant, full profile, points value or tournament-legal selection is supported.

| Faction | Indexed/reviewed units | Native cards | Quiz: unit / effect / timing |
| --- | ---: | ---: | --- |
| Fyreslayers | 20 | 43 | 35 / 46 / 46 |
| Disciples of Tzeentch | 34 | 71 | 58 / 76 / 76 |
| Hedonites of Slaanesh | 32 | 72 | 60 / 76 / 76 |
| Maggotkin of Nurgle | 35 | 79 | 68 / 80 / 80 |
| Ogor Mawtribes | 36 | 84 | 69 / 81 / 81 |
| Sons of Behemat | 11 | 37 | 25 / 41 / 41 |
| Helsmiths of Hashut | 16 | 37 | 24 / 38 / 38 |

The new manifest `aos-sixth-unit-coverage.json` records each canonical name, reference URL, source-page SHA-256, distinct native ability inventory and factual timing/resource header metadata. It uses the individually retained community-reference snapshots checked on 24 December 2026 UTC. Original concise summaries describe only reviewed mechanics; source prose, lore, imagery and full profiles are not added. This is not official verification or a licence clearance. Four duplicated FAQ/errata renditions are represented once: Immolation, Hungry Sinkhole, Just a Little Closer and All Must Burn. Their repeated mechanics agree; punctuation differences do not create duplicate cards.

Pox-Wretches were previously indexed under the ability name Contagious Catarrh. Their canonical unit label is corrected using the warscroll header and reference URL. The existing `aos:maggotkin-of-nurgle:pox-wretches` catalog ID remains unchanged. The old label remains an import alias, and guide source/ability lookup accepts that saved name, so older lists do not lose their reminders. No saved-list data is rewritten.

Fyreslayers now include all indexed Magmadroths, their Rampages, reaction damage, oath choices, retinues, support units and forge instructions. Tzeentch includes casting, fate, illusion reserves, Horror splitting/replacement exclusions, burning marks and terrain interactions. Slaanesh includes temptation decisions, native spells, successive Fights, chariot moves and impact damage, token and restoration restrictions. Nurgle includes disease-related effects, faction terrain, resurrection, leech/tally resources, magic, auras and daemon/Rotbringer support. Ogors include ambushes, cauldrons, mounted units, Head Butcher and sinkhole interactions, transport and reactive movement. Sons include King Brodd, Ma Maegran, Ghyrochs, Rock-hurlers and their faction-specific Kragnos reference. Hashut includes all indexed power-scaled unit effects, wards, machines, musician tokens and target-allocation conditions.

Shared names retain faction-specific cards and canonical sources; existing reviewed Kragnos, Gaunt Summoner and Grombrindal data in other factions is not overwritten. Printed per-unit battle uses remain separate. Both Tzeentch Gaunt Summoner variants share an army-wide All Belongs to Tzeentch usage key. Master of Destiny has a round-scoped unit mark. Starter card IDs, existing session versions and stored review/use keys are preserved. Resources, dice, eligibility, auras, replacements and conditional restrictions remain manual checks rather than automatic game adjudication.

Active reminders appear in the reviewed timing windows; passives remain references. Spell and prayer values are written as casting/chanting requirements, not CP costs. Source-header checks cover all printed CP values and once-per-turn/battle scopes. Repeated equivalent effects do not become exclusive-owner quiz questions; conflicting same-name effects are handled conservatively. Expanded short-name masking covers additional characters, mounts and unit tokens. Battle Damaged cards remain excluded from quizzes; every indexed unit has other reviewed quiz content. Unindexed units and unknown selections remain visibly uncovered.

Validation: full distinct native-name/source inventory, 25-faction index/guide regression, original and expanded list imports, old-name compatibility, canonical source isolation, resource metadata, shared/per-unit/round usage, quiz redaction and ambiguity safeguards, syntax checks and production build. Synthetic browser checks use six-unit lists per faction and no production accounts or data.

Completed checks: all 16 targeted test files passed, including previous AoS cohorts, full current indexed coverage, app loader, game switching and the application suite. Syntax and production build checks passed. Fourteen synthetic browser cases passed: seven factions at 390px and 1440px, exercising new unit cards and expansion, phase navigation, three quiz types, feedback/scoring, saved-list scope, gold styling, no overflow or script errors, and regular-user denial. No production data, schema or authentication settings were changed. AoS access remains restricted to administrators.
