# GW AoS exports: five-faction acceptance checks

25 December 2026. **Unpublished admin-only work.** No production list, account, policy, schema or permission was changed. Supabase was used read-only to locate retained original exports and confirm the existing restrictions.

## Source inventory and status

- [x] **Seraphon:** the previously supplied GW example plus one retained export. Both passed import, editing, synthetic save/reload, guide and quiz checks.
- [x] **Stormcast Eternals:** one retained export passed the same workflow, including repeated units and both equipped enhancements.
- [x] **Cities of Sigmar:** the export supplied during this task passed, including reinforced units, two zero-point Command Corps entries, four separate Regiment of Renown members, its group price and unpriced terrain.
- [x] **Maggotkin of Nurgle:** the export supplied during this task passed, including four copies of one unit, three reinforced flags, a priced enhancement, an explicit Aqshy variant and battle-tactic cards.
- [x] **Fyreslayers:** the supplied export passed import, including five distinct entries of the same Aqshy Runeson variant, different enhancements on the correct copies, its priced unreviewed upgrade, both lores, tactic cards and unpriced faction terrain. Effect/timing quiz checks pass; unit-matching is correctly unavailable for this sparse covered roster.

Five samples carry App 1.42.0 / Data 514; Fyreslayers carries App 1.39.0 / Data 488. Both footer versions are preserved. Retained exports are labelled as retained samples, not independently authenticated captures from the current app. One of the retained lists and the older supplied example name General’s Handbook 2024–25; the importer preserves that context with a warning. It does not silently upgrade rules or costs.

Private retained exports and the new raw samples are kept outside the repository. No account identifiers or raw saved-account list contents are added to public fixtures. The committed regression cases are small, explicitly synthetic reproductions of the observed format problems. The acceptance harness can load the private sample collection via `AOS_GW_SAMPLES_FILE`; without it, it checks only the existing user-supplied Seraphon fixture.

## Problems found and fixed

1. **Lore metadata boundaries:** an inline manifestation selection was swallowing the following Battle Tactic Cards line. Inline selections now end immediately. Battle-tactic cards have their own preserved field and remain reference information, with scoring manual.
2. **Priced lores:** an explicit ten-point manifestation choice was retained as an opaque name and omitted from the total, creating a false discrepancy. The importer now separates the name from its explicitly supplied cost, counts that cost once, and retains the original source text. A priced multiline lore value cannot become a fake unit.
3. **Regiments of Renown:** the former parser made the priced regiment heading into a unit and left its unpriced named members in notes. The supplied grouped format now has a separate group record and individual member entries. The stated group price is counted once; member costs remain unallocated instead of being guessed as zero. Group containers do not become guide/quiz units.
4. **Priced enhancements:** the `name - (20) Points` suffix prevented a known enhancement from matching. The suffix is now removed for the name match while the exact printed line remains in the bearer’s notes. The Fyreslayers sample also exposed an unreviewed priced upgrade: priced selections now remain in the enhancement/upgrade field even without a catalog match, with a review warning instead of being left only in notes. The supplied whole-unit price is used as provided; the enhancement annotation is not added to it again.
5. **Review and editing:** recorded lore costs and imported group totals are visible and editable. Costs belonging to a lore that is no longer selected are excluded and flagged rather than silently carried onto another choice. Group members can be detached from the priced group; empty groups do not contribute a total. Supplied zero costs remain zero, and missing costs/model counts remain unspecified.
6. **Partial duplicate coverage:** a grouped guide card counts all matching list entries, even where only some have mapped enhancement reminders. The Fyreslayers variant displays five entries with reminders mapped for two; it does not imply all five have native coverage.
7. **Persistence:** selection costs, tactic text, groups and member relationships survive JSON save/reload and guide snapshots. Existing guide sessions and unextended list objects remain compatible; no session-version bump or migration is needed.

The tested totals now match each available export header: the older Seraphon example, the retained Seraphon list including its supplied lore charge, Stormcast, Cities including its separately priced allied regiment, Maggotkin without double-counting its enhancement annotation, and Fyreslayers at the supplied 1,990 points without adding its printed upgrade price again. This checks arithmetic and source preservation, not current official point legality.

## Coverage gaps deliberately retained

- **Stormcast:** Lord-Vigilant on Gryph-Stalker is outside the curated native index. Its entry and equipped enhancements survive, with native coverage still flagged.
- **Cities:** the supplied Regiment of Renown’s four allied members survive separately, but their native and regiment-specific rules are not mapped. Import preservation does not add faction-alliance rules automatically.
- **Maggotkin:** the explicitly labelled Scourge of Aqshy Putrid Blightkings entry remains distinct and unindexed. It is never silently matched to standard Putrid Blightkings. The unqualified Benedictions of Sickness still needs an explicit source-version choice; caster eligibility also remains a review item for the supplied roster.
- **Fyreslayers:** all five Aqshy Runeson entries are outside the curated native index and remain distinct from standard Runesons. Thickened Scales remains attached to the first copy but unreviewed for this roster. The bare Vulkyn Gifts selection still needs a source-version choice; no Khazalite/Fyreslayers keyword substitution is made. This saved list has fewer than four distinct covered unit names, so unit-matching questions are unavailable rather than filled with unrelated units. Effect and timing questions remain available.
- **Universal manifestations:** Primal Energy, Krondspine Incarnate and Aetherwrought Machineries are preserved as selections but remain outside reviewed lore coverage. Their rules are not invented by importing their names.
- **General limits:** reinforcement does not infer model counts or multiply points. Unknown allied models do not borrow host-faction abilities. Old saved lists are not reparsed or rewritten automatically; reimport or explicit editing is needed to adopt corrected fields.

A successful import is therefore distinct from complete guide coverage. These gaps remain visible in import notes, guide coverage and quiz coverage.

## Validation

- All **21** targeted AoS/application test files passed, including twelve new format/cost/group/coverage regression contracts.
- Six available source samples (two Seraphon plus the other four factions) passed import → edit → synthetic save → reload → roster → guide → quiz at **390px and 1440px**, twelve workflows total. Tests edit and restore the actual recorded lore/group costs and verify source preservation, independent duplicate identities, zero values and snapshots.
- No page errors or horizontal overflow. Ordinary-user list, guide and quiz denial passed at both widths.
- The existing **25-faction** list browser suite passed at both widths, including creation, reload, duplication, recovery, deletion and owner isolation.
- Production syntax checks and build passed. Built assets match the source.
- Read-only database checks confirmed row-level security is enabled and all four AoS list policies retain both ownership and site-admin checks. No policy was changed.

All five requested factions now have supplied/retained export acceptance coverage. The import workflows pass, with the catalog and rule-coverage limitations above left explicit. This draft remains unpublished and AoS remains admin only.
