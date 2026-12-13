# Legends release readiness

Quick pre-release audit, December 12, 2026. No production changes made.

## Findings

- 357 source listings: 356 staged unit rows and one existing datasheet classification update. Of the new rows, 301 are enabled; 55 duplicate GSC listings point to canonical Astra Militarum units and stay disabled.
- Every staged unit has profiles, keywords and model counts. All ability links resolve, and there are no duplicate catalog keys or active faction/name pairs within the batch.
- All 1,350 ability references have been examined. After verifying 18 confusing entries against official PDFs, current totals are 839 checked summaries/timings, 510 checked references and one held entry (No Foe Shall Stand). Verified but ambiguous Legends wording is available with a visible disclaimer; uncertain timing remains excluded from quizzes. See `../legends-ability-review/PUBLISHED-AMBIGUITIES.md`.
- **Attachment follow-up completed:** checked all 65 enabled Leader/Support units against live source pages. Added 156 explicit bodyguard links across 59 units. Six source pages have Leader but no attachment list, so those options remain held. Four additional listings have only cross-faction bodyguard targets; recording these IDs does not unlock those units in the native army. See `attachment-review.json` and `release-readiness.json`.
- **Source edition gap:** Crusaders, Death Cult Assassins, Repressor, Battle Sanctum and Celestian Sacresant Aveline retain source edition `0` (unspecified). Their 23 references now have effect-level checks; Battle Sanctum's Fortification wording was additionally matched to GW's PDF and carries the Legends disclaimer. Do not infer an edition value for the publication metadata.
- Three Daemonic Allegiance-dependent profiles remain excluded from stat quizzes: Furies, Spined Chaos Beast and Giant Chaos Spawn.
- Accuracy checks do not resolve source permissions. Permission status remains unresolved in the provenance ledger.
- 19 ordered SQL batches are prepared. Inserts skip existing keys rather than replacing them; check for live key collisions before deployment. Batch application is individually atomic, not atomic across the full release; the full SQL transaction is available when supported.

## Recommendation

Preserve the six unresolved attachment holds, the existing ability/profile safeguards and faction eligibility restrictions. Check live catalog conflicts immediately before publication. Supported attachment lists are now populated; missing source lists remain explicitly flagged.

## Verification

All 121 test files passed in the full suite. All eight targeted Legends/allies test files also passed. JavaScript syntax checks and `git diff --check` passed. The largest prepared SQL batch is 318,312 bytes. This was a local readiness audit, not a new page-by-page source review or a live database conflict check.

After the attachment follow-up, nine targeted test files passed, including a new all-unit attachment test using the real list builder. It checks bodyguard resolution, exclusion of leader names from exception prose, Support assignment, and cross-faction access restrictions. SQL batches were regenerated. The batch size above describes the earlier readiness snapshot.
