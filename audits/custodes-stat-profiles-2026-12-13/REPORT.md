# Custodes stat profile audit — December 13, 2026

Checked all 36 enabled Custodes datasheets against their current Wahapedia 11th-edition pages. All six main profile characteristics agree with the structured datasheet export as well. Invulnerable saves were checked in each page's profile panel. These are community-source comparisons, not independent verification of a purchased official codex.

26 units need profile corrections, covering 61 fields. Ten enabled units match. Ten disabled Combat Patrol variants were excluded and remain disabled. Missing and dash invulnerable-save values both mean no recorded save, so that representation difference was not counted as a correction.

Examples:

| Unit | Corrections |
| --- | --- |
| Telemon Heavy Dreadnought | M 8 → 10, W 12 → 14, Ld 6+ → 5+ |
| Custodian Guard Sodality | M 6 → 8, T 6 → 7, W 3 → 5, Ld 6+ → 5+, OC 2 → 3 |
| Allarus Custodians | M 5 → 7, W 4 → 6, Ld 6+ → 5+ |
| Blade Champion | M 6 → 8, T 6 → 7, W 6 → 7, Ld 6+ → 5+ |
| Vertus Praetors | T 7 → 8, W 5 → 7, Ld 6+ → 5+ |

The existing catalog mixes older profiles with updated entries. Telemon already had T11 in its explicit profile while its older imported record still held T10; the remaining explicit characteristics were stale. The canonical `profiles` field takes precedence over the historical imported record in the profile reader and quizzes.

`before.json` records live revisions and profiles. `review.json` records page URLs, page fingerprints, per-field differences and export comparisons. `changes.json` contains profile-only patches with source-review metadata. `apply.sql` is a transaction with expected-revision guards: it preserves names, abilities, equipment, attachments, membership and classification fields. No rule reports are closed automatically.

Scope is M, T, Sv, W, Ld, OC and invulnerable saves. Weapon profiles, abilities, point costs and conditional equipment modifiers were not audited in this pass. Current published base profiles are retained without inventing additional shield-equipped variants or conditional values.

Published December 13, 2026. Telemon had already been corrected in the workshop after the audit; its live revision and profile name were preserved. Applied the remaining 25 patches atomically with revision checks. All 26 audited numeric corrections now match live data, and non-profile fields retain their prior hashes across all 36 active units. The prepared runtime catalog also matches the corrected source profiles. Profile and practice regression checks passed. Raw HTML and source CSVs remain outside the repository. To repeat the read-only page audit, run `python scripts/audit-custodes-profiles.py CSV_DIR BEFORE_JSON HTML_CACHE_DIR`.
