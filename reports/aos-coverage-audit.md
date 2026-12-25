# AoS beta coverage audit — v1.1.0

Checked 2026-12-25. Audit only: no app rules, saved lists, permissions or production data changed.

## What the audit found

- 665/666 indexed faction-unit identities have active guide rules. The remaining identity is the held legacy Aqshy Fyreslayers Runeson.
- All 143 selectable formations have a guide mapping. All 1464 native ability names in the retained 663-unit inventory are present. This verifies mapping against that inventory, not the correctness of every effect.
- **At least 161 faction/name entries listed in official standard profile tables are absent from the catalog.** This count includes published Scourge variants, special unit sizes, and cross-faction profiles needing eligibility review; it is not a count of newly legal units.
- 93 official-profile-listed formation, enhancement, special upgrade or terrain names have no matching explicit catalog choice. Positive name gaps require effect/version review before implementation.
- 18 factions have partial faction manifestation lores: 53 summoning entries without the manifestations’ full warscroll ability coverage.
- 6 selection rows remain held or require a source-version choice. These safeguards are not automatically bugs.
- All 25 whole-faction quiz banks produce all three question types with four distinct answers. 6102 questions generated in this audit. Saved lists may have too few distinct choices for every type.

## Faction checklist

“Missing catalog” below means a retained source-reference name positively found in the official standard profile table and not recognised by the current index. The official document is not a complete warscroll/eligibility check. “Other references” include unresolved names, possible variants and keyword references, not confirmed missing units. Shared gaps below apply to every faction.

| Faction | Guide units / indexed | Mapped formations | Missing catalog, minimum | Missing official options | Partial manifestation lore | Held choices |
|---|---:|---:|---:|---:|---|---:|
| Seraphon | 27/27 | 4/4 | 10 | 7 | None flagged | 1 |
| Stormcast Eternals | 33/33 | 5/5 | 30 | 4 | Manifestations of the Storm | 0 |
| Slaves to Darkness | 32/32 | 6/6 | 18 | 8 | Manifestations of Malevolence | 0 |
| Soulblight Gravelords | 26/26 | 7/7 | 9 | 3 | Manifestations of the Grave | 0 |
| Gloomspite Gitz | 37/37 | 6/6 | 4 | 4 | Dank Manifestations | 0 |
| Cities of Sigmar | 30/30 | 8/8 | 42 | 6 | None flagged | 1 |
| Sylvaneth | 22/22 | 6/6 | 3 | 3 | Manifestations of the Deepwood | 0 |
| Lumineth Realm-lords | 25/25 | 4/4 | 3 | 3 | Manifestations of Hysh | 1 |
| Skaven | 39/39 | 7/7 | 6 | 3 | Manifestations of Doom | 0 |
| Nighthaunt | 29/29 | 6/6 | 2 | 3 | Infernal Sorceries | 0 |
| Ironjawz | 18/18 | 6/6 | 2 | 3 | Manifestations of Gorkamorka | 0 |
| Kruleboyz | 18/18 | 6/6 | 2 | 3 | Manifestations of Gorkamorka | 0 |
| Ossiarch Bonereapers | 25/25 | 6/6 | 3 | 3 | Horrors of the Necropolis | 0 |
| Flesh-eater Courts | 24/24 | 6/6 | 5 | 3 | Manifested Insanity | 0 |
| Blades of Khorne | 34/34 | 6/6 | 4 | 3 | Judgements of Khorne | 0 |
| Daughters of Khaine | 22/22 | 6/6 | 2 | 3 | Manifestations of Khaine | 0 |
| Idoneth Deepkin | 19/19 | 6/6 | 2 | 3 | Lore of the Abyss | 0 |
| Kharadron Overlords | 20/20 | 4/4 | 2 | 3 | None flagged | 0 |
| Fyreslayers | 20/21 | 4/4 | 0 | 0 | Magmic Invocations | 2 |
| Disciples of Tzeentch | 34/34 | 6/6 | 2 | 4 | Manifestations of Tzeentch | 0 |
| Hedonites of Slaanesh | 32/32 | 6/6 | 2 | 3 | Manifestations of Depravity | 0 |
| Maggotkin of Nurgle | 36/36 | 4/4 | 2 | 3 | None flagged | 1 |
| Ogor Mawtribes | 36/36 | 6/6 | 2 | 3 | None flagged | 0 |
| Sons of Behemat | 11/11 | 6/6 | 2 | 9 | None flagged | 0 |
| Helsmiths of Hashut | 16/16 | 6/6 | 2 | 3 | None flagged | 0 |

## Shared work

- [ ] Add the missing universal manifestation lores: [Forbidden Power](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=58), [Morbid Conjuration](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=58), [Twilit Sorceries](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=58). Current choices are Primal Energy, Aetherwrought Machineries, Krondspine Incarnate.
- [ ] Expand Regiments of Renown beyond Thengin’s Grudgesettlers, with each regiment’s actual host restrictions and rules.
- [ ] Review Khazalite Holds as a separate current faction/army context; the official October profiles must not be silently applied to legacy Fyreslayers lists.
- [ ] Verify official profile points, legal sizes, reinforcement and regiment restrictions separately. The current name index does not establish these.
- [ ] Broaden real GW-app import acceptance tests. Existing synthetic all-faction checks do not replace real exports for each faction.
- [ ] Decide the intended AoS Legends scope, then classify and implement the candidates listed below. A Legends name alone does not make it an eligible standard-play unit.

## Seraphon

27/27 indexed units have active native guide cards. Whole-faction quiz: 50 unit-matching, 97 effect and 97 timing questions.

