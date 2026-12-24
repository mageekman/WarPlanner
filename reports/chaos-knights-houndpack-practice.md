# Chaos Knights: Houndpack Strategic Commander quiz report

Status: confirmed and approved for publication. After live-file verification, the authorized report action is to reply “Adjusted!” and mark the report resolved (stored status `approved`). No rules-catalog changes are required.

Report reference: `bfbdbc35-9637-40ec-b1a5-8c1ff2ff8bdb`, submitted from saved-list unit-matching practice for `rule:strategic-commander-chaos-knights`.

## Verified mechanics and cause

The current faction reference (https://wahapedia.ru/wh40k11ed/factions/chaos-knights/, checked 24 December 2026 UTC) confirms that Houndpack Lance selects three War Dog units at mustering to receive Character and Strategic Commander. This is conditional ownership; neither every War Dog nor every Character automatically has the ability. The ability itself generates CP only for an eligible Warlord at battle-round start, with the existing destroyed-Warlord exception unchanged.

The live catalog already has the native Strategic Commander rule and a separate Houndpack selection reminder with the correct conditional text. The quiz's native-ownership check did not regard potential conditional recipients as unsafe wrong choices for the base rule. It could therefore place a selected War Dog among incorrect answers alongside a Knight Ruinator.

## Correction

- In Chaos Knights Houndpack saved-list practice, War Dogs are possible Strategic Commander recipients and cannot be incorrect unit choices or have Strategic Commander offered as an incorrect ability effect.
- Confirmed native owners are still the only positive owners. The roster format does not reliably identify the three selections, so the code does not grant the rule to every War Dog or infer the selection from the Character keyword.
- Whole-faction/opponent practice also excludes those unknown conditional recipients from wrong choices. If fewer than three known incorrect unit alternatives remain, the question is omitted. Known native Knights can still be tested against sufficient definite non-War-Dog alternatives.
- Outside Houndpack, War Dogs remain valid non-owners of the base ability.
- Recognizes the detachment display name, normalized ID, combined selections and imported source IDs. Homebrew rules are not assigned this native-rule grant.
- Source records, CP rules, guide reminders, saved lists and selection data remain unchanged.

## Verification

`tests/practice-houndpack.test.cjs` uses synthetic catalog/roster data to reproduce the original wrong answers, verify both unit/effect distractor exclusion, avoid inventing positive owners, retain non-Houndpack behavior, handle imported/combined detachment identities and keep valid native-owner questions. Existing practice, scope, Legends and cache tests, syntax checks and build are also run. No personal information or source rules prose is bundled in the regression fixture.
