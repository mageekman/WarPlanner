# Held Legends ability follow-up

Reviewed all 57 held references against 42 current Wahapedia datasheet/shared-rule pages and the previously supplied official December core update. Results: 24 checked active summaries, 14 checked references, and 19 continued holds. The original faction reports remain historical snapshots; `coverage.json`, `remaining.json` and `held-followup.json` reflect the latest decisions.

## Resolved

- 22 Sororitas references: current 11th-edition pages support the effects independently of the export publication's unspecified edition field. Keep that metadata caveat, without inventing a publication edition. Setup, weapon-profile and shared army references remain reference-only. Native Fights First is attached to Death Cult Assassins, without adding a standalone guide card.
- Five Voice of Command references: use the current shared faction rule rather than expecting its complete text on every datasheet. Include the Order ending when its recipient becomes Battle-shocked. Keep the army-faction requirement and Brood Brothers exclusion.
- Four duration questions: core rule 01.02.02 explicitly supplies the phase expiry for Disintegration Beams, Unparalleled Luck and both Razorback variants. Preserve their trigger, recipient and bearer restrictions.
- Four Super-heavy Walker references: the official December v1.7 correction overrides older export/community wording. The optional Mobile risk causes D3 mortal wounds on a 1, rather than Battle-shock. This provenance is the official changelog supplied by the user, not a claim of a fresh independent official fetch. No single-window timing quiz is generated for this move-triggered ability.
- Sicaran's Armoured Spearhead: the source says one re-roll chosen from Hit, Wound or Damage, not one of each. Do not infer an additional timing window.
- Hammerfall Bunker and Mekboy Workshop Fortification: their current source wording uses CLOSE-QUARTERS and hazard-roll exceptions. Preserve the not-Battle-shocked condition and do not grant the engaged enemy permission to shoot.

## Continued holds

- 16 Fortification references still use Pistol/Desperate Escape exceptions that have not been reconciled with current terminology. These include disabled GSC aliases; they are not 16 unique active abilities.
- No Foe Shall Stand lists a once-per-battle effect without an activation trigger. The default duration rule does not supply a missing trigger.
- Grey Knights One With the Warp and Retinue still name Teleport Assault. Do not silently substitute Gate of Infinity or imply it grants an otherwise forbidden charge.

All 19 stay reference-only, with empty guide phases and timing quizzes disabled. These require an authoritative clarification or corrected source; the audit does not invent one.

## Result and rebuild

Overall coverage is now 821 checked summaries/timings, 510 checked references and 19 held references, from 1,350 total. Content permission remains separately unresolved. No database changes or publication.

All 11 targeted test files passed, covering the Legends batches, attachment options, Brood Brothers restrictions, practice questions and timing rules. Python compilation and whitespace checks passed; the prepared SQL batches were regenerated.

`held-baseline.json` preserves the original queue. Run `scripts/resolve-legends-held.py SOURCE_CSV_DIR PAGE_CACHE_DIR` after faction reviews and before finalizing SQL. Cache page hashes are verified; effect mismatches stop automatic promotion except where a documented shared or official source takes precedence.
