# AoS import coverage follow-up

25 December 2026. **Unpublished admin-only draft.** No production accounts, lists, database policies or game-access settings were changed.

## Added coverage

- **Stormcast Eternals:** Lord-Vigilant on Gryph-Stalker now has a distinct catalog identity, Ruination Chamber reaction and Deliver Judgement reminder. It does not borrow the Morrgryph warscroll.
- **Maggotkin of Nurgle:** explicitly labelled Aqshy Putrid Blightkings now have their own identity, Putrescent Piety deployment choice and Disgustingly Devoted hero-phase reminder. The optional Priest grant is once per army and is not assumed permanently or applied to every copy. Players still verify temporary caster eligibility.
- **Thengin’s Grudgesettlers:** all four imported members receive their native study reminders only when linked to that named Regiment of Renown. Rune of Stoicism is shown under the regiment’s Runewright; Grudgesettlers explains the opening marks and their removal. The official eight permitted host factions have scoped foreign-member references. These are not added to native unit searches or whole-faction quiz answers. Removing or changing the group removes its reminders and requires reviewing the member’s catalog link. Group prices still count once.
- **Universal manifestations:** Primal Energy, Aetherwrought Machineries and Krondspine Incarnate now have eighteen selected-lore reminders in total: seven summoning spells and eleven own-warscroll abilities. Spell values, setup exceptions, movement constraints, fury conditions, durations and self-damage restrictions are retained in original concise study notes. Own abilities explicitly require the summoned manifestation on the battlefield; they are not removed merely because the list has no surviving indexed caster. Summoning still requires an eligible native caster. No points, models in play, casting success or faction eligibility are inferred.
- **Source links:** official rules use page-specific PDF links. Native Stormcast and regiment-member summaries use the linked community warscrolls. The source inventory records seven official publication hashes and five community warscroll hashes; the Khazalite supplement and broader regiment compilation were consulted for context, not presented as proof of every native ability. No downloaded PDFs, raw extracted rules, copied profiles, private export text or user identifiers are included in the repository.

## Compatibility result

The supplied **Scourge of Aqshy: Auric Runeson on Magmadroth** is now separately recognized, with four sourced reference summaries. The current official Aqshy PDF identifies it as **Khazalite Holds / Grimmdron**. A legacy Fyreslayers roster does not establish compatibility with that current rules context. Its native rules remain clearly flagged and excluded from active phase reminders and quizzes; the standard Runeson is never substituted. Existing equipped enhancements and supplied points are preserved. This is an actual remaining compatibility question, not missing import parsing.

The new reminders do not resolve earlier held choices such as Keeper of the Old Ways or the unverified standard Flawless Commander. Bare, ambiguous Vulkyn Gifts and Benedictions of Sickness selections still require their explicit published-version choice. The Fyreslayers sample still has too few covered distinct unit names for four-choice unit-matching questions; effect/timing questions work.

## Guardrails

Allied models retain their own native faction references, do not acquire host enhancements or host spell eligibility, and are not treated as native faction units in whole-faction quizzes. No alliance legality or composition validation is claimed. Recorded grudge marks, conditional Priest status, summoned presence and resources are manual checks rather than inferred state. Unsupported foreign names or arbitrary similarly named groups remain unmapped. Existing saved names are supported without rewriting user lists; reimporting adopts new catalog IDs.

## Validation

- Ten new regression contracts cover identities, official provenance, compatibility holds, named group membership, host-faction isolation, selected-lores, caster loss, saved aliases and spoiler masking.
- All 22 targeted AoS/application test files passed.
- All six available GW source samples passed desktop/mobile import → edit → synthetic save/reload → guide → quiz checks at 390px and 1440px. Points remained unchanged; Stormcast, Cities and Nurgle native-coverage gaps are cleared. Five legacy Aqshy Runeson entries remain honestly flagged.
- Fourteen focused desktop/mobile guide/quiz workflows cover the new Stormcast and Nurgle units, regiment spell, all three manifestation lores and the held legacy variant. Ordinary-user guide, quiz and game-switch denial are included. These tests use synthetic accounts and storage, not real database writes.
- Syntax checks, production build and whitespace checks pass. Built assets match source files. A mobile visual review caught and corrected an absent spell-cost label; spell casting values are not shown as CP costs.

AoS remains admin only. This draft has not been published.

Publication note: this audit was prepared during the admin-only pilot and is included in the subsequently approved opt-in beta release. See `aos-beta-opt-in.md` for access controls.
