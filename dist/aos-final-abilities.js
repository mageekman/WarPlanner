/* Original concise unit-study summaries. Community references, 24 Dec 2026 UTC;
   current pilot indexes only, not complete battletomes or an official-PDF audit. */
(function(root){'use strict';
 const any=['deployment','round','start','hero','movement','shooting','charge','combat','end'];
 const a=(id,name,phase,summary,quizEffect,extra={})=>({id,name,abilityName:name,phase,summary,quizEffect,window:phase==='reference'?'reference':'during',frequency:phase==='reference'?'Passive':'Follow Rules of One and printed limits.',...extra});
 const army={frequency:'Once per turn, army'},battle={frequency:'Once per battle, unit',limit:'battle',limitScope:'unit'},armyBattle={frequency:'Once per battle, army',limit:'battle'},you={owner:'you'},enemy={owner:'opponent'},end={window:'end'},reaction=trigger=>({window:'reaction',trigger});
 const damaged=(id,text)=>a(id,'Battle Damaged','reference',text,'',{quizEligible:false});
 const hidden=()=>a('sk-hidden','Hidden Weapon Team','reference','While in combat range of friendly Clanrats with at least five models, and no other friendly Weapon Team in that ally’s combat range, this unit is invisible to enemies more than 13 inches away.','An eligible nearby Infantry screen hides this unit from distant enemies, with a one-team restriction.');
 const cornered=()=>a('sk-cornered','Cornered Rat','reference','While this unit is damaged, its Warpforged weapon gains +3 Attacks.','Being damaged grants +3 Attacks to this unit’s relevant melee weapon.');

 const victory=()=>a('ij-victory','Strength from Victory','end','If an enemy damaged by this unit’s combat attacks this turn was destroyed, gain one Waaagh! token, maximum three. Until the end of the next turn, weapons gain +1 Attack per token.','A qualifying enemy destruction generates a token, with weapon Attacks increasing per stored token.',end);
 const momentum=()=>a('ij-momentum','Unstoppable Momentum','reference','Gain one momentum after completing a Charge and two for using Run, capped at three. Add stored momentum to Maw-grunta’s Tusks Damage. Lose one momentum at each round’s end, minimum zero.','Running and charging generate capped momentum that increases the relevant tusk Damage and decays each round.');
 const berserkers=()=>a('ij-berserkers','Berserkers','reference','This unit may run and still charge in the same turn.','This unit may both run and charge.');
 const tower=()=>a('orruk-tower','Man da Tower!','reference','With a Shouty Boss, that Hero cannot Move. Measure its range and visibility to and from this terrain instead; attacks that would target it target the terrain. If destroyed, before removing the terrain deal D3 mortal damage to the Hero and set it within 3 inches outside combat. It is no longer the Shouty Boss; if setup is impossible, it is slain.','The required Hero redirects measurements and attacks to this terrain, cannot Move, and must leave with damage if the terrain is destroyed.');
 const up=()=>a('orruk-up','Up We Go!','hero','If no Shouty Boss is present, place a friendly Infantry Hero of this terrain’s faction within 3 inches and not in combat on this terrain as the Shouty Boss.','An eligible nearby unengaged Infantry Hero becomes this terrain’s Shouty Boss.',you);
 const off=()=>a('orruk-off','I’m Off!','movement','If the Shouty Boss was not placed here this turn, set it wholly within 6 inches and outside combat. It is no longer the Shouty Boss.','An eligible Shouty Boss leaves this terrain, setting up nearby outside combat.',you);
 const regeneration=()=>a('kb-regeneration','Regeneration','start','Heal D3 damage allocated to this unit.','This unit heals D3 damage.',{window:'start'});
 const units={
 'Vizzik Skour, Prophet of the Horned Rat':[
 a('sk-death-frenzy','The Death Frenzy','hero','Chant 8: choose a visible enemy or visible friendly Skaven Infantry within 13 inches. Enemies lose 1 melee Attack until your next turn; allies may fight twice this turn, gaining Strike-last after their first Fight. On a chant of 12+, choose two targets.','Hinder an enemy’s melee Attacks or let an eligible ally fight twice with a Strike-last drawback; a stronger chant permits two targets.',{type:'Prayer'}),
 a('sk-prophet','Prophet of the Horned Rat','hero','Re-roll this unit’s chanting rolls until your next turn starts.','This unit can re-roll chanting rolls.',{...battle,...you}),
 a('sk-gaze','Gaze of the Gnaw','combat','On 2+, choose an enemy in combat. This turn, while still engaged when it Fights, all its attacks must target this unit; its combat attacks against this unit suffer -1 to hit and wound.','On 2+, an eligible enemy must direct its Fight attacks at this unit and suffers worse combat hit and wound rolls against it.',army),
 a('sk-fissures','Fissures in Reality','combat','Roll D3 for each enemy in combat; on 2+, deal that much mortal damage.','Each engaged enemy can take D3 mortal damage on 2+.')
 ],
 'Thanquol on Boneripper':[
 damaged('sk-thanquol-damaged','At 10 or more allocated damage points, Warpfire Braziers has 4 Attacks.'),
 a('sk-staff','Staff of the Horned Rat','reference','Add 1 to casting rolls for this unit.','This unit gains +1 to casting rolls.'),
 a('sk-madness','Terrible Madness','hero','Cast 7: a visible enemy within 13 inches cannot use commands until your next turn starts. Also roll per target model; each 6 deals 1 mortal damage.','An eligible visible enemy loses command access and risks mortal damage per model.',{...you,type:'Spell'}),
 a('sk-boneripper','Boneripper Rampage','combat','Roll against an enemy in combat: 3–5 causes D3 mortal damage; 6 causes 2D3.','An engaged enemy takes D3 mortal damage on 3–5, or 2D3 on 6.',army),
 a('sk-amulet','Warp-amulet','end','Heal D3 damage allocated to this unit.','This unit heals D3 damage.',end)
 ],
 'Lord Skreech Verminking':[
 a('sk-thirteen','The Thirteen-headed One','hero','Choose an unused effect until your next turn: Masterclan Wizards wholly within 13 inches gain +1 casting; Verminus there gain +1 charge; Skryre there gain +1 shooting hit; Eshin there gain +1 melee Rend; Pestilens Priests there gain +1 chanting; or heal each friendly Moulder wholly within 13 inches D3. Each option can be chosen only once per battle.','Choose a different clan-specific nearby casting, charge, shooting, Rend, chanting or healing benefit; each option is limited to one use.',you),
 a('sk-dreaded','The Dreaded Thirteenth Spell','hero','Cast 7 at a visible enemy within 13 inches. Roll 13 dice; each 5+ deals 1 mortal damage and may return one slain model to friendly Clanrats wholly within 13 inches.','Thirteen dice cause mortal damage on 5+ and can restore nearby eligible allied models.',{...you,type:'Spell'}),
 a('sk-monstrosity','Terrifying Monstrosity','combat','On 3+, enemy Infantry in combat cannot use commands this turn and lose control score equal to the roll until your next turn starts.','On 3+, an eligible engaged Infantry enemy loses command access and control score equal to the die result.',army)
 ],
 'Verminlord Corruptor':[
 a('sk-plagues','Lord of Great Plagues','hero','If a friendly Pestilens Priest made an unmodified chanting roll of 6 this phase, choose: an enemy within 13 inches takes D3 mortal damage after each Move for the battle; or friendly Pestilens Priests re-roll chants for the battle; or a visible enemy within 13 inches takes 2D3 mortal damage.','A qualifying allied chanting result unlocks lasting movement punishment, lasting chant re-rolls, or immediate mortal damage.',{...army,...you}),
 a('sk-plaguemaster','Plaguemaster','combat','Choose up to three enemies in combat. Roll D3 each; on 2+, deal that much mortal damage and give this unit one ritual point.','Up to three engaged enemies can take D3 mortal damage on 2+, generating ritual points per success.',army)
 ],
 'Verminlord Warbringer':[
 a('sk-killing','Killing Blow','end','Roll against a damaged enemy in combat. If the result is less than its allocated damage points, deal mortal damage equal to that result.','An eligible damaged enemy takes mortal damage if the die result is below its allocated damage.',{...army,...end}),
 a('sk-tyrant','Tyrant of Battle','combat','Up to two friendly Verminus Infantry wholly within 13 inches may each use All-out Attack or All-out Defence this phase even if that command was already used by a friendly unit this phase.','Up to two eligible nearby allies can use the specified attack or defence command despite a previous friendly use.',army)
 ],
 'Verminlord Deceiver':[
 a('sk-assassins','Lord of Assassins','movement','For friendly Eshin Infantry wholly within 13 inches using Redeploy, optionally replace a movement roll of 1–3 with 4.','An eligible nearby ally’s low Redeploy distance can be replaced with 4.',reaction('You declare Redeploy for friendly Eshin Infantry wholly within 13 inches.')),
 a('sk-burst','Burst from the Shadows','combat','If in combat, on 4+ choose a point within 13 inches and within 1 inch of any enemies. Reposition this unit within 1 inch of that point, potentially engaging a different enemy.','On 4+, an engaged unit can reposition near a chosen point beside enemies, potentially changing opponents.',army)
 ],
 'Verminlord Warpseer':[
 a('sk-tectonic','Tectonic Splintering','hero','Cast 7: a visible enemy within 18 inches rolls one fewer charge die, minimum one, until your next turn starts.','An eligible visible enemy rolls one fewer charge die, to a minimum of one.',{...you,type:'Spell'}),
 a('sk-future','Divine the Future','reference','While this unit is on the battlefield, friendly units move 2 inches further with Always Three Clawsteps Ahead.','The specified army movement ability gains 2 inches of distance.'),
 a('sk-orb','Hurl Scry-orb','combat','Permanently lose Divine the Future. On 2+, an enemy in combat takes mortal damage equal to the die result.','Trade away the passive movement benefit to cause mortal damage equal to a roll of 2+.',battle),
 a('sk-manipulator','Arch-manipulator','combat','On 4+, an enemy in combat gains Strike-last for the rest of the turn.','On 4+, an engaged enemy gains Strike-last.',army)
 ],
 'Clawlord on Gnaw-beast':[cornered(),a('sk-cruel','Cruel Commander','hero','Friendly non-Hero Verminus Infantry wholly within 13 inches take 1 mortal damage, then gain +5 control score until your next turn starts.','An eligible nearby ally takes 1 mortal damage and gains +5 control score.',you)],
 'Arch-Warlock':[a('sk-overseers','Overseers of the Enginecovens','reference','Friendly Skryre wholly within 13 inches spend no CP when using Covering Fire.','Eligible nearby allies use Covering Fire without spending CP.')],
 'Clawlord':[cornered(),a('sk-gnash','Gnash-gnaw on Their Bones!','combat','When this unit declares Fight, friendly non-Hero Verminus Infantry in its combat range that have not fought this turn may fight immediately afterwards, gaining +1 to hit for their attacks this turn.','An eligible nearby Infantry ally may fight in succession and gain +1 to hit.',reaction('You declare Fight for this unit.'))],
 'Deathmaster':[
 a('sk-shadowy','Shadowy Killers','reference','Incoming attacks fail on unmodified hit rolls of 1–4 and their attack sequences end.','Incoming attacks fail on unmodified hit rolls of 1–4.'),
 a('sk-running','Running Death','reference','Friendly Eshin wholly within 13 inches may run and still shoot or charge in the same turn.','Eligible nearby allies may both run and shoot or charge.')
 ],
 'Grey Seer':[a('sk-shards','Warpstone Shards','hero','For this unit’s next casting roll this phase, roll unmodifiable, non-re-rollable 3D6. A total of 13 casts without unbinding and causes D3 self mortal damage after resolution. Otherwise discard one chosen die and use the remaining 2D6.','Use special 3D6 casting: 13 casts without unbinding but damages the caster; other totals discard one die.',you)],
 'Krittok Foulblade':[
 a('sk-doomfang','Doomfang','combat','Gain Strike-first for the rest of the turn, but this unit cannot use commands this phase.','Gain Strike-first with a restriction on this unit’s command use.'),
 a('sk-cunning','A Reputation for Cunning','hero','Choose two different eligible targets instead of one for Always Three Clawsteps Ahead this phase; at least one must be Verminus.','The specified army movement ability gains a second distinct target, with a clan requirement.',enemy),
 a('sk-competition','Foster Competition','reference','Friendly Stormvermin wholly within 13 inches gain +1 to wound.','Eligible nearby allied units gain +1 to wound.')
 ],
 'Master Moulder':[
 a('sk-grafting','Lord of Flesh-grafting','end','Heal another friendly Moulder unit wholly within 13 inches by 3.','Another eligible nearby ally heals 3 damage.',end),
 a('sk-packmaster','Tyrannical Packmaster','charge','Another friendly Moulder unit within this unit’s combat range gains +1 to charge rolls for the rest of the turn.','Another eligible nearby ally gains +1 to charge rolls.',you)
 ],
 'Warlock Bombardier':[
 a('sk-payload','Explosive Payload','reference','This unit’s shooting attacks gain +1 to hit against enemies with at least 10 models.','Shooting attacks gain +1 to hit against sufficiently large enemy units.'),
 a('sk-doom','More-more Doom!','shooting','When declaring Shoot without having moved or been set up this turn, roll D6: on 2+, Doomrocket Damage becomes D3+3 this turn; on 1, this unit takes D3 mortal damage.','On 2+, improve the relevant weapon’s Damage to D3+3; on 1, suffer D3 self mortal damage.',reaction('You declare Shoot for this unit, which has not moved or been set up this turn.'))
 ],
 'Warlock Engineer':[
 a('sk-sniper','Sniper-master','shooting','Mark a visible enemy Hero. This unit and friendly Warplock Jezzails wholly within 13 inches ignore Guarded Hero when targeting it with shooting this turn.','This unit and eligible nearby ranged allies ignore Guarded Hero against a marked visible Hero.',{...army,...you}),
 a('sk-energy','More-more Warp Energy!','shooting','When declaring Shoot without having moved or been set up this turn, on 2+ Warplock Musket Damage becomes 3 this turn; on 1, this unit takes D3 mortal damage.','On 2+, set the relevant ranged weapon’s Damage to 3; on 1, suffer D3 self mortal damage.',reaction('You declare Shoot for this unit, which has not moved or been set up this turn.'))
 ],
 'Warlock Galvaneer':[
 a('sk-lightning-master','Lightning Master','shooting','Friendly Warpvolt Scourgers in this unit’s combat range set their Warpvolt Scourgers weapon Attacks to 10 for the rest of the turn.','An eligible nearby ally sets its relevant ranged weapon Attacks to 10.',{...armyBattle,...you}),
 a('sk-volt-doom','More-more Warpvolt Doom!','shooting','Choose an enemy damaged by this unit’s Warpvolt Obliterator this turn. Roll D3 for each other enemy within its combat range; on 2+, deal that much mortal damage.','Enemies near an eligible shooting victim can each take D3 mortal damage on 2+.')
 ],
 'Grey Seer on Screaming Bell':[
 damaged('sk-bell-damaged','At 10 or more allocated damage points, Crushing Bulk has 4 Attacks.'),
 a('sk-altar-rat','Altar of the Horned Rat','reference','Friendly Skaven Infantry wholly within 13 inches have Ward (6+).','Eligible nearby Infantry allies have Ward (6+).'),
 a('sk-peal','Peal of Doom','hero','Roll D6: 1 causes D3 self mortal damage; 2–4 gives enemies within 13 inches -1 to combat hit rolls until your next turn; 5–6 rolls D3 for every enemy within 13 inches, causing that much mortal damage on 2+.','A die causes self-damage, nearby enemy combat-hit penalties, or nearby enemy mortal damage.',you),
 a('sk-cracks','Cracks Call','hero','Cast 6 at a visible non-Fly enemy within 13 inches. If the casting roll exceeds its Move, deal mortal damage equal to the difference.','An eligible non-flying enemy takes mortal damage equal to how far the casting roll exceeds its Move.',{...you,type:'Spell'})
 ],
 'Plague Priest on Plague Furnace':[
 damaged('sk-furnace-damaged','At 10 or more allocated damage points, Great Plague Censer has 2 Attacks.'),
 a('sk-altar-corruptor','Altar of the Great Corruptor','reference','Friendly Pestilens wholly within 13 inches have Ward (6+).','Eligible nearby clan allies have Ward (6+).'),
 a('sk-corrupting','Corrupting Influence','reference','Enemy units within 13 inches suffer -1 to ward rolls.','Nearby enemies suffer -1 to ward rolls.')
 ],
 'Acolyte Globadiers':[hidden(),a('sk-gas','Gas Clouds','reference','Poisoned Wind Globes gain +1 Damage against enemies with at least 10 models.','The relevant ranged weapon gains +1 Damage against sufficiently large enemy units.')],
 'Clanrats':[a('sk-swarm','Seething Swarm','end','Return D3 slain models to this unit.','Return D3 slain models to this unit.',end)],
 'Plague Monks':[a('sk-disease','Spreaders of Filth and Disease','reference','For each model slain by a combat attack while in combat with its attacker, on 6+ deal 1 mortal damage to the attacker after its Fight.','Slain engaged models can retaliate with mortal damage on 6+.')],
 'Plaguepack':[
 a('sk-enshrouding','Enshrouding Fumes','reference','Shooting attacks targeting this unit suffer -1 to hit.','Incoming shooting attacks suffer -1 to hit.'),
 a('sk-rat','Plague Rat','reference','With its Plague rat token on the battlefield, this unit may consume that token to re-roll an unmodified chanting roll of 1.','Consume the required token to re-roll an unmodified chanting roll of 1.')
 ],
 'Rat Ogors':[a('sk-fury','Unleashed Warp-fury','combat','This unit takes D3 mortal damage, then gains +1 melee Attack for the rest of the turn.','Take D3 self mortal damage to gain +1 melee Attack.')],
 'Ratling Guns':[hidden()],
 'Stormfiends':[
 a('sk-grinderfists','Grinderfist Tunnellers','movement','While in the tunnels below and containing a model with Grinderfists, set up this unit more than 9 inches from enemies.','An eligible reserve unit with the required weapon can arrive away from enemies.',army),
 a('sk-shock','Shock Gauntlets','reference','Each critical hit with Shock Gauntlets generates D6 hits instead of one; roll to wound for every hit.','The relevant weapon’s critical hits generate D6 hits instead of one.')
 ],
 'Stormvermin':[a('sk-bodyguard','Elite Bodyguard','reference','Friendly Skaven Infantry Heroes within this unit’s combat range have Ward (5+).','Eligible nearby Infantry Heroes have Ward (5+).')],
 'Warpfire Throwers':[hidden()],
 'Warplock Jezzails':[a('sk-snipers','Warpstone Snipers','shooting','If not moved or set up this turn, Warplock Jezzails gain 6 inches Range for the rest of the turn.','An eligible stationary unit’s relevant weapons gain 6 inches Range.',you)],
 'Warpvolt Scourgers':[hidden()],
 'Doom-Flayers':[a('sk-whirling','Whirling Doom','charge','After charging this phase, choose an enemy within 1 inch and roll D3; on 2+, deal that much mortal damage.','An eligible nearby enemy takes D3 mortal damage on 2+.')],
 'Doomwheel':[a('sk-rolling','Rolling Doom','movement','Even from combat, move up to this unit’s Move through models and enemy combat ranges, ending outside combat. Up to three enemies passed across each take a D3 roll, suffering that much mortal damage on 2+.','Move through models and combat ranges, ending outside combat, and potentially cause mortal damage to up to three crossed enemies.',you)],
 'Plagueclaw':[a('sk-barrage','Bubonic Barrage','reference','After shooting entirely at one enemy, roll D6. If the result is no greater than models slain in that unit by this unit’s Plagueclaw Catapult this phase, that enemy gains Strike-last for the rest of the turn.','Concentrated shooting casualties can give an enemy Strike-last if the die result does not exceed the relevant slain-model count.')],
 'Ratling Warpblaster':[
 a('sk-overwhelming','Overwhelming Fire','reference','This unit’s shooting attacks gain +1 to hit against enemies with at least 10 models.','Shooting attacks gain +1 to hit against sufficiently large enemy units.'),
 a('sk-bullets','More-more Warpstone Bullets!','shooting','Within combat range of a friendly Skryre Hero, Hail of Warpstone Bullets has 6D6+3 Attacks instead of 3D6+3 this turn. Each unmodified hit roll of 1 causes 1 self mortal damage after shooting.','Eligible Hero support increases ranged Attacks, with self mortal damage for unmodified hit rolls of 1.',{...army,...you})
 ],
 'Warp Lightning Cannon':[
 a('sk-more-lightning','More-more Warp Lightning!','shooting','Within combat range of a friendly Skryre Hero, Warp Lightning Blast gains 6 Attacks this turn. Each unmodified hit roll of 1 causes D3 self mortal damage after shooting.','Eligible Hero support adds six ranged Attacks, with D3 self mortal damage per unmodified hit roll of 1.',{...army,...you}),
 a('sk-blast','Warp Lightning Blast','reference','All attacks with this weapon in a phase must target one enemy. Each hit causes 1 mortal damage and ends its attack sequence.','The relevant weapon must focus on one enemy and converts each hit to 1 mortal damage.')
 ],
 'Warp-Grinder':[
 a('sk-skulkers','Tunnel Skulkers','deployment','Deploy this unit and up to one friendly non-Monster Skaven unit, all previously undeployed, in reserve in the tunnels below.','Deploy this unit and one eligible ally in the named tunnel reserve.',armyBattle),
 a('sk-warp-ambush','Warp-ambush','movement','From the tunnels below, roll D6. On 4+, optionally arrive in combat with one enemy more than 6 inches from all other enemies, and place the accompanying tunnel unit wholly within 6 inches, engaging only that enemy. Otherwise, or by choice, arrive more than 9 inches from enemies and place the accompanying unit wholly within 6 inches with the same enemy spacing.','Bring this unit and its eligible tunnel companion onto the battlefield away from enemies, or on 4+ into combat with an isolated enemy.',you)
 ],
 'Brood Terror':[
 a('sk-regenerating-terror','Regenerating Terror','end','Heal D6 damage allocated to this unit.','This unit heals D6 damage.',end),
 a('sk-fumes','Warpstone Fumes','combat','On 2+, enemies within 6 inches suffer -1 to hit for their attacks for the rest of the turn.','On 2+, nearby enemies suffer -1 to hit.',army)
 ],
 'Hell Pit Abomination':[
 damaged('sk-abomination-damaged','At 10 or more allocated damage points, Gnashing Teeth and Flailing Fists has 8 Attacks.'),
 a('sk-regenerating-monstrosity','Regenerating Monstrosity','end','Heal D6 damage allocated to this unit.','This unit heals D6 damage.',end),
 a('sk-avalanche','Avalanche of Flesh','combat','On 3+, roll per model in an enemy Infantry unit in combat; each 5+ causes 1 mortal damage.','On 3+, an engaged Infantry enemy takes mortal damage per 5+ on model-count dice.',army),
 a('sk-horrible','Too Horrible to Die','reference','The first time this unit would be destroyed, roll before removal: 1 destroys it; 2–4 rolls D3 per engaged enemy, dealing that much mortal damage on 2+, then destroys it; 5–6 prevents destruction and remaining incoming damage, then heals D6.','Its first lethal event can cause retaliatory mortal damage or prevent destruction and heal D6, depending on the die.')
 ],
 'Gnawhole':[
 a('sk-volatile','Volatile Ground','reference','Models may cross this terrain but cannot be set up or finish moves on it. When an enemy finishes a move across it, roll D3: on 2+, deal that much mortal damage.','This terrain cannot host models and can damage enemies crossing it on 2+.'),
 a('sk-tunnels','Tunnels Through Reality','movement','Reposition friendly unengaged Skaven wholly within 6 inches of this terrain to wholly within 6 inches of another friendly Gnawhole and more than 9 inches from enemies.','Reposition an eligible unengaged ally between friendly terrain features, keeping away from enemies.',you),
 a('sk-endless','The Endless Vermintide','end','Spend 1 CP to replace destroyed friendly non-Hero Skaven Infantry with half their models, rounded up, wholly within 6 inches of a friendly Gnawhole and more than 3 inches from enemies.','Spend 1 CP to restore an eligible destroyed Infantry unit at half strength near friendly terrain.',{...army,...you,...end,type:'Army command',cost:1})
 ] ,
 'Nagash, Supreme Lord of the Undead':[
 damaged('nh-nagash-damaged','At 10 or more allocated damage points, subtract 3 from this unit’s power level.'),
 a('nh-staff','The Staff of Power','reference','Gain +2 to casting rolls while this unit has not miscast this turn. A miscast does not stop it casting further spells that turn.','Gain a conditional +2 casting bonus and ignore the further-casting restriction from a miscast.'),
 a('nh-dust','Hand of Dust','end','Choose a visible enemy Hero or Monster in combat. Hide a die in one of two hands or containers; destroy the target if the opponent chooses the empty one, otherwise nothing happens.','An eligible enemy Hero or Monster is destroyed if the opponent chooses the empty hiding place.',{...army,...end}),
 a('nh-invocation','Invocation of Nagash','hero','Cast 7; may repeat, but not on the same target twice this turn. Choose a visible unit wholly within 18 inches: enemies take D3 mortal damage; friendly Death units either regain models with combined Health up to 3, or move up to 3 inches without entering combat if not set up this turn and not in combat.','An eligible enemy takes D3 mortal damage, or a friendly Death unit regains models or makes a restricted 3-inch move.',{...you,type:'Spell'}),
 a('nh-supreme','Supreme Lord of the Undead','hero','Replace a destroyed friendly non-Hero, non-Unique Death unit with an identical unit wholly within 12 inches and more than 9 inches from enemies.','Restore an eligible destroyed Death unit as an identical replacement near this unit and away from enemies.',{...battle,...you})
 ],
 'Lady Olynder, Mortarch of Grief':[
 a('nh-mortarch','Mortarch of Grief','reference','Incoming attacks fail if either their unmodified hit roll or wound roll is 1–4; end that attack sequence.','Incoming attacks fail on unmodified hit or wound rolls of 1–4.'),
 a('nh-no-rest','No Rest for the Wicked','hero','Choose any number of friendly Nighthaunt units on the battlefield. Each may regain slain models with combined Health up to D3+3.','Eligible allied units regain slain models with combined Health up to D3+3 each.',{...battle,...you}),
 a('nh-grief','Grief-stricken','hero','Cast 6 at a visible enemy within 18 inches. Ignore positive modifiers to its control score, hit rolls, wound rolls and save rolls for the rest of the turn.','An eligible enemy loses positive control-score, hit, wound and save modifiers.',{...you,type:'Spell'})
 ],
 'Kurdoss Valentian, the Craven King':[
 a('nh-hail','Hail Kurdoss! King of Nothing!','charge','If this unit charged this phase, friendly unengaged Craventhrone Guard may immediately Shoot, targeting only enemies in combat with this unit. That ally cannot charge for the rest of the turn.','An eligible unengaged ranged ally may Shoot at enemies engaged with this unit, losing permission to charge.',you),
 a('nh-rule','If I Cannot Rule, None Shall Rule!','any','When an enemy within 12 inches declares a command, on 3+ it must pay 1 extra CP or the command has no effect, still counts as used, and its CP remain spent.','On 3+, an eligible enemy command requires an extra CP or fails while its use and spent CP still count.',{phases:any,frequency:'Once per turn, unit',...reaction('An opponent declares a command for a unit within 12 inches.')})
 ],
 'Reikenor the Grimhailer':[
 a('nh-wraithstorm','Wraithstorm','hero','Cast 7: a visible enemy within 12 inches takes D3 mortal damage, then a further D3 if the spell slew any models.','An eligible enemy takes D3 mortal damage, plus another D3 if models are slain.',{...you,type:'Spell'}),
 a('nh-candles','Corpse Candles','hero','Choose this unit or a visible enemy within 12 inches. Self-targeting allocates 1 unwardable damage and grants +1 casting this turn. Against an enemy, on 3+ deal 1 mortal damage and grant this unit +1 casting and +1 power level this turn.','Gain casting power through unwardable self-damage or a successful enemy-damage roll.'),
 a('nh-justice','Grim Justice','reference','Fellreaper attacks against Wizards or Priests gain +1 to hit and wound.','The relevant weapon gains better hit and wound rolls against Wizards and Priests.')
 ],
 'Awlrach the Drowner':[
 a('nh-passage','Passage Through the Underworlds','movement','While unengaged, choose friendly non-Hero Nighthaunt wholly within 12 inches and unengaged. Reposition both units wholly within 6 inches of each other and more than 7 inches from enemies.','Reposition this unit and an eligible nearby unengaged ally together, more than 7 inches from enemies.',{...battle,...you}),
 a('nh-tides','Drifting on Spectral Tides','end','On 3+, immediately Normal Move or Retreat as in your movement phase.','On 3+, this unit may immediately Normal Move or Retreat.',end)
 ],
 'Guardian of Souls':[a('nh-lantern','Nightmare Lantern','combat','On 3+, visible friendly Nighthaunt wholly within 12 inches gain +1 to wound for their attacks for the rest of the turn.','On 3+, an eligible nearby visible ally gains +1 to wound.',army)],
 'Knight of Shrouds':[
 a('nh-hours','Stolen Hours','reference','After each Fight, heal this unit equal to damage its combat attacks allocated to enemies during that Fight.','Heal damage equal to damage allocated by this unit’s combat attacks during its Fight.'),
 a('nh-overseer','Infantry Overseer','combat','When this unit declares Fight, friendly non-Hero Nighthaunt Infantry in its combat range that have not fought this turn may fight immediately afterwards, gaining +1 to hit this turn.','An eligible nearby Infantry ally may fight in succession and gain +1 to hit.',reaction('You declare Fight for this unit.'))
 ],
 'Knight of Shrouds on Ethereal Steed':[
 a('nh-hours','Stolen Hours','reference','After each Fight, heal this unit equal to damage its combat attacks allocated to enemies during that Fight.','Heal damage equal to damage allocated by this unit’s combat attacks during its Fight.'),
 a('nh-cavalry-overseer','Cavalry Overseer','combat','When this unit declares Fight, friendly non-Hero Nighthaunt Cavalry or War Machines in its combat range that have not fought this turn may fight immediately afterwards, gaining +1 to hit this turn.','An eligible nearby Cavalry or War Machine ally may fight in succession and gain +1 to hit.',reaction('You declare Fight for this unit.'))
 ],
 'Krulghast Cruciator':[a('nh-excruciation','Empowered Through Excruciation','reference','Ignore the first damage point that would be allocated to each friendly Nighthaunt wholly within 12 inches in each phase.','Eligible nearby allies each ignore their first allocated damage point per phase.')],
 'Lord Executioner':[
 a('nh-staring','Staring Death in the Face','combat','On 2+, an enemy in combat loses 1 melee Attack this turn; if a Hero, it also loses 5 control score this turn.','On 2+, an engaged enemy loses melee Attacks and an eligible Hero also loses control score.',army),
 a('nh-ghastly','Ghastly Descent','end','Choose an enemy Infantry or Cavalry Hero damaged by this unit’s attacks this turn. On 5+, adding 1 against Sentenced targets, destroy that Hero.','On an adjusted 5+, destroy an eligible previously damaged Hero, with a bonus for Sentenced.',end)
 ],
 'Lord Vitriolic':[a('nh-alchemy','Spectral Alchemy','shooting','Choose an enemy within 10 inches. Automatically if this unit’s shooting damaged it this turn, otherwise on 3+, choose: 6 mortal damage if its Move is “-”; D3 mortal damage; 1 mortal damage to every enemy within its combat range; -1 power level until your next turn if a Wizard; remove D3 ritual points if a Priest; or deny its ward rolls this turn.','An eligible enemy suffers a chosen damage, caster, ritual-point or ward penalty, automatically for the qualifying shooting victim or otherwise on 3+.',{...army,...you})],
 'Scriptor Mortis':[
 a('nh-sentenced','Sentenced to Eternal Torment','hero','On 3+, a visible enemy within 18 inches takes 1 mortal damage and gains Sentenced for the rest of the battle.','On 3+, an eligible visible enemy takes mortal damage and gains a persistent sentence.',{...army,...you}),
 a('nh-judge','Judge, Jury and Executioner','reference','Friendly Nighthaunt Infantry directing all attacks in a Fight at one Sentenced enemy gain melee Crit (Mortal) for that Fight.','Eligible allied Infantry gain melee Crit (Mortal) by focusing their Fight on one Sentenced enemy.')
 ],
 'Spirit Torment':[a('nh-souls','Captured Soul Energy','reference','Friendly Nighthaunt wholly within 12 inches make three extra rally rolls when using Rally.','Eligible nearby allies make three extra rally rolls.')],
 'Cairn Wraith':[a('nh-eager','Eager Death-dealers','combat','Visible friendly Grimghast Reapers wholly within 12 inches gain +1 to combat wound rolls for the rest of the turn.','An eligible nearby visible ally gains +1 to combat wound rolls.',armyBattle)],
 'Tomb Banshee':[
 a('nh-howl','Ghostly Howl','shooting','An enemy in combat takes D3 mortal damage. If models are slain by this ability, it cannot use commands for the rest of the turn.','An engaged enemy takes D3 mortal damage and can lose command access if models are slain.',armyBattle),
 a('nh-cacophony','Cacophony of Sorrow','reference','With visible friendly Myrmourn Banshees in this unit’s combat range, ignore positive control-score modifiers for enemies within 12 inches.','Eligible nearby allied support negates nearby enemies’ positive control-score modifiers.')
 ],
 'Dreadblade Harrows':[
 a('nh-loyalty','Curse of Loyalty','reference','If this unit charged this turn, friendly Nighthaunt wholly within 12 inches gain +3 control score.','A qualifying charge grants eligible nearby allies +3 control score.'),
 a('nh-discorporation','Phantasmal Discorporation','movement','Reposition this unit more than 9 inches from enemies.','Reposition this unit away from enemies.',{...army,...you})
 ],
 'Hexwraiths':[a('nh-spectral','Spectral Hunters','charge','After charging this phase, choose an enemy within 1 inch. Roll D3; on 2+, deal that much mortal damage.','An eligible nearby enemy takes D3 mortal damage on 2+.')],
 'Bladegheist Revenants':[a('nh-thrashing','Thrashing Desperation','reference','While contesting an objective you control, enemies cannot end charges within half an inch of this unit’s models unless their unmodified charge roll is at least 7.','At a friendly-controlled objective, this unit requires enemies to meet an unmodified charge-roll threshold to finish close to its models.')],
 'Chainghasts':[a('nh-link','Another Link in the Chain','combat','On 3+, adding 1 while wholly within 12 inches of friendly Spirit Torments, friendly Nighthaunt wholly within 12 inches gain +1 combat hit rolls this turn.','On an adjusted 3+, eligible nearby allies gain +1 to combat hit rolls, with a support-unit bonus.')],
 'Chainrasps':[a('nh-horde','Chilling Horde','deployment','Up to three friendly Chainrasps units may each move 6 inches, ending outside combat.','Up to three eligible allies move 6 inches and finish outside combat.',armyBattle)],
 'Craventhrone Guard':[a('nh-lackeys','Black-hearted Lackeys','movement','Choose an enemy in combat and roll D3. On 2+, this unit immediately Retreats without retreat mortal damage, then deals that much mortal damage to the selected enemy.','On 2+, Retreat without retreat damage and deal the D3 result as mortal damage to an engaged enemy.',{...army,...you})],
 'Dreadscythe Harridans':[a('nh-shrieks','Harrowing Shrieks','reference','Enemies in combat with this unit cannot heal or regain slain models.','Engaged enemies cannot heal or regain slain models.')],
 'Grimghast Reapers':[a('nh-reaped','Reaped Like Corn','combat','Choose an enemy within combat range of at least five models in this unit. Roll per target model: each 6 causes 1 mortal damage, improved to 5+ if the target has at least 20 models.','An eligible enemy takes model-count mortal-damage rolls, with a better threshold against large units.')],
 'Myrmourn Banshees':[a('nh-eaters','Spell-eaters','any','When an enemy spell targets friendly Nighthaunt wholly within 12 inches, Unbind as Wizard (1) with +1 to the roll. If unbound, deal D3 mortal damage to the caster.','Unbind an eligible enemy spell with +1 and potentially deal D3 mortal damage to its caster.',{phases:any,...reaction('An opponent declares a spell targeting friendly Nighthaunt wholly within 12 inches.')})],
 'Pyregheists':[a('nh-pyre','Light a Pyre','end','While contesting an objective, choose a visible enemy within 6 inches. Roll D3: on 2+, deal that much mortal damage and add that result to this unit’s control score for the rest of the turn.','On 2+, an eligible nearby enemy takes D3 mortal damage and this unit gains that much control score.',{...army,...end})],
 'Spirit Hosts':[a('nh-drawn','Drawn to War','reference','Friendly Nighthaunt Infantry Heroes wholly within this unit’s combat range gain Ward (4+).','Eligible nearby Infantry Heroes gain Ward (4+).')],
 'Glaivewraith Stalkers':[a('nh-unerring','Unerring Hunters','combat','This unit’s pile-in distance increases by 3 inches for the rest of the turn.','This unit gains 3 inches of pile-in distance.',army)],
 'Black Coach':[
 a('nh-runaway','Runaway Coach','charge','After charging this phase, choose an enemy within 1 inch. Roll D3; on 2+, deal that much mortal damage.','An eligible nearby enemy takes D3 mortal damage on 2+.'),
 a('nh-nimbus','Nimbus of Power','movement','If not in combat, reposition this unit more than 9 inches from enemies.','An eligible unengaged unit repositions away from enemies.',{...army,...you}),
 a('nh-evocation','Evocation of Death','end','If an enemy damaged by this unit’s combat attacks this turn was destroyed this turn, replace a destroyed friendly non-Unique Nighthaunt Hero wholly within 12 inches. The replacement may only engage enemies already in combat with this unit.','A qualifying enemy destruction lets an eligible destroyed allied Hero return nearby, with restrictions on engaging enemies.',end)
 ],
 'Nexus of Grief':[
 a('nh-crypts','Hungry Crypts','movement','Relocate this terrain within 3 inches of friendly Nighthaunt, more than 3 inches from objectives and enemies, more than 1 inch from all terrain, and more than 12 inches from other friendly Nexuses of Grief.','Relocate this terrain near eligible allies while respecting objective, enemy and terrain spacing.',{...army,...you}),
 a('nh-screams','Screams of the Penitent','reference','Enemies within 3 inches of this terrain cannot use commands.','Nearby enemies cannot use commands.'),
 a('nh-refashion','Awful Refashioning','end','Choose a friendly Nexus of Grief and up to three friendly Nighthaunt wholly within 12 inches of it, with no unit targeted twice per phase. Per target roll D3: heal that much if damaged, otherwise return slain models with combined Health up to the roll.','Eligible nearby allies either heal damage or regain models with limited combined Health, with no duplicate targets per phase.',{...army,...end})
 ]
 ,
 'Ardboy Big Boss':[
 a('ij-commander','Iron-fisted Commander','reference','Friendly Ardboyz wholly within 12 inches make three extra rally rolls when using Rally.','Eligible nearby allies make three extra rally rolls.'),
 a('ij-bashin','Get Bashin’!','reference','Friendly Ardboyz wholly within 12 inches gain +1 to shield bash rolls.','Eligible nearby allies gain +1 to shield bash rolls.')
 ],
 'Megaboss':[victory(),a('ij-lead','Lead Da Brutes','combat','When this unit declares Fight, friendly Brutes in combat range that have not fought this turn may fight immediately afterwards, gaining +1 melee Attack this turn.','An eligible nearby ally may fight in succession and gain +1 melee Attack.',reaction('You declare Fight for this unit.'))],
 'Warchanter':[a('ij-rhythm','Rhythm of Destruction','end','If this unit’s combat attacks slew any enemy models this turn, gain D3 ritual points.','A qualifying combat kill generates D3 ritual points.',end)],
 'Weirdnob Shaman':[a('ij-power','Brutal Power','reference','Gain +1 power level while a friendly Ironjawz unit with at least 10 models is wholly within 12 inches.','A sufficiently large eligible nearby ally grants +1 power level.')],
 'Megaboss on Maw-Krusha':[
 damaged('ij-maw-damaged','At 10 or more allocated damage points, Maw-krusha’s Fists and Tail has 5 Attacks.'),victory(),
 a('ij-bulk','Destructive Bulk','combat','If this unit charged this turn, roll D3. On 2+, move 2D6 inches through enemy combat ranges, optionally ending in combat. Choose an enemy crossed; deal mortal damage equal to the D3 result, doubled against Infantry.','A successful roll permits a 2D6-inch move across enemies and die-result mortal damage, doubled against Infantry.',army)
 ],
 'Tuskboss on Maw-grunta':[
 damaged('ij-tuskboss-damaged','At 10 or more allocated damage points, Maw-grunta’s Tusks has 3 Attacks.'),momentum(),
 a('ij-stampede','Head of the Stampede','charge','If this unit charged this phase, up to three friendly Maw-grunta wholly within 12 inches that charged this turn each gain one momentum point.','Up to three eligible nearby allies each gain a momentum point.',army)
 ],
 'Zoggrok Anvilsmasha':[
 a('ij-forge','Power of Da Great Green God','hero','Choose visible friendly Ironjawz Infantry wholly within 12 inches. Roll D6, adding 1 if armed with Grunta-tongs: on 4+, their melee weapons gain Crit (Mortal) until your next turn starts.','On an adjusted 4+, an eligible nearby Infantry ally gains melee Crit (Mortal).',you),
 a('ij-klonk','Klonk','reference','While this unit’s Klonk token remains, re-roll forgin’ rolls. An unmodified save roll of 1 removes the token after the Attack resolves; damage still applies.','The required token enables re-rolls of the support roll but is lost on an unmodified save roll of 1.'),
 a('ij-ward-smash','Ward-smashing Choppa','reference','A hit with Ward-smashing Choppa marks the target Ward-smashed for the battle. That unit cannot make ward rolls, even if this unit is destroyed.','A hit with the relevant weapon permanently denies the target ward rolls.')
 ],
 'Gordrakk, the Fist of Gork':[
 damaged('ij-gordrakk-damaged','At 10 or more allocated damage points, Bigteef’s Fists and Tail has 6 Attacks.'),victory(),
 a('ij-voice','Voice of Gork','charge','When declaring a Waaagh! ability, friendly Ironjawz wholly within 18 inches gain +1 to combat hit rolls until your next turn starts.','Eligible nearby allies gain +1 to combat hit rolls.',{...battle,...reaction('You declare a Waaagh! ability.')}),
 a('ij-grapple','Monster Grapple','combat','On 3+, choose one weapon of an enemy Monster in combat, prioritising Companion if present. Halve its Attacks, rounding up, for the rest of the turn.','On 3+, halve one eligible enemy Monster weapon’s Attacks, prioritising Companion and rounding up.',army)
 ],
 'Kragnos, the End of Empires':[
 damaged('orruk-kragnos-damaged','At 10 or more allocated damage points, The Dread Mace has 4 Attacks and this unit has Control 10.'),
 a('orruk-rampaging','Rampaging Destruction','charge','After charging this phase, choose: roll D6 for each enemy within 1 inch, dealing that much mortal damage on 2+; or roll 2D6 against a Monster in combat, doing nothing on total 7 and otherwise dealing mortal damage equal to the two dice multiplied.','Choose nearby die-result mortal damage on 2+, or multiply two dice for mortal damage against an engaged Monster unless their total is 7.',army),
 a('orruk-empires','The End of Empires','charge','Friendly Destruction units wholly within 12 inches roll one extra charge die this turn, maximum three.','Eligible nearby allies gain an extra charge die, to a maximum of three.',you),
 a('orruk-shield','The Shield Inviolate','any','When an enemy spell targets this unit, on 3+ ignore its effect on this unit. May repeat in a phase, but only once per spell.','On 3+, ignore an enemy spell’s effect on this unit, with no repeat attempt against the same spell.',{phases:any,...reaction('An opponent declares a spell targeting this unit.')}),
 a('orruk-avatar','Avatar of Destruction','reference','Instead of automatic destruction, allocate 6 unwardable damage points to this unit.','Replace automatic destruction with 6 unwardable damage points.')
 ],
 'Dakkbad Grotkicker':[
 a('ij-cronies','Wun of Da Boyz','deployment','Choose friendly Brutes, Brute Ragerz or Weirdbrute Wrekkaz within combat range as cronies. While they remain in this unit’s combat range, this unit gains Ward (5+) and the cronies gain +1 to hit.','Choose eligible cronies whose nearby presence grants this unit Ward (5+) and them +1 to hit.'),
 damaged('ij-dakkbad-damaged','At 10 or more allocated damage points, Bossbiter’s Fists and Tail has 4 Attacks.'),
 a('ij-grotkicker','Grotkicker','combat','Roll six dice against enemy Infantry in combat. Each result above its Health deals 1 mortal damage.','Six dice cause mortal damage for results above an eligible Infantry enemy’s Health.',armyBattle),
 a('ij-overboss','Show’em Who’s Da Overboss','combat','On 3+, choose a Hero or Monster in combat. This unit gains Strike-first this turn but can only direct its combat attacks at that enemy this turn.','On 3+, gain Strike-first while restricting combat attacks to a selected eligible enemy.')
 ],
 'Gore-gruntas':[a('ij-grunta','Gore-grunta Charge','charge','After charging this phase, choose an enemy within 1 inch and roll D3. On 2+, deal that much mortal damage, adding 1 against Cavalry.','An eligible nearby enemy takes D3 mortal damage on 2+, increased against Cavalry.')],
 'Ardboyz':[a('ij-shield','Shield Bash','combat','Choose an enemy within 1 inch. Roll per model in this unit within 3 inches of it; each shield bash roll of 6+ deals 1 mortal damage.','An eligible nearby enemy takes mortal damage per shield bash roll of 6+.')],
 'Brute Ragerz':[a('ij-rage','Unleashed Rage','reference','This unit gains Strike-first if it charged this turn.','A qualifying charge grants Strike-first.'),berserkers()],
 'Brutes':[a('ij-messin','You Messin’?','reference','Enemies with Health 1 or 2 cannot contest objectives while in combat with this unit.','Engaged enemies with Health 1 or 2 cannot contest objectives.')],
 'Weirdbrute Wrekkaz':[berserkers()],
 'Maw-grunta Gougers':[momentum(),a('ij-flatten','Flattened Into the Mud','combat','If this unit charged this turn, choose an enemy within 1 inch. Roll D6 plus stored momentum; on 5+, it gains Strike-last this turn.','An adjusted 5+ gives an eligible nearby enemy Strike-last, with a momentum bonus.',army)],
 'Maw-grunta with Hakkin’ Krew':[momentum(),a('ij-carve','Carve a Path','movement','If in combat, move up to this unit’s Move through models and enemy combat ranges, ending outside combat. Roll D3 for each crossed enemy; on 2+, deal that much mortal damage. Then gain two momentum points.','Move out of combat through models, potentially damage crossed enemies on 2+, and gain two momentum points.',{...army,...you})],
 'Bossrokk Tower':[
 tower(),up(),off(),
 a('ij-bossy','Aggressively Bossy','hero','Choose a visible enemy within 18 inches. On 4+, adding 1 with a Shouty Boss, give it one penalty until your next turn: -3 control score; -1 casting and chanting; or one fewer charge die, minimum one.','On an adjusted 4+, an eligible visible enemy loses control score, casting and chanting accuracy, or a charge die.',{...you,frequency:'Once per turn, unit'})
 ]
 ,
 'Hobgrot Slittaboss':[
 a('kb-kompany','Kompany Taktikz','combat','When this unit declares Fight, friendly Hobgrot Slittaz in combat range that have not fought this turn may fight immediately afterwards, gaining +1 to wound this turn.','An eligible nearby ally may fight in succession and gain +1 to wound.',reaction('You declare Fight for this unit.')),
 a('kb-toxic','Toxic Stash','combat','Roll 2D6 against an enemy Infantry Hero in combat. If the total exceeds its Health, automatically destroy it.','A 2D6 total above an eligible engaged Infantry Hero’s Health destroys it.',battle)
 ],
 'Killaboss with Stab-grot':[
 a('kb-stab-token','Stab-grot','reference','If this unit’s Stab-grot token has been removed, it cannot attack with Stab-grot’s Shiv or use Unleash the Stab-grot!','Losing the required token removes its weapon attacks and its associated ability.'),
 a('kb-unleash','Unleash the Stab-grot!','combat','With its Stab-grot token present, choose D3 mortal damage to an enemy in combat or Ward (5+) for this unit this turn. Remove the token afterwards.','Consume the required token for D3 mortal damage to an engaged enemy or Ward (5+) for this unit.',battle),
 a('kb-line','Keep ’Em in Line','any','Friendly Kruleboyz Infantry using All-out Attack while this unit is wholly within 12 inches gain +1 to combat wound rolls for the rest of the phase.','An eligible nearby Infantry ally gains +1 to combat wound rolls alongside the specified command.',{phases:['shooting','combat'],...reaction('You declare All-out Attack for friendly Kruleboyz Infantry.')})
 ],
 'Murknob with Belcha-banna':[
 a('kb-kragnos','Power of Kragnos','reference','Friendly Kruleboyz wholly within 12 inches have Ward (6+).','Eligible nearby allies have Ward (6+).'),
 a('kb-breath','Breath of the Mire-drakes','combat','Roll for each enemy in combat: 1 does nothing, 2–5 deals 1 mortal damage, and 6 deals D3 mortal damage.','Each engaged enemy can take 1 mortal damage on 2–5, or D3 on 6.')
 ],
 'Swampcalla Shaman with Pot-grot':[
 a('kb-elixirs','Foul Elixirs','hero','Choose friendly Kruleboyz Infantry wholly within 12 inches. On 2+, grant +1 to saves this turn; on 1, deal D3 mortal damage to the target.','On 2+, an eligible nearby Infantry ally gains +1 to saves; on 1, it suffers D3 mortal damage.',{...army,...you}),
 a('kb-pot','Pot-grot','reference','While the Pot-grot token remains, gain +1 to casting. An unmodified casting roll of 4 or less removes the token.','The required token grants +1 casting but is lost on a sufficiently low unmodified casting roll.')
 ],
 'Gutrippaz':[a('kb-scare','Scare Taktikz','combat','On 3+, attacks from non-Hero units targeting this unit suffer -1 to hit for the rest of the turn.','On 3+, incoming attacks from non-Hero units suffer -1 to hit.')],
 'Hobgrot Slittaz':[a('kb-scrap','Scrap-bang','end','On 3+, deal 1 mortal damage to an enemy in combat, then immediately Retreat without retreat mortal damage.','On 3+, damage an engaged enemy and Retreat without retreat mortal damage.',end)],
 'Man-skewer Boltboyz':[
 a('kb-crossbows','Man-skewer Crossbows','reference','For every Shoot ability, use either Hasty Shot or Aimed Shot characteristics for all Man-skewer Crossbow attacks.','Choose one of two profiles for all attacks with the relevant crossbows.'),
 a('kb-bolt-pick','Pick ’Em Off','shooting','If this unit has not moved or been set up this turn, gain +1 to shooting hit rolls for the rest of the turn.','An eligible stationary unit gains +1 to shooting hit rolls.',you)
 ],
 'Monsta-killaz':[
 a('kb-klutcha','Klutcha-grot','reference','If this unit’s Klutcha-grot token is removed, it cannot use A Tough Grot to Swallow.','Losing the required token disables the associated reaction.'),
 a('kb-bait','Bait and Trap','combat','On 3+, adding 1 if the target is damaged, an enemy Monster in combat gains Strike-last this turn.','On an adjusted 3+, an eligible engaged Monster gains Strike-last, with a bonus against a damaged target.'),
 a('kb-tough','A Tough Grot to Swallow','any','With its Klutcha-grot token present, react to an enemy Monster’s Rampage within 6 inches. On 2+, it has no effect; on 1, remove the token.','On 2+, cancel an eligible nearby Monster Rampage; on 1, lose the required token.',{phases:any,frequency:'Once per turn, unit',...reaction('An opponent declares a Rampage for an enemy Monster within 6 inches.')})
 ],
 'Killaboss on Great Gnashtoof':[
 a('kb-plan','All Part of Da Plan','hero','Another friendly Kruleboyz unit wholly within 9 inches gains +3 control score until your next turn starts.','Another eligible nearby ally gains +3 control score.',you),
 a('kb-ours','That’s Ours, Ya Gitz!','reference','While this unit contests an objective you do not control, friendly Kruleboyz wholly within 12 inches gain +1 to combat hit rolls.','Contesting an enemy-controlled or uncontrolled objective grants eligible nearby allies better combat hit rolls.')
 ],
 'Breaka-boss on Mirebrute Troggoth':[
 regeneration(),
 a('kb-tear','Tear Limb from Limb','end','Roll above the Health of enemy Infantry within 1 inch to slay one model.','A die result above an eligible nearby Infantry enemy’s Health slays one model.',{...army,...end}),
 a('kb-harness','Breaka-harness','combat','Roll D3. This unit takes that much mortal damage, then Mirebrute’s Clubs gains twice the result as extra Attacks this turn.','Take D3 self mortal damage to add twice that result to the relevant club Attacks.')
 ],
 'Gobsprakk, the Mouth of Mork':[
 damaged('kb-gobsprakk-damaged','At 10 or more allocated damage points, Killabeak’s Talons and Beak has 5 Attacks.'),
 a('kb-strangle','Strangle Hex','hero','Cast 6 at a visible enemy within 18 inches. Roll dice equal to its Health, maximum 10; each 4+ causes 1 mortal damage.','An eligible visible enemy takes mortal damage on Health-based dice, capped at ten.',{...you,type:'Spell'}),
 a('kb-crush','Crush to Death','combat','Roll above the Health of an enemy in combat to slay one model.','A die result above an engaged enemy’s Health slays one model.',army),
 a('kb-no','Mork Sez No!','reference','Whenever this unit unbinds a spell, deal D3 mortal damage to its caster, increased to D6 if the unbinding roll was at least 10.','Successful unbinding damages the caster, increasing from D3 to D6 for a sufficiently high unbinding roll.'),
 a('kb-mandrakk','Screamin’ Mandrakk','any','When an opponent declares a spell, this unit Unbinds using 3D6 instead of 2D6.','Use 3D6 instead of 2D6 for the unbinding roll.',{phases:any,...reaction('An opponent declares a spell.')})
 ],
 'Killaboss on Corpse-rippa Vulcha':[
 damaged('kb-vulcha-damaged','At 10 or more allocated damage points, Vulcha’s Talons and Beak has 5 Attacks.'),
 a('kb-dive','Vulcha Dive','charge','After charging this phase, choose an enemy in combat. Roll dice equal to the unmodified charge roll; each 4+ causes 1 mortal damage.','An eligible engaged enemy takes mortal damage on dice equal to the unmodified charge roll.',army),
 a('kb-view','Commanding View','movement','Friendly Gutrippaz wholly within 12 inches using Redeploy may replace a movement roll of 1–3 with 4.','An eligible nearby ally’s low Redeploy distance can be replaced with 4.',reaction('You declare Redeploy for friendly Gutrippaz wholly within 12 inches.'))
 ],
 'Snatchaboss on Sludgeraker Beast':[
 damaged('kb-snatchaboss-damaged','At 10 or more allocated damage points, Sludgeraker’s Talons has 4 Attacks.'),
 a('kb-sludgeraker-venom','Sludgeraker Venom','hero','Friendly Kruleboyz wholly within 12 inches gain Sludgeraker Venom for the rest of the turn.','An eligible nearby ally gains the venom keyword.',you),
 a('kb-festering','Festering Wounds','end','Choose up to three enemies damaged this turn by this unit’s attacks or attacks of friendly units with Sludgeraker Venom. Roll D3 each: on 2+, deal that much mortal damage and give the enemy’s attacks -1 to wound until the end of the next turn.','Up to three eligible previously damaged enemies take D3 mortal damage on 2+ and suffer worse wound rolls.',{...army,...end})
 ],
 'Swampboss Skumdrekk':[
 damaged('kb-skumdrekk-damaged','At 10 or more allocated damage points, Sloppklaw’s Talons has 4 Attacks.'),
 a('kb-bet','Bet-master','deployment','Mark an enemy on the battlefield as the bet. This unit and friendly Hobgrot Slittaz gain +1 to wound against it.','Choose an enemy mark that this unit and eligible allies gain +1 to wound against.'),
 a('kb-krew','Kountin’ Krew','deployment','Choose friendly Hobgrot Slittaz in combat range. For the battle, their Slitta-knives have Crit (Mortal) while wholly within 12 inches of this unit.','A chosen eligible ally gains conditional nearby Crit (Mortal) for its relevant knives.'),
 a('kb-aggravate','Aggravate Wounds','end','Roll dice equal to allocated damage on an enemy Monster in combat; each 5+ deals 1 mortal damage.','An engaged Monster risks mortal damage per 5+ on dice equal to its allocated damage.',{...army,...end})
 ],
 'Beast-skewer Killbow':[
 a('kb-skewer','Skewering Bolts','shooting','Beast-skewer Bolts has Damage 6 against Monsters for the rest of the turn.','The relevant ranged weapon has Damage 6 against Monsters.',{...army,...you}),
 a('kb-bow-pick','Pick ’Em Off','shooting','If this unit has not moved or been set up this turn, gain +1 to shooting hit rolls for the rest of the turn.','An eligible stationary unit gains +1 to shooting hit rolls.',you)
 ],
 'Marshcrawla Sloggoth':[regeneration(),a('kb-march','On Da March','reference','Friendly Kruleboyz Infantry wholly within 12 inches may run and still charge in the same turn.','Eligible nearby Infantry allies may both run and charge.')],
 'Skaregob Totem':[
 tower(),up(),off(),
 a('kb-stare','Sinister Stare','reference','Add 1 to dirty trick rolls for friendly Kruleboyz wholly within 12 inches or enemies within 12 inches of this terrain. With a Shouty Boss, both ranges become 18 inches.','Improve dirty trick rolls for eligible nearby friendly and enemy targets, with greater range while occupied.')
 ]

 };
 const api={reviewedOn:'2026-12-24 UTC',units,unitFactions:{"Vizzik Skour, Prophet of the Horned Rat": ["Skaven"], "Thanquol on Boneripper": ["Skaven"], "Lord Skreech Verminking": ["Skaven"], "Verminlord Corruptor": ["Skaven"], "Verminlord Warbringer": ["Skaven"], "Verminlord Deceiver": ["Skaven"], "Verminlord Warpseer": ["Skaven"], "Clawlord on Gnaw-beast": ["Skaven"], "Arch-Warlock": ["Skaven"], "Clawlord": ["Skaven"], "Deathmaster": ["Skaven"], "Grey Seer": ["Skaven"], "Krittok Foulblade": ["Skaven"], "Master Moulder": ["Skaven"], "Warlock Bombardier": ["Skaven"], "Warlock Engineer": ["Skaven"], "Warlock Galvaneer": ["Skaven"], "Grey Seer on Screaming Bell": ["Skaven"], "Plague Priest on Plague Furnace": ["Skaven"], "Acolyte Globadiers": ["Skaven"], "Clanrats": ["Skaven"], "Plague Monks": ["Skaven"], "Plaguepack": ["Skaven"], "Rat Ogors": ["Skaven"], "Ratling Guns": ["Skaven"], "Stormfiends": ["Skaven"], "Stormvermin": ["Skaven"], "Warpfire Throwers": ["Skaven"], "Warplock Jezzails": ["Skaven"], "Warpvolt Scourgers": ["Skaven"], "Doom-Flayers": ["Skaven"], "Doomwheel": ["Skaven"], "Plagueclaw": ["Skaven"], "Ratling Warpblaster": ["Skaven"], "Warp Lightning Cannon": ["Skaven"], "Warp-Grinder": ["Skaven"], "Brood Terror": ["Skaven"], "Hell Pit Abomination": ["Skaven"], "Gnawhole": ["Skaven"], "Nagash, Supreme Lord of the Undead": ["Nighthaunt"], "Lady Olynder, Mortarch of Grief": ["Nighthaunt"], "Kurdoss Valentian, the Craven King": ["Nighthaunt"], "Reikenor the Grimhailer": ["Nighthaunt"], "Awlrach the Drowner": ["Nighthaunt"], "Guardian of Souls": ["Nighthaunt"], "Knight of Shrouds": ["Nighthaunt"], "Knight of Shrouds on Ethereal Steed": ["Nighthaunt"], "Krulghast Cruciator": ["Nighthaunt"], "Lord Executioner": ["Nighthaunt"], "Lord Vitriolic": ["Nighthaunt"], "Scriptor Mortis": ["Nighthaunt"], "Spirit Torment": ["Nighthaunt"], "Cairn Wraith": ["Nighthaunt"], "Tomb Banshee": ["Nighthaunt"], "Dreadblade Harrows": ["Nighthaunt"], "Hexwraiths": ["Nighthaunt"], "Bladegheist Revenants": ["Nighthaunt"], "Chainghasts": ["Nighthaunt"], "Chainrasps": ["Nighthaunt"], "Craventhrone Guard": ["Nighthaunt"], "Dreadscythe Harridans": ["Nighthaunt"], "Grimghast Reapers": ["Nighthaunt"], "Myrmourn Banshees": ["Nighthaunt"], "Pyregheists": ["Nighthaunt"], "Spirit Hosts": ["Nighthaunt"], "Glaivewraith Stalkers": ["Nighthaunt"], "Black Coach": ["Nighthaunt"], "Nexus of Grief": ["Nighthaunt"], "Ardboy Big Boss": ["Ironjawz"], "Megaboss": ["Ironjawz"], "Warchanter": ["Ironjawz"], "Weirdnob Shaman": ["Ironjawz"], "Megaboss on Maw-Krusha": ["Ironjawz"], "Tuskboss on Maw-grunta": ["Ironjawz"], "Zoggrok Anvilsmasha": ["Ironjawz"], "Gordrakk, the Fist of Gork": ["Ironjawz"], "Kragnos, the End of Empires": ["Ironjawz", "Kruleboyz"], "Dakkbad Grotkicker": ["Ironjawz"], "Gore-gruntas": ["Ironjawz"], "Ardboyz": ["Ironjawz"], "Brute Ragerz": ["Ironjawz"], "Brutes": ["Ironjawz"], "Weirdbrute Wrekkaz": ["Ironjawz"], "Maw-grunta Gougers": ["Ironjawz"], "Maw-grunta with Hakkin’ Krew": ["Ironjawz"], "Bossrokk Tower": ["Ironjawz"], "Hobgrot Slittaboss": ["Kruleboyz"], "Killaboss with Stab-grot": ["Kruleboyz"], "Murknob with Belcha-banna": ["Kruleboyz"], "Swampcalla Shaman with Pot-grot": ["Kruleboyz"], "Gutrippaz": ["Kruleboyz"], "Hobgrot Slittaz": ["Kruleboyz"], "Man-skewer Boltboyz": ["Kruleboyz"], "Monsta-killaz": ["Kruleboyz"], "Killaboss on Great Gnashtoof": ["Kruleboyz"], "Breaka-boss on Mirebrute Troggoth": ["Kruleboyz"], "Gobsprakk, the Mouth of Mork": ["Kruleboyz"], "Killaboss on Corpse-rippa Vulcha": ["Kruleboyz"], "Snatchaboss on Sludgeraker Beast": ["Kruleboyz"], "Swampboss Skumdrekk": ["Kruleboyz"], "Beast-skewer Killbow": ["Kruleboyz"], "Marshcrawla Sloggoth": ["Kruleboyz"], "Skaregob Totem": ["Kruleboyz"]}};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.WarPlannerAosFinalAbilities=api;
})(typeof window!=='undefined'?window:globalThis);
