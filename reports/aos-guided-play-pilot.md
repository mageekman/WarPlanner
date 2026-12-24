# Age of Sigmar Guided Play — admin pilot

Admin-only Guided Play release for Seraphon and Stormcast Eternals. No database changes required.

## User-facing scope

- AoS home and navigation now enable Guided Play for admins. Saved rosters have an Open guide button.
- Select an existing saved Seraphon or Stormcast Eternals list. Deployment precedes round-one priority, then seven phases for each player's turn: start, hero, movement, shooting, charge, combat, end.
- Choose the first player separately each round. There is no automatic alternating-round assumption; priority and double turns remain player decisions.
- Core actions and commands distinguish own/enemy turns and trigger windows. Non-Fight combat abilities precede alternating fights. Round-end guidance appears after the second turn only.
- Standard battletome army/formation prompts cover Seraphon Great Plan/asterisms and the four listed formations, and Stormcast deployment, Their Finest Hour, Scions, Heavens-sent and five listed formations. Formation matching is exact, not inferred from notes.
- Selected unit prompts: Slann Starmaster, Kroxigor, Saurus Astrolith Bearer, Skinks, Saurus Oldblood on Carnosaur, Aggradon Lancers, Saurus Warriors, Realmshaper Engine, Liberators, Knight-Arcanum, Vindictors, Lord-Relictor, Annihilators and Prosecutors. All other units retain warscroll links and are explicitly identified as having unmapped unit timing. Even these units are not represented as fully reviewed warscrolls.
- Empty timing sections are omitted. Passive rules have one separate reference section. Group headings collapse; one core-help/source block appears at the bottom.
- Phase review marks are separate from ability uses. Selected once-per-battle and once-per-round uses have explicit manual record/undo controls with confirmation. Clearing reviews does not clear ability uses. Other unit-specific limits (e.g. Their Finest Hour) remain manual, with battle notes available.
- Progress, reviewed marks, manual use records and battle notes survive reloads in `lyr.aos.guide.<accountId>` on this device, with a separate session for each list. Progress does not sync across devices.
- A session snapshots its starting roster. Later list edits trigger an explicit notice and require reset to adopt the new roster. A deleted/unavailable list cannot continue as a hidden active roster.
- Reset clears this list's guide session only. The saved list and 40K lists/progress are unchanged. Account deletion clears AoS progress alongside its other local data.

## Content baseline and limits

Fourth-edition community reference snapshot compared on 23 December 2026. The reference includes 2026–27 advanced rules. Older imported battlepack names are displayed as saved selections, not treated as certification that these rules fit that battlepack.

Sources: https://wahapedia.ru/aos4/the-rules/the-core-rules/, https://wahapedia.ru/aos4/factions/seraphon/, https://wahapedia.ru/aos4/factions/stormcast-eternals/, and the fourteen individual unit pages linked from the prompts. Official download landing page was also checked and is linked in the product. This work does not claim a full official-PDF audit or rights clearance. See CREDITS.md.

The guide uses original short study prompts, not source prose or images. Raw reference pages are not added to the repository. No combat profiles or points catalog was imported.

Not covered: Spearhead, Armies of Renown, complete warscroll abilities, enhancement/artefact timing, chosen lores, manifestations, battlepack-specific scoring/tactics, automated keyword eligibility, CP accounting, targets, stage/asterism completion, wounds/reserves, printing or public access. Free-text selections are visible as references and never parsed into confident effects. Conditional prompts explicitly require player checks.

## Architecture and access

`aos-guide-core.js` contains the pure AoS sequence, cards, filters, snapshot and progress helpers. `aos-guide.js` handles setup, rendering and account-local persistence. Lists expose read-only snapshots and their existing lazy loader; guide navigation does not write to the roster tables.

Both setup and controls require the verified admin flag supplied after authentication. The existing admin-only game switch and AoS list RLS remain in force. An ordinary user forcing a game preference still gets the normal 40K application. No new service credentials or database functions are introduced.

## Verification

