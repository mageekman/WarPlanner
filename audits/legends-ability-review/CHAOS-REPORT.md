# Legends review — remaining Chaos

Prepared December 12, 2026 (Wisconsin). Staged only; no database writes or publication.

## Coverage

Reviewed 236 staged references across 60 datasheets in Chaos Daemons, Chaos Knights, Death Guard, Thousand Sons and World Eaters. The source export has no separate Emperor’s Children Legends entries. The prior Chaos Space Marines review remains unchanged. There are 238 exported effect rows because two ability names have multiple source entries. Every exported effect matched its live datasheet page after HTML/whitespace normalization.

| Faction | Usable summaries | Checked references | Needs clarification | Total |
|---|---:|---:|---:|---:|
| Chaos Daemons | 71 | 48 | 0 | 119 |
| Chaos Knights | 16 | 17 | 0 | 33 |
| Death Guard | 27 | 22 | 0 | 49 |
| Thousand Sons | 8 | 4 | 0 | 12 |
| World Eaters | 12 | 9 | 2 | 23 |

134 references have checked teaching summaries and supported event timings. 100 remain checked references for shared faction rules, setup, transport or weapon-dependent details. Two World Eaters Super-heavy Walker entries remain held because their datasheet text differs from the updated core rule.

## Source and editorial checks

69 distinct non-core effect variants were checked. 38 reused already-reviewed summaries only after matching both ability name and exact normalized effect hash. New sources were checked independently; matching names alone never established equivalence. New teaching notes cover the other 31 variants. No full source effect descriptions or background paragraphs are reproduced in this audit registry.

- Regenerating Monstrosity heals at each player’s Command-phase start; Revolting Regeneration heals only at your Command-phase start. Desiccation Conduit resolves at either turn’s end against each enemy in Contagion Range.
- God-specific Emissary auras retain the matching god, LEGIONES DAEMONICA and 6-inch requirements. Symphony of Pain additionally requires a Battle-shocked target and benefits only SLAANESH LEGIONES DAEMONICA attacks.
- Daemonic Allegiance is one choice, not four simultaneous benefits. Creature bonuses retain their required keyword. The catalog’s base profiles are not automatically changed; profile quizzes for the three allegiance-choice units are disabled until a resolved profile is supported. This does not block their checked effect questions or reminders. The new optional statsQuizEnabled boolean is validated and honored only by stat-question generation.
- Pestilent Familiar remains once per battle, for the chosen Psychic weapon after targets are selected, through the end of the phase. Warp Spines preserves distinct D3/3/D3+3 mortal-wound bands; Putrescent Vitality preserves its own-unit mortal-wound risk.
- Nurgle’s Rot lasts until your next Movement phase starts; charge-triggered weapon bonuses last only for their stated turn. Lord of Chaos retains the one-unit-per-army/per-round limit.
- The source typo “sustainded hits D3” in Master of Magicks was normalized to the standard SUSTAINED HITS D3 keyword; no new effect was inferred.
- Shared army references preserve their actual army-faction conditions. In particular, an exported Dark Pacts reference on another faction does not grant that faction the HERETIC ASTARTES army rule. Shared references have no repeated timed guide cards. Cabal of Sorcerers points readers to the existing separate Ritual references rather than creating duplicate spells.
- Core values stay datasheet-specific; Deadly Demise remains hidden from guide reminders. Broad events are not given invented single-phase timing. Allegiance-based keyword/stat changes and actual tabletop context are not automatically tracked.
- Permission status remains unresolved and separate from editorial source accuracy. This is AI-assisted source comparison and teaching-note preparation, not official rules or legal certification.

## Held entries

- **Greater Brass Scorpion — Super-heavy Walker**: The datasheet’s Super-heavy Walker text differs from the updated core ability; do not use this older version as an active reminder.
- **Kytan Ravager — Super-heavy Walker**: The datasheet’s Super-heavy Walker text differs from the updated core ability; do not use this older version as an active reminder.

## Validation and deployment

All staged rows pass content validation. Tests cover all 236 statuses, source permission separation, healing timing, god/weapon/bearer restrictions, mortal-wound bands, source-variant reuse, no conflicting core effects in practice, conditional stats exclusion and real practice banks for all five factions. Existing Legends, CSM/Imperial, practice, import, timing and shared-allies tests pass. Build, JavaScript and whitespace checks pass.

Reproduce after the baseline and earlier batches with `python scripts/review-legends-chaos.py <CSV-directory>`, then `node scripts/finalize-legends-import.cjs`. Evidence and checked variants: chaos-sources.json, chaos-variants.json and chaos-review.json. The coverage ledger and staged SQL have been regenerated; use the 19 SQL batches in filename order for API-size-limited deployment. Each is atomic and retryable, but multiple batches can be visible before the full import is finished. Nothing has been deployed. Legends allied projections and unreviewed attachment eligibility remain unchanged.
