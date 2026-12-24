/* Original study summaries checked against individual AoS 4 community references.
   Current pilot indexes only; no profiles, points, lore or copied source prose. */
(function(root){
 'use strict';
 const any=['deployment','round','start','hero','movement','shooting','charge','combat','end'];
 const a=(id,name,phase,summary,quizEffect,extra={})=>({id,name,abilityName:name,phase,summary,quizEffect,window:phase==='reference'?'reference':'during',frequency:phase==='reference'?'Passive':'Follow Rules of One and printed limits.',...extra});
 const army={frequency:'Once per turn, army'},battle={frequency:'Once per battle, unit',limit:'battle',limitScope:'unit'},armyBattle={frequency:'Once per battle, army',limit:'battle'},you={owner:'you'},enemy={owner:'opponent'};
 const reaction=trigger=>({window:'reaction',trigger});
 const damaged=(id,weapon,attacks)=>a(id,'Battle Damaged','reference','With 10 or more allocated damage points, '+weapon+' has '+attacks+' Attacks.','',{quizEligible:false});
 const beast=()=>a('second-beast','Beast','reference','This unit’s control score cannot exceed 1.','This unit has a maximum control score of 1.');
 const oath=()=>a('std-oath-murder','Oath of Murder','end','If this unit destroyed an enemy Hero or Monster this turn, it gains Strike-first for the rest of the battle.','Destroying an eligible Hero or Monster grants lasting Strike-first.',{...battle,window:'end'});
 const units={
 'Archaon the Everchosen':[
 damaged('std-archaon-damaged','Dorghar’s Claws and Tails',4),
 a('std-titan','Three-headed Titan','combat','Choose one: against enemies within 6 inches, roll one die per target model (maximum 7), dealing 1 mortal damage per 3+; or against an enemy in combat, roll above its Health to slay one model and heal that Health; or on 2+, banish a Manifestation within 12 inches and deal D3 mortal damage to its summoner.','Choose between model-count mortal damage, slaying a model and healing, or banishing a Manifestation and damaging its summoner.',army),
 a('std-slayer','The Slayer of Kings','reference','During one Fight ability, two or more unmodified wound rolls of 6 with The Slayer of Kings against the same Hero destroy that Hero.','Two qualifying critical wound rolls against the same Hero destroy it.'),
 a('std-eye-sheerian','The Eye of Sheerian','hero','Roll D6 to replace next round’s priority roll: 1–3 forces the opponent to take first turn; 4–6 forces you to take it. Unavailable while an enemy Archaon is on the battlefield.','A die replaces the upcoming priority roll and determines who must take first turn, subject to the enemy counterpart restriction.',{...battle,...you})
 ],
 'Be’lakor, the Dark Master':[
 damaged('std-belakor-damaged','Blade of Shadows',6),
 a('std-enfeeble','Enfeeble Foe','hero','Cast 6: a visible enemy within 18 inches suffers -1 to combat hit rolls and cannot score combat critical hits until your next turn starts.','An eligible visible enemy suffers worse combat hit rolls and loses combat critical hits.',{...you,type:'Spell'}),
 a('std-shadow','Shadow Form','reference','Ignore all positive and negative modifiers to this unit’s save rolls.','Ignore modifiers of either sign to this unit’s save rolls.'),
 a('std-trap','Deadly Trap','combat','Roll for this unit and up to two friendly Slaves to Darkness units within its combat range. Each 4+ gives that target Strike-first for the rest of the turn.','On 4+ per target, this unit and eligible nearby allies gain Strike-first.',{...army,...enemy}),
 a('std-dark-master','The Dark Master','hero','Choose a visible enemy. Until your next turn starts, react each time it is picked to use an ability: on 3+, that ability has no effect.','A marked visible enemy’s abilities can fail on 3+.',{...battle,...enemy})
 ],
 'Abraxia, Spear of the Everchosen':[
 damaged('std-abraxia-damaged','the Thanatorg’s Claws and Fangs',4),
 a('std-first-circle','Warlord of the First Circle','reference','Friendly Varanguard wholly within 12 inches do not gain Strike-last from using Relentless Killers.','Eligible nearby allied cavalry avoid the Strike-last drawback of their extra-fight ability.'),
 a('std-domination','Roar of Domination','combat','On 3+, an enemy Hero in combat loses 1 melee Attack for the rest of the turn.','On 3+, an eligible enemy Hero loses 1 melee Attack.',army),
 a('std-gorbolga','Gorbolga the Accurs’d','combat','If in combat, roll D6: 1 allocates 1 damage to this unit; 2 has no effect; 3–5 adds 1 Damage to Gorbolga this turn; 6 also gives it Crit (Mortal).','A die may cause self-damage, do nothing, improve the named weapon’s Damage, or also grant Crit (Mortal).'),
 a('std-molten','Blood of Molten Varanite','reference','For each damage point allocated from a combat attack, roll D6. Each 4+ deals 1 mortal damage to the attacker after its Fight resolves.','Allocated combat damage can rebound as mortal damage on 4+.')
 ],
 'Daemon Prince':[
 a('std-skulls','The Mounted Skulls of the Fallen','reference','With a Trophy Rack, Hellforged Weapons also have Anti-Hero (+1 Rend).','The Trophy Rack adds Anti-Hero (+1 Rend) to the relevant weapons.'),
 a('std-airborne','Airborne Horror','reference','With Wings, this unit has Move 10 inches and Fly.','The Wings option grants Move 10 inches and Fly.'),
 a('std-immortal','Immortal Champion','combat','On 4+, this unit gains Strike-first for the rest of the turn.','On 4+, this unit gains Strike-first.')
 ],
 'Eternus':[
 a('std-lightning','Veins of Black Lightning','movement','This destroyed unit may roll 2D6, adding 1 if friendly Be’lakor is on the battlefield. On 8+, set up a replacement more than 9 inches from enemies.','An eligible destroyed unit can return as a replacement on an adjusted 8+, away from enemies.'),
 a('std-spies','Network of Spies','any','React to an enemy command within 12 inches. Roll D6, adding 1 if that enemy is in combat with friendly Chaos Legionnaires or Chaos Furies. On 5+, cancel the command’s effect; it still counts as used and its CP remain spent.','On an adjusted 5+, cancel an eligible enemy command while its use and CP cost still count.',{phases:any,...reaction('An opponent declares a command for a unit within 12 inches.')})
 ],
 'Chaos Lord':[a('std-glory','Glory in Battle','combat','When this unit declares Fight, choose a friendly non-Hero Warriors of Chaos Infantry unit in its combat range that has not fought this turn. It may fight immediately afterwards, gaining +1 to wound for its attacks for the rest of the turn.','An eligible nearby Infantry ally may fight immediately following this unit and gains +1 to wound.',reaction('You declare a Fight ability for this unit.'))],
 'Chaos Lord on Daemonic Mount':[a('std-knights','The Knights of Chaos','combat','When this unit declares Fight, choose a friendly non-Hero Warriors of Chaos Cavalry unit in its combat range that has not fought this turn. It may fight immediately afterwards, gaining +1 to wound for its attacks for the rest of the turn.','An eligible nearby Cavalry ally may fight immediately following this unit and gains +1 to wound.',reaction('You declare a Fight ability for this unit.'))],
 'Chaos Lord on Karkadrak':[
 a('std-drive','Drive the Legions Forward','charge','This unit and up to two friendly non-Hero, non-Cavalry Warriors of Chaos units wholly within 12 inches gain +2 to charge rolls for the rest of the turn.','This unit and eligible nearby allies receive +2 to charge rolls.',armyBattle),
 a('std-brutish','Brutish Rampage','charge','After charging this phase, choose up to three enemies within 1 inch. Roll D3 per target: on 2+, deal that much mortal damage.','Up to three eligible nearby enemies suffer D3 mortal damage on rolls of 2+.')
 ],
 'Chaos Sorcerer Lord':[a('std-oracular','Oracular Visions','hero','Choose friendly Warriors of Chaos wholly within 12 inches. They gain Ward (5+) until your next turn starts if this unit successfully cast a spell this phase, otherwise Ward (6+).','An eligible nearby ally gains Ward (6+), improved to Ward (5+) by a successful spell.',{...army,...you})],
 'Gaunt Summoner':[
 a('std-tower','Minions of the Silver Tower','deployment','Choose a friendly undeployed unit and deploy it in reserve in a Silver Tower.','An undeployed friendly unit enters the named reserve location.'),
 a('std-secrets','Book of Profane Secrets','movement','Set up a friendly unit from a Silver Tower wholly within 12 inches of this unit and more than 9 inches from enemies.','Bring an eligible reserve unit onto the battlefield near this unit and away from enemies.',you),
 a('std-realmgate','Divert Realmgate','hero','Cast 7: units arriving through this unit’s Book of Profane Secrets this turn may instead be wholly within 18 inches and more than 7 inches from enemies.','Modify the arrival distances of this unit’s reserve-deployment ability.',{...you,type:'Spell'})
 ],
 'Darkoath Chieftain':[
 a('std-tribal','Tribal Warleader','combat','When this unit declares Fight, choose friendly non-Hero Darkoath Infantry in its combat range that have not fought this turn. They may fight immediately afterwards and gain +1 melee Attack for the rest of the turn.','An eligible nearby Infantry ally may fight immediately following this unit and gains +1 melee Attack.',reaction('You declare a Fight ability for this unit.')),oath()
 ],
 'Darkoath Chieftain on Warsteed':[a('std-cavalry-leader','Cavalry Warleader','reference','Friendly Darkoath Cavalry wholly within 12 inches can re-roll charge rolls.','Eligible nearby Cavalry allies can re-roll charge rolls.'),oath()],
 'Darkoath Warqueen':[
 a('std-conqueror','Ruin-blessed Conqueror','hero','Choose an objective this unit contests. On 3+, friendly Darkoath contesting it gain Ward (5+) for the rest of the turn.','On 3+, eligible allies contesting a chosen objective gain Ward (5+).',army),
 a('std-supremacy','Oath of Supremacy','charge','If wholly in enemy territory and this unit charged this phase, friendly Darkoath wholly within 12 inches gain +1 to combat hit rolls for the rest of the battle.','Fulfilling the territory and charge conditions unlocks a lasting nearby combat-hit bonus.',battle)
 ],
 'Exalted Hero of Chaos':[a('std-seeker','Glory-seeker','reference','This unit’s melee attacks against Heroes or Monsters gain +1 Damage.','Melee weapons gain +1 Damage against Heroes and Monsters.')],
 'Ogroid Myrmidon':[
 a('std-pit','Pit Master','combat','When this unit declares Fight, choose friendly Ogroid Theridons in its combat range that have not fought this turn. They may fight immediately afterwards and gain +1 to hit for their attacks for the rest of the turn.','An eligible nearby ally may fight immediately following this unit and gains +1 to hit.',reaction('You declare a Fight ability for this unit.')),
 a('std-rage','Myrmidon Rage','reference','While damaged, this unit gains +2 melee Attacks.','Being damaged grants this unit +2 melee Attacks.')
 ],
 'Chaos Warriors':[a('std-desolation','Bringers of Desolation','reference','Rune-etched Weapons gain +1 Attack while this unit contests an objective you control.','Contesting a friendly-controlled objective grants +1 Attack to the relevant weapons.')],
 'Chaos Chosen':[a('std-heralds','Heralds of Ruination','combat','This unit may fight twice this phase; after its first Fight, it gains Strike-last for the rest of the turn.','This unit may fight twice, with a Strike-last drawback for the second fight.',battle)],
 'Chaos Knights':[a('std-impaling','Impaling Charge','reference','If this unit charged this turn, its Cursed Lances gain +1 Rend for the rest of the turn.','The relevant lance weapons gain +1 Rend, subject to the charge condition.')],
 'Varanguard':[a('std-relentless','Relentless Killers','combat','This unit may fight twice this phase; after its first Fight, it gains Strike-last for the rest of the turn.','This unit may fight twice, with a Strike-last drawback for the second fight.',battle)],
 'Ogroid Theridons':[a('std-savagery','Unleashed Savagery','combat','This unit’s melee weapons gain +1 Damage for the rest of the turn.','This unit gains +1 melee weapon Damage.',battle)],
 'Darkoath Marauders':[
 a('std-marauder','Oath of the Marauder','charge','If this unit charged this phase with an unmodified roll of 8+, its weapons gain +1 Rend for the rest of the battle.','A qualifying unmodified charge roll unlocks lasting +1 Rend.',battle),
 a('std-glorious','Glorious Death','reference','While wholly within 12 inches of friendly Darkoath Heroes, roll for each model slain by a combat attack while in combat with the attacker. Each 5+ deals 1 mortal damage to that attacker after its Fight.','With eligible nearby Hero support, slain models can cause retaliatory mortal damage on 5+.')
 ],
 'Fellriders':[
 a('std-raider','Oath of the Raider','charge','If this unit charged this phase and it and its sole enemy are only in combat with each other, its weapons gain +1 Rend for the rest of the battle.','An isolated one-on-one charge unlocks lasting +1 Rend.',battle),
 a('std-swift','Swift Attackers','reference','Shooting attacks targeting this unit suffer -1 to hit.','Shooting attacks against this unit suffer -1 to hit.')
 ],
 'Wilderfiend':[
 beast(),a('std-flesh','Feed on Flesh','reference','A friendly or enemy model slain within 12 inches grants one sacrifice point, up to six. If several friendly Wilderfiends qualify, only one gains the point for that model.','Nearby slain models generate sacrifice points, capped at six and assigned to only one eligible recipient.'),
 a('std-primal','Primal Sorcery','hero','Choose: roll one die per sacrifice point against an enemy within 12 inches, preventing commands this turn if any roll is 5+; or deal 1 mortal damage per 3+; or heal this unit equal to its sacrifice points. Then reset its points to zero.','Spend all stored sacrifice points to hinder enemy commands, cause mortal damage, or heal this unit.',you)
 ],
 'Chaos Legionnaires':[a('std-confusion','Sow Confusion','movement','On 4+, an enemy within 6 inches cannot use commands for the rest of the turn.','On 4+, an eligible nearby enemy cannot use commands.',{...army,...you})],
 'Chaos Furies':[a('std-devils','Sneaky Little Devils','combat','If in combat, on 3+ this unit may immediately Retreat as in your movement phase, without suffering mortal damage.','On 3+, this unit may Retreat without suffering retreat mortal damage.')],
 'Chaos Chariot':[a('std-swift-death','Swift Death','charge','After charging this phase, choose an enemy within 1 inch. Roll D3; on 2+, deal that much mortal damage.','An eligible nearby enemy suffers D3 mortal damage on a roll of 2+.')],
 'Gorebeast Chariot':[a('std-momentum','Brutal Momentum','reference','When using Power Through, deal an extra D3 mortal damage and extend its movement distance by 3 inches.','Power Through deals extra D3 mortal damage and permits 3 inches more movement.')],
 'Fomoroid Crusher':[a('std-destroyers','Cursed Destroyers','combat','Choose terrain within 1 inch. Each other friendly or enemy unit within 3 inches of that terrain takes a separate D3 roll: on 2+, deal that much mortal damage.','Other units near chosen terrain can suffer D3 mortal damage on 2+, including allies.',army)],
 'Mindstealer Sphiranx':[a('std-dominate','Dominate Mind','combat','Roll above the Control characteristic of an enemy within 6 inches to give it Strike-last for the rest of the turn.','Beating an eligible enemy’s Control characteristic gives it Strike-last.',army)],
 'Mutalith Vortex Beast':[
 damaged('std-mutalith-damaged','Betentacled Maw',8),a('std-mutant','Mutant Regeneration','hero','Heal D3 damage allocated to this unit.','This unit heals D3 damage.'),
 a('std-mutation','Aura of Mutation','combat','Choose a visible enemy within 12 inches and roll D6: 1 no effect; 2 subtract 3 control score until your next turn; 3 prevent commands this turn; 4 subtract 1 inch Move for the battle; 5 deal D6 mortal damage and heal this unit D6; 6 choose any result. Wholly within 12 inches of a friendly Pledged to Tzeentch Wizard, roll twice and choose either.','A die selects control loss, command denial, lasting movement loss, or mortal damage plus healing; eligible Wizard support improves result selection.',army)
 ],
 'Slaughterbrute':[
 damaged('std-slaughter-damaged','Razor-tipped Claws',5),
 a('std-sigils','Sigils of Domination','deployment','Choose a friendly Slaves to Darkness Hero in combat range as master. For the battle, while within that master’s combat range, roll one extra charge die (maximum three) and ignore Companion’s effects on this unit’s weapons.','Choose a master whose nearby presence grants an extra charge die and lets this unit ignore Companion restrictions.'),
 a('std-rampage','Rampaging Charge','charge','After charging this phase, roll D3 against an enemy within 1 inch. On 2+, deal that much mortal damage, doubled against Infantry.','An eligible nearby enemy takes D3 mortal damage on 2+, doubled against Infantry.',army)
 ],
 'Nexus Chaotica':[
 a('std-draw','Draw Power','hero','Roll D6 and gain that many power points, to a maximum of 12 stored points.','Generate D6 power points, with a storage cap of 12.',you),
 a('std-infernal','Infernal Sorcery','hero','Spend three stored power points on a friendly Slaves to Darkness Wizard within 3 inches. It gains +1 to casting rolls for the rest of the turn.','Spend three power points to grant a nearby eligible Wizard +1 to casting rolls.',you),
 a('std-corrupt','Corrupt the Realms','hero','Spend nine stored power points. Choose an objective or terrain within 24 inches and any enemy units within 3 inches of it. Roll D3 per target; on 2+, deal that much mortal damage.','Spend nine power points to cause D3 mortal damage on 2+ to selected enemies near an eligible objective or terrain.',you)
 ] ,
 'Nagash, Supreme Lord of the Undead':[
 a('sb-nagash-damaged','Battle Damaged','reference','At 10 or more allocated damage points, subtract 3 from this unit’s power level.','',{quizEligible:false}),
 a('sb-staff','The Staff of Power','reference','Gain +2 to casting rolls until this unit miscasts this turn. A miscast does not stop it casting further spells that turn.','Gain a conditional +2 casting bonus and ignore the normal further-casting restriction from a miscast.'),
 a('sb-dust','Hand of Dust','end','Choose a visible enemy Hero or Monster in combat. Hide a die in one of two hands or containers. If the opponent picks the empty one, destroy the target; otherwise nothing happens.','An eligible enemy Hero or Monster is destroyed if the opponent chooses the empty hiding place.',{...army,window:'end'}),
 a('sb-invocation','Invocation of Nagash','hero','Cast 7; may be cast repeatedly, but cannot target the same unit twice this turn. Choose a visible unit wholly within 18 inches: enemies take D3 mortal damage; friendly Death units either return slain models with combined Health up to 3 or gain Ward (5+) until your next turn starts.','An eligible enemy takes D3 mortal damage, or a friendly Death unit regains models or gains Ward (5+).',{...you,type:'Spell'}),
 a('sb-supreme','Supreme Lord of the Undead','hero','Replace a destroyed friendly non-Hero, non-Unique Death unit with an identical unit wholly within 12 inches and more than 9 inches from enemies.','Restore an eligible destroyed Death unit as an identical replacement near this unit and away from enemies.',{...battle,...you})
 ],
 'Neferata, Mortarch of Blood':[
 damaged('sb-neferata-damaged','Nagadron’s Claws',3),
 a('sb-adevore','The Adevore','end','Choose an enemy Hero damaged by this unit’s Akmet-har this turn. On 5+, destroy that Hero.','On 5+, destroy an eligible Hero previously damaged by the relevant weapon.',{...army,window:'end'}),
 a('sb-mist','Dark Mist','hero','Cast 7: a visible friendly non-Monster Soulblight Gravelords unit wholly within 12 inches ignores all positive and negative save-roll modifiers until your next turn starts.','An eligible nearby ally ignores save-roll modifiers of either sign.',{...you,type:'Spell'}),
 a('sb-mortarch-blood','The Mortarch of Blood','deployment','Up to three friendly Deathrattle Infantry or Deadwalkers Infantry units may immediately make a Normal Move as in your movement phase.','Up to three eligible Infantry allies may make an immediate Normal Move.'),
 a('sb-twilight','Twilight’s Allure','reference','Combat attacks targeting friendly Soulblight Gravelords wholly within 6 inches suffer -1 to hit.','Combat attacks against eligible nearby allies suffer -1 to hit.')
 ],
 'Mannfred von Carstein, Mortarch of Night':[
 damaged('sb-mannfred-damaged','Ashigaroth’s Claws',3),
 a('sb-wind','Wind of Death','hero','Cast 7: choose a point within 18 inches and up to three enemies within 6 inches of it that the caster can see. Roll D3 per target; on 2+, deal that much mortal damage.','Up to three visible enemies near a chosen point can take D3 mortal damage on 2+.',{...you,type:'Spell'}),
 a('sb-mortarch-night','The Mortarch of Night','movement','A friendly Soulblight Gravelords unit wholly within 12 inches may move into combat when using the Redeploy command.','An eligible nearby ally may enter combat with its Redeploy move.',reaction('You declare Redeploy for a Soulblight Gravelords unit wholly within 12 inches.')),
 a('sb-unholy','The Sword of Unholy Power','reference','If this unit has slain an enemy model this turn, friendly Deathrattle and Deadwalkers wholly within 12 inches gain +1 melee Attack for the rest of the turn.','Slaying an enemy model unlocks a nearby melee-Attack bonus for eligible allies.'),
 a('sb-hunger','Ashigaroth’s Hunger','combat','If this unit charged this turn, on 3+ it gains Strike-first for the rest of the turn.','A qualifying charge permits a 3+ roll for Strike-first.',army)
 ],
 'Prince Vhordrai':[
 damaged('sb-vhordrai-damaged','Shordemaire’s Claws',5),
 a('sb-saint','Saint of Slaughter','end','Choose a friendly non-Monster Vampire wholly within 12 inches that destroyed a unit with a Fight ability this turn. Give it +2 inches Move, +1 melee Attack, or +1 melee Damage for the battle. Each bonus may be granted to that unit only once, but different bonuses can coexist.','An eligible victorious Vampire gains a lasting Move, melee-Attack or melee-Damage bonus; each different bonus is limited to one per recipient.',{window:'end'}),
 a('sb-crimson','Trail of Crimson','combat','Make a pile-in even if not in combat. Then, if in combat, choose an enemy in combat and roll D6: on 4+, deal that much mortal damage.','Pile in even from outside combat, then potentially deal the die result as mortal damage on 4+.',army),
 a('sb-quickblood','Quickblood','hero','Cast 7: this unit gains Strike-first until your next turn starts.','This unit gains Strike-first.',{...you,type:'Spell'})
 ],
 'Lauka Vai, Mother of Nightmares':[
 a('sb-miasma','Nightmare’s Miasma','reference','Enemy melee weapons lose 1 Rend while their unit is in combat with this unit.','Enemies in combat with this unit suffer -1 melee weapon Rend.'),
 a('sb-dictat','The Queen’s Dictat','hero','Cast 6: choose a visible friendly non-Unique Soulblight Gravelords Monster wholly within 12 inches. One melee weapon gains D3 Attacks this turn; choose a Companion melee weapon if it has any.','An eligible nearby Monster gains D3 Attacks on one melee weapon, prioritising a Companion weapon.',{...you,type:'Spell'}),
 a('sb-impaling','Impaling Talons','combat','If this unit charged this turn, choose an enemy in combat and roll D6. If the result is no greater than its Health, deal that much mortal damage.','A die result no greater than the eligible enemy’s Health causes that much mortal damage.',army)
 ],
 'Vengorian Lord':[
 a('sb-miasma','Nightmare’s Miasma','reference','Enemy melee weapons lose 1 Rend while their unit is in combat with this unit.','Enemies in combat with this unit suffer -1 melee weapon Rend.'),
 a('sb-feast','Festering Feast','end','If this unit’s attacks allocated any damage to enemies this turn, heal this unit and every other friendly Soulblight Gravelords Monster wholly within 12 inches D3.','Damaging enemies unlocks D3 healing for this unit and eligible nearby Monsters.',{...army,window:'end'}),
 a('sb-scything','Scything Talons','combat','If this unit charged this turn, choose an enemy in combat. On 3+, roll one die per target model; each 5+ deals 1 mortal damage.','On 3+, roll per model in an eligible enemy unit and cause mortal damage for each 5+.',army)
 ],
 'Vampire Lord':[a('sb-blur','Sanguine Blur','hero','On 3+, reposition this unit more than 9 inches from enemy non-Heroes and more than 3 inches from enemy Heroes.','On 3+, reposition this unit with different separation distances from Heroes and non-Heroes.',{...army,...you})],
 'Vampire Lord on Nightmare Steed':[
 a('sb-glory-blood','’For Glory! For Blood!’','charge','Re-roll this unit’s charge roll. Before moving, choose friendly Blood Knights wholly within 12 inches, not in combat and not yet having charged this turn. If this unit charges, they may immediately Charge afterwards, even outside your charge phase, and re-roll charge rolls this phase.','Re-roll this unit’s charge and potentially permit a nearby eligible ally to charge immediately with re-rolls.',reaction('You declare a Charge ability for this unit.')),
 a('sb-heart','Strike at the Heart','combat','Friendly Blood Knights wholly within 12 inches that charged this turn gain +1 Rend to Templar Weapons for the rest of the turn.','An eligible nearby ally’s relevant weapons gain +1 Rend.')
 ],
 'Sekhar, Fang of Nulahmia':[
 a('sb-maw','The Time-swallower’s Maw','combat','Permanently lose Serpentine Agility. Against every enemy in combat, roll 2D6; results above that enemy’s Move deal mortal damage equal to the difference.','Trade away the defensive ability to cause mortal damage based on how far 2D6 exceeds each engaged enemy’s Move.',battle),
 a('sb-serpentine','Serpentine Agility','reference','Attacks targeting this unit fail on unmodified hit rolls of 1–4 and their attack sequences end.','Incoming attacks fail on unmodified hit rolls of 1–4.'),
 a('sb-construction','Death’s Construction','hero','Cast 7: mark a visible enemy within 12 inches. Until your next turn starts, it cannot target friendly Soulblight Gravelords wholly within 6 inches of this unit with abilities other than Fight.','A marked enemy cannot target eligible nearby allies with abilities other than Fight.',{...you,type:'Spell'})
 ],
 'Necromancer':[
 a('sb-minions','Undead Minions','reference','While within combat range of friendly Deathrattle or Deadwalkers, gain Ward (4+). Each successful ward transfers 1 damage to an eligible friendly unit in combat range after this unit’s damage sequence; those transfers cannot be warded.','Nearby eligible allies enable Ward (4+), with each successful ward transferring unwardable damage to an eligible ally.'),
 a('sb-danse','Vanhel’s Danse Macabre','combat','Spend 1 CP on friendly Deathrattle or Deadwalkers wholly within 12 inches. They may fight twice this phase, gaining Strike-last after their first Fight for the rest of the turn.','Spend 1 CP to give an eligible nearby ally two fights, with a Strike-last drawback.',{...army,...you,type:'Army command',cost:1})
 ],
 'Wight King':[
 a('sb-shambling','King of Shambling Bones','hero','On 3+, friendly Deathrattle within this unit’s combat range gain Crit (2 Hits) on melee weapons for the rest of the turn.','On 3+, an eligible nearby ally gains melee Crit (2 Hits).',{...army,...you}),
 a('sb-strategies','Ancient Strategies','combat','When this unit declares Fight, friendly non-Hero Deathrattle Infantry in its combat range that have not fought this turn may fight immediately afterwards and gain +1 to hit for attacks this turn.','An eligible nearby Infantry ally may fight immediately following this unit and gains +1 to hit.',reaction('You declare a Fight ability for this unit.'))
 ],
 'Wight Lord on Skeletal Steed':[
 a('sb-trampling','Lord of Trampling Bones','reference','Friendly Deathrattle Cavalry wholly within 12 inches gain +1 to charge rolls.','Eligible nearby Cavalry allies gain +1 to charge rolls.'),
 a('sb-companions','Royal Companions','combat','When this unit declares Fight, friendly non-Hero Deathrattle Cavalry in its combat range that have not fought this turn may fight immediately afterwards.','An eligible nearby Cavalry ally may fight immediately following this unit.',reaction('You declare a Fight ability for this unit.'))
 ],
 'Blood Knights':[
 a('sb-riders','Riders of Ruin','reference','Move through enemy Infantry models and their combat ranges, but do not end in combat unless the move ability permits it.','Move through enemy Infantry and their combat ranges, subject to the move’s ending restrictions.'),
 a('sb-trample','Trampled to Dust','charge','Choose an enemy passed across this turn. Roll D3; on 2+, deal that much mortal damage.','An eligible enemy passed across takes D3 mortal damage on 2+.')
 ],
 'Barrow Knights':[
 a('sb-knights-king','Knights of the King','reference','While friendly Deathrattle Cavalry Heroes are within this unit’s combat range, both this unit and those Heroes have Ward (5+).','Nearby eligible Cavalry Heroes and this unit gain Ward (5+).'),
 a('sb-rise','Cursed to Rise Once More','end','Return one slain model to this unit.','Return one slain model to this unit.',{...army,window:'end'})
 ],
 'Barrow Guard':[a('sb-guardians','Guardians of the King','reference','While friendly Soulblight Gravelords Infantry Heroes are within this unit’s combat range, both this unit and those Heroes have Ward (5+).','Nearby eligible Infantry Heroes and this unit gain Ward (5+).')],
 'Deathrattle Skeletons':[a('sb-skeleton','Skeleton Legion','end','Return D3 slain models to this unit.','Return D3 slain models to this unit.',{window:'end'})],
 'Deadwalker Zombies':[a('sb-ferocity','Mindless Ferocity','reference','For each model slain by a combat attack while in combat with the attacker, roll D6. Each 6+ deals 1 mortal damage to the attacker after its Fight resolves.','Slain models can retaliate with 1 mortal damage per 6+.')],
 'Dire Wolves':[beast(),a('sb-hunt','On the Hunt','reference','This unit may charge even if it ran earlier in the turn.','This unit can both run and charge.')],
 'Fell Bats':[beast(),a('sb-fleet','Fleet and Fell','reference','This unit may charge in a turn it retreats, and Retreat abilities do not inflict mortal damage on it.','This unit can both retreat and charge without retreat mortal damage.')],
 'Vargheists':[a('sb-descent','Death’s Descent','movement','If not in combat, reposition this unit more than 9 inches from enemies.','An unengaged unit can reposition away from enemies.',{...army,...you})],
 'Revenant Draconith':[
 damaged('sb-draconith-damaged','Draconic Claws',5),
 a('sb-wings','Death on Tattered Wings','deployment','Instead of deploying this unit on the battlefield, deploy it in reserve high above the battlefield.','Deploy this unit in the named airborne reserve location.'),
 a('sb-loathsome','Loathsome Descent','movement','Bring this unit from high above the battlefield onto the battlefield more than 9 inches from enemies.','Bring this unit from its airborne reserve onto the battlefield away from enemies.',you),
 a('sb-red','Red Ruin','end','Choose an enemy in combat and roll D3. On 2+, deal that much mortal damage, heal this unit by the same amount, and optionally remove this unit to reserve high above the battlefield.','On 2+, damage an engaged enemy, heal the same amount, and optionally return this unit to its airborne reserve.',{...army,window:'end'})
 ],
 'Corpse Cart':[a('sb-locus-undeath','Locus of Undeath','reference','Other friendly Deadwalkers wholly within 12 inches gain Crit (Auto-wound) on melee weapons.','Eligible nearby allies gain melee Crit (Auto-wound).')],
 'Mortis Engine':[
 a('sb-reliquary','The Reliquary','reference','Start a stored energy die at 1 when first set up. Increase it by 1 each time a friendly Soulblight Gravelords Wizard within 12 inches successfully casts, to a maximum of 6.','Successful nearby friendly spellcasting increases stored energy from 1 up to 6.'),
 a('sb-nexus','Nexus of Death Energy','reference','Deathly Invocation targeting friendly Deathrattle or Deadwalkers wholly within 12 inches heals D3 more damage or returns models with D3 more combined Health.','An eligible nearby target gains D3 more healing or returned-model Health from its army restoration ability.'),
 a('sb-wave','Wave of Power','shooting','Choose up to three enemies within 10 inches. On 3+ per target, deal mortal damage equal to stored energy, then reset the stored energy die to 1.','Up to three eligible enemies can take mortal damage equal to stored energy on 3+; stored energy resets to 1.',{...army,...you})
 ],
 'Coven Throne':[
 a('sb-insight','Tactical Insight','reference','Friendly Deathrattle and Deadwalkers wholly within 6 inches have Ward (5+).','Eligible nearby allies have Ward (5+).'),
 a('sb-pool','Scrying Pool','reference','When friendly Soulblight Gravelords wholly within 12 inches Redeploy, another friendly Soulblight Gravelords unit wholly within 12 inches that has not used a command this phase may immediately Redeploy for no CP.','An eligible nearby ally’s Redeploy permits a second eligible ally to Redeploy without spending CP.'),
 a('sb-concoction','A Promising Concoction','combat','Up to three friendly Vampires wholly within 12 inches gain +1 melee Attack for the rest of the turn.','Up to three eligible nearby Vampires gain +1 melee Attack.',{...armyBattle,...you})
 ],
 'Askurgan Trueblades':[
 a('sb-howl','Gut-wrenching Howl','combat','Roll D6 against an enemy in combat, adding 1 per Curseblood in this unit. On 4+, it gains Strike-last for the rest of the turn.','An adjusted 4+ gives an eligible enemy Strike-last, with a bonus for each relevant model.',army),
 a('sb-creed','Creed of the Askurga Renkai','reference','Enemy Monsters suffer -1 to combat hit rolls against this unit; this unit gains +1 to combat hit rolls against enemy Monsters.','Gain better combat hit rolls against Monsters and worsen Monsters’ combat hit rolls against this unit.')
 ],
 'Cursed Sepulchre':[
 a('sb-shyish','Locus of Shyish','reference','Friendly Soulblight Gravelords Wizards casting Summon spells from Manifestations of the Grave may measure range and visibility from this terrain instead.','Eligible summoning spells may measure their range and visibility from this terrain.'),
 a('sb-soil','Leeching Soil','reference','Each friendly or enemy model slain within 9 inches heals this terrain by 1.','Nearby slain models heal this terrain by 1 each.')
 ]
 ,
 'Skragrott, the Loonking':[
 a('gg-entreaty','The Loonking’s Entreaty','round','When declaring The Faces of the Bad Moon, keep its current face for this battle round instead of advancing to the next face.','Keep the current Bad Moon face instead of advancing its sequence.',{...armyBattle,...reaction('You declare The Faces of the Bad Moon.')}),
 a('gg-fangz','Fangz of da Bad Moon','hero','Cast 7: choose a visible enemy within 18 inches. Roll as many dice as the unmodified casting roll; each 3+ deals 1 mortal damage.','An eligible visible enemy takes mortal damage per 3+ on dice equal to the unmodified casting roll.',{...you,type:'Spell'}),
 a('gg-wand','Babbling Wand','reference','Friendly Moonclan wholly within 12 inches spend no CP when using Redeploy.','Eligible nearby allies use Redeploy without spending CP.')
 ],
 'Droggz da Sunchompa':[
 a('gg-frazzlefangz','Da Frazzlefangz','reference','Enemies within 6 inches suffer -1 to hit with their attacks and cannot use All-out Attack.','Nearby enemies suffer -1 to hit and cannot use All-out Attack.'),
 a('gg-scarper','Time ta Scarper','combat','When a unit wholly within 9 inches declares Fight, on 4+ it may move 2D6 inches after resolving that Fight. It may cross enemy combat ranges but cannot end in combat.','On 4+, an eligible unit may move 2D6 inches following its Fight, ending outside combat.',{...army,...reaction('You declare Fight for a unit wholly within 9 inches.')}),
 a('gg-rip','Rip ’Em ta Bits','combat','When this unit declares Fight, friendly Gitmob in its combat range that have not fought this turn may fight immediately afterwards.','An eligible nearby ally may fight immediately following this unit.',{...army,...reaction('You declare a Fight ability for this unit.')})
 ],
 'Trugg the Troggoth King':[
 a('gg-trugg-damaged','Battle Damaged','reference','At 10 or more allocated damage points, roll only one die for Malfunctioning Leystone instead of three.','',{quizEligible:false}),
 a('gg-leystone','Malfunctioning Leystone','hero','Roll three dice and choose one result: 1 causes D3 mortal damage to this unit; 2 gives nearby Troggoths +1 melee Attack; 3 gives them +1 melee Rend; 4 lets this unit unbind as Wizard (1); 5 worsens shooting hit rolls against nearby Troggoths by 1; 6 gives this unit Ward (5+). Nearby means wholly within 12 inches; results 2–6 last until your next turn starts.','Choose a rolled result for self-damage, nearby melee bonuses, unbinding, shooting protection, or Ward (5+).',you),
 a('gg-greater','Greater Regeneration','start','Heal D6 damage allocated to this unit.','This unit heals D6 damage.',{window:'start'}),
 a('gg-grip','Crushing Grip','combat','Roll against an enemy within 1 inch. If the result equals or exceeds its Health, slay one model.','A roll at least equal to an eligible enemy’s Health slays one model.',army)
 ],
 'Dankhold Troggboss':[
 a('gg-greater','Greater Regeneration','start','Heal D6 damage allocated to this unit.','This unit heals D6 damage.',{window:'start'}),
 a('gg-resistance','Magical Resistance','any','When an opponent declares a spell targeting this unit, on 4+ ignore that spell’s effect on this unit.','On 4+, this unit ignores an enemy spell’s effect on itself.',{phases:any,...reaction('An opponent declares a spell targeting this unit.')}),
 a('gg-shepherd','Shepherd of Destruction','combat','On 4+, friendly Troggoths wholly within 12 inches gain +1 melee Attack for the rest of the turn.','On 4+, eligible nearby allies gain +1 melee Attack.',army)
 ],
 'Fungoid Cave-Shaman':[a('gg-deffcap','Deffcap Mushroom','hero','Increase this unit’s power level by 1 for the rest of the turn.','Increase this unit’s power level by 1.',{...battle,...you})],
 'Loonboss':[
 a('gg-stabbin','Let’s Get Stabbin’!','combat','When this unit declares Fight, friendly non-Hero Moonclan Infantry in its combat range that have not fought this turn may fight immediately afterwards.','An eligible nearby Infantry ally may fight immediately following this unit.',reaction('You declare a Fight ability for this unit.')),
 a('gg-boss','I’m da Boss','hero','Choose visible friendly Moonclan Stabbas wholly within 12 inches. On 2+, either return D6 slain models if they are not in combat, or give their attacks +1 to wound until your next turn starts.','On 2+, an eligible nearby ally either regains D6 models while unengaged or gains +1 to wound.',you)
 ],
 'Loonboss on Giant Cave Squig':[a('gg-bouncin','Let’s Get Bouncin’!','combat','When this unit declares Fight, friendly non-Hero Moonclan Cavalry in its combat range that have not fought this turn may fight immediately afterwards and gain +1 to combat wound rolls for the rest of the turn.','An eligible nearby Cavalry ally may fight immediately following this unit and gains +1 to combat wound rolls.',reaction('You declare a Fight ability for this unit.'))],
 'Squigboss with Gnasha-Squig':[a('gg-feedin','Feedin’ Time','hero','On 2+, friendly Squigs within this unit’s combat range gain either +3 inches Move or Crit (Mortal) for Fang-filled Gobs, Huge Fang-filled Gobs or Massive Fang-filled Gobs for the rest of the turn.','On 2+, an eligible nearby ally gains extra Move or Crit (Mortal) for its relevant weapons.',{...army,...you})],
 'Rabble-Rowza':[
 a('gg-tunnels','Secret Tunnels','deployment','Deploy this undeployed unit in reserve in a secret tunnel.','Deploy this unit in its named tunnel reserve location.'),
 a('gg-emerge','Emerge from the Depths','movement','Bring this unit from its secret tunnel onto the battlefield more than 9 inches from enemies.','Bring this unit from its tunnel reserve onto the battlefield away from enemies.',you),
 a('gg-taunt','’Neh Neh Na-neh Neh! Can’t Catch Me!’','movement','Choose a visible friendly Monster or Beast. For the turn it may run and charge, but every move must end closer to this unit. The first move it ends within this unit’s combat range this turn deals D6 mortal damage to this unit.','A chosen ally can run and charge but must move closer to this unit, potentially causing D6 mortal damage to the ability user.',{...army,...you})
 ],
 'Webspinner Shaman':[
 a('gg-speed','Speed of the Spider God','hero','Cast 6: visible friendly Spiderfang wholly within 12 inches may run and still shoot or charge this turn.','An eligible nearby ally may run and still shoot or charge.',{...you,type:'Spell'}),
 a('gg-slingshot','Web Slingshot','hero','Choose friendly Spiderfang or terrain within 18 inches. On 2+, reposition this unit wholly within 3 inches of the target and more than 9 inches from enemies.','On 2+, reposition near an eligible ally or terrain and away from enemies.',you)
 ],
 'Webspinner Shaman on Arachnarok Spider':[
 damaged('gg-shaman-damaged','Chitinous Legs',6),
 a('gg-wall','Wall Crawler','reference','This unit crosses terrain features as though it had Fly.','Cross terrain features as though this unit had Fly.'),
 a('gg-shrine','Catchweb Spidershrine','reference','Friendly Spiderfang Wizards wholly within 12 inches gain +1 to casting rolls.','Eligible nearby Wizards gain +1 to casting rolls.'),
 a('gg-ensnaring','Ensnaring Webbing','combat','On 3+, an enemy Infantry Hero within 1 inch gains Strike-last for the rest of the turn.','On 3+, an eligible Infantry Hero gains Strike-last.',army)
 ],
 'Moonclan Stabbas':[a('gg-netters','Netters','combat','On 3+, enemy Infantry in combat suffer -1 to hit for their attacks for the rest of the turn.','On 3+, an eligible enemy Infantry unit suffers -1 to hit.')],
 'Moonclan Shootas':[a('gg-netters','Netters','combat','On 3+, enemy Infantry in combat suffer -1 to hit for their attacks for the rest of the turn.','On 3+, an eligible enemy Infantry unit suffers -1 to hit.')],
 'Gobbapalooza':[
 a('gg-brews','Hallucinogenic Fungus Brews','reference','This unit has Ward (4+) in round 1, Ward (5+) in round 2, and Ward (6+) in round 3 onwards.','This unit’s Ward worsens by battle round, from 4+ to 5+ to 6+.'),
 a('gg-know','Gobbapalooza Know-wotz','hero','On 3+, choose one until your next turn starts: friendly Gloomspite Gitz in combat range gain +1 run and charge rolls, or +1 weapon Rend; or a visible enemy within 12 inches cannot use commands.','On 3+, give a nearby ally better run and charge rolls or Rend, or deny commands to a visible enemy.',{...army,...you})
 ],
 'Loonsmasha Fanatics':[
 a('gg-hidden','Hidden Loons','deployment','Deploy this undeployed unit in reserve hidden among the mobs.','Deploy this unit in its named hidden reserve location.'),
 a('gg-release','Release the Fanatics!','movement','From hidden among the mobs, set up wholly within 6 inches of friendly Moonclan Shootas or Stabbas with at least 10 models, and more than 9 inches from enemies.','Bring this hidden unit onto the battlefield near an eligible friendly mob and away from enemies.'),
 a('gg-whirling','Whirling Death','reference','This unit has Strike-first whenever it is eligible to fight.','This unit has Strike-first.')
 ],
 'Sporesplatta Fanatics':[
 a('gg-prod','A Prod in the Right Direction','deployment','This unit may immediately make a Normal Move as in your movement phase.','This unit may make an immediate Normal Move.'),
 a('gg-puff','Puffshroom Frenzy','reference','Other friendly Moonclan wholly within 12 inches gain +1 melee Attack. Enemies in combat with this unit lose 1 melee Attack.','Nearby eligible allies gain melee Attacks and engaged enemies lose melee Attacks.')
 ],
 'Sneaky Snufflers':[a('gg-looncap','Looncap Mushrooms','hero','While this unit is not in combat, choose visible friendly Moonclan wholly within 12 inches. Roll D6, adding 1 under the Cacklin’ Bad Moon face. On 3+, grant Ward (5+); on 6+, also grant +1 melee Attack. Both last until your next turn starts.','An adjusted 3+ grants an eligible ally Ward (5+), with an additional melee Attack on 6+.',{...army,...you})],
 'Squig Herd':[
 a('gg-herding','Herding Squigs','hero','Roll per Squig Herder: each 2+ returns D3 slain Cave Squigs; each 1 slays a Squig Herder.','Support-model rolls either restore D3 slain models on 2+ or slay a support model on 1.',you),
 a('gg-wild','Squigs Gone Wild','reference','For each model slain by a combat attack while in combat with the attacker, roll D6. Each 5+ deals 1 mortal damage to the attacker after its Fight resolves.','Slain models can retaliate with 1 mortal damage per 5+.'),beast()
 ],
 'Squig Hoppers':[a('gg-boing','Boing! Boing! Boing!','movement','Choose an enemy passed across this phase. Roll per model that passed across it; each 4+ deals 1 mortal damage.','An eligible enemy takes mortal damage on 4+ per model that passed across it.')],
 'Boingrot Bounderz':[a('gg-smash','Boing! Smash!','charge','After charging this phase, choose an enemy within 1 inch. Roll per model in this unit; each 4+ deals 1 mortal damage.','An eligible nearby enemy takes mortal damage on 4+ per model in this unit.')],
 'Mangler Squigs':[
 a('gg-rage','Squig Rage','reference','With 10 or more allocated damage points, Huge Fang-filled Gobs has 6 Attacks.','',{quizEligible:false}),
 a('gg-watch','Watch Out!','reference','When destroyed, before removal, roll for every enemy within combat range. Each 4+ deals D3 mortal damage to that enemy.','This unit’s destruction can cause D3 mortal damage to each nearby enemy on 4+.'),
 a('gg-giant','Giant Boing!','charge','If this unit charged this turn, on 3+ it may move 3D6 inches, ending in combat.','On 3+, an eligible unit may move 3D6 inches and must end in combat.',army)
 ],
 'Rockgut Troggoths':[a('gg-regeneration','Regeneration','start','Heal D3 damage allocated to this unit.','This unit heals D3 damage.',{window:'start'})],
 'Fellwater Troggoths':[
 a('gg-regeneration','Regeneration','start','Heal D3 damage allocated to this unit.','This unit heals D3 damage.',{window:'start'}),
 a('gg-vomit','Noxious Vomit','reference','An enemy allocated damage from Noxious Vomit suffers -1 to saves and ignores positive save-roll modifiers until your next turn starts.','An enemy damaged by the relevant shooting weapon suffers worse saves and loses positive save-roll modifiers.')
 ],
 'Dankhold Troggoth':[
 a('gg-regeneration','Regeneration','start','Heal D3 damage allocated to this unit.','This unit heals D3 damage.',{window:'start'}),
 a('gg-resistance','Magical Resistance','any','When an opponent declares a spell targeting this unit, on 4+ ignore that spell’s effect on this unit.','On 4+, this unit ignores an enemy spell’s effect on itself.',{phases:any,...reaction('An opponent declares a spell targeting this unit.')}),
 a('gg-wade','Wade and Smash','combat','Move up to 6 inches, ending in combat. Roll D3 for each enemy within 1 inch; on 2+, deal that much mortal damage.','Move up to 6 inches into combat and potentially cause D3 mortal damage to nearby enemies on 2+.',army)
 ],
 'Spider Riders':[a('gg-wall','Wall Crawler','reference','This unit crosses terrain features as though it had Fly.','Cross terrain features as though this unit had Fly.')],
 'Arachnarok Spider with Flinger':[
 damaged('gg-flinger-damaged','Chitinous Legs',6),
 a('gg-wall','Wall Crawler','reference','This unit crosses terrain features as though it had Fly.','Cross terrain features as though this unit had Fly.'),
 a('gg-flinger','Flinger','reference','If Flinger attacks hit, after shooting roll D6. On 2+, halve the target’s Move until your next turn starts.','A hit with the relevant weapon can halve its target’s Move on 2+.'),
 a('gg-binding','Beast-binding Webbing','combat','Choose an enemy in combat that charged this turn. On 3+, its Companion weapons lose 1 Attack for the rest of the turn.','On 3+, an eligible enemy’s Companion weapons lose 1 Attack.',army)
 ],
 'Arachnarok Spider with Spiderfang Warparty':[
 damaged('gg-warparty-damaged','Chitinous Legs',6),
 a('gg-wall','Wall Crawler','reference','This unit crosses terrain features as though it had Fly.','Cross terrain features as though this unit had Fly.'),
 a('gg-predator','Voracious Predator','charge','Choose up to three enemies within 1 inch. Roll D3 per target; on 2+, deal that much mortal damage.','Up to three eligible nearby enemies suffer D3 mortal damage on 2+.',army)
 ],
 'Skitterstrand Arachnarok':[
 a('gg-wall','Wall Crawler','reference','This unit crosses terrain features as though it had Fly.','Cross terrain features as though this unit had Fly.'),
 a('gg-realmweb','Realmweb Lurker','deployment','Deploy this undeployed unit in reserve skittering through tunnels in reality.','Deploy this unit in its named reality-tunnel reserve location.'),
 a('gg-ambush','Ambush from Beyond','movement','Bring this unit from its reality-tunnel reserve onto the battlefield more than 9 inches from enemies.','Bring this unit from its reality-tunnel reserve onto the battlefield away from enemies.'),
 a('gg-terror','Scuttling Terror','combat','If this unit charged this turn, on 3+ move 2D6 inches, crossing enemy combat ranges and enemy Infantry models but ending in combat. One enemy Infantry unit passed across takes D3 mortal damage.','On 3+, move 2D6 inches through eligible enemies into combat and deal D3 mortal damage to one crossed Infantry unit.',army)
 ],
 'Snarlboss':[
 a('gg-bossfang','Boss Snarlfang','reference','Friendly Gitmob Cavalry wholly within 12 inches gain +2 to charge rolls.','Eligible nearby Cavalry allies gain +2 to charge rolls.'),
 a('gg-howls','Vicious Snarls and Great Howls','combat','If this unit charged this turn, this unit and up to two friendly Gitmob Cavalry units in its combat range gain +1 Companion melee Attack for the rest of the turn.','This unit and eligible nearby Cavalry allies gain +1 Companion melee Attack.',army)
 ],
 'Frazzlegit Shaman on War-Wheela':[
 a('gg-light','Gimme All da Light','reference','Friendly Gitmob wholly within 6 inches cannot be targeted by shooting attacks, except Frazzlegit Shamans on War-Wheelas.','Eligible nearby allies cannot be targeted by shooting attacks; units of this type are excluded.'),
 a('gg-mist','Frazzlemist','shooting','Choose up to three visible enemies within 9 inches. Roll D3 per target; on 2+, deal that much mortal damage.','Up to three eligible visible nearby enemies suffer D3 mortal damage on 2+.',{...army,...you})
 ],
 'Snarlboss on War-Wheela':[
 a('gg-keep','Keepin’ Up wiv da Boss','combat','When this unit declares Fight, friendly Sunsteala Wheelas in its combat range that have not fought this turn may fight immediately afterwards.','An eligible nearby ally may fight immediately following this unit.',reaction('You declare a Fight ability for this unit.')),
 a('gg-glare','Da Glare of Frazzlegit','hero','For this turn, enemies in combat with friendly Sunsteala Wheelas suffer -1 to hit; this unit and friendly Sunsteala Wheelas gain +6 inches Move.','Eligible allies gain extra Move and engaged enemies suffer worse hit rolls.',armyBattle),
 a('gg-flame','Frazzlegit’s Flame Stream','movement','Move up to this unit’s Move, even from combat, crossing other models and enemy combat ranges but ending outside combat. Deal D6 mortal damage to up to one enemy Infantry unit passed across.','Move through models and combat ranges, ending outside combat, and deal D6 mortal damage to one crossed Infantry unit.',you)
 ],
 'Snarlfang Riders':[a('gg-catch','Can’t Catch Us','movement','If not in combat, move D6 inches and finish outside combat.','An unengaged unit may move D6 inches and must remain outside combat.',{...army,...enemy})],
 'Snarlpack Cavalry':[
 a('gg-territory','Markin’ Territory','reference','If this unit charged this turn, add 5 to its control score for the rest of the turn.','A qualifying charge grants +5 control score.'),
 a('gg-scrap','Frazzleburned Scrap','combat','If this unit charged this turn, it gains Strike-first for the rest of the turn.','A qualifying charge grants Strike-first.',army)
 ],
 'Wolfgit Retinue':[a('gg-got','I Got Dis, Boss','reference','While a friendly Snarlboss is within this unit’s combat range, both units have Ward (5+).','This unit and an eligible nearby Hero gain Ward (5+).')],
 'Sunsteala Wheelas':[a('gg-careen','Careening Destruction','movement','If in combat, move up to this unit’s Move through models and enemy combat ranges, ending outside combat. Up to one enemy Infantry or Cavalry unit passed across takes D3 mortal damage plus 1 per model in this unit.','Move out of combat through models and deal D3 mortal damage plus this unit’s model count to one crossed eligible enemy.',army)],
 'Doom Diver Catapult':[a('gg-gizmos','Shoddy Wing-like Gizmos','shooting','Re-roll this unit’s shooting hit rolls this turn, but each re-rolled hit roll reduces Doom Diver’s Rend by 1 for the rest of the turn.','Re-roll shooting hit rolls at a cumulative cost of 1 Rend per re-roll to the relevant weapon.',army)],
 'Bad Moon Loonshrine':[a('gg-lairs','Moonclan Lairs','end','Spend 1 CP to replace a destroyed friendly non-Hero, non-Monster, non-War Machine Gloomspite Gitz unit with half its models, rounded up. Set up wholly within 12 inches of this terrain and more than 3 inches from enemies.','Spend 1 CP to restore an eligible destroyed unit at half strength, rounded up, near this terrain and away from enemies.',{...army,...you,window:'end',type:'Army command',cost:1})]

 };
 const api={reviewedOn:'2026-12-24 UTC',units,unitFactions:{"Archaon the Everchosen": "Slaves to Darkness", "Be’lakor, the Dark Master": "Slaves to Darkness", "Abraxia, Spear of the Everchosen": "Slaves to Darkness", "Daemon Prince": "Slaves to Darkness", "Eternus": "Slaves to Darkness", "Chaos Lord": "Slaves to Darkness", "Chaos Lord on Daemonic Mount": "Slaves to Darkness", "Chaos Lord on Karkadrak": "Slaves to Darkness", "Chaos Sorcerer Lord": "Slaves to Darkness", "Gaunt Summoner": "Slaves to Darkness", "Darkoath Chieftain": "Slaves to Darkness", "Darkoath Chieftain on Warsteed": "Slaves to Darkness", "Darkoath Warqueen": "Slaves to Darkness", "Exalted Hero of Chaos": "Slaves to Darkness", "Ogroid Myrmidon": "Slaves to Darkness", "Chaos Warriors": "Slaves to Darkness", "Chaos Chosen": "Slaves to Darkness", "Chaos Knights": "Slaves to Darkness", "Varanguard": "Slaves to Darkness", "Ogroid Theridons": "Slaves to Darkness", "Darkoath Marauders": "Slaves to Darkness", "Fellriders": "Slaves to Darkness", "Wilderfiend": "Slaves to Darkness", "Chaos Legionnaires": "Slaves to Darkness", "Chaos Furies": "Slaves to Darkness", "Chaos Chariot": "Slaves to Darkness", "Gorebeast Chariot": "Slaves to Darkness", "Fomoroid Crusher": "Slaves to Darkness", "Mindstealer Sphiranx": "Slaves to Darkness", "Mutalith Vortex Beast": "Slaves to Darkness", "Slaughterbrute": "Slaves to Darkness", "Nexus Chaotica": "Slaves to Darkness", "Nagash, Supreme Lord of the Undead": "Soulblight Gravelords", "Neferata, Mortarch of Blood": "Soulblight Gravelords", "Mannfred von Carstein, Mortarch of Night": "Soulblight Gravelords", "Prince Vhordrai": "Soulblight Gravelords", "Lauka Vai, Mother of Nightmares": "Soulblight Gravelords", "Vengorian Lord": "Soulblight Gravelords", "Vampire Lord": "Soulblight Gravelords", "Vampire Lord on Nightmare Steed": "Soulblight Gravelords", "Sekhar, Fang of Nulahmia": "Soulblight Gravelords", "Necromancer": "Soulblight Gravelords", "Wight King": "Soulblight Gravelords", "Wight Lord on Skeletal Steed": "Soulblight Gravelords", "Blood Knights": "Soulblight Gravelords", "Barrow Knights": "Soulblight Gravelords", "Barrow Guard": "Soulblight Gravelords", "Deathrattle Skeletons": "Soulblight Gravelords", "Deadwalker Zombies": "Soulblight Gravelords", "Dire Wolves": "Soulblight Gravelords", "Fell Bats": "Soulblight Gravelords", "Vargheists": "Soulblight Gravelords", "Revenant Draconith": "Soulblight Gravelords", "Corpse Cart": "Soulblight Gravelords", "Mortis Engine": "Soulblight Gravelords", "Coven Throne": "Soulblight Gravelords", "Askurgan Trueblades": "Soulblight Gravelords", "Cursed Sepulchre": "Soulblight Gravelords", "Skragrott, the Loonking": "Gloomspite Gitz", "Droggz da Sunchompa": "Gloomspite Gitz", "Trugg the Troggoth King": "Gloomspite Gitz", "Dankhold Troggboss": "Gloomspite Gitz", "Fungoid Cave-Shaman": "Gloomspite Gitz", "Loonboss": "Gloomspite Gitz", "Loonboss on Giant Cave Squig": "Gloomspite Gitz", "Squigboss with Gnasha-Squig": "Gloomspite Gitz", "Rabble-Rowza": "Gloomspite Gitz", "Webspinner Shaman": "Gloomspite Gitz", "Webspinner Shaman on Arachnarok Spider": "Gloomspite Gitz", "Moonclan Stabbas": "Gloomspite Gitz", "Moonclan Shootas": "Gloomspite Gitz", "Gobbapalooza": "Gloomspite Gitz", "Loonsmasha Fanatics": "Gloomspite Gitz", "Sporesplatta Fanatics": "Gloomspite Gitz", "Sneaky Snufflers": "Gloomspite Gitz", "Squig Herd": "Gloomspite Gitz", "Squig Hoppers": "Gloomspite Gitz", "Boingrot Bounderz": "Gloomspite Gitz", "Mangler Squigs": "Gloomspite Gitz", "Rockgut Troggoths": "Gloomspite Gitz", "Fellwater Troggoths": "Gloomspite Gitz", "Dankhold Troggoth": "Gloomspite Gitz", "Spider Riders": "Gloomspite Gitz", "Arachnarok Spider with Flinger": "Gloomspite Gitz", "Arachnarok Spider with Spiderfang Warparty": "Gloomspite Gitz", "Skitterstrand Arachnarok": "Gloomspite Gitz", "Snarlboss": "Gloomspite Gitz", "Frazzlegit Shaman on War-Wheela": "Gloomspite Gitz", "Snarlboss on War-Wheela": "Gloomspite Gitz", "Snarlfang Riders": "Gloomspite Gitz", "Snarlpack Cavalry": "Gloomspite Gitz", "Wolfgit Retinue": "Gloomspite Gitz", "Sunsteala Wheelas": "Gloomspite Gitz", "Doom Diver Catapult": "Gloomspite Gitz", "Bad Moon Loonshrine": "Gloomspite Gitz"}};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.WarPlannerAosSecondAbilities=api;
})(typeof window!=='undefined'?window:globalThis);