- Core tests cover both turns/priority, opponent reactions, exact faction/formation filters, duplicate unit identities, reference-only gaps, limit scopes, immutable snapshots and invalid storage.
- Application regression checks cover the AoS route, no 40K guide rendering on that route, unchanged 40K army state, and account reset.
- Synthetic browser checks at 390px and 1440px cover both factions, review/use separation, reload recovery, per-list/account isolation, manual use limits, notes, updated/deleted rosters, reset, non-admin denial, no horizontal overflow and no JavaScript errors. No production accounts or lists are used.
- Existing AoS list-management browser workflow and relevant auth, loader, list/import and cloud storage regressions are checked alongside syntax/build/diff checks.

## Next content pass

Expand unit coverage from real pilot rosters, verify lores and enhancements separately, and review the content against current official publications before opening public access. Add tracked asterism/stage and unit-specific once-per-battle selections only after those controls have explicit eligibility and timing tests.


## Presentation follow-up

AoS now shares the 40K guide’s framed viewport, compact turn controls, phase-tab styling, collapsible two-column reminder tiles (one column on phones), right-side review checkboxes, Any time reference section, core-help area and fixed phase-navigation footer. Colors are scoped to the AoS gold palette; phases, command names and mechanics remain AoS-specific. Session actions moved into a scrollable settings menu. Phase and turn buttons update only the AoS session and preserve review/usage scopes and navigation history; priority is still required before entering a round’s turn phases. The AoS frame deliberately does not use the 40K gesture-handler selector.


Rule-type color follow-up: reuses the existing 40K CSS tokens. Army and formation abilities use purple (Army/Detachment); unit abilities, spells and prayers use mint (Ability); core rules, references and universal commands use blue (Core/Core Stratagem); army commands use amber (Stratagem). Enhancement types map to pink when present; no new enhancement rules are inferred or added. AoS rule labels stay unchanged. Borders, badges, expand indicators and review checkboxes follow the rule category while navigation stays gold. A compact legend appears inside core help.


## Learn to Play admin-only release

- Added a Quick guide / Learn to play picker at setup and in guide settings. Existing saved sessions without a mode restore as Quick guide; no content-version reset is required.
- Learning mode adds an original teaching panel for all nine sequence pages (deployment, round start and seven turn phases): introduction, perspective, numbered actions, worked example, quick question with a separately revealed answer, key terms and core-reference section labels.
- Own/opponent-turn teaching differs. Enemy movement instructions explicitly distinguish Redeploy from a reaction to each enemy move; combat teaches alternating fights and does not import 40K charge/Fights First assumptions.
- The current phase, round, player order, roster snapshot, review marks, notes and ability-use records survive mode switching. Existing scoped progress is shared between modes, not erased or duplicated.
- Core-only learning uses a separate local virtual session, with an explicitly empty core-learning roster. It generates only core reminders, never faction or unit rules, is unavailable in Quick guide, and is never saved to either game's army-list tables. A loading/retry page also offers core-only learning when list storage is unavailable.
- The admin gate remains unchanged. Learning chapters load with the existing guide scripts, with no new network requests, database schema, profile imports or external analytics.
- Tests cover complete chapter data, both player perspectives, core-only validation, legacy sessions, progress preservation, and desktop/mobile learning flows for both factions, including mode changes, answer reveals, reload and ordinary-user denial. Existing application/auth/import regressions remain part of verification.


## Core-task presentation follow-up (admin-only release)

Core cards now focus on concrete reminders: battle setup, first-player/priority decisions, gaining CP, expiring effects, conditional battle-tactic decisions, unbinding, scoring and discarding unspent CP. Generic cards explaining how to move, shoot, charge, cast or alternate fights were removed from the reminder deck; the Learn to Play chapters retain that teaching. Core commands use their actual AoS names (Rally, Redeploy, Counter-charge, etc.). The battle-tactic reminder is conditional on the chosen battlepack and does not import 40K Secondary Mission drawing or invent a universal AoS tactic-selection timing. Army/unit effects and progress keys for retained cards remain unchanged.


Army-card naming follow-up (admin-only release): army abilities, army commands and battle-formation cards now use their actual rule names as the title, including Coils of Sotek, Heed the Stars, Scions of the Storm, Heavens-sent and Agile Skirmishers. Effects, filters, costs, conditions, usage keys and color categories are unchanged. Core-task reminders remain action-based, and unit cards retain unit-name titles.
