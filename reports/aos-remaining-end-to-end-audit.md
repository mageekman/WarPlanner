# Remaining AoS armies: end-to-end audit

Historical snapshot: this describes the 24 December draft, subsequently published in af478eb. The later [official-source review](aos-official-flagged-review.md) supersedes the flagged-entry statuses below.
Unpublished admin-only draft. Extends the Seraphon/Stormcast selection audit to the other 23 supported factions, and incorporates the requested grouped unit layout across all 25 factions. No production accounts, lists, database policies or schemas were changed. Existing guide session versions, per-copy keys, shared army limits and review/use records remain compatible.

## Source and coverage checks

Fresh faction pages and all 604 currently indexed unit pages were retrieved successfully. Their native mechanical excerpts match the previously reviewed community snapshots. All distinct native ability names were matched to their compiled faction-specific cards; 1,602 native/army/formation timing and resource records were compared. No missing native ability or CP discrepancy was found. Seven passive formation abilities are intentionally projected into their relevant resolution windows; the manifest records the eight source rows (one duplicate) separately rather than calling those scheduling choices source changes.

The caster lookup now reads the actual warscroll keyword block, including pages without tooltip markup. It records 147 faction-scoped Wizard/Priest unit identities in this cohort. This corrected six previously missed identities, including King Brodd and Ma Maegran. The first two factions’ 12 caster identities were independently rechecked using the same keyword-block method and agree with their prior inventory. Sharing a name across factions does not share caster eligibility.

The source manifest records URLs, fresh hashes, native names, factual timing/resource headers, selection tables, unresolved entries and 326 unindexed reference links. Those links include manifestations, variants and keyword references; they are not a claim of 326 missing legal units. Current official PDFs, profiles, points, legal unit sizes and complete catalog classification were not verified. This is a community-reference comparison, not an official rules certification or licence clearance. Raw effect prose, lore, card images and complete profiles are not bundled.

## Explicit selections added

The remaining-faction inventory has 427 enhancement/lore descriptors plus four newly mapped formation effects. Ship endrinworks are included as explicit unit upgrades. Only equipped enhancements and explicitly selected lores appear in saved-list guides and quizzes. Whole-faction practice may ask reviewed lore/enhancement effects without assigning an invented bearer. Unknown choices remain in notes/fields with review notices; the guide does not infer choices from an old list’s notes.

| Faction | Indexed units checked | Enhancement / unit upgrades | Lore rules, including summoning |
|---|---:|---:|---:|
| Slaves to Darkness | 32 | 12 | 6 |
| Soulblight Gravelords | 26 | 11 | 6 |
| Gloomspite Gitz | 37 | 6 | 13 |
| Cities of Sigmar | 30 | 11 | 6 |
| Sylvaneth | 22 | 11 | 9 |
| Lumineth Realm-lords | 25 | 11 | 12 |
| Skaven | 39 | 12 | 9 |
| Nighthaunt | 29 | 12 | 6 |
| Ironjawz | 18 | 9 | 9 |
| Kruleboyz | 18 | 9 | 6 |
| Ossiarch Bonereapers | 25 | 9 | 9 |
| Flesh-eater Courts | 24 | 9 | 9 |
| Blades of Khorne | 34 | 6 | 12 |
| Daughters of Khaine | 22 | 9 | 12 |
| Idoneth Deepkin | 19 | 12 | 4 |
| Kharadron Overlords | 20 | 21 | 0 |
| Fyreslayers | 20 | 6 | 9 |
| Disciples of Tzeentch | 34 | 12 | 9 |
| Hedonites of Slaanesh | 32 | 12 | 6 |
| Maggotkin of Nurgle | 35 | 9 | 12 |
| Ogor Mawtribes | 36 | 9 | 6 |
| Sons of Behemat | 11 | 15 | 9 |
| Helsmiths of Hashut | 16 | 9 | 6 |

Lore casting/chanting values remain separate from CP. Printed timing, turn ownership, trigger and battle/round usage scope are retained. Eligible native caster roles and reviewed permanent role-granting enhancements enable lore reminders. Glowy Lantern has an explicit Wizard/Priest choice; it never grants both automatically, and does not change an existing caster’s role. Temporary or single-use magic access is described and flagged for manual checking rather than treated as a permanent keyword.

