# Xenos Legends ability review

Reviewed December 12, 2026. Local preparation only; no production database changes or publication.

All 496 Xenos ability references have been examined, including the seven Aeldari abilities reviewed earlier. Source effects matched across 136 Wahapedia datasheet pages. Of 212 distinct non-core/faction effect variants, 82 reused an earlier summary only after an exact name and effect-hash match; 130 received new study summaries.

| Faction | Checked summaries/timings | Checked references | Held for review |
| --- | ---: | ---: | ---: |
| Aeldari | 54 | 33 | 1 |
| Drukhari | 26 | 14 | 0 |
| Necrons | 28 | 19 | 3 |
| Orks | 33 | 17 | 1 |
| T’au Empire | 55 | 27 | 2 |
| Tyranids | 11 | 7 | 0 |
| Genestealer Cults | 111 | 49 | 5 |
| Total | 318 | 166 | 12 |

The export contains no Leagues of Votann Legends entries. Counts describe source references, including shared listings, rather than distinct active datasheets. Reference-only entries do not become duplicate guide cards or quiz questions. The 12 held entries are older Fortification variants whose mixed wording needs reconciliation.

## Timing and scope checks

Resurrection Orb appears at phase end, retains its battlefield and leading requirements, and cannot revive a destroyed unit. Court of the Archon’s Deadly Retinue distinguishes the controlling player's Shooting phase from either player's Fight phase. Get Back in Da Race retains both Movement-phase opportunities. Multi-window questions are withheld where a single timing answer would be misleading.

T’au Targeting Array permits one Hit or one Wound re-roll, Nova Burst sets Move to 18 inches, and Battlesuit Support System preserves its equipped-model restrictions. Drone Escort retains its army-wide usage limit and delayed reaction. Aeldari D-rift includes nearby friendly units. Conditional Fights First effects do not grant an unconditional unit ability. Tyranid Overgrown Barbs ends when its source leaves the battlefield.

## Brood Brothers shared listings

55 GSC source listings duplicate Astra Militarum Legends datasheets. Their duplicate unit and ability rows are disabled and point to canonical Astra entries. Reviewed canonical entries can be projected through the existing Brood Brothers Auxilia restrictions; they are not unrestricted native GSC units. Exact keyword exclusions, detachment requirements, points caps and Order restrictions still apply. Tectonic Fragdrill remains a native GSC entry. See `gsc-cross-listings.json` for the mapping.

## Overall review and validation

Across all Legends factions, all 1,350 ability references have now been examined: 797 have checked summaries/timings, 496 remain checked reference material, and 57 are held for review. Source accuracy review does not resolve content permissions; permission status remains recorded separately as unresolved.

All 12 selected regression test files passed, including Xenos and previous Legends batches, Brood Brothers projections, practice generation, timing and import checks. The production build, generated JavaScript syntax check and whitespace checks passed. Prepared SQL and review coverage were regenerated; nothing was applied to production.