- [ ] Review and add the following official-profile-listed catalog names, preserving variant and host eligibility:
  - [Blessed Tetaxi, Prophet of Tepok](https://assets.warhammer-community.com/eng_aos_faction_paks_battle_profiles_seraphon-vhb31ilgun-gt5bzk4p9m.pdf#page=1)
  - [Ripperdactyl Chief](https://assets.warhammer-community.com/eng_aos_faction_paks_battle_profiles_seraphon-vhb31ilgun-gt5bzk4p9m.pdf#page=1)
  - [Terradon Chief](https://assets.warhammer-community.com/eng_aos_faction_paks_battle_profiles_seraphon-vhb31ilgun-gt5bzk4p9m.pdf#page=1)
  - [Scourge of Aqshy Saurus Scar-Veteran on Aggradon](https://assets.warhammer-community.com/eng_aos_faction_paks_battle_profiles_seraphon-vhb31ilgun-gt5bzk4p9m.pdf#page=1) — Scourge variant
  - [Saurus Scar-Veteran](https://assets.warhammer-community.com/eng_aos_faction_paks_battle_profiles_seraphon-vhb31ilgun-gt5bzk4p9m.pdf#page=1)
  - [Sunblood Pack](https://assets.warhammer-community.com/eng_aos_faction_paks_battle_profiles_seraphon-vhb31ilgun-gt5bzk4p9m.pdf#page=1)
  - [Scourge of Aqshy Slann Starmaster](https://assets.warhammer-community.com/eng_aos_faction_paks_battle_profiles_seraphon-vhb31ilgun-gt5bzk4p9m.pdf#page=1) — Scourge variant
  - [Stegadon Chief](https://assets.warhammer-community.com/eng_aos_faction_paks_battle_profiles_seraphon-vhb31ilgun-gt5bzk4p9m.pdf#page=1)
  - [Ripperdactyl Riders (2 models)](https://assets.warhammer-community.com/eng_aos_faction_paks_battle_profiles_seraphon-vhb31ilgun-gt5bzk4p9m.pdf#page=2) — specific unit-size entry
  - [Terradon Riders (2 models)](https://assets.warhammer-community.com/eng_aos_faction_paks_battle_profiles_seraphon-vhb31ilgun-gt5bzk4p9m.pdf#page=2) — specific unit-size entry
- [ ] Review these official-profile-listed army options and add the correct selectors/rules (or documented aliases):
  - **Battle Formation**: [Shadowstrike Starhost](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=19) — Battletome: Seraphon
  - **Battle Formation**: [Thunderquake Starhost](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=19) — Battletome: Seraphon
  - **Heroic Trait**: [Reptilian Cunning](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=19) — Battletome: Seraphon
  - **Heroic Trait**: [Beastmaster](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=19) — Battletome: Seraphon
  - **Monstrous Trait**: [Titanic Slam](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=19) — Scourge of Aqshy
  - **Monstrous Trait**: [Chameleonic Camouflage](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=19) — Scourge of Aqshy
  - **Monstrous Trait**: [Armour Cruncher](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=19) — Scourge of Aqshy
- [ ] Resolve **Keeper of the Old Ways**: Official effect verified; named-trigger compatibility with the mapped battletome remains unresolved. ([evidence](https://assets.warhammer-community.com/eng_jul25_aos_scourge_of_ghyran_seraphon-znols9ag0w-0uc2pse3au.pdf#page=1))
- [ ] Classify the remaining 3 source references (not confirmed missing standard units): [Scourge of Ghyran Saurus Oldblood on Carnosaur](https://wahapedia.ru/aos4/factions/seraphon/Scourge-of-Ghyran-Saurus-Oldblood-on-Carnosaur); [The Jaws of Itzl](https://wahapedia.ru/aos4/factions/seraphon/The-Jaws-of-Itzl); [The Starblood Stalkers](https://wahapedia.ru/aos4/factions/seraphon/The-Starblood-Stalkers).

## Stormcast Eternals

33/33 indexed units have active native guide cards. Whole-faction quiz: 50 unit-matching, 110 effect and 110 timing questions.

- [ ] Review and add the following official-profile-listed catalog names, preserving variant and host eligibility:
  - [Knight-Judicator with Gryph Hounds](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=20)
  - [Stormcoven](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=22)
  - [Lord-Aquilor](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=21)
  - [Lord-Celestant on Dracoth](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=21)
  - [Vandus Hammerhand](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=21)
  - [Dracothian Guard Concussors](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=22)
  - [Dracothian Guard Concussors (1 model)](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=22) — specific unit-size entry
  - [Dracothian Guard Desolators](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=22)
  - [Dracothian Guard Desolators (1 model)](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=22) — specific unit-size entry
  - [Dracothian Guard Fulminators](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=22)
  - [Dracothian Guard Fulminators (1 model)](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=22) — specific unit-size entry
  - [Dracothian Guard Tempestors](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=22)
  - [Dracothian Guard Tempestors (1 model)](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=22) — specific unit-size entry
  - [Stormstrike Palladors](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=22)
  - [Vanguard-Palladors with Shock Handaxes](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=22)
  - [Vanguard-Palladors with Starstrike Javelins](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=22)
  - [Scourge of Aqshy Stormstrike Palladors](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=22) — Scourge variant
  - [Tornus the Redeemed](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=21)
  - [Lord-Vigilant on Morrgryph](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=21)
  - [Scourge of Aqshy Iridan the Witness](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=21) — Scourge variant
  - [Neave Blacktalon](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=21)
  - [Aetherwings](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=22)
  - [Gardus Steel Soul](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=20)
  - [Stormstrike Chariot](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=22)
  - [Neave’s Companions](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=22)
  - [Stormdrake Guard (1 model)](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=22) — specific unit-size entry
  - [Drakesworn Templar](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=20)
  - [Lord-Celestant on Stardrake](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=21)
  - [Lorai, Child of the Abyss](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=20)
  - [Gryph-hounds](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=20)
- [ ] Review these official-profile-listed army options and add the correct selectors/rules (or documented aliases):
  - **Scar of War**: [Uncaged Lightning](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=23) — Scourge of Aqshy
  - **Scar of War**: [Veterans of Amberstone Watch](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=23) — Scourge of Aqshy
  - **Scar of War**: [Pyrotechnic Souls](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=23) — Scourge of Aqshy
  - **Faction Terrain**: [Stormreach Portal](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=23) — Battletome: Stormcast Eternals
- [ ] Complete **Manifestations of the Storm**: Dais Arcanum; Celestian Vortex; Everblaze Comet. Summoning is mapped; their separate warscroll abilities are not fully mapped.
- Quiz note: Prosecutors have guide/quiz rules but no unit-matching question in this bank. Shared or ambiguous effects are intentionally excluded from that question type; do not force a giveaway or multiple correct answers.
- [ ] Classify/add the 30 positively matched Legends references if Legends is in scope: [Knight-Heraldor](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Knight-Incantor](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Knight-Venator](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Knight-Zephyros](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Lord-Arcanum](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Lord-Castellant](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Lord-Exorcist](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Lord-Ordinator](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Castigators](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Decimators](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Evocators](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Judicators with Boltstorm Crossbows](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Judicators with Skybolt Bows](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Protectors](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Retributors](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Sequitors](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Astreia Solbright](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Lord-Arcanum on Celestial Dracoline](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Lord-Arcanum on Gryph-charger](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Evocators on Celestial Dracolines](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [The Emberwatch](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [The Farstriders](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Gavriel Sureheart](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Domitan’s Stormcoven](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Steelheart’s Champions](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Xandire’s Truthseekers](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Stormsire’s Cursebreakers](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Celestar Ballista](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Aventis Firestrike, Magister of Hammerhal](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66); [Lord-Arcanum on Tauralon](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=66).
- [ ] Classify the remaining 7 source references (not confirmed missing standard units): [Dais Arcanum](https://wahapedia.ru/aos4/factions/stormcast-eternals/Dais-Arcanum); [Celestian Vortex](https://wahapedia.ru/aos4/factions/stormcast-eternals/Celestian-Vortex); [Everblaze Comet](https://wahapedia.ru/aos4/factions/stormcast-eternals/Everblaze-Comet); [Hamilcar Bear-Eater](https://wahapedia.ru/aos4/factions/stormcast-eternals/Hamilcar-Bear-Eater); [Scourge of Ghyran Iridan the Witness](https://wahapedia.ru/aos4/factions/stormcast-eternals/Scourge-of-Ghyran-Iridan-the-Witness); [Stormcast Eternals Hero](https://wahapedia.ru/aos4/factions/stormcast-eternals/Stormcast-Eternals-Hero); [Stormreach Portal](https://wahapedia.ru/aos4/factions/stormcast-eternals/Stormreach-Portal).
- Earlier inventory items already handled: Lord-Vigilant on Gryph-Stalker.

## Slaves to Darkness

32/32 indexed units have active native guide cards. Whole-faction quiz: 54 unit-matching, 106 effect and 106 timing questions.

- [ ] Review and add the following official-profile-listed catalog names, preserving variant and host eligibility:
  - [Beasts of Nurgle](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=39)
  - [Bloodcrushers](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=39)
  - [Bloodletters](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=39)
  - [Centaurion Marshal](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=38)
  - [Chaos Spawn](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=39)
  - [Darkoath Savagers](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=39)
  - [Fiends](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=39)
  - [Flamers of Tzeentch](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=39)
  - [Gaunt Summoner on Disc of Tzeentch](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=38)
  - [Gunnar Brand](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=38)
  - [Hellflayer](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=39)
  - [Plaguebearers](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=39)
  - [Raptoryx](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=39)
  - [Scourge of Aqshy Chaos Lord on Karkadrak](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=38) — Scourge variant
  - [Scourge of Aqshy Chaos Warriors](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=39) — Scourge variant
  - [Screamers of Tzeentch](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=39)
  - [Singri Brand](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=38)
  - [The Oathsworn Kin](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=39)
- [ ] Review these official-profile-listed army options and add the correct selectors/rules (or documented aliases):
  - **Brand of the Dark Gods**: [Brand of Unbreakable Bonds](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=40) — Scourge of Aqshy
  - **Brand of the Dark Gods**: [Brand of Apoplexy](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=40) — Scourge of Aqshy
  - **Brand of the Dark Gods**: [Brand of the Unaligned](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=40) — Scourge of Aqshy
  - **Ensorcelled Banner**: [The Dread Banner](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=40) — Battletome: Slaves to Darkness
  - **Ensorcelled Banner**: [The Banner of Rage](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=40) — Battletome: Slaves to Darkness
  - **Ensorcelled Banner**: [The Blasted Standard](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=40) — Battletome: Slaves to Darkness
  - **Ensorcelled Banner**: [The Eroding Icon](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=40) — Battletome: Slaves to Darkness
  - **Ensorcelled Banner**: [The Banner of Screaming Flesh](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=40) — Battletome: Slaves to Darkness
- [ ] Complete **Manifestations of Malevolence**: Darkfire Daemonrift; Eightfold Doom-sigil; Realmscourge Rupture. Summoning is mapped; their separate warscroll abilities are not fully mapped.
- Quiz note: Chaos Chosen; Varanguard have guide/quiz rules but no unit-matching question in this bank. Shared or ambiguous effects are intentionally excluded from that question type; do not force a giveaway or multiple correct answers.
- [ ] Classify/add the 17 positively matched Legends references if Legends is in scope: [Chaos Lord on Manticore](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=70); [Chaos Sorcerer Lord on Manticore](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=70); [Chaos Warshrine](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=70); [Corvus Cabal](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=70); [Cypher Lords](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=70); [Godsworn Hunt](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=70); [Horns of Hashut](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=70); [Iron Golem](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=70); [Khagra’s Ravagers](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=70); [Scions of the Flame](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=70); [Soul Grinder](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=70); [Spire Tyrants](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=70); [Splintered Fang](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=70); [Tarantulos Brood](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=70); [The Gnarlspirit Pack](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=70); [The Unmade](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=70); [Untamed Beasts](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=70).
- [ ] Classify the remaining 8 source references (not confirmed missing standard units): [Athol Khul](https://wahapedia.ru/aos4/factions/slaves-to-darkness/Athol-Khul); [Darkfire Daemonrift](https://wahapedia.ru/aos4/factions/slaves-to-darkness/Darkfire-Daemonrift); [Eightfold Doom-Sigil](https://wahapedia.ru/aos4/factions/slaves-to-darkness/Eightfold-Doom-Sigil); [Godmarked Ascendant](https://wahapedia.ru/aos4/factions/slaves-to-darkness/Godmarked-Ascendant); [Realmscourge Rupture](https://wahapedia.ru/aos4/factions/slaves-to-darkness/Realmscourge-Rupture); [Scourge of Ghyran Abraxia, Spear of the Everchosen](https://wahapedia.ru/aos4/factions/slaves-to-darkness/Scourge-of-Ghyran-Abraxia-Spear-of-the-Everchosen); [Slaves to Darkness Hero](https://wahapedia.ru/aos4/factions/slaves-to-darkness/Slaves-to-Darkness-Hero); [Curse-Steel Battery](https://wahapedia.ru/aos4/factions/slaves-to-darkness/The-Curse-Steel-Battery).

## Soulblight Gravelords

26/26 indexed units have active native guide cards. Whole-faction quiz: 55 unit-matching, 105 effect and 105 timing questions.

- [ ] Review and add the following official-profile-listed catalog names, preserving variant and host eligibility:
  - [Belladamma Volga, First of the Vyrkos](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=47)
  - [Blades of the Hollow King](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=47)
  - [Ivya Volga, The Outcast](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=47)
  - [Kritza, the Rat Prince](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=47)
  - [Lady Annika, the Thirsting Blade](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=47)
  - [Radukar the Beast](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=47)
  - [Radukar the Wolf](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=47)
  - [Scourge of Aqshy Revenant Draconith](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=48) — Scourge variant
  - [Scourge of Aqshy Vengorian Lord](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=47) — Scourge variant
- [ ] Review these official-profile-listed army options and add the correct selectors/rules (or documented aliases):
  - **Origin of Terrifying Folk Tales**: [The Empty Graveyard](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=48) — Scourge of Aqshy
  - **Origin of Terrifying Folk Tales**: [The Never-Dead](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=48) — Scourge of Aqshy
  - **Origin of Terrifying Folk Tales**: [The Incarnadine Killers](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=48) — Scourge of Aqshy
- [ ] Complete **Manifestations of the Grave**: Hand of Nagash; Sanguine Swarm; Unholy Reliquary. Summoning is mapped; their separate warscroll abilities are not fully mapped.
- [ ] Classify the remaining 21 source references (not confirmed missing standard units): [Bloodseeker Palanquin](https://wahapedia.ru/aos4/factions/soulblight-gravelords/Bloodseeker-Palanquin); [Cado Ezechiar, The Hollow King](https://wahapedia.ru/aos4/factions/soulblight-gravelords/Cado-Ezechiar-The-Hollow-King); [Gorslav the Gravekeeper](https://wahapedia.ru/aos4/factions/soulblight-gravelords/Gorslav-the-Gravekeeper); [Hand of Nagash](https://wahapedia.ru/aos4/factions/soulblight-gravelords/Hand-of-Nagash); [Kosargi Nightguard](https://wahapedia.ru/aos4/factions/soulblight-gravelords/Kosargi-Nightguard); [Sanguine Swarm](https://wahapedia.ru/aos4/factions/soulblight-gravelords/Sanguine-Swarm); [Scourge of Ghyran Corpse Cart](https://wahapedia.ru/aos4/factions/soulblight-gravelords/Scourge-of-Ghyran-Corpse-Cart); [Scourge of Ghyran Sekhar, Fang of Nulahmia](https://wahapedia.ru/aos4/factions/soulblight-gravelords/Scourge-of-Ghyran-Sekhar-Fang-of-Nulahmia); [Terrorgheist](https://wahapedia.ru/aos4/factions/soulblight-gravelords/Terrorgheist); [The Crimson Court](https://wahapedia.ru/aos4/factions/soulblight-gravelords/The-Crimson-Court); [The Exiled Dead](https://wahapedia.ru/aos4/factions/soulblight-gravelords/The-Exiled-Dead); [The Sepulchral Guard](https://wahapedia.ru/aos4/factions/soulblight-gravelords/The-Sepulchral-Guard); [The Sons of Velmorn](https://wahapedia.ru/aos4/factions/soulblight-gravelords/The-Sons-of-Velmorn); [Torgillius the Chamberlain](https://wahapedia.ru/aos4/factions/soulblight-gravelords/Torgillius-the-Chamberlain); [Unholy Reliquary](https://wahapedia.ru/aos4/factions/soulblight-gravelords/Unholy-Reliquary); [Vampire Lord on Zombie Dragon](https://wahapedia.ru/aos4/factions/soulblight-gravelords/Vampire-Lord-on-Zombie-Dragon); [Vargskyr](https://wahapedia.ru/aos4/factions/soulblight-gravelords/Vargskyr); [Vyrkos Blood-born](https://wahapedia.ru/aos4/factions/soulblight-gravelords/Vyrkos-Blood-born); [Watch Captain Halgrim](https://wahapedia.ru/aos4/factions/soulblight-gravelords/Watch-Captain-Halgrim); [Wight King on Skeleton Steed](https://wahapedia.ru/aos4/factions/soulblight-gravelords/Wight-King-on-Skeleton-Steed); [Zondara’s Gravebreakers](https://wahapedia.ru/aos4/factions/soulblight-gravelords/Zondara-s-Gravebreakers).

## Gloomspite Gitz

37/37 indexed units have active native guide cards. Whole-faction quiz: 58 unit-matching, 109 effect and 109 timing questions.

- [ ] Review and add the following official-profile-listed catalog names, preserving variant and host eligibility:
  - [Kragnos, the End of Empires](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=49)
  - [Loonboss on Mangler Squigs](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=49)
  - [Scourge of Aqshy Fellwater Troggoths](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=50) — Scourge variant
  - [Scourge of Aqshy Sunsteala Wheelas](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=50) — Scourge variant
- [ ] Review these official-profile-listed army options and add the correct selectors/rules (or documented aliases):
  - **Special Knick-Knack**: [Fizzcap](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=50) — Scourge of Aqshy
  - **Special Knick-Knack**: [Spoofshrooms](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=50) — Scourge of Aqshy
  - **Special Knick-Knack**: [Glitzy Bitz Rolla](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=50) — Scourge of Aqshy
  - **Faction Terrain**: [Loonshrine](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=50) — Battletome: Gloomspite Gitz
- [ ] Complete **Dank Manifestations**: Mork’s Mighty Mushroom; Scuttletide; Scrapskuttle’s Arachnacauldron; Malevolent Moon. Summoning is mapped; their separate warscroll abilities are not fully mapped.
- Quiz note: Moonclan Stabbas; Moonclan Shootas; Rockgut Troggoths; Spider Riders have guide/quiz rules but no unit-matching question in this bank. Shared or ambiguous effects are intentionally excluded from that question type; do not force a giveaway or multiple correct answers.
- [ ] Classify/add the 9 positively matched Legends references if Legends is in scope: [Aleguzzler Gargant](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=74); [Borgit’s Beastgrabbaz](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=74); [Grinkrak’s Looncourt](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=74); [Loonboss with Giant Cave Squig](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=74); [Madcap Shaman](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=74); [Mollog](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=74); [Rippa’s Snarlfangs](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=74); [Scuttleboss on Gigantic Spider](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=74); [Zarbag’s Gitz](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=74).
- [ ] Classify the remaining 8 source references (not confirmed missing standard units): [Grot Hero](https://wahapedia.ru/aos4/factions/gloomspite-gitz/Grot-Hero); [Malevolent Moon](https://wahapedia.ru/aos4/factions/gloomspite-gitz/Malevolent-Moon); [Mork’s Mighty Mushroom](https://wahapedia.ru/aos4/factions/gloomspite-gitz/Mork-s-Mighty-Mushroom); [Scourge of Ghyran Loonsmasha Fanatics](https://wahapedia.ru/aos4/factions/gloomspite-gitz/Scourge-of-Ghyran-Loonsmasha-Fanatics); [Scourge of Ghyran Sporesplatta Fanatics](https://wahapedia.ru/aos4/factions/gloomspite-gitz/Scourge-of-Ghyran-Sporesplatta-Fanatics); [Scrapskuttle’s Arachnacauldron](https://wahapedia.ru/aos4/factions/gloomspite-gitz/Scrapskuttle-s-Arachnacauldron); [Scuttletide](https://wahapedia.ru/aos4/factions/gloomspite-gitz/Scuttletide); [Troggoth Hero](https://wahapedia.ru/aos4/factions/gloomspite-gitz/Troggoth-Hero).

## Cities of Sigmar

30/30 indexed units have active native guide cards. Whole-faction quiz: 50 unit-matching, 104 effect and 104 timing questions.

- [ ] Review and add the following official-profile-listed catalog names, preserving variant and host eligibility:
  - [Allies of the Free Cities Auric Hearthguard](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=5)
  - [Allies of the Free Cities Vanari Auralan Sentinels](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=5)
  - [Allies of the Free Cities Vanari Auralan Wardens](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=5)
  - [Allies of the Free Cities Vulkyn Flameseekers](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=5)
  - [Assassin](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=3)
  - [Battlemage](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=3)
  - [Battlemage on Celestial Hurricanum](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=3)
  - [Battlemage on Griffon](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=3)
  - [Battlemage on Luminark of Hysh](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=3)
  - [Black Ark Corsairs](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=5)
  - [Black Ark Fleetmaster](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=3)
  - [Black Guard](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=5)
  - [Bleakswords](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=5)
  - [Celestial Hurricanum](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=3)
  - [Cogsmith](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=3)
  - [Dark Riders](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=5)
  - [Darkshards](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=5)
  - [Drakespawn Chariot](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=5)
  - [Drakespawn Knights](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=5)
  - [Dreadlord on Black Dragon](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=3)
  - [Dreadspears](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=5)
  - [Erasmus Zonn, the Enlightened One](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=3)
  - [Executioners](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=5)
  - [Gate Gargants](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=6)
  - [Gyrobomber](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=6)
  - [Gyrocopter](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=6)
  - [Hammerers](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=6)
  - [Ironbreakers](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=6)
  - [Irondrakes](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=6)
  - [Kharibdyss](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=6)
  - [Longbeards](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=6)
  - [Luminark of Hysh](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=3)
  - [Runelord](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=4)
  - [Scourge of Aqshy Alchemite Warforger](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=4) — Scourge variant
  - [Scourge of Aqshy Pontifex Zenestra, Matriarch of the Great Wheel](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=4) — Scourge variant
  - [Scourgerunner Chariot](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=6)
  - [Sorceress](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=4)
  - [Sorceress on Black Dragon](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=4)
  - [Steam Tank](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=4)
  - [Steam Tank Commander](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=4)
  - [War Hydra](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=6)
  - [Warden King](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=4)
- [ ] Review these official-profile-listed army options and add the correct selectors/rules (or documented aliases):
  - **Decoration for Valour**: [Twin-tailed Comet of Honour](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=7) — Scourge of Aqshy
  - **Decoration for Valour**: [The Living City Cross](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=7) — Scourge of Aqshy
  - **Decoration for Valour**: [Aqshian Order of Merit](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=7) — Scourge of Aqshy
  - **Ironweld Innovations**: [Prototype Arco-combustor Uninhibitor](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=7) — Battletome: Cities of Sigmar
  - **Ironweld Innovations**: [Emergency Bellows](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=7) — Battletome: Cities of Sigmar
  - **Ironweld Innovations**: [Grapple-net Launcher](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=7) — Battletome: Cities of Sigmar
- [ ] Resolve **Cosmopolitan Leader**: Choose the intended published version. No default version is inferred. ([evidence](https://assets.warhammer-community.com/eng_17-12_aos_scourge_of_ghyran_cities_of_sigmar-mjw5yzazkz-qxnfbb87js.pdf#page=1))
- [ ] Classify/add the 2 positively matched Legends references if Legends is in scope: [Brethren of the Bolt](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=65); [Hexbane’s Hunters](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=65).
- [ ] Classify the remaining 10 source references (not confirmed missing standard units): [Bren Tylis, the Renegade Saint](https://wahapedia.ru/aos4/factions/cities-of-sigmar/Bren-Tylis-the-Renegade-Saint); [Drasher Vorn, the Rampaging Beast](https://wahapedia.ru/aos4/factions/cities-of-sigmar/Drasher-Vorn-the-Rampaging-Beast); [Drolf Ironhead, the Grizzled Explorer](https://wahapedia.ru/aos4/factions/cities-of-sigmar/Drolf-Ironhead-the-Grizzled-Explorer); [Edmark Valoran, the Manticore Knight](https://wahapedia.ru/aos4/factions/cities-of-sigmar/Edmark-Valoran-the-Manticore-Knight); [Grombrindal, The White Dwarf](https://wahapedia.ru/aos4/factions/cities-of-sigmar/Grombrindal-The-White-Dwarf); [Inara Sion, the Cleansing Blade](https://wahapedia.ru/aos4/factions/cities-of-sigmar/Inara-Sion-the-Cleansing-Blade); [Jacobus Vyne, the Jade Wizard](https://wahapedia.ru/aos4/factions/cities-of-sigmar/Jacobus-Vyne-the-Jade-Wizard); [Scourge of Ghyran Freeguild Cavaliers](https://wahapedia.ru/aos4/factions/cities-of-sigmar/Scourge-of-Ghyran-Freeguild-Cavaliers); [Scourge of Ghyran Pontifex Zenestra](https://wahapedia.ru/aos4/factions/cities-of-sigmar/Scourge-of-Ghyran-Pontifex-Zenestra); [Wisper](https://wahapedia.ru/aos4/factions/cities-of-sigmar/Wisper).

## Sylvaneth

22/22 indexed units have active native guide cards. Whole-faction quiz: 41 unit-matching, 93 effect and 93 timing questions.

- [ ] Review and add the following official-profile-listed catalog names, preserving variant and host eligibility:
  - [Scourge of Aqshy Kurnoth Hunters with Greatswords](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=24) — Scourge variant
  - [Scourge of Aqshy Treelord Ancient](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=24) — Scourge variant
  - [The Twistweald](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=24)
- [ ] Review these official-profile-listed army options and add the correct selectors/rules (or documented aliases):
  - **Aspect of the Deepwoods**: [Aspect of Harvestboon](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=25) — Scourge of Aqshy
  - **Aspect of the Deepwoods**: [Aspect of Ironbark](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=25) — Scourge of Aqshy
  - **Aspect of the Deepwoods**: [Aspect of Heartwood](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=25) — Scourge of Aqshy
- [ ] Complete **Manifestations of the Deepwood**: Gladewyrm; Vengeful Skullroot; Spiteswarm Hive. Summoning is mapped; their separate warscroll abilities are not fully mapped.
- [ ] Classify the remaining 8 source references (not confirmed missing standard units): [Gladewyrm](https://wahapedia.ru/aos4/factions/sylvaneth/Gladewyrm); [Kurnoth’s Heralds](https://wahapedia.ru/aos4/factions/sylvaneth/Kurnoth-s-Heralds); [Scourge of Ghyran Drycha Hamadreth](https://wahapedia.ru/aos4/factions/sylvaneth/Scourge-of-Ghyran-Drycha-Hamadreth); [Scourge of Ghyran Revenant Seekers](https://wahapedia.ru/aos4/factions/sylvaneth/Scourge-of-Ghyran-Revenant-Seekers); [Skaeth’s Wild Hunt](https://wahapedia.ru/aos4/factions/sylvaneth/Skaeth-s-Wild-Hunt); [Spiteswarm Hive](https://wahapedia.ru/aos4/factions/sylvaneth/Spiteswarm-Hive); [Vengeful Skullroot](https://wahapedia.ru/aos4/factions/sylvaneth/Vengeful-Skullroot); [Ylthari’s Guardians](https://wahapedia.ru/aos4/factions/sylvaneth/Ylthari-s-Guardians).

## Lumineth Realm-lords

25/25 indexed units have active native guide cards. Whole-faction quiz: 46 unit-matching, 94 effect and 94 timing questions.

- [ ] Review and add the following official-profile-listed catalog names, preserving variant and host eligibility:
  - [Scourge of Aqshy Alarith Stonemage](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=16) — Scourge variant
  - [Scourge of Aqshy Scinari Loreseeker](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=16) — Scourge variant
  - [Ydrilan Riverblades](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=17)
- [ ] Review these official-profile-listed army options and add the correct selectors/rules (or documented aliases):
  - **Flawless Manoeuvre**: [Perfect Footwork](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=17) — Scourge of Aqshy
  - **Flawless Manoeuvre**: [Patient Strike](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=17) — Scourge of Aqshy
  - **Flawless Manoeuvre**: [Dazzling Phalanx](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=17) — Scourge of Aqshy
- [ ] Complete **Manifestations of Hysh**: Hyshian Twinstones; Rune of Petrification; Sanctum of Amyntok. Summoning is mapped; their separate warscroll abilities are not fully mapped.
- [ ] Resolve **Flawless Commander**: Choose the intended published version. No default version is inferred. ([evidence](https://assets.warhammer-community.com/eng_aos_scourge_of_ghyran_lumineth_realmlords-gsudsctyvq-i9sqd4f8ao.pdf#page=1))
- [ ] Classify the remaining 7 source references (not confirmed missing standard units): [Hyshian Twinstones](https://wahapedia.ru/aos4/factions/lumineth-realm-lords/Hyshian-Twinstones); [Myari’s Purifiers](https://wahapedia.ru/aos4/factions/lumineth-realm-lords/Myari-s-Purifiers); [Rune of Petrification](https://wahapedia.ru/aos4/factions/lumineth-realm-lords/Rune-of-Petrification); [Sanctum of Amyntok](https://wahapedia.ru/aos4/factions/lumineth-realm-lords/Sanctum-of-Amyntok); [Scourge of Ghyran The Light of Eltharion](https://wahapedia.ru/aos4/factions/lumineth-realm-lords/Scourge-of-Ghyran-The-Light-of-Eltharion); [Scourge of Ghyran Vanari Bannerblade](https://wahapedia.ru/aos4/factions/lumineth-realm-lords/Scourge-of-Ghyran-Vanari-Bannerblade); [Thyrielle’s Zephyrites](https://wahapedia.ru/aos4/factions/lumineth-realm-lords/Thyrielle-s-Zephyrites-1).

## Skaven

39/39 indexed units have active native guide cards. Whole-faction quiz: 66 unit-matching, 122 effect and 122 timing questions.

- [ ] Review and add the following official-profile-listed catalog names, preserving variant and host eligibility:
  - [Deathmaster Crixxit](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=36)
  - [Gutter Runners](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=36)
  - [Night Runners](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=36)
  - [Plague Priest](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=36)
  - [Scourge of Aqshy Grey Seer on Screaming Bell](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=36) — Scourge variant
  - [Scourge of Aqshy Verminlord Corruptor](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=36) — Scourge variant
- [ ] Review these official-profile-listed army options and add the correct selectors/rules (or documented aliases):
  - **Moulder Mutation**: [Transplanted Brains](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=37) — Scourge of Aqshy
  - **Moulder Mutation**: [Anabolic Accelerators](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=37) — Scourge of Aqshy
  - **Moulder Mutation**: [Serrated Bone Protrusions](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=37) — Scourge of Aqshy
- [ ] Complete **Manifestations of Doom**: Warp Lightning Vortex; Vermintide; Bell Of Doom. Summoning is mapped; their separate warscroll abilities are not fully mapped.
- Quiz note: Ratling Guns; Warpfire Throwers; Warpvolt Scourgers have guide/quiz rules but no unit-matching question in this bank. Shared or ambiguous effects are intentionally excluded from that question type; do not force a giveaway or multiple correct answers.
- [ ] Classify the remaining 10 source references (not confirmed missing standard units): [Bell of Doom](https://wahapedia.ru/aos4/factions/skaven/Bell-of-Doom); [Plague Censer Bearer](https://wahapedia.ru/aos4/factions/skaven/Plague-Censer-Bearer); [Scourge of Ghyran Brood Terror](https://wahapedia.ru/aos4/factions/skaven/Scourge-of-Ghyran-Brood-Terror); [Scourge of Ghyran Grey Seer on Screaming Bell](https://wahapedia.ru/aos4/factions/skaven/Scourge-of-Ghyran-Grey-Seer-on-Screaming-Bell); [Skabbik’s Plaguepack](https://wahapedia.ru/aos4/factions/skaven/Skabbik-s-Plaguepack); [Skittershank’s Clawpack](https://wahapedia.ru/aos4/factions/skaven/Skittershank-s-Clawpack); [Spiteclaw’s Swarm](https://wahapedia.ru/aos4/factions/skaven/Spiteclaw-s-Swarm); [Vermintide](https://wahapedia.ru/aos4/factions/skaven/Vermintide); [Warp Lightning Vortex](https://wahapedia.ru/aos4/factions/skaven/Warp-Lightning-Vortex); [Zikkit’s Tunnelpack](https://wahapedia.ru/aos4/factions/skaven/Zikkit-s-Tunnelpack).

## Nighthaunt

29/29 indexed units have active native guide cards. Whole-faction quiz: 44 unit-matching, 93 effect and 93 timing questions.

- [ ] Review and add the following official-profile-listed catalog names, preserving variant and host eligibility:
  - [Scourge of Aqshy Black Coach](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=44) — Scourge variant
  - [Scourge of Aqshy Spirit Hosts](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=44) — Scourge variant
- [ ] Review these official-profile-listed army options and add the correct selectors/rules (or documented aliases):
  - **Crime of the Condemned**: [Vociferous Defamers](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=44) — Scourge of Aqshy
  - **Crime of the Condemned**: [Backstabbing Betrayers](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=44) — Scourge of Aqshy
  - **Crime of the Condemned**: [Cowards and Deserters](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=44) — Scourge of Aqshy
- [ ] Complete **Infernal Sorceries**: Shyish Reaper; Mortalis Terminexus; Vault Of Souls. Summoning is mapped; their separate warscroll abilities are not fully mapped.
- Quiz note: Hexwraiths have guide/quiz rules but no unit-matching question in this bank. Shared or ambiguous effects are intentionally excluded from that question type; do not force a giveaway or multiple correct answers.
- [ ] Classify/add the 2 positively matched Legends references if Legends is in scope: [The Headsmen’s Curse](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=71); [Thorns of the Briar Queen](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=71).
- [ ] Classify the remaining 6 source references (not confirmed missing standard units): [Mortalis Terminexus](https://wahapedia.ru/aos4/factions/nighthaunt/Mortalis-Terminexus); [Nighthaunt Hero](https://wahapedia.ru/aos4/factions/nighthaunt/Nighthaunt-Hero); [Scourge of Ghyran Black Coach](https://wahapedia.ru/aos4/factions/nighthaunt/Scourge-of-Ghyran-Black-Coach); [Scourge of Ghyran Kurdoss Valentian, the Craven King](https://wahapedia.ru/aos4/factions/nighthaunt/Scourge-of-Ghyran-Kurdoss-Valentian-the-Craven-King); [Shyish Reaper](https://wahapedia.ru/aos4/factions/nighthaunt/Shyish-Reaper); [Vault of Souls](https://wahapedia.ru/aos4/factions/nighthaunt/Vault-of-Souls).

## Ironjawz

18/18 indexed units have active native guide cards. Whole-faction quiz: 29 unit-matching, 74 effect and 74 timing questions.

- [ ] Review and add the following official-profile-listed catalog names, preserving variant and host eligibility:
  - [Scourge of Aqshy Brutes](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=51) — Scourge variant
  - [Scourge of Aqshy Megaboss](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=51) — Scourge variant
- [ ] Review these official-profile-listed army options and add the correct selectors/rules (or documented aliases):
  - **Monstrous Trait**: [Big ’Un](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=52) — Scourge of Aqshy
  - **Monstrous Trait**: [Angry ’Un](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=52) — Scourge of Aqshy
  - **Monstrous Trait**: [Fast ’Un](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=52) — Scourge of Aqshy
- [ ] Complete **Manifestations of Gorkamorka**: Foot Of Gork; Morkspit Marsh; Gork-Roara. Summoning is mapped; their separate warscroll abilities are not fully mapped.
- Quiz note: Weirdbrute Wrekkaz have guide/quiz rules but no unit-matching question in this bank. Shared or ambiguous effects are intentionally excluded from that question type; do not force a giveaway or multiple correct answers.
- [ ] Classify the remaining 7 source references (not confirmed missing standard units): [Foot of Gork](https://wahapedia.ru/aos4/factions/ironjawz/Foot-of-Gork); [Gork-Roara](https://wahapedia.ru/aos4/factions/ironjawz/Gork-Roara); [Ironskull’s Boyz](https://wahapedia.ru/aos4/factions/ironjawz/Ironskull-s-Boyz); [Morgok’s Krushas](https://wahapedia.ru/aos4/factions/ironjawz/Morgok-s-Krushas); [Morkspit Marsh](https://wahapedia.ru/aos4/factions/ironjawz/Morkspit-Marsh); [Scourge of Ghyran Gore-gruntas](https://wahapedia.ru/aos4/factions/ironjawz/Scourge-of-Ghyran-Gore-gruntas); [Scourge of Ghyran Weirdbrute Wrekkaz](https://wahapedia.ru/aos4/factions/ironjawz/Scourge-of-Ghyran-Weirdbrute-Wrekkaz).

## Kruleboyz

18/18 indexed units have active native guide cards. Whole-faction quiz: 40 unit-matching, 86 effect and 86 timing questions.

- [ ] Review and add the following official-profile-listed catalog names, preserving variant and host eligibility:
  - [Scourge of Aqshy Killaboss on Great Gnashtoof](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=53) — Scourge variant
  - [Scourge of Aqshy Killaboss with Stab-grot](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=53) — Scourge variant
- [ ] Review these official-profile-listed army options and add the correct selectors/rules (or documented aliases):
  - **Monstrous Trait**: [Spittin’ ’Un](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=54) — Scourge of Aqshy
  - **Monstrous Trait**: [Sly ’Un](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=54) — Scourge of Aqshy
  - **Monstrous Trait**: [Quick ’Un](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=54) — Scourge of Aqshy
- [ ] Complete **Manifestations of Gorkamorka**: Foot Of Gork; Gork-Roara; Morkspit Marsh. Summoning is mapped; their separate warscroll abilities are not fully mapped.
- [ ] Classify the remaining 7 source references (not confirmed missing standard units): [Da Kunnin’ Krew](https://wahapedia.ru/aos4/factions/kruleboyz/Da-Kunnin-Krew); [Daggok’s Stab-ladz](https://wahapedia.ru/aos4/factions/kruleboyz/Daggok-s-Stab-ladz); [Foot of Gork](https://wahapedia.ru/aos4/factions/kruleboyz/Foot-of-Gork); [Gork-Roara](https://wahapedia.ru/aos4/factions/kruleboyz/Gork-Roara); [Morkspit Marsh](https://wahapedia.ru/aos4/factions/kruleboyz/Morkspit-Marsh); [Scourge of Ghyran Killaboss on Great Gnashtoof](https://wahapedia.ru/aos4/factions/kruleboyz/Scourge-of-Ghyran-Killaboss-on-Great-Gnashtoof); [Scourge of Ghyran Swampboss Skumdrekk](https://wahapedia.ru/aos4/factions/kruleboyz/Scourge-of-Ghyran-Swampboss-Skumdrekk).

## Ossiarch Bonereapers

25/25 indexed units have active native guide cards. Whole-faction quiz: 48 unit-matching, 96 effect and 96 timing questions.

- [ ] Review and add the following official-profile-listed catalog names, preserving variant and host eligibility:
  - [Nagash, Supreme Lord of the Undead](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=45)
  - [Scourge of Aqshy Mortis Reapers](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=45) — Scourge variant
  - [Scourge of Aqshy Vokmortian, Master of the Bone-tithe](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=45) — Scourge variant
- [ ] Review these official-profile-listed army options and add the correct selectors/rules (or documented aliases):
  - **Mortisan Refinement**: [Perpetually Empowered Weapons](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=46) — Scourge of Aqshy
  - **Mortisan Refinement**: [Elongated Tibias](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=46) — Scourge of Aqshy
  - **Mortisan Refinement**: [Utterly Unquestioning](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=46) — Scourge of Aqshy
- [ ] Complete **Horrors of the Necropolis**: Nightmare Predator; Bone-Tithe Shrieker; Soulstealer Carrion. Summoning is mapped; their separate warscroll abilities are not fully mapped.
- [ ] Classify the remaining 8 source references (not confirmed missing standard units): [Bone-tithe Shrieker](https://wahapedia.ru/aos4/factions/ossiarch-bonereapers/Bone-tithe-Shrieker); [Kainan’s Reapers](https://wahapedia.ru/aos4/factions/ossiarch-bonereapers/Kainan-s-Reapers); [Nightmare Predator](https://wahapedia.ru/aos4/factions/ossiarch-bonereapers/Nightmare-Predator); [Scourge of Ghyran Mortek Guard](https://wahapedia.ru/aos4/factions/ossiarch-bonereapers/Scourge-of-Ghyran-Mortek-Guard); [Scourge of Ghyran Mortisan Boneshaper](https://wahapedia.ru/aos4/factions/ossiarch-bonereapers/Scourge-of-Ghyran-Mortisan-Boneshaper); [Sinister Nullifier](https://wahapedia.ru/aos4/factions/ossiarch-bonereapers/Sinister-Nullifier-1); [Soulstealer Carrion](https://wahapedia.ru/aos4/factions/ossiarch-bonereapers/Soulstealer-Carrion); [Thanatek’s Tithe](https://wahapedia.ru/aos4/factions/ossiarch-bonereapers/Thanatek-s-Tithe).

## Flesh-eater Courts

24/24 indexed units have active native guide cards. Whole-faction quiz: 46 unit-matching, 98 effect and 98 timing questions.

- [ ] Review and add the following official-profile-listed catalog names, preserving variant and host eligibility:
  - [Crypt Flayers (2 models)](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=41) — specific unit-size entry
  - [Crypt Horrors (2 models)](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=41) — specific unit-size entry
  - [Nagash, Supreme Lord of the Undead](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=41)
  - [Scourge of Aqshy Royal Decapitator](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=41) — Scourge variant
  - [Scourge of Aqshy Varghulf Courtier](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=41) — Scourge variant
- [ ] Review these official-profile-listed army options and add the correct selectors/rules (or documented aliases):
  - **Noble Pursuit**: [Homage and Fealty](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=42) — Scourge of Aqshy
  - **Noble Pursuit**: [Defenders of Chivalry](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=42) — Scourge of Aqshy
  - **Noble Pursuit**: [Loyal Squires](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=42) — Scourge of Aqshy
- [ ] Complete **Manifested Insanity**: Cadaverous Barricade; Corpsemare Stampede; Chalice Of Ushoran. Summoning is mapped; their separate warscroll abilities are not fully mapped.
- Quiz note: Crypt Ghast Courtier have guide/quiz rules but no unit-matching question in this bank. Shared or ambiguous effects are intentionally excluded from that question type; do not force a giveaway or multiple correct answers.
- [ ] Classify the remaining 8 source references (not confirmed missing standard units): [Cadaverous Barricade](https://wahapedia.ru/aos4/factions/flesh-eater-courts/Cadaverous-Barricade); [Chalice of Ushoran](https://wahapedia.ru/aos4/factions/flesh-eater-courts/Chalice-of-Ushoran); [Corpsemare Stampede](https://wahapedia.ru/aos4/factions/flesh-eater-courts/Corpsemare-Stampede); [Flesh-eater Courts Hero](https://wahapedia.ru/aos4/factions/flesh-eater-courts/Flesh-eater-Courts-Hero); [Scourge of Ghyran Abhorrant Ghoul King](https://wahapedia.ru/aos4/factions/flesh-eater-courts/Scourge-of-Ghyran-Abhorrant-Ghoul-King); [Scourge of Ghyran Abhorrant Gorewarden](https://wahapedia.ru/aos4/factions/flesh-eater-courts/Scourge-of-Ghyran-Abhorrant-Gorewarden); [The Grymwatch](https://wahapedia.ru/aos4/factions/flesh-eater-courts/The-Grymwatch); [The Skinnerkin](https://wahapedia.ru/aos4/factions/flesh-eater-courts/The-Skinnerkin).

## Blades of Khorne

34/34 indexed units have active native guide cards. Whole-faction quiz: 61 unit-matching, 119 effect and 119 timing questions.

- [ ] Review and add the following official-profile-listed catalog names, preserving variant and host eligibility:
  - [Aspiring Deathbringer](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=26)
  - [Exalted Deathbringer](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=26)
  - [Scourge of Aqshy Blood Warriors](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=27) — Scourge variant
  - [Scourge of Aqshy Bloodletters](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=27) — Scourge variant
- [ ] Review these official-profile-listed army options and add the correct selectors/rules (or documented aliases):
  - **Brazen Mutation**: [Brass Flesh](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=27) — Scourge of Aqshy
  - **Brazen Mutation**: [Blade-limbs](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=27) — Scourge of Aqshy
  - **Brazen Mutation**: [Scorpion Tails](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=27) — Scourge of Aqshy
- [ ] Complete **Judgements of Khorne**: Hexgorger Skulls; Wrath-Axe; Bleeding Icon. Summoning is mapped; their separate warscroll abilities are not fully mapped.
- Quiz note: Mighty Skullcrushers have guide/quiz rules but no unit-matching question in this bank. Shared or ambiguous effects are intentionally excluded from that question type; do not force a giveaway or multiple correct answers.
- [ ] Classify/add the 4 positively matched Legends references if Legends is in scope: [Garrek’s Reavers](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=68); [Gorechosen of Dromm](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=68); [Kamandora’s Blades](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=68); [Magore’s Fiends](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=68).
- [ ] Classify the remaining 5 source references (not confirmed missing standard units): [Bleeding Icon](https://wahapedia.ru/aos4/factions/blades-of-khorne/Bleeding-Icon); [Hexgorger Skulls](https://wahapedia.ru/aos4/factions/blades-of-khorne/Hexgorger-Skulls); [Scourge of Ghyran Bloodcrushers](https://wahapedia.ru/aos4/factions/blades-of-khorne/Scourge-of-Ghyran-Bloodcrushers); [Scourge of Ghyran Mighty Lord of Khorne](https://wahapedia.ru/aos4/factions/blades-of-khorne/Scourge-of-Ghyran-Mighty-Lord-of-Khorne); [Wrath-Axe](https://wahapedia.ru/aos4/factions/blades-of-khorne/Wrath-Axe).

## Daughters of Khaine

22/22 indexed units have active native guide cards. Whole-faction quiz: 36 unit-matching, 85 effect and 85 timing questions.

- [ ] Review and add the following official-profile-listed catalog names, preserving variant and host eligibility:
  - [Scourge of Aqshy Khainite Shadowstalkers](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=8) — Scourge variant
  - [Scourge of Aqshy Melusai Ironscale](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=8) — Scourge variant
- [ ] Review these official-profile-listed army options and add the correct selectors/rules (or documented aliases):
  - **Boon of Shadow**: [Ulguan Reactions](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=9) — Scourge of Aqshy
  - **Boon of Shadow**: [Talismans of Shadow](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=9) — Scourge of Aqshy
  - **Boon of Shadow**: [Tenebrous Aura](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=9) — Scourge of Aqshy
- [ ] Complete **Manifestations of Khaine**: Bloodwrack Viper; Heart Of Fury; Bladewind. Summoning is mapped; their separate warscroll abilities are not fully mapped.
- [ ] Classify the remaining 11 source references (not confirmed missing standard units): [Avatar of Khaine](https://wahapedia.ru/aos4/factions/daughters-of-khaine/Avatar-of-Khaine); [Bladewind](https://wahapedia.ru/aos4/factions/daughters-of-khaine/Bladewind); [Bloodwrack Viper](https://wahapedia.ru/aos4/factions/daughters-of-khaine/Bloodwrack-Viper); [Daughters of Khaine Hero](https://wahapedia.ru/aos4/factions/daughters-of-khaine/Daughters-of-Khaine-Hero); [Gryselle’s Arenai](https://wahapedia.ru/aos4/factions/daughters-of-khaine/Gryselle-s-Arenai); [Heart of Fury](https://wahapedia.ru/aos4/factions/daughters-of-khaine/Heart-of-Fury); [Knives of the Crone](https://wahapedia.ru/aos4/factions/daughters-of-khaine/Knives-of-the-Crone); [Morgwaeth’s Blade-coven](https://wahapedia.ru/aos4/factions/daughters-of-khaine/Morgwaeth-s-Blade-coven); [Scourge of Ghyran Bloodwrack Shrine](https://wahapedia.ru/aos4/factions/daughters-of-khaine/Scourge-of-Ghyran-Bloodwrack-Shrine); [Scourge of Ghyran Krethusa the Croneseer](https://wahapedia.ru/aos4/factions/daughters-of-khaine/Scourge-of-Ghyran-Krethusa-the-Croneseer); [The Shadeborn](https://wahapedia.ru/aos4/factions/daughters-of-khaine/The-Shadeborn).

## Idoneth Deepkin

19/19 indexed units have active native guide cards. Whole-faction quiz: 39 unit-matching, 86 effect and 86 timing questions.

- [ ] Review and add the following official-profile-listed catalog names, preserving variant and host eligibility:
  - [Scourge of Aqshy Isharann Tidecaster](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=10) — Scourge variant
  - [Scourge of Aqshy Namarti Reavers](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=10) — Scourge variant
- [ ] Review these official-profile-listed army options and add the correct selectors/rules (or documented aliases):
  - **Ethersea Companion**: [Ironshell Barnacles](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=11) — Scourge of Aqshy
  - **Ethersea Companion**: [Stonefoot Anemone](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=11) — Scourge of Aqshy
  - **Ethersea Companion**: [Aqshian Sea Nettles](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=11) — Scourge of Aqshy
- [ ] Complete **Lore of the Abyss**: Incarnate Of The Deep. Summoning is mapped; their separate warscroll abilities are not fully mapped.
- [ ] Classify the remaining 6 source references (not confirmed missing standard units): [Abyssal Tendril](https://wahapedia.ru/aos4/factions/idoneth-deepkin/Abyssal-Tendril); [Cyreni’s Razors](https://wahapedia.ru/aos4/factions/idoneth-deepkin/Cyreni-s-Razors); [Elathain’s Soulraid](https://wahapedia.ru/aos4/factions/idoneth-deepkin/Elathain-s-Soulraid); [Incarnate of the Deep](https://wahapedia.ru/aos4/factions/idoneth-deepkin/Incarnate-of-the-Deep); [Scourge of Ghyran Akhelian Thrallmaster](https://wahapedia.ru/aos4/factions/idoneth-deepkin/Scourge-of-Ghyran-Akhelian-Thrallmaster); [Scourge of Ghyran Namarti Thralls](https://wahapedia.ru/aos4/factions/idoneth-deepkin/Scourge-of-Ghyran-Namarti-Thralls).

## Kharadron Overlords

20/20 indexed units have active native guide cards. Whole-faction quiz: 39 unit-matching, 84 effect and 85 timing questions.

- [ ] Review and add the following official-profile-listed catalog names, preserving variant and host eligibility:
  - [Scourge of Aqshy Endrinriggers](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=12) — Scourge variant
  - [Scourge of Aqshy Null-Khemist](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=12) — Scourge variant
- [ ] Review these official-profile-listed army options and add the correct selectors/rules (or documented aliases):
  - **Artycle Reference**: [Artycle 15, Point 4](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=13) — Scourge of Aqshy
  - **Artycle Reference**: [Artycle 20, Amendment 2](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=13) — Scourge of Aqshy
  - **Artycle Reference**: [Artycle 25, Point 6](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=13) — Scourge of Aqshy
- [ ] Classify the remaining 4 source references (not confirmed missing standard units): [Auto-Endrin](https://wahapedia.ru/aos4/factions/kharadron-overlords/Auto-Endrin); [Scourge of Ghyran Codewright](https://wahapedia.ru/aos4/factions/kharadron-overlords/Scourge-of-Ghyran-Codewright); [Scourge of Ghyran Grundstok Gunhauler](https://wahapedia.ru/aos4/factions/kharadron-overlords/Scourge-of-Ghyran-Grundstok-Gunhauler); [Thundrik’s Profiteers](https://wahapedia.ru/aos4/factions/kharadron-overlords/Thundrik-s-Profiteers).

## Fyreslayers

20/21 indexed units have active native guide cards. Whole-faction quiz: 35 unit-matching, 79 effect and 79 timing questions.

No additional standard-profile names were confirmed missing by this candidate comparison. This is not a complete official roster census.
- [ ] Complete **Magmic Invocations**: Runic Fyrewall; Zharrgron Flame-Spitter; Molten Infernoth. Summoning is mapped; their separate warscroll abilities are not fully mapped.
- [ ] Resolve **Review Vulkyn Gifts version**: Select Scourge of Ghyran (Fyreslayers) or Scourge of Aqshy (Khazalite Holds). The same printed lore title has different versions. ([evidence](https://assets.warhammer-community.com/eng_17-tskydeksez-ucivtfjjyq.pdf#page=1))
- [ ] Resolve **Review Khazalite Holds eligibility**: The current Aqshy publication is for Khazalite Holds and requires Grimmdron casters/targets. It is not enabled for this Fyreslayers roster. ([evidence](https://assets.warhammer-community.com/eng_28-10_aos_scourge_of_aqshy_fyreslayers-gfqfrbwpjf-yfycxbqyny.pdf#page=1))
- [ ] Resolve **Scourge of Aqshy: Auric Runeson on Magmadroth**: Current official warscroll is Khazalite Holds / Grimmdron. This legacy Fyreslayers list needs a matching rules context; no faction-keyword conversion is inferred.
- [ ] Classify the remaining 6 source references (not confirmed missing standard units): [Molten Infernoth](https://wahapedia.ru/aos4/factions/fyreslayers/Molten-Infernoth); [Runic Fyrewall](https://wahapedia.ru/aos4/factions/fyreslayers/Runic-Fyrewall); [Scourge of Aqshy Vulkyn Flameseekers](https://wahapedia.ru/aos4/factions/fyreslayers/Scourge-of-Aqshy-Vulkyn-Flameseekers); [Scourge of Ghyran Auric Runeson on Magmadroth](https://wahapedia.ru/aos4/factions/fyreslayers/Scourge-of-Ghyran-Auric-Runeson-on-Magmadroth); [The Chosen Axes](https://wahapedia.ru/aos4/factions/fyreslayers/The-Chosen-Axes); [Zharrgron Flame-spitter](https://wahapedia.ru/aos4/factions/fyreslayers/Zharrgron-Flame-spitter).
- Earlier inventory items already handled: Scourge of Aqshy Auric Runeson on Magmadroth.

## Disciples of Tzeentch

34/34 indexed units have active native guide cards. Whole-faction quiz: 58 unit-matching, 114 effect and 114 timing questions.

- [ ] Review and add the following official-profile-listed catalog names, preserving variant and host eligibility:
  - [Scourge of Aqshy Ogroid Thaumaturge](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=28) — Scourge variant
  - [Scourge of Aqshy Screamers of Tzeentch](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=29) — Scourge variant
- [ ] Review these official-profile-listed army options and add the correct selectors/rules (or documented aliases):
  - **Vision of Fate**: [Vision of Defiant Supremacy](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=29) — Scourge of Aqshy
  - **Vision of Fate**: [Vision of Destined Conquest](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=29) — Scourge of Aqshy
  - **Vision of Fate**: [Vision of Arcane Sacrifice](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=29) — Scourge of Aqshy
  - **Faction Terrain**: [Argent Shards](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=29) — Battletome: Disciples of Tzeentch
- [ ] Complete **Manifestations of Tzeentch**: Burning Sigil Of Tzeentch; Daemonic Simulacrum; Tome Of Eyes. Summoning is mapped; their separate warscroll abilities are not fully mapped.
- [ ] Classify the remaining 9 source references (not confirmed missing standard units): [Burning Sigil of Tzeentch](https://wahapedia.ru/aos4/factions/disciples-of-tzeentch/Burning-Sigil-of-Tzeentch); [Daemonic Simulacrum](https://wahapedia.ru/aos4/factions/disciples-of-tzeentch/Daemonic-Simulacrum); [Disciples of Tzeentch Hero](https://wahapedia.ru/aos4/factions/disciples-of-tzeentch/Disciples-of-Tzeentch-Hero); [Ephilim’s Pandaemonium](https://wahapedia.ru/aos4/factions/disciples-of-tzeentch/Ephilim-s-Pandaemonium); [Eyes of the Nine](https://wahapedia.ru/aos4/factions/disciples-of-tzeentch/Eyes-of-the-Nine); [Mask of The Deceiver](https://wahapedia.ru/aos4/factions/disciples-of-tzeentch/Mask-of-The-Deceiver-1); [Scourge of Ghyran Kairic Acolytes](https://wahapedia.ru/aos4/factions/disciples-of-tzeentch/Scourge-of-Ghyran-Kairic-Acolytes); [Scourge of Ghyran Ogroid Thaumaturge](https://wahapedia.ru/aos4/factions/disciples-of-tzeentch/Scourge-of-Ghyran-Ogroid-Thaumaturge); [Tome of Eyes](https://wahapedia.ru/aos4/factions/disciples-of-tzeentch/Tome-of-Eyes).

## Hedonites of Slaanesh

32/32 indexed units have active native guide cards. Whole-faction quiz: 60 unit-matching, 111 effect and 111 timing questions.

- [ ] Review and add the following official-profile-listed catalog names, preserving variant and host eligibility:
  - [Scourge of Aqshy Blissbarb Seekers](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=30) — Scourge variant
  - [Thricefold Discord](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=30)
- [ ] Review these official-profile-listed army options and add the correct selectors/rules (or documented aliases):
  - **All-consuming Obsession**: [Obsession with Control](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=31) — Scourge of Aqshy
  - **All-consuming Obsession**: [Obsession with Form](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=31) — Scourge of Aqshy
  - **All-consuming Obsession**: [Obsession with Pain](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=31) — Scourge of Aqshy
- [ ] Complete **Manifestations of Depravity**: Dreadful Visage; Mesmerising Mirror; Wheels Of Excruciation. Summoning is mapped; their separate warscroll abilities are not fully mapped.
- Quiz note: Hellflayer; Seeker Chariot have guide/quiz rules but no unit-matching question in this bank. Shared or ambiguous effects are intentionally excluded from that question type; do not force a giveaway or multiple correct answers.
- [ ] Classify/add the 2 positively matched Legends references if Legends is in scope: [The Dread Pageant](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=69); [The Thricefold Discord](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=69).
- [ ] Classify the remaining 6 source references (not confirmed missing standard units): [Dreadful Visage](https://wahapedia.ru/aos4/factions/hedonites-of-slaanesh/Dreadful-Visage); [Mesmerising Mirror](https://wahapedia.ru/aos4/factions/hedonites-of-slaanesh/Mesmerising-Mirror); [Scourge of Aqshy Infernal Enrapturess, Herald of Slaanesh](https://wahapedia.ru/aos4/factions/hedonites-of-slaanesh/Scourge-of-Aqshy-Infernal-Enrapturess-Herald-of-Slaanesh); [Scourge of Ghyran Slaangor Fiendbloods](https://wahapedia.ru/aos4/factions/hedonites-of-slaanesh/Scourge-of-Ghyran-Slaangor-Fiendbloods); [Scourge of Ghyran Syll’Esske, the Vengeful Allegiance](https://wahapedia.ru/aos4/factions/hedonites-of-slaanesh/Scourge-of-Ghyran-Syll-Esske-the-Vengeful-Allegiance); [Wheels of Excruciation](https://wahapedia.ru/aos4/factions/hedonites-of-slaanesh/Wheels-of-Excruciation).

## Maggotkin of Nurgle

36/36 indexed units have active native guide cards. Whole-faction quiz: 70 unit-matching, 121 effect and 121 timing questions.

- [ ] Review and add the following official-profile-listed catalog names, preserving variant and host eligibility:
  - [Pusgoyle Blightlords (1 model)](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=35) — specific unit-size entry
  - [Scourge of Aqshy Sloven Knights](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=35) — Scourge variant
- [ ] Review these official-profile-listed army options and add the correct selectors/rules (or documented aliases):
  - **Plaguefather’s Pox**: [Snuggling Sickness](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=35) — Scourge of Aqshy
  - **Plaguefather’s Pox**: [Chuckling Murrain](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=35) — Scourge of Aqshy
  - **Plaguefather’s Pox**: [The Weeping Flux](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=35) — Scourge of Aqshy
- [ ] Resolve **Review Benedictions of Sickness version**: Select Scourge of Ghyran or Scourge of Aqshy. The same printed lore title has different versions. ([evidence](https://assets.warhammer-community.com/eng_aos_scourge_of_ghyran_maggotkin_of_nurgle-d04dyajgfq-blza4yfj1k.pdf#page=1))
- [ ] Classify the remaining 3 source references (not confirmed missing standard units): [Grandfather’s Gardeners](https://wahapedia.ru/aos4/factions/maggotkin-of-nurgle/Grandfather-s-Gardeners); [Scourge of Ghyran Rotigus](https://wahapedia.ru/aos4/factions/maggotkin-of-nurgle/Scourge-of-Ghyran-Rotigus); [The Wurmspat](https://wahapedia.ru/aos4/factions/maggotkin-of-nurgle/The-Wurmspat).
- Earlier inventory items already handled: Scourge of Aqshy Putrid Blightkings.

## Ogor Mawtribes

36/36 indexed units have active native guide cards. Whole-faction quiz: 69 unit-matching, 114 effect and 114 timing questions.

- [ ] Review and add the following official-profile-listed catalog names, preserving variant and host eligibility:
  - [Scourge of Aqshy Frostlord on Thundertusk](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=55) — Scourge variant
  - [Scourge of Aqshy Huskard on Thundertusk](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=55) — Scourge variant
- [ ] Review these official-profile-listed army options and add the correct selectors/rules (or documented aliases):
  - **Monstrous Trait**: [Extremely Obstinate](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=56) — Scourge of Aqshy
  - **Monstrous Trait**: [Horn Toss](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=56) — Scourge of Aqshy
  - **Monstrous Trait**: [Grumpy Alpha](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=56) — Scourge of Aqshy
- [ ] Classify the remaining 4 source references (not confirmed missing standard units): [Gorlok Blackpowder](https://wahapedia.ru/aos4/factions/ogor-mawtribes/Gorlok-Blackpowder); [Hrothgorn Mantrapper](https://wahapedia.ru/aos4/factions/ogor-mawtribes/Hrothgorn-Mantrapper); [Scourge of Ghyran Gnoblar Scraplauncher](https://wahapedia.ru/aos4/factions/ogor-mawtribes/Scourge-of-Ghyran-Gnoblar-Scraplauncher); [Scourge of Ghyran Ironblaster](https://wahapedia.ru/aos4/factions/ogor-mawtribes/Scourge-of-Ghyran-Ironblaster).

## Sons of Behemat

11/11 indexed units have active native guide cards. Whole-faction quiz: 25 unit-matching, 83 effect and 83 timing questions.

- [ ] Review and add the following official-profile-listed catalog names, preserving variant and host eligibility:
  - [Scourge of Aqshy Gatebreaker Mega-Gargant](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=57) — Scourge variant
  - [Scourge of Aqshy Mancrusher Gargant](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=57) — Scourge variant
- [ ] Review these official-profile-listed army options and add the correct selectors/rules (or documented aliases):
  - **Cracked Heel**: [That Boy’s Not Right](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=58) — Scourge of Aqshy
  - **Cracked Heel**: [Up For It](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=58) — Scourge of Aqshy
  - **Cracked Heel**: [Always on Guard](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=58) — Scourge of Aqshy
  - **Realm-shaking Rampage**: [Battered Shrimp](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=58) — Battletome: Sons of Behemat
  - **Realm-shaking Rampage**: [Colossal Slam](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=58) — Battletome: Sons of Behemat
  - **Realm-shaking Rampage**: [Earthshaking Roar](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=58) — Battletome: Sons of Behemat
  - **Realm-shaking Rampage**: [Hammer Throw](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=58) — Battletome: Sons of Behemat
  - **Realm-shaking Rampage**: [Rancid Flatulence](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=58) — Battletome: Sons of Behemat
  - **Realm-shaking Rampage**: [Windmill Walloping](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=58) — Battletome: Sons of Behemat
- [ ] Classify the remaining 1 source references (not confirmed missing standard units): [Scourge of Ghyran Kraken-eater Mega-Gargant](https://wahapedia.ru/aos4/factions/sons-of-behemat/Scourge-of-Ghyran-Kraken-eater-Mega-Gargant).

## Helsmiths of Hashut

16/16 indexed units have active native guide cards. Whole-faction quiz: 24 unit-matching, 71 effect and 71 timing questions.

- [ ] Review and add the following official-profile-listed catalog names, preserving variant and host eligibility:
  - [Scourge of Aqshy Anointed Sentinels](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=32) — Scourge variant
  - [Scourge of Aqshy Daemonsmith on Infernal Taurus](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=32) — Scourge variant
- [ ] Review these official-profile-listed army options and add the correct selectors/rules (or documented aliases):
  - **Accursed Device**: [Infernal Motivators](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=33) — Scourge of Aqshy
  - **Accursed Device**: [Earthwrack Stabilisers](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=33) — Scourge of Aqshy
  - **Accursed Device**: [Bullfather’s Scorn](https://assets.warhammer-community.com/eng_aos_battle_profiles_and_rules_updates_december_2026_profiles-3w1uzxhjsl-2dxdlebyik.pdf#page=33) — Scourge of Aqshy
- [ ] Classify the remaining 4 source references (not confirmed missing standard units): [Helsmiths of Hashut Hero](https://wahapedia.ru/aos4/factions/helsmiths-of-hashut/Helsmiths-of-Hashut-Hero); [Scourge of Ghyran Infernal Cohort with Hashutite Blades](https://wahapedia.ru/aos4/factions/helsmiths-of-hashut/Scourge-of-Ghyran-Infernal-Cohort-with-Hashutite-Blades); [Scourge of Ghyran War Despot](https://wahapedia.ru/aos4/factions/helsmiths-of-hashut/Scourge-of-Ghyran-War-Despot); [The Blood of the Bull](https://wahapedia.ru/aos4/factions/helsmiths-of-hashut/The-Blood-of-the-Bull).

## Recommended order

1. Fill current catalog gaps for Stormcast, Cities and Seraphon first. New imports can otherwise look incomplete despite the existing indexed units passing coverage checks.
2. Resolve official formation-name mismatches and add missing named upgrade categories. Profile names are evidence for a coverage gap, not enough to author their effects.
3. Add the missing universal lores and complete faction manifestation warscrolls.
4. Review Khazalite/Fyreslayers compatibility, Keeper of the Old Ways, standard Flawless Commander, and unqualified source-version choices.
5. Expand Regiments of Renown and the remaining current-profile variants; then decide the Legends scope.

## Evidence and limits

- Runtime sources: `dist/aos-unit-index.js`, `dist/aos-guide-core.js`, `dist/aos-army-selections.js`, `dist/aos-practice.js` and their imported faction modules.
- Retained community source inventories were checked on 24–25 December. Their hashes and provenance remain in the linked audit manifests. This run does not re-fetch every warscroll.
- Official profile PDFs were freshly downloaded and hashed for this audit. Links were obtained from the previously retained official downloads catalog. Candidate names were checked in the faction table’s first column, separating standard and Legends pages. Positive matches have page links; no negative match is treated as proof that a unit is absent from all publications.
- Source names, URLs, hashes and findings are recorded in [profile evidence](aos-coverage-profile-evidence.json). Full per-faction runtime results are in [machine-readable audit](aos-coverage-audit.json). Raw PDF pages, points, full stat profiles and effect prose are not bundled with this audit.
- The official document says it covers most units, and separate faction downloads exist. Missing-catalog counts are a minimum from the candidate set, not an exhaustive official roster census. A profile listing does not automatically establish host-faction legality.
- Existing source-qualified choices remain held where evidence or compatibility is unresolved. No guesses were enabled and no changes were published.
