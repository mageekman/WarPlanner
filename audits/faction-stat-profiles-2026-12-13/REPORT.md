# Faction stat profiles — December 13, 2026

Checked all 1,265 enabled non-Custodes catalog unit entries across 22 faction groups against current Wahapedia 11th-edition pages and the structured export retrieved December 12. The earlier Custodes audit covers another 36 active entries. Space Marine chapter entries are included in the canonical Space Marines group; chapter and allied projections inherit their source profiles. Disabled and retired variants are outside this active-catalog pass.

1,060 entries match; 205 have staged profile or context updates. No source mismatches remain unresolved. This comparison is to community references labelled for 11th edition, not independent verification of every official codex. No claim is made that GW has corrected every inconsistency in Legends material.

| Faction | Checked | Staged updates | Already matching |
| --- | ---: | ---: | ---: |
| Space Marines | 185 | 81 | 104 |
| Orks | 67 | 31 | 36 |
| Aeldari | 99 | 19 | 80 |
| Imperial Knights | 23 | 18 | 5 |
| Chaos Knights | 30 | 16 | 14 |
| Imperial Agents | 46 | 10 | 36 |
| Chaos Space Marines | 85 | 7 | 78 |
| Astra Militarum | 135 | 6 | 129 |
| Drukhari | 32 | 4 | 28 |
| Chaos Daemons | 80 | 3 | 77 |
| Thousand Sons | 38 | 3 | 35 |
| Adepta Sororitas | 38 | 2 | 36 |
| Adeptus Mechanicus | 38 | 1 | 37 |
| Death Guard | 49 | 1 | 48 |
| Emperor's Children | 23 | 1 | 22 |
| Necrons | 64 | 1 | 63 |
| T'au Empire | 62 | 1 | 61 |
| Genestealer Cults | 25 | 0 | 25 |
| Grey Knights | 31 | 0 | 31 |
| Leagues of Votann | 22 | 0 | 22 |
| Tyranids | 57 | 0 | 57 |
| World Eaters | 36 | 0 | 36 |

## What the updates include

- 397 field differences, including missing model profiles and corrected values. Not every difference is a stale number: some add model-specific data that the previous profile omitted.
- 28 entries need context/layout updates without numeric field differences. Source layouts sometimes combine sergeants and troopers under a shared profile. Full source labels are retained in the audit; three oversized Kill Team labels are shortened in the editor-facing profiles.
- 61 source profiles have invulnerable-save qualifications. The notes are corroborated on the live pages. Ranged-only, melee-only and ability-dependent saves are not presented as unconditional numeric quiz answers.
- Mixed-model invulnerable saves remain restricted to their named models, including Gaunt’s Ghosts, Traitor Enforcer, Kill Team Cassius, Proteus Kill Team, Inquisitor Ostromandeus and Wardens of Ultramar.
- Aircraft minimum-move notation such as 20+ is retained and excluded from exact-number Movement questions. Dash and unknown values remain excluded.
- Existing flags disabling uncertain stat quizzes, including variable Daemonic Allegiance profiles, are preserved.

## Scope and publication

Audited M, T, Sv, W, Ld, OC and invulnerable saves. Weapon profiles, abilities, points and army legality were not audited. Conditional equipment modifiers are not guessed or converted into unconditional base characteristics. Unit and model names may legitimately retain older Legends terminology.

`changes.json` changes only canonical `profiles` and `profileAudit`. `apply.sql` is a single guarded transaction: every expected catalog revision must match, and unrelated data such as abilities, keywords, attachments, memberships and import history is preserved. The prepared catalog version is published once per statement. Published December 13, 2026. All 205 expected revisions matched immediately before publication. The guarded transaction applied all 205 profile patches. Post-write checks confirmed matching runtime profiles, one revision increment per entry and unchanged non-profile data hashes.

`before.json`, `review.json`, `summary.json` and export fingerprints preserve the comparison. HTML profile fragments and raw CSVs remain outside the repository; each checked fragment has a URL and SHA256 fingerprint. This is not a full-page or image archive.

Reproduce with `scripts/audit-faction-profiles.py CSV_DIR BEFORE_JSON CACHE_DIR`, then `scripts/prepare-faction-profile-updates.py BEFORE_JSON REVIEW_JSON OUTPUT_DIR`. The parser validates live numeric panels against the export, checks conditional-save footnotes, handles grouped identical profiles and respects Unicode URLs. Source disagreements stop promotion rather than being inferred.

Seven targeted test files passed, including all staged profile validation, all-faction stat-question generation, mixed-model save scope, minimum-move handling, existing Custodes checks, practice caching and workshop profile handling. Full regression verification is recorded below when complete.


## Final verification

All 127 test files passed. The production build, complete JavaScript syntax checks, Python compilation and whitespace checks passed. The site safeguards and catalog updates are published. Live frontend files were checked before data publication. `publish-before.json` and `live-after.json` preserve the release verification.
