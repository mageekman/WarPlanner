/* Original unit-study summaries. Partial AoS 4th-edition reference coverage;
   no profiles, points, lore or source prose are imported. */
(function(root){
 'use strict';
 const any=['deployment','round','start','hero','movement','shooting','charge','combat','end'];
 const a=(id,name,phase,summary,quizEffect,extra={})=>({id,name,phase,summary,quizEffect,abilityName:name,window:phase==='reference'?'reference':'during',frequency:phase==='reference'?'Passive':'Follow Rules of One and any printed limits.',...extra});
 const reaction=(trigger,extra={})=>({window:'reaction',trigger,...extra});
 const army={frequency:'Once per turn, army'};
 const battle={frequency:'Once per battle, unit',limit:'battle',limitScope:'unit'};
 const armyBattle={frequency:'Once per battle, army',limit:'battle'};
 const dispersed=()=>a('dispersed-formation','Dispersed Formation','reference','This unit has a coherency range of 2 inches.','This unit has a 2-inch coherency range.');
 const damaged=(id,weapon,value)=>a(id,'Battle Damaged','reference','At 10 or more allocated damage points, this unit’s '+weapon+' has '+value+' Attacks.','',{quizEligible:false});
 const ruination=()=>a('ruination','Ruination Chamber','any','When a non-Core ability targets this unit, roll D6. On 4+, that ability has no effect on this unit.','On 4+, this unit ignores the ability’s effect.',{...army,phases:any,...reaction('A non-Core ability targets this unit.')});
 const vanguard=()=>a('sce-vanguard','Vanguard Chamber','hero','For the rest of the turn, this unit can shoot and charge despite having run or retreated this turn.','This unit can shoot and charge despite running or retreating.',{...army,owner:'you'});
 const extremis=()=>a('sce-extremis','Extremis Chamber','combat','Each unmodified save roll of 6 against a combat attack causes 1 mortal damage to the attacker after its Fight ability finishes.','Unmodified combat save rolls of 6 cause mortal damage to the attacker.',reaction('A combat attack targeting this unit produces an unmodified save roll of 6.'));
 const ordained=()=>a('sce-ordained','Ordained Quest','deployment','Mark an objective wholly outside friendly territory as questmarked for your army.','An objective wholly outside friendly territory becomes questmarked.',armyBattle);
 const hisWill=()=>a('sce-his-will','His Will Be Done','reference','While contesting a questmarked objective, this unit gains +3 control and Ward (5+).','This unit receives +3 control and Ward (5+) on a questmarked objective.');
 const impact=()=>a('impact','Blazing Impact','movement','If set up using Scions of the Storm this turn, choose up to three enemies within 10 inches. Roll D3 for each; on 2+, inflict that much mortal damage.','Up to three nearby enemies can each suffer D3 mortal damage on 2+.',{owner:'you'});
 const units={
  'Lord Kroak':[
   a('ser-meditations','Astral Meditations','reference','While this unit is on the battlefield, count one additional witnessed asterism for friendly abilities.','Count one additional witnessed asterism for friendly abilities.'),
   a('ser-ages','Dead for Innumerable Ages','reference','The first time this unit would be destroyed, instead ignore remaining damage and heal it 12. Thereafter it can use only Spell, Unbind and Banish abilities; its passive effects still apply. Enemies can ignore its combat range for movement, charging and setup, but cannot set up on it. If healing is prevented, it is destroyed instead.','The first lethal event can be replaced by healing, followed by lasting ability and enemy-movement exceptions.'),
   a('ser-master-order','Supreme Master of Order','reference','This unit gains +2 to casting. Other visible friendly Seraphon Wizards wholly within 12 inches gain +1 to casting.','This unit gains +2 to casting and supports nearby visible friendly Wizards with +1.'),
   a('ser-might','Might of the Old Ones','hero','Cast 7: choose visible friendly Seraphon wholly within 12 inches. Per witnessed asterism, choose an effect until your next turn: enemies in combat with it pay an extra CP for commands; it gains Ward (5+); it gains +1 to charge; or it gains 3 inches of pile-in distance while wholly within 6 inches of a visible friendly Slann.','A selected friendly unit can gain command-cost pressure, Ward (5+), charge support or conditional extra pile-in distance.',{type:'Spell',owner:'you'})
  ],
  'Slann Starmaster':[
   a('attendants','Priestly Attendants','hero','When this unit declares a spell in your turn, remove ritual points from a visible friendly Seraphon Priest within 12 inches. Each point adds 1 to that casting roll. This can repeat in the phase, but only once per spell.','Ritual points from a nearby visible Priest can improve this unit’s casting roll.',{owner:'you',frequency:'Once per spell ability',...reaction('You declare a Spell ability for this unit in your turn.')}),
   a('guided-stars','Guided by the Stars','round','With at least four witnessed asterisms, up to three unengaged friendly Seraphon units can each use Normal Move as in your movement phase.','Up to three eligible unengaged units can use Normal Move, subject to the asterism threshold.',{...armyBattle,window:'start'}),
   a('will-slann','Will of the Slann','hero','Cast 6: until your next turn starts, while this unit contests an objective, other visible friendly Seraphon wholly within 9 inches also count as contesting it.','Nearby visible friendly units can also count as contesting this unit’s objective.',{owner:'you',type:'Spell'})
  ],
  'Saurus Astrolith Bearer':[
   a('revivify','Revivifying Energies','hero','A friendly Seraphon unit wholly within 12 inches receives three extra rally dice when it uses Rally.','An eligible nearby friendly unit gains three extra rally dice.',reaction('An eligible friendly unit uses Rally.')),
   a('cupped-hands','Cupped Hands of the Old Ones','any','When a visible friendly Seraphon unit wholly within 12 inches is targeted by a non-Core ability, roll D6 plus witnessed asterisms. On 6+, that ability has no effect on the target.','A roll enhanced by witnessed asterisms can let the target ignore the ability’s effect.',{...army,phases:any,...reaction('A visible friendly Seraphon unit wholly within 12 inches is targeted by a non-Core ability.')})
  ],
  'Saurus Oldblood on Carnosaur':[
   damaged('ser-oldblood-damaged','Carnosaur’s Jaws and Claws',4),
   a('bloodroar','Bloodroar','reference','If this unit charged this turn, enemy non-Monster units in combat with it suffer -5 control.','Eligible enemies in combat with this unit suffer -5 control, subject to the charge condition.'),
   a('inspire','Inspire Carnage','combat','After this unit’s Fight resolves, up to three other visible friendly Seraphon in combat and wholly within 12 inches may pile in. Each then selects an enemy it is fighting and rolls D3; on 2+, inflict mortal damage equal to that roll.','Up to three other eligible friendly units can pile in and potentially inflict D3 mortal damage.',{...army,...reaction('You declare a Fight ability for this unit.')}),
   a('frenzy','Crimson Frenzy','combat','For the rest of this turn, this unit’s Companion attacks gain +1 to hit while any enemy unit has been destroyed this turn. Activation can precede that condition.','Eligible Companion attacks gain +1 to hit, subject to an enemy having been destroyed.',army)
  ],
  'Saurus Scar-Veteran on Carnosaur':[
   damaged('ser-scar-damaged','Carnosaur’s Jaws and Claws',4),
   a('ser-devour','Devour','combat','Choose an enemy in combat and roll one die, or three if it has at least ten models. Each roll above its Health slays one model; heal this unit by the number slain.','Roll above the enemy’s Health to slay models and heal this unit, with more dice against large units.',army),
   a('ser-enforcer','Enforcer of the Great Plan','combat','This unit’s Relic Celestite Weapon gains Crit (2 Hits) and extra Attacks equal to witnessed asterisms for the rest of the turn.','A specified melee weapon gains Crit (2 Hits) and Attacks based on witnessed asterisms.',army)
  ],
  'Saurus Scar-Veteran on Aggradon':[
   a('ser-leaping','Leaping Horror','combat','If this unit charged this turn, select a visible enemy Hero within 12 inches. Move up to 2D6 inches, crossing enemy Infantry models if needed, and finish in combat with that Hero.','An eligible unit can move up to 2D6 inches through enemy Infantry toward a selected Hero.',army),
   a('ser-pack','Fury of the Pack','combat','Spend 1 CP on visible friendly Aggradon Lancers wholly within 12 inches. Their Companion weapons gain +1 Attack per slain model in that unit for the rest of the turn, and the unit cannot use commands for the rest of this phase. Models returned to the unit no longer count as slain.','Spend 1 CP to enhance eligible Companion Attacks based on currently slain models, with a command restriction.',{...army,type:'Army command',cost:1})
  ],
  'Skink Oracle on Troglodon':[
   damaged('ser-trog-damaged','Troglodon’s Jaws and Claws',3),
   a('ser-regeneration','Troglodon Regeneration','end','This unit heals D3 at the end of either turn.','Heal this unit D3.',{window:'end'}),
   a('ser-roar','Noxious Roar','combat','Select an enemy in combat. On 3+, adding 1 against a target with at least ten models, this unit’s attacks against it score critical hits on unmodified 5+ for the rest of the turn.','Successful rolls improve this unit’s critical-hit threshold against a chosen enemy, with a bonus against large units.',army),
   a('ser-divination','Geomantic Divination','end','If this unit is within 6 inches of the battlefield centre, give it one ritual point.','Gain a ritual point near the battlefield centre.',{...army,window:'end'})
  ],
  'Skink Starpriest':[a('ser-wings','Wings of Tepok','hero','On 2+, visible friendly Seraphon wholly within 12 inches gains Fly until your next turn starts.','On 2+, a selected nearby visible friendly unit gains Fly.',{...army,owner:'you'})],
  'Skink Starseer':[
   a('ser-scry','Scry the Stars','hero','Choose up to one visible friendly Seraphon unit wholly within 12 inches per witnessed asterism. The targets gain Ward (5+) until your next turn starts.','Eligible nearby friendly units gain Ward (5+), with target count based on witnessed asterisms.',armyBattle),
   a('ser-revelation','Astral Revelation','hero','Chanting value 3: select a visible enemy within 12 inches. Combat attacks against it gain +1 to wound until your next turn starts. A chanting roll of 6+ permits a second eligible target.','Combat attacks against selected eligible enemies gain +1 to wound, with a stronger chant permitting another target.',{owner:'you',type:'Prayer'})
  ],
  'Saurus Warriors':[a('cohorts','Ordered Cohorts','reference','This unit gains +1 to saves while it has not charged this turn.','This unit gains +1 to saves, subject to the no-charge condition.')],
  'Saurus Guard':[a('ser-selfless','Selfless Protectors','reference','While friendly Seraphon Infantry Heroes are within this unit’s combat range, this unit and those Heroes have Ward (5+).','This unit and eligible nearby Infantry Heroes have Ward (5+).')],
  'Skinks':[a('skirmishers','Cunning Skirmishers','combat','Select an enemy non-Monster, non-War Machine unit in combat. While it remains in combat with this unit this turn, it must direct its pile-in moves toward this unit.','A selected eligible enemy must direct its pile-in moves toward this unit.',army)],
  'Kroxigor':[
   a('thick-scales','Thick Scales','reference','Reduce incoming ranged weapon Rend by 1 for shooting attacks targeting this unit.','Reduce incoming ranged weapon Rend by 1.'),
   a('charge-breakers','Charge Breakers','charge','If this unit has not charged this turn and is fighting an enemy that did, it can move up to 3 inches, ending in combat with a charging enemy. Doing so grants +1 melee Damage for the rest of the turn.','An eligible unit can move up to 3 inches and gain +1 melee Damage.',army)
  ],
  'Kroxigor Warspawned':[
   a('thick-scales','Thick Scales','reference','Reduce incoming ranged weapon Rend by 1 for shooting attacks targeting this unit.','Reduce incoming ranged weapon Rend by 1.'),
   a('ser-warspawned','Warspawned','combat','If this unit charged this turn or contests an objective you control, its melee weapons gain +1 Attack for the rest of the turn.','This unit gains +1 melee Attack, subject to the charge or controlled-objective condition.',army)
  ],
  'Aggradon Lancers':[
   a('slaughter-heal','Invigorated by Slaughter','combat','This unit heals D3 after resolving its Fight ability.','Heal this unit D3.',reaction('This unit resolves a Fight ability.')),
   a('shredding','Shredding Charge','charge','If this unit charged this phase, select an enemy within 1 inch. Roll for each model in this unit within 3 inches of that target, adding 1 against Infantry; each 4+ inflicts 1 mortal damage.','Roll for eligible nearby models; each 4+ inflicts mortal damage, with a bonus against Infantry.',army)
  ],
  'Raptadon Chargers':[a('ser-shocks','Residual Shocks','combat','After this unit fights, select an enemy damaged by that Fight. Its combat attacks suffer -1 to hit for the rest of the turn.','A qualifying damaged enemy suffers -1 to hit for combat attacks.',{...army,...reaction('You declare a Fight ability for this unit.')})],
  'Raptadon Hunters':[a('ser-cohesion','Deadly Cohesion','shooting','If all this unit’s shooting targeted the same enemy this phase, select friendly Raptadon Chargers in combat with that enemy. They can immediately Retreat without mortal damage, and may still Charge this turn.','An eligible friendly mounted unit can Retreat without mortal damage and still Charge.',army)],
  'Hunters of Huanchi':[
   a('ser-hidden','Hidden Hunters','deployment','This undeployed unit can be placed in reserve in ambush.','Deploy this unit into ambush reserves.'),
   a('ser-ambush','Chameleon Ambush','movement','If this unit is waiting in ambush, set it up more than 9 inches from enemies.','An eligible reserve unit can arrive away from enemies.',{owner:'you'}),
   a('ser-entangled','Envenomed and Entangled','shooting','Select an enemy targeted by this unit’s Bolas or Dartpipes this turn. On 3+, it rolls one fewer charge die, to a minimum of one die, until your next turn starts.','An eligible enemy rolls one fewer charge die, to a minimum of one, on a successful roll.',army)
  ],
  'Terrawings':[
   a('ser-terrawings-beast','Beast','reference','This unit’s maximum control score is 1.','This unit’s control score is capped at 1.'),
   a('ser-circling','Circling Terrawings','reference','While this unit is wholly within a friendly Seraphon Monster’s combat range, that Monster has Ward (5+). Each successful ward transfers 1 damage to an eligible Terrawing unit wholly within that range after the Monster’s damage sequence; transferred damage cannot be warded.','A supported Monster gains Ward (5+), with successful wards transferring unwardable damage to nearby support.')
  ],
  'Terradon Riders':[
   a('ser-swooping','Swooping Assault','end','This unit and optionally a friendly Terradon Chief can Retreat without mortal damage. After both move they must be within 3 inches of one another.','This unit and an optional eligible Hero can Retreat without mortal damage, maintaining the stated proximity.',{...army,window:'end'}),
   a('ser-cargo','Deadly Cargo','any','After this unit resolves a Move ability, choose an enemy it crossed. Roll two dice per model in this unit; each 5+ inflicts 1 mortal damage.','A crossed enemy suffers mortal damage from two dice per model, each successful on 5+.',{phases:any,frequency:'Once per phase, army',...reaction('You declare a Move ability for this unit.')}),dispersed()
  ],
  'Ripperdactyl Riders':[
   a('ser-toad','Blot Toad','deployment','Give one selected enemy a Blot Toad token.','Place a token on a selected enemy.',armyBattle),
   a('ser-toad-rage','Toad Rage','reference','This unit’s Ripperdactyl’s Jaws and Talons gain +1 Attack and +1 Rend against enemies with a Blot Toad token.','The specified Companion weapons gain +1 Attack and +1 Rend against a marked enemy.'),dispersed()
  ],
  'Spawn of Chotec':[
   a('ser-acolytes','Sun Acolytes','reference','Begin with three Sun Acolyte tokens, each adding 1 control. With none, maximum control is 1. Each unmodified save roll of 1 removes a token after that Attack resolves; the damage still applies.','Tokens improve control and are lost on unmodified save rolls of 1, with a control cap if none remain.'),
   a('ser-scorch','Scorching Splash','shooting','If all this unit’s shooting targeted one enemy this phase, roll 4+, adding 1 if it has at least five models, to make it Scorched for the battle. Ignore positive hit and wound modifiers for attacks by Scorched enemies, even if this unit is destroyed.','A qualifying enemy can become permanently Scorched, losing positive hit and wound modifiers.',army)
  ],
  'Bastiladon with Ark of Sotek':[a('ser-serpents','Gauntlet of Serpents','charge','React to a visible enemy declaring Charge within 12 inches. The opponent either cancels that charge’s effect or rolls a die per point of its unmodified charge roll, suffering 1 mortal damage per 4+.','The opponent must choose between a cancelled charge and potential mortal damage based on the charge roll.',{...army,...reaction('An opponent declares Charge for a visible enemy within 12 inches.')})],
  'Bastiladon with Solar Engine':[a('ser-beam','Concentrated Beam','shooting','If all Solar Engine attacks target one enemy, remove solar focus points from all other enemies and give that target one point. The weapon gains Damage equal to that target’s accumulated points for the rest of the phase.','Focus points accumulate on one target and improve the specified weapon’s Damage.',{...army,...reaction('You declare Shoot and all Solar Engine attacks target the same enemy.')})],
  'Engine of the Gods':[
   damaged('ser-gods-damaged','Stegadon’s Horns and Feet',4),
   a('ser-cosmic','Cosmic Engine','reference','Friendly Seraphon wholly within 12 inches gain benefits for witnessed asterisms: Coils gives +3 control; Rays gives +1 to run; Jaws gives +1 to wound for combat attacks while they have not charged this turn; Eye gives +1 to unbind.','Eligible nearby friendly units receive different control, running, combat or unbinding bonuses for witnessed asterisms.'),
   a('ser-summons','Starlight Summons','end','Move ritual points from up to three visible friendly Seraphon Priests wholly within 12 inches onto this unit, up to its maximum of six. Select friendly Seraphon wholly within 12 inches and return models with combined Health up to the stored points, then spend points equal to the returned Health.','Ritual points transferred from nearby Priests can return friendly models with a matching combined Health cost.',{...army,window:'end'})
  ],
  'Stegadon':[
   a('ser-stegadon-charge','Stegadon Charge','charge','This unit rolls one additional charge die, up to three dice, for the rest of the turn.','Add one charge die, up to three dice.',{...army,owner:'you'}),
   a('ser-stampede','Lead the Stampede','charge','If this unit charged this turn, select a visible enemy within 1 inch. Roll D3 for each friendly unit within 1 inch of it that charged this turn; each 2+ inflicts mortal damage equal to that roll.','Nearby eligible charging units can each inflict D3 mortal damage on a selected enemy.',army),damaged('ser-stegadon-damaged','Stegadon’s Horns and Feet',4)
  ],
  'Realmshaper Engine':[
   a('edifice','Sacred Edifice','combat','Select each enemy within 9 inches of this terrain. Friendly Seraphon combat attacks against those enemies gain +1 to hit for the rest of the turn.','Friendly combat attacks gain +1 to hit against enemies selected near this terrain.'),
   a('realmshaping','Focused Realmshaping','hero','With a friendly Seraphon Wizard within 3 inches, choose other terrain within 24 inches. On 3+, it gains Obscuring for the rest of the battle.','On 3+, another eligible terrain feature gains Obscuring, with a friendly Wizard nearby.',{owner:'you',duration:'Rest of battle'})
  ],
  'Yndrasta, the Celestial Spear':[
   a('sce-huntress','The Prime Huntress','reference','Double this unit’s Thengavar Damage against Monsters.','The specified weapon doubles its Damage against Monsters.'),
   a('sce-radiance','Dazzling Radiance','reference','Friendly Stormcast wholly within 12 inches ignore negative control-score modifiers.','Eligible nearby friendly units ignore negative control-score modifiers.'),
   a('sce-wings','On Wings of Brilliance','reference','This unit rolls one additional charge die, up to a maximum of three dice.','Add one charge die, up to three dice.')
  ],
  'Lord-Commander Bastian Carthalos':[
   a('sce-thunder','Voice of Thunder','any','Friendly Stormcast wholly within 12 inches spend no CP when using All-out Attack.','Eligible nearby friendly units use the specified attack command without spending CP.',{phases:['shooting','combat'],...reaction('An eligible nearby friendly unit uses All-out Attack.')}),
   a('sce-castellan','Castellan of Azyr','deployment','Up to three friendly Stormcast Infantry can each use Normal Move as in your movement phase.','Up to three eligible friendly Infantry units can use Normal Move.'),
   a('sce-mantle','Mantle of the First Storm','end','If this unit’s attacks slew an enemy model this turn, heal this unit 4.','Heal this unit 4 if the slain-enemy condition is met.',{window:'end'})
  ],
  'Celestant-Prime, Hammer of Sigmar':[
   a('sce-retribution','Retribution from on High','movement','If this unit is in the Celestial Realm, set its strike zone to 10 minus the current battle round. Set it up farther than that many inches from enemies.','An eligible reserve unit arrives using an enemy-distance threshold reduced by the battle round number.',{...battle,owner:'you'}),
   a('sce-sceptre','Cometstrike Sceptre','reference','Each hit scored with this unit’s Cometstrike Sceptre inflicts D3 mortal damage on the target.','Hits from the specified weapon inflict D3 mortal damage.')
  ],
  'Ionus Cryptborn, Warden of Lost Souls':[
   damaged('sce-ionus-damaged','Cthorak’s Ancient Claws',4),
   a('sce-flames','Spirit-scouring Flames','shooting','An enemy allocated damage this turn by this unit’s Spirit-scouring Flames becomes Soulburned for the rest of the battle.','An eligible damaged enemy gains a persistent marker used by a separate damage ability.',army),
   a('sce-soulburned','Soulburned','shooting','This ability can be used even if this unit is destroyed. Select any number of Soulburned enemies and roll D3 for each; on 2+, inflict mortal damage equal to the roll.','Marked enemies can each suffer D3 mortal damage on 2+, even if this unit has been destroyed.'),
   a('sce-tempest','Lightning Tempest','hero','Chanting value 5: deal D3 mortal damage to a visible enemy within 12 inches. On 3+, continue to another enemy within 3 inches of the last target, or within 6 inches for a chanting roll of 10+. Repeat until a 1–2 or no eligible enemy remains. Each enemy can be struck only once per turn.','Mortal damage can chain between eligible enemy units, with greater reach for a stronger chant.',{owner:'you',type:'Prayer'}),ruination()
  ],
  'Karazai the Scarred':[
   a('sce-fires','Fires of Retribution','reference','At 5–9 allocated damage points this unit gains +1 melee Attack; at 10 or more, it gains +2 instead.','Allocated damage grants a tiered melee Attack bonus.'),
   a('sce-tail','Calamitous Tail Sweep','combat','Choose an enemy in combat and roll a die per model in that unit. Each 5+ causes 1 mortal damage.','Roll for the enemy’s models; each 5+ causes 1 mortal damage.',army),
   a('sce-master-war','Ancient Master of War','combat','Select an enemy in this unit’s combat range. Its melee weapons lose 1 Attack for the rest of the turn.','A selected enemy in combat loses 1 melee Attack.')
  ],
  'Krondys, Son of Dracothion':[
   damaged('sce-krondys-damaged','Apex Maw',2),
   a('sce-atavistic','Atavistic Tempest','hero','Cast 8: select a visible enemy within 18 inches. Until your next turn, choose one penalty: -1 to its attack hit rolls, -1 Rend for its weapons, or -1 to its saves.','A selected enemy receives a chosen penalty to attack hit rolls, weapon Rend or saves.',{owner:'you',type:'Spell'}),
   a('sce-roar','Soul-shaking Roar','combat','On 3+, an enemy in combat cannot use commands for the rest of the turn.','On 3+, an eligible enemy cannot use commands.',army),
   a('sce-regalia','Regalia Fulmentarus','reference','Add 2 to casting rolls made for this unit.','This unit receives +2 to casting rolls.')
  ],
  'Iridan the Witness':[
   a('sce-witness','Prayer of the Witness','hero','Chanting value 4: for the rest of this turn, friendly Ruination Chamber units wholly within 18 inches heal D3 after fighting, or heal 3 on a chanting roll of 8+. Each also gains Ward (6+) for the rest of the turn after its Fight resolves.','Eligible nearby friendly units heal and gain Ward (6+), with improved healing for a stronger chant.',{owner:'you',type:'Prayer'}),
   a('sce-dark-flight','Dark Flight','end','Choose an enemy in combat. Roll above its Health to slay one model; if successful, this unit may immediately Retreat without mortal damage.','A successful roll above the enemy’s Health slays a model and permits a Retreat without mortal damage.',{...army,window:'end'}),ruination()
  ],
  'Lord-Celestant':[a('sce-furious','Furious Retribution','combat','After this unit fights, eligible friendly non-Hero Warrior Chamber Infantry within its combat range that has not fought this turn may fight immediately. If it does, its attacks gain +1 to wound for the turn.','Eligible nearby Infantry can fight in immediate succession with +1 to wound for attacks.',reaction('You declare a Fight ability for this unit.'))],
  'Lord-Relictor':[a('mortis','Mortis Priest','reference','Add 1 to chanting rolls made for this unit.','This unit receives +1 to chanting rolls.')],
  'Lord-Terminos':[
   ruination(),
   a('sce-honour','Earn an Honourable Death','combat','After this unit fights, eligible friendly non-Hero Ruination Chamber Infantry within its combat range that has not fought this turn may fight immediately. If it does, its attacks gain +1 to hit for the turn.','Eligible nearby Infantry can fight in immediate succession with +1 to hit for attacks.',reaction('You declare a Fight ability for this unit.')),
   a('sce-memorian','Memorian','reference','While its Memorian token remains, friendly Ruination Chamber units wholly within 12 inches gain +3 control. An unmodified save of 1 removes the token after the Attack resolves; damage still applies.','A token grants control to eligible nearby units and is lost on an unmodified save roll of 1.')
  ],
  'Lord-Veritant':[
   ruination(),
   a('sce-abjuration','Staff of Abjuration','reference','This unit can use Unbind abilities as though it had Wizard (1).','This unit can use Unbind as though it had Wizard (1).'),
   a('sce-sense','Sense Unholy Sorcery','reference','While its Gryph-crow token remains, enemies within 12 inches suffer -1 to casting and chanting rolls. An unmodified save of 1 removes the token after the Attack resolves; damage still applies.','A retained token penalises nearby enemy casting and chanting and is lost on an unmodified save roll of 1.')
  ],
  'Lord-Imperatant':[
   a('sce-gryph','Loyal Gryph-hound','reference','This unit has Ward (5+) while its Gryph-hound token remains. An unmodified save of 1 removes the token after the Attack resolves; damage still applies.','A retained token grants Ward (5+) and is lost on an unmodified save roll of 1.'),
   a('sce-lightning','Guided by Lightning','movement','Up to three friendly Stormcast wholly within 12 inches that arrived through Scions of the Storm this turn may move D3 inches immediately, without entering combat at any point.','Up to three eligible arriving units can move D3 inches without entering combat.',{...armyBattle,owner:'you'})
  ],
  'Knight-Arcanum':[a('loreseekers','Indomitable Loreseekers','reference','This unit gains +1 to Summon casting and to banishment rolls, and Ward (4+) against Manifestation mortal damage. Enemy Manifestations cannot pass through or finish a move within its combat range unless they began that move in that range.','This unit improves Summon casting and banishment, resists Manifestation mortal damage and restricts enemy Manifestation movement.')],
  'Knight-Azyros':[
   ruination(),
   a('sce-light','The Light of Sigmar','combat','On 3+, either give enemies in combat with this unit -1 to hit for the turn or heal D3 on each friendly Stormcast within this unit’s combat range.','On 3+, choose between penalising nearby enemy attacks and healing nearby friendly units.'),
   a('sce-dark','Light in the Dark','end','Choose friendly Prosecutors wholly within 12 inches. On 3+, they can Retreat without mortal damage if in combat, or use Normal Move if unengaged.','An eligible nearby friendly unit can Retreat safely or use Normal Move depending on combat status.',{...army,window:'end'})
  ],
  'Knight-Questor':[
   ordained(),a('sce-heroic','Heroic Retribution','combat','Eligible friendly Questor Soulsworn within this unit’s combat range that have not fought this turn may fight immediately after this unit’s Fight.','An eligible nearby friendly unit can fight in immediate succession.',reaction('You declare a Fight ability for this unit.')),hisWill()
  ],
  'Knight-Relictor':[a('sce-censer','Relic Censer','shooting','On 2+, an enemy within 12 inches suffers -1 to ward rolls for the rest of the turn.','On 2+, a selected enemy suffers -1 to ward rolls.',{owner:'you'})],
  'Knight-Vexillor':[a('sce-banner','The Banner of the Reforged','hero','Up to D3 friendly Stormcast wholly within 12 inches gain +3 control for this turn and each heal D3.','Up to D3 eligible nearby units gain +3 control and heal D3.')],
  'Knight-Draconis':[
   a('sce-arcane','Arcane Heritage','any','When an enemy spell targets this unit or friendly Stormdrake Guard wholly within 12 inches, roll 4+ to ignore the spell’s effect on that target. Repeat in the phase if needed, but only once per spell.','On 4+, this unit or eligible nearby support ignores the spell’s effects.',{phases:any,frequency:'Once per spell ability',...reaction('An opponent declares a spell targeting this unit or eligible nearby Stormdrake Guard.')}),extremis(),
   a('sce-wrath','Wrath of the Draconith','combat','Choose friendly Stormdrake Guard within this unit’s combat range. On 2+, both units’ Draconith’s Fangs and Talons gain +1 Attack for the rest of the turn.','On 2+, this unit and eligible nearby support gain +1 Attack for the specified Companion weapons.',army)
  ],
  'Liberators':[a('stalwart','Stalwart Defenders','reference','While contesting an objective wholly within friendly territory, this unit gains +3 control.','This unit gains +3 control on an objective wholly within friendly territory.')],
  'Vindictors':[a('shieldwall','Hold the Shieldwall','combat','If this unit did not charge this turn and is fighting an enemy that did, a roll of 4+ grants Strike-first for the rest of the turn.','On 4+, this unit gains Strike-first, subject to the enemy-charge and no-charge conditions.')],
  'Vanquishers':[a('sce-strikes','Lightning Strikes','reference','This unit’s Celestial Greatswords gain +1 Damage against an enemy with at least five models.','The specified melee weapon gains +1 Damage against a large enough enemy.')],
  'Vigilors':[a('sce-navigators','Navigators of the Storm','reference','Friendly Stormcast attacks gain +1 to hit against enemies allocated damage by this unit’s shooting attacks earlier this turn.','Friendly attacks gain +1 to hit against an enemy damaged by this unit’s shooting.')],
  'Praetors':[
   a('sce-bond','Soul-bonded','deployment','Choose a friendly Stormcast Hero as this unit’s soul-bonded charge for the battle. This selection can be made while this unit is in reserve.','Select a friendly Hero for a persistent bond, even if this unit is in reserve.'),
   a('sce-guardians','Soul-forged Guardians','reference','While the soul-bonded charge is within this unit’s combat range, both units have Ward (5+).','This unit and its chosen nearby Hero have Ward (5+).')
  ],
  'Annihilators':[
   impact(),a('brace','Brace for Impact','charge','Choose an enemy that charged this turn and is fighting this unit. Roll a die per model in this unit; any 6 gives that enemy Strike-last for the turn.','Any 6 rolled for this unit’s models can give an eligible enemy Strike-last.')
  ],
  'Annihilators with Meteoric Grandhammers':[
   impact(),a('sce-falling','Force of a Falling Star','charge','If this unit charged this phase with an unmodified charge roll of at least 8, an enemy within 1 inch gains Strike-last for the rest of the turn.','An eligible nearby enemy gains Strike-last, subject to the unmodified charge-roll threshold.')
  ],
  'Prosecutors':[
   ruination(),a('heralds','Heralds of Righteousness','reference','This unit rolls one additional charge die, up to a maximum of three dice.','Add one charge die, up to three dice.'),dispersed()
  ],
  'Reclusians':[
   ruination(),a('sce-descendants','Memorian Descendants','reference','This unit has two Memorian tokens per three models. While any remain, add 1 to its Ruination Chamber resistance rolls. Each unmodified save of 1 removes a token after the Attack resolves; damage still applies.','Retained tokens improve resistance rolls and are lost on unmodified save rolls of 1.')
  ],
  'Questor Soulsworn':[
   a('sce-soulguide','Relictor Soulguide','movement','Reposition this unit more than 9 inches from enemies. You may also take a friendly Knight-Questor initially within its combat range, placing it back within this unit’s combat range and more than 9 inches from enemies.','Reposition this unit and optionally an eligible nearby Hero, keeping away from enemies.',{...battle,owner:'you'}),ordained(),hisWill()
  ],
  'Stormdrake Guard':[
   dispersed(),extremis(),a('sce-onslaught','Draconic Onslaught','combat','If this unit charged this turn, on 3+ move it up to 2D6 inches through enemy combat ranges, potentially finishing in combat. Then inflict D3 mortal damage on one enemy it crossed during that move.','An eligible unit can move up to 2D6 inches and cause D3 mortal damage to an enemy crossed.',army)
  ],
  'Vanguard-Hunters':[
   vanguard(),a('sce-star','Star-marked','reference','While a Hunted enemy is on the battlefield, this unit gains 2 inches of Move. Its attacks against Hunted enemies gain +1 to hit.','A marked enemy’s presence improves this unit’s Move, and attacks against marked enemies gain +1 to hit.'),
   a('sce-compass','Astral Compass','deployment','Choose an enemy to have the Hunted keyword for the rest of the battle.','Give a selected enemy a persistent Hunted marker.',armyBattle)
  ],
  'Vanguard-Raptors with Hurricane Crossbows':[
   vanguard(),a('sce-coordinated','Coordinated Strike','shooting','Choose an enemy allocated damage by this unit’s Hurricane Crossbows this turn. Friendly Vanguard Chamber combat attacks against it gain +1 to wound for this turn.','Eligible friendly combat attacks gain +1 to wound against an enemy damaged by the specified ranged weapon.',{owner:'you'})
  ],
  'Vanguard-Raptors with Longstrike Crossbows':[
   vanguard(),a('sce-headshot','Headshot','shooting','If this unit has neither moved nor been set up this turn, its shooting attacks can ignore Guarded Hero for the rest of the turn.','Eligible shooting attacks can ignore Guarded Hero, subject to the no-move and no-setup conditions.',{owner:'you'})
  ]
 };
 units['Lord-Vigilant on Gryph-Stalker']=[ruination(),a('sce-deliver-judgement','Deliver Judgement','combat','Choose friendly non-Hero Ruination Chamber wholly within 12 inches. It may Fight twice this phase; after its first Fight it has Strike-last for the rest of the turn.','An eligible nearby ally may Fight twice, with Strike-last restricting its second Fight.',{...armyBattle,source:'https://wahapedia.ru/aos4/factions/stormcast-eternals/Lord-Vigilant-on-Gryph-Stalker'})];
 const api={reviewedOn:'2026-12-24 UTC',coverage:'The 60 units in the two pilot indexes; individual warscroll abilities only, not full battletomes.',units};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.WarPlannerAosFoundationAbilities=api;
})(typeof window!=='undefined'?window:globalThis);
