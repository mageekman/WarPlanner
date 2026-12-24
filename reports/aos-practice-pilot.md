# AoS practice quiz — Seraphon and Stormcast Eternals

Status: approved for publication. Admin-only alongside the existing AoS tools. No database migration or production-data changes.

## Experience

- AoS homepage Practice Quiz tile and navigation now open a separate AoS quiz module. Custom Rules remains coming soon. The 40K quiz and its settings remain separate.
- Whole-faction or saved-list scope; 5, 10 or 20 questions; selectable unit matching, ability effects and timing types.
- Reuses the 40K practice layout and feedback patterns, with AoS gold interface colors, existing rule-type colors and AoS terms.
- Four distinct answer choices per question; mixed sets balance available selected types, without duplicate question IDs. Smaller banks produce shorter sets rather than invented questions.
- Answers lock after submission. Feedback reveals the rule/unit name, the reviewed effect, known timing/frequency and a source link. Results include per-type scores, missed-question review and retry missed questions.
- Next scrolls to the quiz top and focuses its heading. Scores remain in memory for this browser session; no quiz telemetry or account score storage was added.

## Data and coverage

Uses `aos-guide-core.js`, guide content version `aos4-guide-pilot-2026-12-23.1`, and the pilot unit-name index. No new rules imports or stat assumptions.

Current whole-faction banks:

| Faction | Unit matching | Effects | Timing | Total |
| --- | ---: | ---: | ---: | ---: |
| Seraphon | 15 | 25 | 25 | 65 |
| Stormcast Eternals | 6 | 15 | 15 | 36 |

Eight Seraphon and five Stormcast unit identities currently have quiz-ready entries. Coverage is intentionally partial. Knight-Arcanum's incomplete/combined guide entry and combined Bloodroar/Battle Damaged and Heralds/Dispersed Formation entries are not quizzed; neither is the Great Plan army-composition selection treated as an ability question.

Whole-faction questions include all mapped formations. Saved-list questions include only that list's covered units, standard army abilities and its exact mapped formation. Repeated copies of a unit count once. Unknown formations and unmapped units are identified. If a selected list disappears, Start is disabled; it does not silently switch to another roster or whole-faction content.

Unit matching requires at least four covered distinct units in the chosen scope. Effects/timing may remain available on a smaller list. No points, profiles, chosen-lores inference, enhancement rules, Spearhead, Armies of Renown or complete battletome coverage is claimed.

## Spoiler handling and ambiguity

Unit effect clues redact all pilot unit names, known singular/short aliases and formal ability names. Effect answer choices use the same redaction. Timing questions use edited effect-only excerpts to avoid revealing the tested phase, turn or reaction trigger. Their wording asks for listed timing, rather than suggesting exceptions such as Magical Intervention cannot exist.

Names are revealed only after answering, together with the original reviewed summary and reference. Source links are not rendered before answering. Identical effect signatures shared by multiple units are excluded from unit-matching questions; conflicting same-name effects/timings are skipped. Every question needs four unique choices.

This edits existing study wording and omits timing clues; it does not reconstruct omitted source prose or extend the rules. See CREDITS.md for provenance and rights scope.

## Boundaries

`aos-practice.js` is a pure quiz engine. `aos-practice-ui.js` is a separately gated UI with `data-aos-quiz-*` controls and its own setup form. Authentication supplies the verified admin flag; account changes clear all quiz state. Both setup and event handlers reject non-admin use. Existing game preference checks continue to force ordinary users to 40K.

The quiz only reads existing AoS list snapshots via the list module. It never writes, edits or deletes an army list. Existing owner-and-admin database policies are unchanged.

## Verification

- Engine tests cover both factions, valid four-choice construction, redaction/short aliases, timing excerpts, exact list/formation scoping, repeated units, insufficient choices, wrong-game rejection, session grading, answer locking, no skipping, mixed sets, missed retries and immutable guide/list data.
- Browser checks at 390px and 1440px verify the gold primary button and selected question-type borders, and cover all three types, deliberate wrong answers/results, missed retries, no pre-answer source/name explanations, list scope, unavailable-list safety, top-of-quiz scrolling, no horizontal overflow, no device-storage writes, account reset and non-admin denial.
- Application/auth/loader regression checks confirm AoS routes independently from 40K and clears on account changes.

## Later coverage

Expand reviewed unit abilities, then add explicit enhancement/lore support and other question types after their source/timing data is verified. A separate AoS core-rules quiz can build on the learning chapters later.
