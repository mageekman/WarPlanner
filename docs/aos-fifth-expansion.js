/* Original AoS study summaries. Individual community references, 24 Dec 2026 UTC.
   Curated pilot coverage only; no copied prose, lore, imagery or full profiles. */
(function(root){'use strict';
 const phases=['deployment','round','start','hero','movement','shooting','charge','combat','end'];
 const a=(name,phase,summary,quizEffect,extra={})=>({id:'aos5:'+name.toLowerCase().replace(/[^a-z0-9]+/g,'-'),name,abilityName:name,phase,summary,quizEffect,window:phase==='reference'?'reference':'during',frequency:phase==='reference'?'Passive':'Follow Rules of One and printed limits.',...extra});
 const army={frequency:'Once per turn, army'},battle={frequency:'Once per battle, unit',limit:'battle',limitScope:'unit'},armyBattle={frequency:'Once per battle, army',limit:'battle'},you={owner:'you'},enemy={owner:'opponent'},end={window:'end'},reaction=trigger=>({window:'reaction',trigger});
 const f=(faction,name,phase,summary,clue,extra={})=>a(name,phase,summary,clue,{faction,type:'Army ability',...extra});
 const form=(faction,formation,name,phase,summary,clue,extra={})=>f(faction,name,phase,summary,clue,{formation,type:'Formation ability',...extra});
 const D='Daughters of Khaine',I='Idoneth Deepkin',K='Kharadron Overlords';
 const tide={frequency:'Once per battle round; one Tidal ability per army per round',limit:'round',limitId:'aos5:tidal'};
 const rules=[
 f(D,'Anointed Ritualist','round','In round one, if no friendly anointed unit is on the battlefield, choose a friendly non-Unique Daughters Hero on the battlefield as anointed for the battle, even after destruction. Anointed units on the battlefield inherit Exalted abilities from destroyed friendly anointed units.','Choose an eligible Hero as anointed, retaining that status and enabling inheritance of destroyed anointed units’ Exalted abilities.',{rounds:[1],window:'start'}),
 f(D,'Bloody Succession','reference','When a friendly anointed unit is destroyed and removed, immediately use Anointed Ritualist as in the first round: if none remains on the battlefield, choose a friendly non-Unique Daughters Hero there as anointed. Inherited Exalted abilities remain available as specified by that rule.','A destroyed anointed unit permits a replacement appointment and the stated inheritance of Exalted abilities.'),
 f(D,'Strident War Cry','charge','When an anointed unit declares Charge, choose friendly non-Hero Daughters wholly within 12 inches, unengaged and not having charged this turn. If the anointed unit charges, that ally may immediately Charge afterwards, even outside your charge phase, with charge re-rolls this phase.','An eligible nearby ally can charge in succession with re-rolls if the anointed unit completes its charge.',{...army,...reaction('You declare Charge for an anointed unit.')}),
 f(D,'Blood Rites','reference','Count at most one rite per destroyed unit. Qualify when: an enemy destroyed this turn took anointed combat damage; friendly anointed is destroyed; a friendly unit contesting your controlled objective is destroyed; your Daughters attacks destroy an enemy that contested an objective you do not control this phase; or a destroyed unit was within 3 inches of a Place of Power at the phase’s start.','Qualifying destroyed units generate at most one rite each through the specified combat, objective or Place of Power conditions.'),
 f(D,'Blessings of Khaine','end','If any blood rite occurred this turn, activate one inactive blessing: +1 combat hit; +1 combat wound; +3 inches Move; Ward (5+) for units that charged this turn; -1 incoming shooting hit; retreat then shoot or charge; or +1 casting and chanting. Active blessings apply to friendly Daughters and may coexist.','A qualifying rite activates another lasting army blessing; only an inactive blessing can be chosen.',{...army,...end}),
 form(D,'Coven of Blood','The Breath of Khaine','reference','While every model of a friendly Daughters unit contests an objective you control, those models are invisible to enemies more than 9 inches away.','The required controlled-objective position hides eligible models from distant enemies.'),
 form(D,'Cold-Hearted Murderers','Bloody-handed Worshippers','combat','When an anointed unit declares Fight, friendly non-Hero Daughters in combat range that have not fought this turn may fight immediately afterwards. Their melee weapons gain Crit (Auto-wound) this turn, or Crit (Mortal) if they already had that ability.','An eligible nearby ally may fight in succession with a conditional upgrade to its melee critical ability.',reaction('You declare Fight for an anointed unit.')),
 form(D,'Frenzied Devotees','Heretic’s Bane','start','Choose an enemy Wizard or Priest on the battlefield. Roll per objective you control; each 3+ gives it -1 casting and chanting this turn.','Controlled objectives generate dice that can worsen a selected enemy caster’s casting and chanting.',{...army,...enemy,window:'start'}),
 form(D,'Fervent Ritualists','Final Frenzy','end','Friendly Daughters contesting objectives regain up to D3 slain models if their Health is 2 or less, otherwise up to one model.','Eligible objective-contesting allies regain models according to their Health.',{...army,...end}),
 form(D,'Coven Zealots','Higher Purpose','end','Each friendly Daughters Aelf Infantry unit regains D3 slain models.','Eligible allied Aelf Infantry each regain D3 slain models.',{...army,...end}),
 form(D,'Arena Veterans','Graceful Elusion','combat','For this phase, friendly Daughters Aelf Infantry have Ward (5+) until they have used Fight.','Eligible allied Infantry have Ward (5+) until they fight.'),
 f(I,'Twin Tides','any','When friendly Akhelians declare Shoot or Fight, after resolution choose visible friendly Namarti wholly within 12 inches that have not used Attack this phase. They may use the matching Shoot or Fight immediately, gaining +1 weapon Attack this phase but targeting only enemies that the Akhelians attacked this phase.','An eligible nearby ally may attack in succession with extra weapon Attacks and a restricted set of enemy targets.',{...army,phases:['shooting','combat'],...reaction('You declare an Attack for friendly Akhelians in a shooting or combat phase.')}),
 f(I,'Concealing Tide','hero','Requires no other Tidal use this round and no use of this tide last round. For this round, incoming attacks against friendly Idoneth that have not used any Charge abilities this turn suffer -1 to hit.','A qualifying tide gives eligible non-charging allies protection from incoming hit rolls.',tide),
 f(I,'Swift Tide','hero','Requires Concealing Tide last round and no other Tidal use this round. Friendly Idoneth may run and still shoot or charge for this round.','A qualifying tide permits allies to both run and shoot or charge.',tide),
 f(I,'Sea’s Embrace','hero','Requires Swift Tide last round and no other Tidal use this round. Friendly Idoneth gain Strike-first this turn.','A qualifying tide gives allies Strike-first.',{...tide,...you}),
 f(I,'Unpredictable Tide','hero','Requires no use of this tide last round and no other Tidal use this round. Reposition friendly unengaged Idoneth wholly within 7 inches of an edge and more than 9 inches from enemies.','A qualifying tide repositions an eligible unengaged ally near an edge and away from enemies.',{...tide,...you}),
 f(I,'Inexorable Tide','hero','Requires Unpredictable Tide last round and no other Tidal use this round. Weapons attacking friendly Idoneth lose 1 Rend for this round.','A qualifying tide reduces incoming weapon Rend.',tide),
 f(I,"Storm's Wrath",'hero','Requires Inexorable Tide last round and no other Tidal use this round. Friendly Idoneth gain melee Crit (Mortal) this turn.','A qualifying tide gives allies melee Crit (Mortal).',{...tide,...you}),
 form(I,'Namarti Corps','Surge Forward','reference','Friendly Namarti wholly within 12 inches of friendly Akhelians re-roll run and charge rolls.','Eligible allies near the required support re-roll run and charge rolls.'),
 form(I,'Isharann Council','Wisdom of the Deep','reference','Friendly Isharann within combat range of another friendly Isharann gain +1 casting, ritual and lurelight rolls.','Eligible nearby support improves casting, ritual and lurelight rolls.'),
 form(I,'Akhelian Beastmasters','Ferocious Predators','reference','Friendly Akhelians gain +1 to combat hit rolls with Companion weapons.','Eligible allies improve Companion combat hit rolls.'),
 form(I,'Soul-raid Ambushers','Fade Like Mist','reference','Unpredictable Tide may choose up to two eligible targets instead of one.','The specified repositioning tide gains a second eligible target.'),
 form(I,'Deep-sea Stalkers','Outflank the Enemy','reference','Friendly Idoneth wholly within 9 inches of an edge gain +2 inches Move. Incoming attacks against them suffer -1 to hit if they have not charged this turn.','Eligible allies near an edge gain extra Move and conditional hit-roll protection.'),
 form(I,'Ethersea Predators','Blood in the Water','end','If any friendly or enemy unit was destroyed this turn, spend 1 CP to replace a destroyed friendly Akhelian Allopex identically, wholly within 9 inches of an edge and more than 9 inches from enemies.','A qualifying destruction permits a 1 CP identical replacement near an edge.',{type:'Army command',cost:1,...end}),
 f(K,'Skyvessel Cover','reference','Friendly Kharadron Infantry that have not charged this turn gain -1 to incoming hit rolls while wholly within 6 inches of a friendly Arkanaut Ironclad or Frigate that has also not charged this turn.','Eligible nearby ships protect non-charging allied Infantry from incoming hit rolls.'),
 f(K,'Flying High','deployment','Choose a friendly Skyvessel in a regiment with no deployed units, and regiment units up to its printed Transport Capacity. Deploy all selected units in reserve in the clouds.','Deploy an eligible ship and regiment passengers in airborne reserve, respecting its transport limits.',armyBattle),
 f(K,'The Flagship','deployment','Choose a friendly Skyvessel, including one in reserve, as Flagship for the battle. If it lacks a Great Endrinwork, give it one. This happens at deployment rather than army composition.','Designate a Flagship and conditionally give it a Great Endrinwork.',armyBattle),
 f(K,'Descend from the Clouds','movement','Bring a friendly Skyvessel from the clouds onto the battlefield more than 9 inches from enemies. Set accompanying reserve units wholly within 6 inches of it and more than 9 inches from enemies.','Bring an eligible reserve ship and its accompanying units onto the battlefield with the required spacing.',you),
 f(K,'Transport Skyfarers','movement','When a friendly Skyvessel declares a non-Charge Move, select unengaged units wholly within 6 inches up to its Transport Capacity, excluding units already transported this turn. Remove them; after the ship moves, set each wholly within 6 inches and outside combat. They count as transported and cannot charge this turn.','A ship move transports eligible nearby units under its capacity and arrival limits, preventing them charging.',{...you,...reaction('You declare a non-Charge Move for a friendly Skyvessel.')}),
 form(K,'Pioneers and Scavengers','Gritty Fortune-hunters','reference','Friendly Vongrim Harpoon Crew and Salvagers have Ward (6+) while contesting an objective.','Eligible objective-contesting allies have Ward (6+).'),
 form(K,'Veteran Ground Troops','Entrenched Crews','round','Choose up to three friendly Arkanaut Company units. This round, while not set up this round and not moved this turn, weapons attacking them lose 1 Rend.','Up to three eligible stationary allies reduce incoming weapon Rend, subject to setup restrictions.',{...army,window:'start'}),
 form(K,'Rapid Redeployment Squadron','Extra Rappel Anchors','reference','Friendly Grundstok Gunhaulers may transport up to two friendly Kharadron Infantry units with at most six combined models instead of one unit with at most 5 models.','Improve the specified ships’ transport limits to two Infantry units and six combined models.'),
 form(K,'Endrineers Guild Expeditionary Force','Special Procurement','deployment','Choose a friendly non-Unique Kharadron Hero without an artefact, including one in reserve. Give it an artefact from Inventions of the Sky-ports or Ingenious Innovations at deployment, rather than army composition.','An eligible Hero receives an artefact from the specified lists at deployment.',armyBattle)
 ];
 const damaged=(text,name='Battle Damaged')=>a(name,'reference',text,'',{quizEligible:false});
 const units={
 'Morathi-Khaine':[
 a('The Iron Heart of Khaine','reference','After a blood rite’s destroying ability resolves, choose one: hide this unit from enemies outside its combat range until your next turn; heal D6 on it or friendly Shadow Queen; let friendly Shadow Queen Normal Move or Retreat despite previous Core use (a retreat prevents later Fight in that combat phase); reposition this unit more than 9 inches from enemies; or set its Control to 5 and friendly Shadow Queen’s to 15 this turn.','A qualifying rite grants a chosen protection, healing, movement, repositioning or control effect.'),
 a('Divine Matriarch','hero','A visible friendly Daughters Priest or Wizard wholly within 12 inches gains +1 casting and chanting until your next turn.','An eligible nearby caster gains +1 casting and chanting.',you),
 a('Surge of Hatred','hero','Cast 7: choose friendly Shadow Queen wholly within 12 inches and engaged, or visible friendly non-Hero Daughters there and engaged. The Queen immediately Fights; otherwise each enemy engaged with the target takes D3 mortal damage.','An eligible engaged ally either fights immediately or causes mortal damage to its engaged enemies, according to target type.',{...you,type:'Spell'})
 ],
 'The Shadow Queen':[
 damaged('At 10 or more allocated damage points, Heartrender has 5 Attacks.'),
 a('Two Bodies, One Soul','hero','Usable even while destroyed. After at least three uses of Blessings of Khaine this battle, replace a destroyed friendly Morathi-Khaine or Shadow Queen identically within 3 inches of a friendly Morathi-Khaine or Shadow Queen.','The required blessing-use threshold permits an identical replacement beside the surviving eligible partner.',{...armyBattle,...you}),
 a('Coils of the Shadow Queen','combat','Clear all previous constricted statuses. On 3+, an engaged enemy Hero or Monster is constricted until your next turn while engaged with this unit; this unit scores combat critical hits on 5+ against it.','An eligible engaged Hero or Monster can become constricted, improving this unit’s critical-hit threshold against it.',army),
 a('Crown of Serpents','combat','Against an engaged enemy, roll five dice, adding 2 per die if constricted. Each 5+ chooses a different effect, once per effect per turn: -1 combat hit, -1 combat wound, random melee Damage rolls count as unmodified 1, D3 mortal damage, or no healing/model returns. Effects last this turn.','Five dice can impose distinct attack, random-Damage, mortal-damage or restoration penalties, improved against a constricted target.')
 ],
 'Melusai Ironscale':[a('Ironscale’s Fury','combat','Exalted: friendly Daughters in combat range retaliate this phase. Per model slain by a combat attack, roll one die, or two for Blood Sisters or Stalkers; each 5+ causes 1 mortal damage to the attacker.','Eligible nearby slain allied models retaliate on 5+, with more dice for the specified unit types.',army)],
 'Bloodwrack Medusa':[
 a('Exsanguinating Glare','shooting','Choose an engaged enemy if this unit is engaged, otherwise a visible enemy within 12 inches. On D3 2+, deal that much mortal damage; if any models are slain, also deal mortal damage equal to the target’s Health.','An eligible enemy takes D3 mortal damage on 2+, with additional Health-based damage if models are slain.',{...army,...you}),
 a('Arcane Resonance','reference','Exalted: gain +1 to casting rolls for Summon abilities and +1 banishment.','Gain better summoning casting rolls and banishment rolls.')
 ],
 'Hag Queen':[a('Catechisms of Violence','combat','Exalted: this turn, whenever visible friendly Daughters wholly within 12 inches finish a Fight, a chosen visible friendly Daughters Priest wholly within 12 inches gains one ritual point.','Eligible nearby allied fights generate ritual points for an eligible nearby Priest.',army)],
 'Slaughter Queen':[a('Fanatical Blademaster','hero','Exalted: on 3+, visible friendly Daughters wholly within 12 inches gain one inactive blessing’s effect until your next turn as if active. Choose two instead if Blessings of Khaine has been used at least three times this battle.','On 3+, an eligible ally receives otherwise-inactive blessing effects, with extra choice at the required use threshold.',{...army,...you})],
 'High Gladiatrix':[a('Paragon of Slaughter','combat','Exalted: visible friendly Daughters Infantry wholly within 12 inches gain +1 melee Rend this turn, automatically if this unit is engaged or otherwise on 3+.','An eligible nearby Infantry ally gains melee Rend, automatically with an engaged user or otherwise on 3+.',{...army,...you})],
 'Blood Hags':[
 a('Wicked Wardens','reference','While wholly within 12 inches of friendly Hag Queen or Slaughter Queen on Cauldron of Blood, or Shrine of Dark Tribute, this unit gains melee Anti-charge (+1 Rend).','Eligible nearby support grants melee Anti-charge (+1 Rend).'),
 a('Crimson Offerings','end','When declaring Blessings of Khaine, if this unit’s combat attacks destroyed an enemy this turn, choose two blessings instead of one.','A qualifying combat kill increases the blessing choice from one to two.',{...army,...reaction('You declare Blessings of Khaine.')})
 ],
 'Krethusa the Croneseer':[
 a('The Croneseer','reference','After each blood rite’s destroying ability resolves, gain a prophecy token. At two tokens, enemies cannot target this unit with shooting or spells; at three, re-roll unmodified chanting 1s; at four, incoming attacks fail on unmodified hit rolls of 1–4.','Accumulated prophecy tokens progressively grant targeting protection, chanting re-rolls and hit-roll protection.'),
 a('Omens of Doom','hero','Chant 4: choose one effect, or two different effects on 10+: a visible enemy Wizard/Priest within 18 inches loses 1 power level until your next turn; visible friendly Daughters Infantry wholly within 12 inches Normal Move and count as having run this turn; or a visible enemy within 12 inches cannot score critical hits until your next turn.','Choose caster suppression, allied movement counting as running, or enemy critical-hit denial; a stronger chant permits two effects.',{...you,type:'Prayer'})
 ],
 'Maleneth Witchblade':[
 a('Vial of Secrets','reference','Incoming attacks fail on unmodified hit rolls of 1–4 and end their attack sequence.','Incoming attacks fail on unmodified hit rolls of 1–4.'),
 a('Hidden Agent','deployment','Deploy this previously undeployed unit in reserve in hiding.','Deploy this unit in the named hidden reserve.'),
 a('Strike from the Shadows','combat','From hiding, choose friendly Infantry with at least five models. On 3+, set up wholly within 6 inches of them, in combat, gaining Strike-first this turn. On failure remain hidden and automatically pass the next use.','Arrive from hidden reserve near eligible Infantry and in combat with Strike-first on 3+, with an automatic next attempt following failure.')
 ],
 'Hag Queen on Cauldron of Blood':[
 a('Wrathful Repulsion','combat','Exalted: visible friendly Daughters wholly within 12 inches and engaged with an enemy that charged this turn gain Ward (5+) this turn. Choose a second eligible target if friendly Slaughter Queen on Cauldron of Blood is on the battlefield.','Eligible nearby allies gain Ward (5+), with a second target if the required support exists.',army),
 a('Roaring Idol','hero','On 3+, a friendly Daughters Manifestation wholly within 12 inches cannot be targeted by enemy Banish abilities until your next turn.','On 3+, protect an eligible nearby Manifestation from enemy banishment targeting.',{...army,...you})
 ],
 'Slaughter Queen on Cauldron of Blood':[
 a('Consecrated Revulsion','reference','Visible friendly Daughters Infantry wholly within 12 inches gain +1 to save rolls.','Eligible nearby visible Infantry allies gain +1 to saves.'),
 a('Icon of Slaughter','reference','Exalted: friendly Daughters wholly within 12 inches make three extra rally rolls. If friendly Hag Queen on Cauldron of Blood is on the battlefield, also gain D3 extra rally points.','Eligible nearby allies gain extra rally dice and conditional extra rally points.')
 ],
 'Bloodwrack Shrine':[
 a('Born of Slaughter','hero','Cast 6 only if fewer friendly Avatars of Khaine than friendly Bloodwrack Shrines are on the battlefield. Summon an Avatar wholly within 12 inches, visible to the caster and more than 9 inches from enemies.','The required relative unit-count condition permits summoning an Avatar with the stated spacing.',{...you,type:'Spell'}),
 a('Aura of Agony','hero','Exalted: until your next turn, enemy Manifestations cannot be set up within 12 inches and this unit has Ward (4+) against mortal damage from spells, prayers and Manifestation abilities.','Prevent nearby enemy Manifestation setup and gain wards against specified magical mortal damage.',{...army,...you}),
 a('Agonising Spasms','shooting','After Shoot entirely at one enemy that lost models to those attacks, on 3+ cap that enemy’s control score at 1 this turn.','A qualifying concentrated shooting kill permits a 3+ roll to cap the victim’s control score.',reaction('You declare Shoot for this unit.'))
 ],
 'Blood Sisters':[a('Crystal Touch','combat','Roll no greater than an engaged enemy Infantry or Cavalry unit’s Health to give it Strike-last this turn.','An eligible engaged enemy gains Strike-last if the die does not exceed its Health.',army)],
 'Blood Stalkers':[a('Barbed Arrows','shooting','After Shoot entirely at one enemy, on 3+ it rolls one fewer charge die, minimum one, until your next turn. Add 1 if another friendly Blood Stalkers unit shot entirely at it this turn.','Concentrated shooting can reduce charge dice on an adjusted 3+, with a focus-fire bonus.',{...army,...reaction('You declare Shoot for this unit.')})],
 'Witch Aelves':[a('Frenzied Fervour','reference','If this unit charged this turn, melee weapons gain +1 Rend.','The charge condition grants +1 melee Rend.')],
 'Sisters of Slaughter':[a('Dance of Death','combat','An engaged enemy that charged this turn suffers -1 to combat hit and wound rolls for the rest of the turn.','An eligible engaged charging enemy suffers worse combat hit and wound rolls.',army)],
 'Khinerai Heartrenders':[a('Fire and Flight','shooting','After this unit’s declared Shoot resolves, move 2D6 inches without entering combat during any part of the move.','A shooting unit may move 2D6 inches while staying outside combat.',{...army,...reaction('You declare Shoot for this unit.')})],
 'Khinerai Lifetakers':[a('Fight and Flight','combat','If engaged, move 12 inches through enemy combat ranges, ending outside combat. Roll D3 for each enemy passed across; on 2+, deal that much mortal damage.','An engaged unit moves out of combat and can cause D3 mortal damage on 2+ to crossed enemies.',army)],
 'Doomfire Warlocks':[a('Outmanoeuvre','reference','When this unit Redeploys, optionally replace its distance roll of 1–3 with 4.','Replace a low Redeploy distance with 4 if desired.')],
 'Khainite Shadowstalkers':[a('Shadow Leap','movement','Reposition this unit more than 9 inches from enemies.','Reposition this unit away from enemies.',{...army,...you})],
 'Shrine of Dark Tribute':[
 a('Call to Murder','hero','Deactivate one active blessing, then activate an inactive blessing. This does not count as using Blessings of Khaine.','Swap an active blessing for an inactive one without counting as use of the main blessing ability.',you),
 a('In Dark Communion','hero','Choose friendly Daughters Wizard or Priest within 3 inches. Until this terrain uses this again or leaves the battlefield, that caster may re-roll one casting or chanting roll each turn.','An eligible nearby caster gains a limited re-roll while its communion status lasts.',you)
 ],
 'Volturnos, High King of the Deep':[
 a('Cealith, the High King’s Shield','reference','This unit has Ward (3+) against mortal damage from spells, prayers and Manifestation abilities.','Gain Ward (3+) against the specified magical mortal damage.'),
 a('First Among Akhelians','reference','Other friendly Akhelians wholly within 12 inches gain +1 combat hit rolls.','Eligible nearby allies gain +1 combat hit rolls.'),
 a('Supreme Lord of Tides','combat','Up to three other friendly Idoneth wholly within 12 inches gain +1 melee Attack this turn.','Up to three other eligible nearby allies gain +1 melee Attack.',battle)
 ],
 'Eidolon of Mathlann, Aspect of the Sea':[
 a('Dormant Energies','reference','Add 1 to casting rolls for this unit.','This unit gains +1 casting.'),
 a('Tsunami of Terror','hero','Cast 7: up to three different visible enemies within 12 inches suffer -1 to saves against combat attacks until your next turn.','Up to three eligible visible enemies suffer worse saves against combat attacks.',{...you,type:'Spell'}),
 a('Vengeful Waves','charge','If this unit has not charged this turn, on 3+ an engaged enemy cannot use commands this turn.','On 3+, an eligible engaged enemy loses command access under the no-charge condition.',army),
 a('Tranquility of the Abyss','reference','Ignore negative control-score modifiers for friendly Idoneth wholly within 12 inches.','Eligible nearby allies ignore negative control-score modifiers.')
 ],
 'Eidolon of Mathlann, Aspect of the Storm':[
 a('Crashing Upon the Foe','reference','This unit may retreat without retreat mortal damage and still charge in the same turn.','This unit may both retreat and charge without retreat mortal damage.'),
 a('Pulled Into the Depths','charge','On 3+, an enemy Hero engaged with this unit gains Strike-last this turn.','On 3+, an engaged enemy Hero gains Strike-last.',army),
 a('Drench With Hate','reference','Friendly Idoneth wholly within 12 inches gain +1 combat wound rolls.','Eligible nearby allies gain +1 combat wound rolls.')
 ],
 'Akhelian King':[
 a('Wave Rider','charge','After charging this phase, an enemy within 1 inch takes D3 mortal damage on 2+. On success, this unit’s Akhelian Royal Weapons also gain +1 Rend against that enemy this turn.','On 2+, an eligible nearby enemy takes D3 mortal damage and this unit’s relevant weapons gain Rend against it.'),
 a('Crest of the Wave','combat','If this unit charged this turn, other friendly Idoneth gain +1 melee Rend for attacks against enemies engaged with this unit.','A qualifying charge improves allies’ melee Rend against enemies engaged with this unit.',army)
 ],
 'Akhelian Thrallmaster':[
 a('Akhelian Insights','reference','Friendly Namarti wholly within 12 inches gain melee Crit (2 Hits).','Eligible nearby allies gain melee Crit (2 Hits).'),
 a('Thrallmaster','combat','When this unit declares Fight, friendly Namarti Thralls in combat range that have not fought this turn may fight immediately afterwards.','An eligible nearby ally may fight in succession.',reaction('You declare Fight for this unit.'))
 ],
 'Ikon of the Sea':[
 a('Rapid Approach','reference','This unit may run and still charge in the same turn.','This unit may both run and charge.'),
 a('The Surging Sea','charge','This unit and up to one friendly Idoneth in combat range gain one extra charge die this turn, maximum three.','This unit and an eligible nearby ally gain an extra charge die, capped at three.',{...army,...you})
 ],
 'Ikon of the Storm':[
 a('Whirlpool’s Fury','reference','Enemies engaged with this unit cannot Retreat. Friendly units wholly within 12 inches may retreat and still shoot or charge; friendly Idoneth wholly within 12 inches also avoid retreat mortal damage.','Trap engaged enemies and grant nearby allies retreat follow-up permissions, with a faction-specific retreat-damage exemption.'),
 a('Storm of Blades','combat','This unit may Fight twice this phase, gaining Strike-last after the first Fight for the rest of the turn.','Fight twice with a Strike-last drawback.',battle)
 ],
 'Isharann Soulrender':[
 a('Hangman’s Knot','combat','Roll 2D6 against an engaged enemy Hero; beating its Health automatically destroys it.','A 2D6 result above an engaged Hero’s Health destroys it.'),
 a('Lurelight','end','Choose up to three different friendly Namarti wholly within 12 inches, with no target chosen twice per turn. Roll D3 each; on 2+, return that many slain models.','Up to three eligible nearby allies regain models on D3 rolls of 2+, without duplicate targets.',end)
 ],
 'Isharann Soulscryer':[a('Finder of Ways','hero','When declaring Unpredictable Tide or Steed of Tides, replace their normal setup with wholly within 12 inches of this unit and more than 7 inches from enemies.','Replace the specified abilities’ arrival placement with nearby setup and a different enemy separation.',reaction('You declare Unpredictable Tide or Steed of Tides.'))],
 'Isharann Tidecaster':[a('Master of the Ethersea','hero','On an Isharann ritual roll of 3+, choose until your next turn: enemies must be within 12 inches to target friendly Idoneth with shooting; friendly Idoneth gain +1 run and charge; or every enemy Retreat causes D3 mortal damage after resolution.','On 3+, choose allied shooting protection, movement-roll bonuses, or enemy retreat punishment.',{...army,...you})],
 'Lotann, Warden of the Soul Ledgers':[
 a('Catalogue of Souls','reference','Each destroyed enemy unit gives this unit one soul-quota token.','Destroyed enemy units generate soul-quota tokens.'),
 a('Fount of Willpower','hero','When friendly Isharann wholly within 12 inches declare a spell, remove one soul-quota token to re-roll the casting roll.','Spend a required token to re-roll an eligible nearby ally’s casting roll.',{frequency:'Once per turn, unit',...reaction('You declare a spell for friendly Isharann wholly within 12 inches.')}),
 a('Empowered by Memory','hero','Cast 7: visible friendly Idoneth wholly within 18 inches gain melee Crit (Auto-wound) this turn.','An eligible visible ally gains melee Crit (Auto-wound).',{...you,type:'Spell'})
 ],
 'Mathaela, Oracle of the Abyss':[
 a('Crushing Pressure','hero','Cast 7 at a visible enemy within 18 inches. Roll dice equal to its Health, capped at ten; each 4+ causes 1 mortal damage.','An eligible visible enemy risks mortal damage on Health-based dice capped at ten.',{...you,type:'Spell'}),
 a('Siren Song of the Abyss','combat','Up to three friendly Idoneth wholly within 12 inches gain +1 Companion weapon Attack this turn.','Up to three eligible nearby allies gain +1 Companion weapon Attack.')
 ],
 'Akhelian Allopex':[
 a('Bloodthirsty Predators','reference','Allopex’s Ferocious Bite gains +1 Attack while within 6 inches of any damaged enemy or any enemy that lost models this turn.','The relevant bite gains an Attack near an eligible damaged or depleted enemy.'),
 a('Ensnared','shooting','On 3+, an enemy Monster or Cavalry unit damaged by this unit’s shooting this turn rolls one fewer charge die, minimum one, until your next turn.','On 3+, an eligible shooting victim loses one charge die, to a minimum of one.')
 ],
 'Akhelian Leviadon':[
 a('Void Drum','reference','Friendly Idoneth wholly within 6 inches have Ward (5+).','Eligible nearby allies have Ward (5+).'),
 a('Crushing Charge','charge','After charging this phase, choose enemy Infantry within 1 inch. Roll D6, adding 1 if they have more than ten models. On 3+, cause mortal damage equal to the adjusted result.','On an adjusted 3+, eligible nearby Infantry take die-result mortal damage, with a bonus against larger units.',army),
 damaged('At 10 or more allocated damage points, Leviadon’s Scythed Fins and Crushing Jaws has 5 Attacks.')
 ],
 'Akhelian Ishlaen Guard':[
 a('Galv-shields','reference','This unit has Ward (5+) if it charged this turn.','The charge condition grants Ward (5+).'),
 a('Biovoltaic Barrier','combat','On 3+, an engaged enemy’s weapons lose 1 Attack this turn.','On 3+, an engaged enemy loses one weapon Attack.')
 ],
 'Akhelian Morrsarr Guard':[a('Biovoltaic Blast','charge','After charging this phase, choose an enemy within 1 inch. Roll per model in this unit, adding 1 per die if the target has more models; each 3+ causes 1 mortal damage.','An eligible nearby enemy risks mortal damage per model-count die, improved against a larger target.')],
 'Namarti Reavers':[a('Strike on the Move','reference','This unit may Shoot even if it ran or retreated this turn.','This unit may shoot despite running or retreating.')],
 'Namarti Thralls':[a('Sweeping Blows','combat','After the declared Fight allocates attack damage to any enemies, those enemies’ attacks suffer -1 to wound this turn.','Enemies allocated damage by the qualifying Fight suffer worse wound rolls.',reaction('You declare Fight for this unit.'))],
 'Gloomtide Shipwreck':[
 a('Rise from the Depths','deployment','Use instead of Deploy Faction Terrain. Deploy either two separate features or one feature of two scenery pieces within 3 inches of each other. Each must be wholly in friendly territory and more than 3 inches from objectives and other terrain. A combined feature has Health 14 instead of 7.','Deploy this terrain in the required territory and spacing as separate pieces or a combined feature with altered Health.'),
 a('Guardians of the Deep','reference','Friendly Idoneth Infantry and Cavalry wholly within 6 inches gain +1 to saves.','Eligible nearby Infantry and Cavalry allies gain +1 to saves.'),
 a('Phantasmal Ruin','reference','Models may cross this terrain but cannot be set up or finish moves on it. An enemy finishing a move across it takes D3 mortal damage on 2+.','This terrain cannot host models and can damage enemies crossing it on D3 rolls of 2+.')
 ],
 'Brokk Grungsson, Lord-Magnate of Barak-Nar':[
 a('Command the Fleet','movement','Up to three visible friendly Skyvessels wholly within 24 inches and unengaged may run and still shoot or charge this turn.','Up to three eligible nearby unengaged ships may both run and shoot or charge.',{...battle,...you}),
 a('First Rule of Grungsson','combat','Up to two other friendly Skyfarers within combat range gain +1 melee Attack this turn.','Up to two other eligible nearby allies gain +1 melee Attack.'),
 a('Moustache-mounted Aetherblasters','end','An engaged enemy takes D3 mortal damage on a roll of 2+.','An engaged enemy takes D3 mortal damage on 2+.',end)
 ],
 'Arkanaut Admiral':[
 a('The Admiral’s Flagship','shooting','A friendly Flagship wholly within 12 inches may re-roll one hit roll each time it Shoots this phase.','An eligible nearby Flagship gains one hit re-roll per Shoot.',{...army,...you}),
 a('Bring Every Gun to Bear!','shooting','A friendly Skyvessel wholly within 24 inches gains +1 ranged weapon Attack this turn.','An eligible nearby ship gains +1 ranged weapon Attack.',{...army,...you})
 ],
 'Endrinmaster with Dirigible Suit':[
 a('Mobile Repairs','hero','On 2+, heal a friendly Skyvessel or Zontari Endrin Dock within combat range by 3.','On 2+, an eligible nearby ship or dock heals 3 damage.',you),
 a('Combat Engineers','combat','This unit and up to one friendly Endrinriggers unit wholly within 12 inches gain Crit (2 Hits) for combat attacks against enemies that charged this turn.','This unit and an eligible nearby ally gain combat Crit (2 Hits) against qualifying charging enemies.',army)
 ],
 'Endrinmaster with Endrinharness':[
 a('’Aye Aye, Captain!’','hero','A friendly Skyvessel within combat range may retreat without retreat mortal damage or run and still Shoot this turn.','An eligible nearby ship may shoot despite running or retreating, avoiding retreat mortal damage.',{...army,...you}),
 a('Mobile Repairs','hero','On 2+, heal a friendly Skyvessel or Zontari Endrin Dock within combat range by 3.','On 2+, an eligible nearby ship or dock heals 3 damage.',you)
 ],
 'Aether-Khemist':[
 a('Atmospheric Isolation','reference','Enemies within 9 inches suffer -1 to charge rolls.','Nearby enemies suffer -1 to charge rolls.'),
 a('Aetheric Augmentation','shooting','On 3+, friendly Arkanaut Company wholly within 12 inches gain +1 ranged Rend this turn.','On 3+, an eligible nearby ally gains +1 ranged Rend.',{...army,...you})
 ],
 'Codewright':[a('Advisory Role','hero','Choose up to three visible friendly Skyfarers. On 3+ each gains one effect this turn: +5 control score; +1 run and charge; or retreat without retreat mortal damage and still Shoot.','Up to three eligible visible allies can gain a control, movement-roll or retreat-and-shoot benefit on individual 3+ rolls.',{...army,...you})],
 'Aetheric Navigator':[
 a('Aethersight','reference','This unit can use Unbind as though it had Wizard (1).','This unit can Unbind as Wizard (1).'),
 a('Read the Winds','movement','Reposition an unengaged friendly Skyvessel or Auto-Endrin within combat range more than 9 inches from enemies. For a Skyvessel, optionally reposition this unit wholly within 6 inches of it and more than 9 inches from enemies.','Reposition an eligible nearby ship or drone, optionally taking this unit alongside a ship.',{...army,...you})
 ],
 'Grombrindal, The White Dwarf':[
 a('Armour of Glimril Scales','reference','Replace automatic destruction with D3 allocated damage points that cannot be warded.','Replace automatic destruction with D3 unwardable damage points.'),
 a('Rune Axe of Grimnir','reference','Rune Axe of Grimnir has 7 Attacks if this unit charged this turn.','The relevant axe has 7 Attacks under the charge condition.'),
 a('As Stern as Stone','reference','Friendly Duardin Infantry wholly within 12 inches have Ward (5+).','Eligible nearby Infantry allies have Ward (5+).'),
 a('Living Legend','reference','Friendly Duardin Infantry wholly within 12 inches gain +2 control score.','Eligible nearby Infantry allies gain +2 control score.')
 ],
 'Null-Khemist':[
 a('Protection of the Void','reference','Friendly Skyfarers wholly within 12 inches have Ward (5+) against mortal damage from spells, prayers and Manifestation abilities.','Eligible nearby allies gain Ward (5+) against specified magical mortal damage.'),
 a('Nullsuit','reference','Double this unit’s weapon Damage against Priests, Wizards or Manifestations.','Double weapon Damage against the specified magical targets.')
 ],
 'Drekki Flynt':[
 a('Captain of the Aelsling','deployment','Choose an Arkanaut Frigate in this unit’s regiment as Aelsling. Both can be in reserve. Its Boarding Weapons gain +1 Damage for the battle.','Designate an eligible regiment ship and give its relevant weapons lasting extra Damage.'),
 a('She Can Handle It!','reference','Re-roll run and charge rolls for the Aelsling while wholly within 12 inches of this unit.','The designated ship re-rolls run and charge rolls near this unit.'),
 a('Auxiliary Skyhook','combat','An engaged enemy Monster takes D3 mortal damage on 2+ and suffers -1 to wound with its attacks this turn.','An eligible engaged Monster takes D3 mortal damage on 2+ and suffers worse wound rolls.')
 ],
 'Arkanaut Company':[a('Grizzled Buccaneers','charge','On 3+, immediately Shoot at an engaged enemy that charged this turn. All attacks must target it; Privateer Heavy Weapons gain Shoot in Combat for this phase.','On 3+, immediately shoot a qualifying engaged charging enemy, with the relevant weapons permitted to shoot in combat.',army)],
 'Grundstok Thunderers':[a('Specialist Grundstok Ammunition','shooting','When declaring Shoot, choose Shieldbreaker or Thunderdrakk. If all attacks target one enemy, after resolution roll D6 plus allocated damage. If above its Control, deny its wards with Shieldbreaker or cap its control score at 1 with Thunderdrakk until your next turn.','Concentrated shooting can deny wards or cap control if an adjusted die result beats the target’s Control.',{...army,...you,...reaction('You declare Shoot for this unit.')})],
 'Vongrim Harpoon Crew':[a('Light Endrinpacks','combat','While engaged, move 2D6 inches and finish in combat.','An engaged unit moves 2D6 inches and must remain in combat.',army)],
 'Vongrim Salvagers':[a('Spotter’s Flaregun','combat','Choose an objective within 9 inches. On 3+, friendly Skyfarers gain +1 combat hit rolls against units contesting it this turn; friendly Vongrim Salvagers and Harpoon Crew also gain +1 melee Rend against those targets.','On 3+, eligible allies gain combat hit and conditional melee Rend bonuses against units contesting a chosen objective.',army)],
 'Skywardens':[a('Timed Charges','end','An engaged enemy takes D3 mortal damage on 2+, then this unit may immediately Retreat without retreat mortal damage.','On 2+, damage an engaged enemy and optionally Retreat without retreat mortal damage.',{...army,...end})],
 'Endrinriggers':[a('Emergency Field Repairs','end','Choose a friendly Skyvessel or Zontari Endrin Dock within combat range. Roll per model in this unit: each 4–5 heals the target 1 and each 6 heals it 2.','Per-model repair rolls heal an eligible nearby ship or dock, with stronger healing on 6.',end)],
 'Arkanaut Ironclad':[
 damaged('At 10 or more allocated damage points, Great Sky Ordnance has 4 Attacks.'),
 a('Transport Capacity','reference','This ship transports up to three friendly Kharadron Infantry units with at most 22 models combined.','Transport up to three eligible Infantry units and 22 combined models.'),
 a('Incoming!','combat','Against an engaged enemy that charged this turn, on 2+ cause mortal damage equal to the D6 result.','An eligible engaged charging enemy takes die-result mortal damage on 2+.',army),
 a('Heavy Bomb Racks','movement','Choose a non-Fly enemy passed across this phase. Roll ten dice; each 4+ causes 1 mortal damage.','An eligible crossed non-flying enemy risks mortal damage on ten dice at 4+.',you)
 ],
 'Arkanaut Frigate':[
 damaged('At 10 or more allocated damage points, Heavy Sky Ordnance has 3 Attacks.'),
 a('Transport Capacity','reference','This ship transports up to two friendly Kharadron Infantry units with at most 12 models combined.','Transport up to two eligible Infantry units and 12 combined models.'),
 a('Assault Boat','charge','While unengaged and not having run or retreated, choose unengaged units wholly within 6 inches up to Transport Capacity that have not charged this turn. Roll 2D6 and move this ship up to that distance, ending within half an inch of a visible enemy. If it does, set passengers wholly within its combat range, potentially in combat. Ship and passengers count as charged; passengers cannot use another Core ability this phase. Choose up to one passenger unit for Strike-first this turn.','An eligible ship charges and brings nearby eligible passengers into combat, counting them as charged and optionally granting one Strike-first.',you),
 a('Incoming!','combat','Against an engaged enemy that charged this turn, on 2+ cause mortal damage equal to the D6 result.','An eligible engaged charging enemy takes die-result mortal damage on 2+.',army),
 a('Medium Bomb Racks','movement','Choose a non-Fly enemy passed across this phase. Roll six dice; each 4+ causes 1 mortal damage.','An eligible crossed non-flying enemy risks mortal damage on six dice at 4+.',you)
 ],
 'Grundstok Gunhauler':[
 a('Transport Capacity','reference','This ship transports up to one friendly Kharadron Infantry unit with at most 5 models.','Transport one eligible Infantry unit with up to five models.'),
 a('Long-line Slings','reference','Transport Skyfarers used by this unit may select units in combat.','The specified transport ability may pick engaged passengers for this ship.'),
 a('Light Bomb Racks','movement','Choose a non-Fly enemy passed across this phase. Roll four dice; each 4+ causes 1 mortal damage.','An eligible crossed non-flying enemy risks mortal damage on four dice at 4+.',you),
 a('Aethershot Overwatch','combat','An engaged enemy that charged this turn takes D3 mortal damage on 2+.','An eligible engaged charging enemy takes D3 mortal damage on 2+.',army)
 ],
 'Zontari Endrin Dock':[
 a('Release the Auto-Endrins','deployment','Set up friendly Nullifier, Stuncloud and Grudgeblast Auto-Endrins within friendly territory, wholly within 6 inches of this terrain and more than 9 inches from enemies.','Set up the three specified drones near this terrain in the required territory and enemy spacing.'),
 a('Repair Routines','hero','On 4+, adding 1 with friendly Endrinmaster with Dirigible Suit or Endrinharness within 3 inches of this terrain, heal a friendly Skyvessel within 3 inches by 3.','On an adjusted 4+, an eligible nearby ship heals 3, with a support bonus.',you),
 a('Endrinworks Outpost','hero','Choose a friendly Auto-Endrin or replacement removed from the battlefield. On 4+, adding 1 with friendly Endrinmaster with Dirigible Suit or Endrinharness within 3 inches of this terrain, set up a replacement wholly within 6 inches of this terrain and more than 3 inches from enemies.','On an adjusted 4+, replace an eligible removed drone nearby, with a support bonus.',you)
 ]
 };

 const api={reviewedOn:'2026-12-24 UTC',rules,units,unitFactions:{"Morathi-Khaine": "Daughters of Khaine", "The Shadow Queen": "Daughters of Khaine", "Melusai Ironscale": "Daughters of Khaine", "Bloodwrack Medusa": "Daughters of Khaine", "Hag Queen": "Daughters of Khaine", "Slaughter Queen": "Daughters of Khaine", "High Gladiatrix": "Daughters of Khaine", "Blood Hags": "Daughters of Khaine", "Krethusa the Croneseer": "Daughters of Khaine", "Maleneth Witchblade": "Daughters of Khaine", "Hag Queen on Cauldron of Blood": "Daughters of Khaine", "Slaughter Queen on Cauldron of Blood": "Daughters of Khaine", "Bloodwrack Shrine": "Daughters of Khaine", "Blood Sisters": "Daughters of Khaine", "Blood Stalkers": "Daughters of Khaine", "Witch Aelves": "Daughters of Khaine", "Sisters of Slaughter": "Daughters of Khaine", "Khinerai Heartrenders": "Daughters of Khaine", "Khinerai Lifetakers": "Daughters of Khaine", "Doomfire Warlocks": "Daughters of Khaine", "Khainite Shadowstalkers": "Daughters of Khaine", "Shrine of Dark Tribute": "Daughters of Khaine", "Volturnos, High King of the Deep": "Idoneth Deepkin", "Eidolon of Mathlann, Aspect of the Sea": "Idoneth Deepkin", "Eidolon of Mathlann, Aspect of the Storm": "Idoneth Deepkin", "Akhelian King": "Idoneth Deepkin", "Akhelian Thrallmaster": "Idoneth Deepkin", "Ikon of the Sea": "Idoneth Deepkin", "Ikon of the Storm": "Idoneth Deepkin", "Isharann Soulrender": "Idoneth Deepkin", "Isharann Soulscryer": "Idoneth Deepkin", "Isharann Tidecaster": "Idoneth Deepkin", "Lotann, Warden of the Soul Ledgers": "Idoneth Deepkin", "Mathaela, Oracle of the Abyss": "Idoneth Deepkin", "Akhelian Allopex": "Idoneth Deepkin", "Akhelian Leviadon": "Idoneth Deepkin", "Akhelian Ishlaen Guard": "Idoneth Deepkin", "Akhelian Morrsarr Guard": "Idoneth Deepkin", "Namarti Reavers": "Idoneth Deepkin", "Namarti Thralls": "Idoneth Deepkin", "Gloomtide Shipwreck": "Idoneth Deepkin", "Brokk Grungsson, Lord-Magnate of Barak-Nar": "Kharadron Overlords", "Arkanaut Admiral": "Kharadron Overlords", "Endrinmaster with Dirigible Suit": "Kharadron Overlords", "Endrinmaster with Endrinharness": "Kharadron Overlords", "Aether-Khemist": "Kharadron Overlords", "Codewright": "Kharadron Overlords", "Aetheric Navigator": "Kharadron Overlords", "Grombrindal, The White Dwarf": "Kharadron Overlords", "Null-Khemist": "Kharadron Overlords", "Drekki Flynt": "Kharadron Overlords", "Arkanaut Company": "Kharadron Overlords", "Grundstok Thunderers": "Kharadron Overlords", "Vongrim Harpoon Crew": "Kharadron Overlords", "Vongrim Salvagers": "Kharadron Overlords", "Skywardens": "Kharadron Overlords", "Endrinriggers": "Kharadron Overlords", "Arkanaut Ironclad": "Kharadron Overlords", "Arkanaut Frigate": "Kharadron Overlords", "Grundstok Gunhauler": "Kharadron Overlords", "Zontari Endrin Dock": "Kharadron Overlords"}};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.WarPlannerAosFifthExpansion=api;
})(typeof window!=='undefined'?window:globalThis);