Manifestation coverage is summoning only; separate manifestation warscroll effects remain reference-only. Spell/prayer selection, bearer restrictions, faction keywords, resources and Rules of One still require the player’s current rules; this is not an army-building legality engine.

## Import and saved-list fixes

- Reviewed formations, enhancements, lores and ship upgrades have suggestions in the editor. Matching ignores case and punctuation differences, including Kill-Pack’s dash, without changing unknown choices.
- Multiple explicit lores survive section/bullet imports and editor fields, with semicolon or middle-dot separation. A comma inside a canonical enhancement name stays part of the name, including Ar’gath, the King of Blades and ’Fire, You Worms!’.
- Explicit enhancement prefixes and Mount Trait/Great Endrinwork prefixes are retained. An explicit Glowy Lantern (Wizard/Priest) suffix records the chosen role, which survives save/reload, guide snapshots and unit duplication.
- Original text, notes, duplicate unit identities, enhancement bearers, regiments, provided points and unknown model counts remain intact. Reinforcement never guesses or doubles values.
- Added Wardens of the Wolf for Legions of Ulfenkarn, Front-line Leader for Fearless Exemplars, Have No Mercy for Thrall Warhost, and I’ve Seen Worse and Killed Better for Grudgebound War Throng.

## Conflicting entries

Nine distinct selection names remain explicitly held as references across 11 source table entries: Immortal Ego; Cosmopolitan Leader; Glamourweave; Flawless Commander; Gift of Apoplexy; Ichor of the Ur-Salamander; Fury of Vulcatrix; Blazing Impetus; Agonising Vomiting. Their linked versions differ on frequency, targets, resource requirements, casting values or enhanced effects. No version was chosen silently. They remain visible when selected, carry review notices, and are excluded from all quiz types. The foundational Keeper of the Old Ways unresolved named trigger remains held as well.

## Grouped guide layout

Within each timing section, identical unit names now share one dropdown. Each distinct ability appears once inside it with its own name, original study effect, rule-type colour, timing, source and applicable-copy controls. Passive/reference cards are grouped as well. A bearer-specific enhancement is shown only for the copy that has it; it is never spread across the other copies.

This is presentation grouping: the underlying saved list and card identities are unchanged. Review marks and unit-scoped ability uses still track each copy independently. Shared army-limited abilities have one use button. Recording a use keeps open unit dropdowns open. Clearing phase review marks does not clear recorded uses. Army/formation/core cards retain their separate identities, and abilities with different resolution windows remain in their proper sections.

## Validation and limits

The 23 GW-style fixtures are explicitly synthetic format tests, not captured user lists or verified legal/current-point armies. They cover import popup, selection editing, save/reload, roster, selected guide rules and all three practice types at 390px and 1440px. Existing user-supplied Seraphon coverage is retained; no real exports for the other factions were supplied for this audit.

Additional contracts check all 604 native inventories, factual resource metadata, explicit lore scope, conflicting-rule exclusion, faction-isolated caster roles, role choices, punctuation, duplicate instances, guide snapshots and quiz redaction. Grouping browser checks use two copies of Skink Starseer, three nested abilities, a shared army use and separate bearer uses, then verify reload and clearing marks. All browser checks use synthetic accounts/backend data and verify no horizontal overflow or page errors. Non-admin list, guide and quiz denial remains required.

Final checks: all 19 targeted test files passed, including the selection/source audit and grouping contracts. Syntax checks and the production build passed. The foundation import-to-guide browser suite and existing guide turn/persistence suite passed at both widths. The grouped-unit browser suite passed at both widths, including copy-specific passive enhancement labels. All 46 remaining-faction desktop/mobile workflows passed, covering 23 imports, edits, saves/reloads, selected guides and all three quiz types at each width. Both viewport runs confirmed ordinary-user denial for lists, guide and quiz, with no page errors or horizontal overflow. This draft remains unpublished; AoS stays admin only.
