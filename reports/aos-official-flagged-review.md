# AoS flagged rules: official-source review

Reviewed 25 December 2026. **Unpublished admin-only draft.** This changes only the previously flagged selection rules and the version-selection safeguards needed to use them. No production data, account permissions, game-switch gates, schema or policies were changed.

The official [Age of Sigmar downloads catalog](https://www.warhammer-community.com/en-gb/downloads/warhammer-age-of-sigmar/) was rendered and its public download metadata inspected. Twenty-two relevant public PDFs were retrieved, hashed and searched: the December 2026 Rules Updates, available faction packs/supplements, and the affected Scourge of Ghyran/Aqshy publications. `aos-official-flagged-review.json` records the catalog titles, stated update dates, URLs, SHA-256 hashes and individual decisions. No PDFs, raw extracted rules prose, lore or full profiles are shipped with the app. This review does not establish redistribution rights or certify other faction rules.

## Outcomes

| Previously flagged name | Official finding | Draft behavior |
|---|---|---|
| Immortal Ego | December Rules Updates, page 33, changes the refresh to each turn. The current Aqshy download agrees. | Released from hold. One hit, one wound and one save re-roll allowance per turn. Existing rule ID retained. |
| Glamourweave | December Rules Updates, page 33, changes the refresh to each turn. | Released from hold with three separate per-turn re-roll allowances. Existing rule ID retained. |
| Cosmopolitan Leader | Both Scourge downloads publish a choice with this name, with different targets, resource requirements and benefits. | Separate source-qualified choices. Ghyran retains its printed Human/Duardin/Aelf branches and 3+ check; Aqshy uses eligible Sigmarite targets, rage resources and its printed Cogfort exclusions. A bare old import stays reference-only until the player chooses a version. |
| Flawless Commander | The official Ghyran download verifies the passive two-inch Move benefit for nearby eligible Infantry. An accessible current standard-battletome page for the other same-named option was not available. | The qualified Ghyran choice is enabled. The unqualified/standard choice remains reference-only; the community-described deployment effect is not presented as officially verified. |
| Gift of Apoplexy | Gifts of the Blood God and Proclamations of Murder publish different exception lists. The Ghyran version exempts Charge; the Aqshy version does not. | Each selected lore supplies its own prayer. Guide and quiz names include the lore qualifier. The effects are not merged. |
| Ichor of the Ur-Salamander | The official Ghyran Fyreslayers lore and current Aqshy Khazalite lore have distinct effects and eligibility. December Rules Updates, page 32, confirms the faction/keyword changes for Aqshy. | The qualified Fyreslayers Ghyran prayer is enabled. Current Aqshy requires Grimmdron and stays blocked for the Fyreslayers roster. |
| Fury of Vulcatrix | Ghyran grants an enhanced two Companion Attacks; the current Khazalite Aqshy version grants an enhanced one melee Attack, including Companions. | The verified Ghyran version is enabled only through its qualified lore. The other effect is not substituted. |
| Blazing Impetus | Ghyran grants Normal Move; the current Khazalite Aqshy version also allows Retreat and has Grimmdron eligibility clarified on page 32. | The verified Ghyran version is enabled only through its qualified lore. Aqshy does not become a Fyreslayers prayer. |
| Agonising Vomiting | Both official downloads use Benedictions of Sickness as their lore title, but with different companion prayers, chanting values and bonuses. | Separate Ghyran and Aqshy lore choices, three prayers each. Ghyran uses chanting 3 and its enhanced +2 die modifier. Aqshy uses chanting 4 and the Diseased/enhanced bonuses. The bare lore no longer combines six prayers. |
| Keeper of the Old Ways | The official Ghyran page confirms a reaction to Further the Great Plan and its extra Asterism choice. The mapped battletome guide uses Heed the Stars, a different named trigger. | Official effect and source recorded, but remains reference-only and excluded from quizzes until compatible army-rule context is established. No trigger alias or replacement is inferred. |

The Seraphon faction-pack amendment on page 26 of the December Rules Updates is marked **DELETED**. It is not used as a current erratum to replace the mapped battletome system. The current Seraphon battletome section on page 69 provides no Keeper trigger substitution. An old downloadable faction pack alone does not establish that its army system should overwrite the current battletome.

## Selection and guide safeguards

- Qualified choices survive GW-style text import, list validation, JSON save/reload and guide snapshots. Original export text and unqualified old choices are preserved.
- No source version is inferred from dates, battlepack names, unit names or free-text notes.
- Competing versions of the same enhancement or lore selected together become reference-only and produce a review notice. Other independently selected lores continue to work.
- Choosing the qualified Aqshy Cosmopolitan Leader on an explicitly excluded Cogfort leaves it reference-only. Other eligibility and army-building requirements remain manual checks; this is not a legality engine.
- Current Khazalite/Grimmdron rules are not relabelled Fyreslayers, Human is not silently relabelled Sigmarite, and Further the Great Plan is not silently relabelled Heed the Stars.
- Verified rows link to the actual official PDF page and display the targeted official review date. Blocked rows explain why they need review.
- Quiz masking recognises the original rule title as well as its source-qualified display name. Unsupported, ambiguous and compatibility-blocked entries remain excluded.
- Existing unit grouping, independent per-copy review/use records and shared army limits remain in place. No guide session version change or database migration is required.

## Remaining evidence needed

1. The current standard Lumineth battletome wording for Flawless Commander, with its publication/version context. The free Ghyran option has been verified; this does not verify the standard alternative.
2. An official current compatibility update or explicit legacy army-rule context for Keeper of the Old Ways. Its historical effect is verified; its applicability to the mapped Heed the Stars system is not.
3. Khazalite Holds support and a broader faction/catalog migration are separate work. This focused review does not certify the current legal status of every old Fyreslayers entry or overhaul that faction automatically.

## Validation

The official-source contracts cover reference provenance, per-turn refresh, qualified targeting/resource differences, selected-lore isolation, printed chanting values, source-specific Charge and movement exceptions, Cogfort exclusions, unknown/bare imports, competing-version safeguards, role/faction boundaries, snapshots and quiz spoiler masking. Prior source manifests remain historical snapshots; tests require a later pinned official decision before a former hold becomes active.

Browser tests use synthetic lists and account roles at 390px and 1440px. They exercise import/JSON restore, source-qualified guide cards and PDF links, effect quizzes, passive references, blocked entries and ordinary-user guide/quiz/game-switch denial. They do not alter real accounts or lists. Completed: all 20 targeted test files passed, including 11 official-review contracts. Syntax checks and the production build passed. All 28 source-choice desktop/mobile browser cases passed, with no script errors or horizontal overflow; both widths confirmed ordinary-user denial for guide, quiz and game switching. AoS remains admin only and the changes remain unpublished.
