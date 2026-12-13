# Legends review: Space Marines, Chaos Space Marines and Astra Militarum

Prepared December 12, 2026 (Wisconsin). No database writes or publication.

## Coverage

Reviewed all 425 staged ability references across 122 datasheets in the requested factions. The export contains 427 source rows for these references because two names have multiple source entries. 122 live datasheet pages were fetched and fingerprinted. 421 export-effect rows matched directly on their datasheet page. A subsequent faction-page check confirmed Assigned Agents; the five Voice of Command source rows still differ from the full faction reference and are flagged. A matched page is evidence of source consistency, not a rights grant.

| Faction | Usable summaries | Checked reference material | Needs clarification | Total |
|---|---:|---:|---:|---:|
| Space Marines | 68 | 34 | 4 | 106 |
| Chaos Space Marines | 62 | 53 | 2 | 117 |
| Astra Militarum | 130 | 62 | 10 | 202 |

260 references now have source-checked teaching summaries and supported event timings. 149 checked references cover shared faction rules, setup/transport details or weapon-dependent effects; they stay reference-only to avoid duplicate army-rule cards and equipment assumptions. The 16 unresolved entries stay out of active reminders and quiz answers.

## Editorial decisions

- Wrote summaries against distinct effect variants, not ability names alone. Tank Hunter, Mindlock, Fire Support, Armoured Spearhead and similarly named effects have separate notes where their conditions differ.
- Kept CP discounts' per-army/per-round limits, weapon restrictions, ranges, engagement conditions, bearer-vs-unit scope, mortal wound tables, duration boundaries and once-per-battle limits.
- Any-time/event-based effects do not acquire an invented phase restriction. Only supported single-phase timings can generate timing questions. Shared/setup/weapon-reference cards remain excluded from active questions.
- Deadly Demise remains hidden from guide reminders via the core rule identity; damage thresholds and Feel No Pain values remain datasheet-specific.
- New unit review notes no longer block every reviewed ability merely because attachment options or another ability still needs work. Individual unresolved rules stay blocked. Attachment eligibility is still not guessed. Numeric profiles retain their exported values; this review does not certify all weapon profiles or complete army legality.
- Correct source matching for Line-breaker and Siege Shield preserves their close-quarters and optional Blast exceptions. Generic Blast restrictions were not substituted for explicit ability text.
- Accuracy status and permission status remain separate. Every affected entry records unresolved permission status. No licence clearance, fair-use conclusion, or human/editor/legal approval is claimed. The review was AI-assisted.

## Open clarification queue

- **Astra Militarum — ‘Iron Hand’ Straken / Voice of Command**: Live datasheet does not reproduce the full exported shared-rule effect; check the current faction reference.
- **Astra Militarum — Sergeant Harker / Voice of Command**: Live datasheet does not reproduce the full exported shared-rule effect; check the current faction reference.
- **Astra Militarum — Hydra Platform / FORTIFICATION**: This Fortification entry uses older Pistol and Desperate Escape wording; reconcile it with the current core rules.
- **Astra Militarum — Manticore Platform / FORTIFICATION**: This Fortification entry uses older Pistol and Desperate Escape wording; reconcile it with the current core rules.
- **Astra Militarum — Sabre Weapons Battery / FORTIFICATION**: This Fortification entry uses older Pistol and Desperate Escape wording; reconcile it with the current core rules.
- **Astra Militarum — Death Rider Commissar / Voice of Command**: Live datasheet does not reproduce the full exported shared-rule effect; check the current faction reference.
- **Astra Militarum — Earthshaker Platform / FORTIFICATION**: This Fortification entry uses older Pistol and Desperate Escape wording; reconcile it with the current core rules.
- **Astra Militarum — Hell’s Last / Voice of Command**: Live datasheet does not reproduce the full exported shared-rule effect; check the current faction reference.
- **Astra Militarum — Ciaphas Cain / Voice of Command**: Live datasheet does not reproduce the full exported shared-rule effect; check the current faction reference.
- **Astra Militarum — Ciaphas Cain / Unparalleled Luck (Once per battle, per army)**: The source gives no expiry for the 2+ invulnerable save; confirm its duration.
- **Chaos Space Marines — Kytan Ravager / Super-heavy Walker**: The datasheet’s Super-heavy Walker text differs from the updated core ability; do not use this older version as an active reminder.
- **Chaos Space Marines — Greater Brass Scorpion / Super-heavy Walker**: The datasheet’s Super-heavy Walker text differs from the updated core ability; do not use this older version as an active reminder.
- **Space Marines — Hammerfall Bunker / Fortification**: Fortification wording conflicts with the current shooting and Fall Back terminology.
- **Space Marines — Razorback / Fire Support**: The source omits an explicit duration for Fire Support; clarify before turning it into a timed effect.
- **Space Marines — Relic Razorback / Fire Supprt**: The Fire Supprt source omits an explicit duration; clarify against the current rules.
- **Space Marines — Sicaran / Armoured Spearhead**: The source is unclear whether one re-roll is chosen from the listed types or each type is allowed; confirm the scope.

Core Super-heavy Walker and Fortification wording conflict with newer core terminology/consequences. Fire Support omits a duration on two source variants. Unparalleled Luck lacks an expiry in the source effect, and Armoured Spearhead's re-roll scope is unclear. The five Officer Voice of Command entries require reconciliation with the current shared army rule; their separate Officer allowance references are preserved. These are targeted review issues rather than silently substituted rules.

## Verification

All staged entries pass content validation. Tests cover all 425 classifications, unresolved flags, permission separation, per-variant weapon/roll differences, core parameters, no Deadly Demise guide cards, no duplicate shared-rule timings, and real generated practice banks for all three factions. Existing Legends, practice, timing, import and shared-allies suites also pass. Static build and JavaScript/whitespace checks pass.

## Reproduction and deployment

Use the CSV directory with `python scripts/review-legends-three-factions.py <source-directory>` after preparing the baseline and applying the Aeldari notes. Effect hashes bind each approved summary to its specific source variant; changed effects fail closed for review. Then run `node scripts/finalize-legends-import.cjs`.

Full owner-run transaction: supabase/import-legends.sql. For connector query-size limits, use the 19 SQL files under supabase/import-legends-batches in filename order instead. Each batch is atomic and retryable; separate batches can be visible before the entire import finishes. The final batch updates only the existing Venerable Dreadnought classification. Inserts skip existing IDs; this is initial deployment, not a synchronizer for later source edits. Nothing has been applied to production.

Evidence: three-faction-sources.json, shared-source-checks.json, three-faction-variants.json, three-faction-review.json and coverage.json. Raw source descriptions are not copied into these deliverables.
