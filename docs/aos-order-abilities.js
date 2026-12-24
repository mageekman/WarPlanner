/* Original AoS study summaries; current pilot indexes only. Community reference review
   24 Dec 2026 UTC. No source prose, lore, imagery or complete profiles imported. */
(function(root){'use strict';
 const any=['deployment','round','start','hero','movement','shooting','charge','combat','end'];
 const a=(id,name,phase,summary,quizEffect,extra={})=>({id,name,abilityName:name,phase,summary,quizEffect,window:phase==='reference'?'reference':'during',frequency:phase==='reference'?'Passive':'Follow Rules of One and printed limits.',...extra});
 const army={frequency:'Once per turn, army'},battle={frequency:'Once per battle, unit',limit:'battle',limitScope:'unit'},armyBattle={frequency:'Once per battle, army',limit:'battle'},you={owner:'you'},enemy={owner:'opponent'},reaction=trigger=>({window:'reaction',trigger});
 const damaged=(id,text)=>a(id,'Battle Damaged','reference',text,'',{quizEligible:false});
 const heat=()=>a('cos-overheat','Overheating','reference','Immediately after resolving this unit’s heat-generating ability, roll one die per stored heat token. Each 5+ allocates 1 unwardable damage to this unit and removes one heat token.','Stored heat can cause self-damage on 5+, removing one heat token per success.');
 const cogDamage=id=>damaged(id,'At 10 or more allocated damage points, Crushing Iron Feet has 3 Attacks and this unit has Control 5.');
 const units={
 'Tahlia Vedra, Lioness of the Parch':[
 damaged('cos-tahlia-damaged','At 10 or more allocated damage points, Infernadine’s Leonine Jaws has 2 Attacks.'),
 a('cos-front','Lead from the Front','combat','While this unit is in combat, visible friendly Sigmarite units wholly within 12 inches gain +1 to combat hit and wound rolls for the rest of the turn.','Eligible nearby allies gain +1 to combat hit and wound rolls.',battle),
 a('cos-venom','Paralysing Venom','combat','Roll against an enemy in combat. If the result is no greater than its Health, its attacks suffer -1 to wound for the rest of the turn.','A roll no greater than an eligible enemy’s Health gives its attacks -1 to wound.'),
 a('cos-tactician','Combat Tactician','hero','While this unit is not in combat, choose visible friendly Sigmarite Infantry wholly within 18 inches and not in combat. They may immediately Normal Move and are under orders for the rest of the round.','An eligible unengaged nearby Infantry ally may Normal Move and becomes under orders.',enemy)
 ],
 'Freeguild Marshal and Relic Envoy':[
 a('cos-envoy','Attendant Relic Envoy','hero','Place the Relic Envoy token beside visible friendly Sigmarite wholly within 18 inches that are not under orders. That target is under orders while the token stays beside it and this unit is both on the battlefield and under orders.','A placed token lets an eligible ally share this unit’s under-orders status while the stated conditions hold.',{...army,...you}),
 a('cos-commander','Front-line Commander','combat','Spend 1 CP when this unit declares Fight while under orders. Choose friendly Sigmarite Infantry or a Monster that has not fought this turn and is either wholly within 12 inches or beside its Envoy token. It may fight immediately afterwards and fight twice this phase, gaining Strike-last after its first Fight for the rest of the turn.','Spend 1 CP to let an eligible ally fight in succession and twice, with a Strike-last drawback.',{...armyBattle,type:'Army command',cost:1,...reaction('You declare Fight for this unit while it is under orders.')})
 ],
 'Freeguild Cavalier-Marshal':[
 a('cos-glory','’For Sigmar! For Glory!’','charge','When this unit declares Counter-charge, choose visible friendly non-Hero Sigmarite Cavalry wholly within 12 inches, not in combat and not having run. If this unit ends Counter-charge in combat, that ally may immediately Charge and re-roll charge rolls for the rest of the phase.','An eligible nearby Cavalry ally may charge with re-rolls if this unit’s Counter-charge reaches combat.',{...enemy,...reaction('You declare Counter-charge for this unit.')}),
 a('cos-down','Run Down the Foe','charge','If this unit charged this turn, choose it and up to two visible friendly non-Hero Sigmarite Cavalry wholly within 12 inches that also charged. Each piles in and rolls D3 against an enemy in combat; on 2+, deal that much mortal damage.','This unit and eligible nearby Cavalry allies pile in and can deal D3 mortal damage on 2+.',army)
 ],
 'Alchemite Warforger':[a('cos-crucible','Runic Crucible','hero','On an arcane manipulation roll of 3+, visible friendly Sigmarite wholly within 12 inches gain melee Crit (Mortal) until your next turn starts.','On 3+, an eligible nearby ally gains melee Crit (Mortal).',{...army,...you})],
 'Amethyst Knellmage':[
 a('cos-candle','Deathly Candlelight','hero','Cast 7: a visible enemy within 12 inches cannot use commands for the rest of the turn.','An eligible visible enemy cannot use commands.',{...you,type:'Spell'}),
 a('cos-ominous','Ominous Presence','hero','On an arcane manipulation roll of 3+, Deathly Candlelight can target a visible enemy within 18 inches instead of 12 inches for the rest of the turn.','On 3+, extend the relevant spell’s targeting range from 12 to 18 inches.',{...army,...you})
 ],
 'Aqshian Pyrocaster':[
 a('cos-incineration','Incandescent Incineration','hero','Cast 6: choose a visible enemy within 12 inches. If not incandescent, deal D3 mortal damage and mark it incandescent for the battle. If already incandescent, instead allocate 3 unwardable damage and remove that status.','A selected enemy either takes D3 mortal damage and gains a persistent mark, or takes 3 unwardable damage and loses its existing mark.',{...you,type:'Spell'}),
 a('cos-flames','The Flames of Aqshy','hero','On an arcane manipulation roll of 3+, Incandescent Incineration can target a visible enemy within 18 inches instead of 12 inches for the rest of the turn.','On 3+, extend the relevant spell’s targeting range from 12 to 18 inches.',{...army,...you})
 ],
 'Fusil-Major on Ogor Warhulk':[a('cos-coordinate','Coordinate Attacks','shooting','Mark a visible enemy within 24 inches. Friendly Sigmarite under orders gain +1 to hit with attacks against that enemy for the rest of the turn.','Eligible allies under orders gain +1 to hit against a selected visible enemy.',{...army,...you})],
 'Galen and Doralia ven Denst':[
 a('cos-mentor','Guardian and Mentor','reference','While this unit contains two models, it has Ward (5+).','This unit has Ward (5+) while it contains two models.'),
 a('cos-banish','Weapons of Banishment','hero','Choose visible friendly Sigmarite wholly within 12 inches and under orders. Until your next turn starts, while still wholly within 12 inches and under orders, their combat attacks against Wizards, Priests and Manifestations gain +1 weapon Damage.','An eligible nearby ally under orders gains extra combat Damage against Wizards, Priests and Manifestations.',you)
 ],
 'Jorvan Kreel, Heir of the Kraken':[
 a('cos-panther','Prowling Ash Panther','combat','If Thexa is not on the battlefield, place its token beside an enemy in combat with this unit. Roll D3; on 2+, deal that much mortal damage. Remove the token if that enemy is destroyed while it is beside it.','Place the available token beside an engaged enemy and potentially cause D3 mortal damage on 2+.'),
 a('cos-harry','Harrying Attacks','reference','An enemy beside this unit’s Thexa token cannot score critical hits; treat them as ordinary hits.','An enemy beside the required token cannot score critical hits.'),
 a('cos-fluid','Fluid Combat Style','combat','After this unit or friendly non-Hero Sigmarite Infantry wholly within 12 inches resolves its declared Fight, choose a point within 6 inches of this unit and more than 3 inches from all units and terrain. Reposition the fighting unit wholly within 6 inches of that point and outside combat.','An eligible fighting unit can reposition near a suitably clear chosen point, finishing outside combat.',reaction('You declare Fight for this unit or non-Hero Sigmarite Infantry wholly within 12 inches.'))
 ],
 'Pontifex Zenestra, Matriarch of the Great Wheel':[
 a('cos-wheel','The Great Wheel Turns','reference','For each model in visible friendly Sigmarite wholly within 12 inches slain by a combat attack while in combat with its attacker, roll zealotry dice equal to that model’s Health. Each 6+ deals 1 mortal damage to the attacker after its Fight.','Eligible nearby slain models generate retaliatory zealotry dice based on Health; each 6+ causes mortal damage.'),
 a('cos-vessel','Vessel of Sigmar','hero','Chant 5, re-rolling an unmodified 1. Choose one effect, or two different effects on 10+: until your next turn, visible enemies charging within 9 inches gain Strike-last that turn; or add 1 to friendly Sigmarite zealotry rolls until your next turn; or roll D3 for each visible enemy Wizard and Priest anywhere, dealing that much mortal damage on 2+.','Choose charge disruption, better zealotry rolls, or mortal damage to visible enemy casters; a stronger chant permits two effects.',{...you,type:'Prayer'})
 ],
 'Callis and Toll':[
 a('cos-hunters','Relentless Hunters','round','Even while in the shadows, if there is no enemy mark, mark an enemy Hero on the battlefield for the battle. If no enemy Hero is on the battlefield, mark an enemy non-Hero instead.','Choose a persistent enemy mark, prioritising a Hero; this works from the named reserve location.',{window:'start'}),
 a('cos-tools','Right Tools for the Job','reference','Double this unit’s melee weapon Damage against the enemy mark.','Double melee weapon Damage against the enemy mark.')
 ],
 'Freeguild Marshal on Griffon':[
 damaged('cos-griffon-damaged','At 10 or more allocated damage points, Griffon’s Razor Claws and Deadly Beak has 4 Attacks.'),
 a('cos-bloodroar','Piercing Bloodroar','combat','Choose up to three enemies in combat. On 4+ per target, that enemy cannot use commands for the rest of the turn.','Up to three engaged enemies can lose access to commands on 4+.',army),
 a('cos-acumen','Tactical Acumen','movement','When friendly Cities of Sigmar wholly within 12 inches Redeploy, replace a movement-distance roll of 1–3 with 4 if desired.','An eligible nearby ally’s low Redeploy distance can be replaced with 4.',reaction('You declare Redeploy for friendly Cities of Sigmar wholly within 12 inches.'))
 ],
 'Freeguild Cavaliers':[a('cos-storm','Storm of Steel','charge','If in combat and not having charged this turn, choose an engaged enemy and optionally a friendly Freeguild Cavalier-Marshal in combat range. Automatically if under orders, otherwise on 3+, this unit and that ally may Charge despite being in combat or outside your charge phase, ending in combat with the selected enemy.','An eligible unit and nearby Hero can charge an engaged enemy, automatically under orders or otherwise on 3+.',army)],
 'Freeguild Command Corps Adjutants':[a('cos-adjutants','Freeguild Adjutants','hero','Choose friendly Sigmarite wholly within 12 inches and under orders. Give them +5 control score until your next turn starts, automatically if this unit is in combat or otherwise on 3+.','An eligible ally under orders gains +5 control score, automatically while the user is engaged or otherwise on 3+.',{...army,...you})],
 'Freeguild Command Corps Auxiliaries':[
 a('cos-souls','Seize the Souls','hero','With a Soul Shepherd in this unit, on 3+ a visible enemy within 18 inches cannot heal or regain slain models until your next turn starts.','With the required support model, an eligible visible enemy cannot heal or regain slain models on 3+.',{...army,...you}),
 a('cos-surgery','Field Surgery','end','While unengaged and containing a War Surgeon, choose visible friendly non-War Machine Sigmarite wholly within 12 inches. On 3+, return D3 models to non-Hero Infantry, one model to non-Hero Cavalry, or heal a Hero or Monster D3.','With the required support model and no combat, restore eligible nearby allied models or heal a Hero or Monster on 3+.',{...army,window:'end'})
 ],
 'Freeguild Command Corps Whisperblade':[a('cos-spymaster','Lurking Spymaster','reference','This unit cannot use or be targeted by Form Up! It cannot be targeted by shooting or combat attacks while in combat range of friendly Sigmarite Infantry with at least three models, provided no other friendly Whisperblade is within that ally’s combat range.','An eligible nearby Infantry screen prevents attacks targeting this unit, with a one-protected-unit restriction; this unit cannot participate in the named formation ability.')],
 'Freeguild Fusiliers':[
 a('cos-fortified','Fortified Position','reference','While under orders, ranged weapons gain Shoot in Combat and weapons attacking this unit lose 1 Rend.','Being under orders enables shooting in combat and reduces incoming weapon Rend.'),
 a('cos-squire','Blackpowder Squire','shooting','When declaring Shoot while in combat, remove this unit’s Blackpowder Squire token to grant its ranged weapons +1 Rend for the rest of the turn.','Consume the required token to give ranged weapons +1 Rend.',{...battle,...reaction('You declare Shoot for this unit while it is in combat.')})
 ],
 'Freeguild Grenadiers':[a('cos-cinders','Cinders and Ashes','end','With a Cindergout in this unit, choose an objective or terrain this unit contests and any enemies contesting it. Roll D3 per target; on 2+, deal that much mortal damage.','With the required model, enemies contesting a chosen objective or terrain can take D3 mortal damage on 2+.',{...army,window:'end'})],
 'Freeguild Steelhelms':[a('cos-steel','Steel of Helm and Heart','combat','With at least five models, select an enemy in combat. Automatically under orders, otherwise on 4+ (-1 to the roll against a Monster), while still engaged this turn that enemy must pile in toward this unit and its models in this unit’s combat range must direct all attacks at this unit.','An eligible engaged enemy must direct its pile-in and nearby attacks toward this unit, automatically under orders or otherwise on a modified roll.',army)],
 'Freeguild Gallants':[
 a('cos-step','Not One Step Back','reference','If this unit has not charged this turn, its melee weapons gain +1 Attack and +1 Damage.','The no-charge condition grants extra melee Attacks and Damage.'),
 a('cos-walls','Break Them Upon the Walls','reference','While this unit is under orders, other visible friendly Sigmarite wholly within 12 inches, excluding Freeguild Gallants, gain melee Anti-charge (+1 Rend).','Being under orders grants eligible nearby allies melee Anti-charge (+1 Rend), excluding units of this type.')
 ],
 'Toll’s Companions':[
 a('cos-hidden','Hidden Agents','deployment','Deploy this unit and friendly Callis and Toll, both previously undeployed, in reserve in the shadows.','Deploy this unit and the required friendly partner in the named reserve location.'),
 a('cos-shadows','Emerge from the Shadows','movement','From the shadows, set up this unit more than 6 inches from the enemy mark and more than 9 inches from all other enemies. Then place friendly Callis and Toll from the shadows wholly within 6 inches of this unit, observing the same enemy distances.','Deploy this unit and its eligible reserve partner with a shorter separation from the enemy mark.',you),
 a('cos-saviours','Saviours of Cinderfall','reference','While friendly Callis and Toll is within this unit’s combat range, both units gain Ward (5+).','This unit and its eligible nearby partner gain Ward (5+).')
 ],
 'Wildercorps Hunters':[
 a('cos-pathfinders','Expert Pathfinders','deployment','Deploy this unit and up to two friendly non-Monster, non-War Machine Sigmarite units, all previously undeployed, in reserve scouting ahead.','Deploy this unit and up to two eligible allies in the named scouting reserve location.',army),
 a('cos-arrival','Prepared Arrival','movement','From scouting ahead, set up this unit wholly within 9 inches of a battlefield edge and more than 9 inches from enemies. Then set up each other friendly scouting-ahead unit wholly within 12 inches of it and more than 9 inches from enemies.','Bring this unit and its scouting reserves onto the battlefield near an edge, observing ally and enemy spacing.',{...army,...you})
 ],
 'Flagellants':[a('cos-martyrs','Glorious Martyrs','reference','Gain +1 to combat wound rolls while a friendly Sigmarite Priest is wholly within this unit’s combat range.','An eligible nearby Priest grants +1 to combat wound rolls.')],
 'Ironweld Great Cannon':[a('cos-bombard','Relentless Bombardment','shooting','Choose an enemy targeted by this unit’s shooting this phase. On 3+, adding 1 if this unit is under orders, it suffers -2 to run and charge rolls until your next turn starts.','On an adjusted 3+, an eligible enemy suffers -2 to run and charge rolls.',army)],
 'Cannonade Cogfort':[
 cogDamage('cos-cannonade-damaged'),heat(),
 a('cos-power','Full Power!','hero','Choose one or more options, gaining the listed heat tokens per option: 1 gives other friendly Sigmarite wholly within 12 inches and under orders shooting-hit protection of -1 until your next turn; 2 sets Move to 10 inches this turn; 3 allows one hit and one wound re-roll per Shoot with Godbreaker Cannon this turn; 6 allows retreating and shooting this turn.','Generate heat for nearby shooting protection, extra Move, limited cannon re-rolls, or retreat-and-shoot permission.',army),
 a('cos-ammunition','Special Ammunition','shooting','When declaring Shoot while under orders, on 3+ choose: Godbreaker Cannon worsens ward rolls by 1 against its damage this phase; or gains +1 Rend this phase; or, if all cannon attacks target one enemy, deal D3 mortal damage to each other enemy within that target’s combat range after shooting.','On 3+ under orders, choose ward disruption, extra cannon Rend, or splash mortal damage.',{...army,...reaction('You declare Shoot for this unit.')})
 ],
 'Conqueror Cogfort':[
 cogDamage('cos-conqueror-damaged'),heat(),
 a('cos-aboard','All Aboard!','deployment','Deploy up to one friendly Sigmarite Infantry Hero and one friendly non-Hero Sigmarite Infantry unit, previously undeployed, in reserve as this unit’s passengers.','Deploy eligible allied Infantry as this unit’s passengers.'),
 a('cos-full-charge','Full Charge!','hero','Choose one or more options and gain heat per option: 1 grants Sally Forth passengers melee Charge (+1 Damage) this turn; 2 sets Move to 10 inches this turn; 3 adds 2 Attacks to Crew’s Leadshotters and Crushing Iron Feet this turn; 4 sets Realmscorcher Flame Cannon Attacks to 22 this turn; 6 allows retreating and shooting this turn.','Generate heat for passenger charge bonuses, extra Move or Attacks, enhanced flame shots, or retreat-and-shoot permission.',army),
 a('cos-sally','Sally Forth','charge','If this unit has not run this turn, set up its passengers wholly within 6 inches, either outside combat or within half an inch of an enemy. Passengers set up in combat count as having charged. If this unit is not under orders, it and those passengers become under orders for the rest of the round.','Disembark eligible passengers, potentially into combat as charging units, with a conditional under-orders benefit.',battle)
 ],
 'Immolator Cogfort':[
 cogDamage('cos-immolator-damaged'),heat(),
 a('cos-maximum','Power to Maximum!','hero','Choose one or more options for this turn and gain heat per option: 1 grants Breacher Cannon Crit (2 Hits); 1 adds a charge die (maximum three), then discards one; 2 grants Crushing Iron Feet Charge (+1 Damage); 3 causes 1 mortal damage to each slain model’s unit per model slain by Breacher Cannon after each Shoot; 4 sets Realmscorcher Flame Cannon Attacks to 22.','Generate heat for cannon critical hits, improved charge dice, charge damage, cannon kill-triggered mortal damage, or extra flame shots.',army)
 ],
 'Linebreaker Cogfort':[
 cogDamage('cos-linebreaker-damaged'),heat(),
 a('cos-ride','Ride to Glory','deployment','Deploy up to one friendly Iron March Infantry Hero and one friendly non-Hero Iron March Infantry unit, previously undeployed, in reserve as this unit’s passengers.','Deploy eligible Iron March Infantry as this unit’s passengers.'),
 a('cos-venture','Venture Forth','charge','If this unit has not run this turn, set up its passengers wholly within 6 inches, either outside combat or within half an inch of an enemy. Passengers set up in combat count as having charged. If this unit is not under orders, it and those passengers become under orders for the rest of the round.','Disembark eligible passengers, potentially into combat as charging units, with a conditional under-orders benefit.',battle),
 a('cos-output','Output to Maximum!','hero','Choose one or more options for this turn and gain heat per option: 1 grants Crushing Iron Feet Anti-Monster (+1 Rend); 1 adds a charge die (maximum three), then discards one; 2 grants those feet Charge (+1 Damage); 2 gives Godbreaker Cannon +1 Rend but all its attacks must target one enemy; 2 sets Move to 10 inches.','Generate heat for anti-Monster Rend, improved charge dice, charge damage, focused cannon Rend, or extra Move.',army)
 ],
 'Mallus Forgepriest':[a('cos-consecrate','Consecrate the Land','movement','Choose an objective you control that this unit contests. Consecrate it automatically if no enemy contests it, otherwise on 3+. While under orders and wholly within 6 inches, friendly non-War Machine Sigmarite gain Ward (5+) and Sigmarite War Machines gain Ward (6+). Consecration ends if the opponent controls it.','Consecrate an eligible objective to grant nearby allies under orders Ward (5+), or Ward (6+) for War Machines.',{...army,...you})],
 'Dawners Triumph':[
 a('cos-hauled','Hauled to War','movement','When Cities of Sigmar Infantry within 3 inches declares Normal Move, after it resolves choose a point within 1 inch of that unit and within 6 inches of this terrain. Reposition this terrain within 1 inch of that point and more than 3 inches from enemies.','An eligible nearby Infantry move permits this terrain to reposition, observing unit, terrain-origin and enemy spacing.',{...army,...reaction('You declare Normal Move for Cities of Sigmar Infantry within 3 inches.')}),
 a('cos-fury','Fury of the Faithful','combat','Choose a visible enemy within 6 inches. Automatically while this terrain is in combat, otherwise on 3+, friendly Cities of Sigmar Infantry and Cavalry gain melee Crit (Auto-wound) against that target for the rest of the turn.','Eligible allied Infantry and Cavalry gain melee Crit (Auto-wound) against a chosen enemy, automatically while this terrain is engaged or otherwise on 3+.')
 ] ,
 'Alarielle the Everqueen':[
 damaged('syl-alarielle-damaged','At 10 or more allocated damage points, Wardroth Beetle’s Antlers has 4 Attacks.'),
 a('syl-seasons','Seasons of War','round','Must choose a different season from the previous round: let Ever Growing select any terrain the opponent does not control; grant friendly Sylvaneth wholly within 12 inches +1 casting and chanting; let friendly Sylvaneth retreat without mortal damage and still charge; or let Creeping Dread choose up to three targets. The choice lasts this round.','Choose a non-repeated seasonal benefit for overgrowth placement, nearby casting and chanting, retreat-and-charge, or extra targets for the relevant army ability.',{window:'start'}),
 a('syl-lifebloom','Lifebloom','hero','Heal 2D6 damage allocated to this unit.','This unit heals 2D6 damage.',army),
 a('syl-metamorphosis','Metamorphosis','hero','Cast 7: deal 2D3 mortal damage to a visible enemy within 12 inches. If it would be destroyed, before removing models give the nearest terrain without a friendly overgrown token such a token. If all terrain already has one, instead deal D3 mortal damage to each enemy within 6 inches of the target.','Deal 2D3 mortal damage to an eligible enemy, potentially spreading overgrowth on its destruction or causing nearby mortal damage.',{...you,type:'Spell'}),
 a('syl-goddess','The Goddess of Life','movement','Spend 2 CP; usable even if this unit was destroyed. Set up a replacement wholly within creeping overgrowth and more than 9 inches from enemies, with 8 unwardable damage points allocated.','Spend 2 CP to set up a damaged replacement within overgrowth and away from enemies, including for the destroyed unit.',{...battle,...you,type:'Army command',cost:2}),
 a('syl-ram','Living Battering Ram','charge','If this unit charged this turn, choose a visible enemy within 1 inch. On 3+, deal mortal damage equal to the die result.','On 3+, deal the die result as mortal damage to an eligible nearby visible enemy.',army)
 ],
 'Belthanos, First Thorn of Kurnoth':[
 damaged('syl-belthanos-damaged','At 10 or more allocated damage points, Carnelian Greatspite’s Mandibles has 3 Attacks.'),
 a('syl-horn','Kurnothi War-horn','reference','Friendly Kurnothi wholly within 12 inches gain +2 inches Move.','Eligible nearby allies gain +2 inches Move.'),
 a('syl-huntmaster','Huntmaster’s Strike','end','If this unit charged this turn, reposition it wholly within creeping overgrowth and more than 6 inches from enemies.','An eligible unit repositions within overgrowth and more than 6 inches from enemies.',{...army,window:'end'}),
 a('syl-chase','Rhythm of the Chase','combat','Choose an enemy in combat and roll D3. On 2+, deal that much mortal damage, then optionally reposition this unit within 1 inch of the target.','On 2+, an engaged enemy takes D3 mortal damage and this unit may reposition within 1 inch of it.',army)
 ],
 'The Lady of Vines':[
 a('syl-hand','Hand of the Everqueen','hero','Choose terrain within 18 inches with a friendly overgrown token. For this unit’s next non-Summon spell this phase, measure target range and visibility from that terrain; the opponent also measures Unbind range and visibility to that terrain instead of this unit.','Project the next eligible spell through overgrown terrain, which also becomes the opponent’s unbinding reference point.',army),
 a('syl-protection','Protection of the Everqueen','hero','Cast 7, adding 1 while this unit is wholly within creeping overgrowth. Until your next turn starts, friendly Sylvaneth wholly within 12 inches have Ward (5+).','Eligible nearby allies gain Ward (5+), with a casting bonus for the user being within overgrowth.',{...you,type:'Spell'}),
 a('syl-crown','Verdian Crown','hero','Give a terrain feature within 18 inches without a friendly overgrown token such a token.','Add a friendly overgrown token to eligible nearby terrain.',battle)
 ],
 'Drycha Hamadreth':[
 a('syl-terror','Terror of the Deep Woods','reference','Enemy units within 9 inches cannot Run or Retreat.','Nearby enemies cannot Run or Retreat.'),
 a('syl-enrage','Enrage the Spites','hero','Cast 7: choose up to three enemies that are either visible within 12 inches or within creeping overgrowth. Each takes D3 mortal damage.','Up to three eligible nearby visible enemies or enemies in overgrowth take D3 mortal damage.',{...you,type:'Spell'}),
 a('syl-ambush','Merciless Ambush','charge','Spend 1 CP while not in combat and not having run or retreated this turn. Roll 2D6 and optionally reposition within half an inch of an enemy and wholly within that roll’s distance of terrain with a friendly overgrown token. If repositioned, this unit counts as having charged.','Spend 1 CP to reposition an eligible unit into combat near overgrown terrain, using a charge roll to set the terrain distance.',{...you,type:'Army command',cost:1})
 ],
 'Spirit of Durthu':[
 damaged('syl-durthu-damaged','At 10 or more allocated damage points, Guardian Sword has 3 Attacks.'),
 a('syl-guardian','Guardian of the Glades','charge','Add 2 to this unit’s declared charge roll, but end the charge within half an inch of an enemy in combat with another friendly Sylvaneth Hero.','Gain +2 to a charge roll with a required destination beside an enemy engaging another friendly Hero.',{...army,...reaction('You declare a Charge ability for this unit.')}),
 a('syl-groundshaker','Groundshaker','combat','On 3+, a non-Fly enemy Infantry or Cavalry unit in combat gains Strike-last for the rest of the turn.','On 3+, an eligible non-flying Infantry or Cavalry enemy gains Strike-last.',army)
 ],
 'Treelord Ancient':[
 damaged('syl-ancient-damaged','At 10 or more allocated damage points, Sweeping Blows has 3 Attacks.'),
 a('syl-awaken','Awaken Slumbering Spirits','movement','Choose visible overgrown terrain within 12 inches and a destroyed friendly non-Unique Kurnothi or Treelord unit. Replace it with one model wholly within 6 inches of that terrain and more than 9 inches from enemies, then remove the terrain’s overgrown token. A Treelord replacement receives 10 unwardable damage.','Consume nearby overgrowth to restore one model from an eligible destroyed unit, with damage allocated to the specified Monster replacement.',{...army,...you}),
 a('syl-eldest','Eldest of Elders','combat','Roll for each friendly Forest Elder within this unit’s combat range. Each 3+ grants that target +1 to combat hit rolls until your next turn starts.','Eligible nearby allies gain +1 to combat hit rolls on individual 3+ rolls.',army)
 ],
 'Treelord':[
 damaged('syl-treelord-damaged','At 10 or more allocated damage points, Sweeping Blows has 3 Attacks.'),
 a('syl-lash','Lash and Tangle','shooting','Choose an enemy allocated damage by this unit’s Strangleroots this turn. On 3+, adding 1 if that enemy is within creeping overgrowth, its attacks suffer -1 to hit until your next turn starts.','On an adjusted 3+, an eligible enemy damaged by the relevant weapon suffers -1 to hit.',army),
 a('syl-grasp','Strangling Grasp','combat','Roll above the Health of a visible enemy within 10 inches to slay one model.','A roll above an eligible visible enemy’s Health slays one model.',army)
 ],
 'Warsong Revenant':[
 a('syl-song','Alarielle’s Song','reference','Friendly Sylvaneth wholly within 12 inches gain Ward (6+); enemies within 12 inches suffer -1 to ward rolls.','Grant eligible nearby allies Ward (6+) and worsen nearby enemy ward rolls.'),
 a('syl-accompaniment','Rousing Accompaniment','hero','Re-roll an unmodified chanting roll of 1 for a friendly Sylvaneth Priest wholly within 12 inches.','Re-roll an eligible nearby Priest’s unmodified chanting roll of 1.',{...army,...reaction('You make an unmodified chanting roll of 1 for a Sylvaneth Priest wholly within 12 inches.')})
 ],
 'Branchwych':[a('syl-trespass','Slay the Trespassers!','hero','Choose an enemy within creeping overgrowth, or visible and within friendly territory. On 3+, combat attacks against it gain +1 to wound for the rest of the turn.','On 3+, combat attacks gain +1 to wound against an eligible enemy.',{...army,...you})],
 'Arch-Revenant':[
 a('syl-gossamid','Gossamid Commander','combat','If this unit charged this turn, visible friendly Gossamid Archers wholly within 18 inches and not in combat may immediately Shoot, directing every attack at an enemy in combat with this unit.','An eligible nearby unengaged ranged ally may Shoot at enemies engaged with this unit.',army),
 a('syl-fly','Fight and Fly','combat','If this unit charged this turn, after its declared Fight resolves it may move up to 2D6 inches, ending outside combat.','An eligible fighting unit may move up to 2D6 inches and finish outside combat.',reaction('You declare a Fight ability for this unit.'))
 ],
 'Grove Guardian':[
 a('syl-shriek','Soulshriek','combat','Visible friendly non-Hero Revenants wholly within 12 inches retaliate this phase: each model slain by a combat attack deals 1 mortal damage to its attacker on 5+.','Eligible nearby allied models slain in combat retaliate with mortal damage on 5+.',army),
 a('syl-regenesis','Regenesis','hero','Chant 4: choose friendly Sylvaneth wholly within creeping overgrowth, or visible and wholly within 12 inches. On a chant of 6+, choose a second eligible unit. Return D3 models to non-Hero Revenant Infantry or Dryads; otherwise heal the target 3.','Restore D3 models to eligible Infantry or heal another eligible unit 3; a stronger chant permits a second target.',{...you,type:'Prayer'})
 ],
 'Kelthannor, the Forest Prince':[
 a('syl-clarion','Clarion of the Forest Prince','hero','Friendly non-War Machine wholly within 12 inches may move 3 inches. They may move through or finish in combat ranges only of enemies they were already in combat with, and need not end in combat.','An eligible nearby ally moves 3 inches, with restrictions on entering new enemy combat ranges.',you),
 a('syl-shot','Debilitating Shot','shooting','Choose an enemy with at most one model that took damage from this unit’s shooting this phase. On 3+, its weapons lose 1 Attack until your next turn starts.','On 3+, an eligible single-model shooting victim loses 1 weapon Attack.')
 ],
 'Dryads':[a('syl-one','One with the Forest','reference','While wholly within creeping overgrowth, incoming attacks suffer -1 to hit and -1 to wound.','Being wholly within overgrowth worsens incoming hit and wound rolls.')],
 'Tree-Revenants':[a('syl-warriors','Warriors of the Woods','reference','While in combat and not having charged this turn, this unit’s melee weapons gain +1 Damage.','Being engaged without the charge condition grants +1 melee weapon Damage.')],
 'Spite-Revenants':[a('syl-shadowcreep','Shadowcreep','movement','While wholly within creeping overgrowth, reposition wholly within 3 inches of terrain and more than 9 inches from enemies, then gain +1 to charge rolls for the rest of the turn.','Reposition from overgrowth near terrain and away from enemies, gaining +1 to charge rolls.',{...army,...you})],
 'Gossamid Archers':[
 a('syl-fighters','Forest Fighters','reference','This unit has a coherency range of 2 inches.','This unit has a 2-inch coherency range.'),
 a('syl-zephyr','Zephyrspites','shooting','After this unit’s declared Shoot resolves, it may move D6 inches without moving into combat during any part of that move.','A shooting unit may move D6 inches while staying outside combat throughout.',reaction('You declare a Shoot ability for this unit.'))
 ],
 'Kurnoth Hunters with Greatbows':[
 a('syl-endurance','Hunter’s Endurance','reference','While wholly within creeping overgrowth, weapons attacking this unit lose 1 Rend.','Being wholly within overgrowth reduces incoming weapon Rend by 1.'),
 a('syl-aim','Steady Aim','shooting','If this unit has not moved or been set up this turn, its shooting attacks gain +1 to hit for the rest of the turn.','An eligible stationary unit gains +1 to shooting hit rolls.',{...army,...you})
 ],
 'Kurnoth Hunters with Greatscythes':[
 a('syl-endurance','Hunter’s Endurance','reference','While wholly within creeping overgrowth, weapons attacking this unit lose 1 Rend.','Being wholly within overgrowth reduces incoming weapon Rend by 1.'),
 a('syl-thickets','Tanglethorn Thickets','combat','Choose an enemy in combat that charged this turn. Roll for each model in this unit in combat with it; each 3+ deals 1 mortal damage.','An eligible charging enemy takes mortal damage on 3+ per engaged model.')
 ],
 'Kurnoth Hunters with Greatswords':[
 a('syl-endurance','Hunter’s Endurance','reference','While wholly within creeping overgrowth, weapons attacking this unit lose 1 Rend.','Being wholly within overgrowth reduces incoming weapon Rend by 1.'),
 a('syl-impact','Crashing Impact','combat','If this unit charged this turn, choose an enemy in combat. Roll per model in this unit in combat with that target; each 3+ deals 1 mortal damage.','An eligible enemy takes mortal damage on 3+ per engaged model, subject to this unit’s charge condition.')
 ],
 'Revenant Seekers':[
 a('syl-fighters','Forest Fighters','reference','This unit has a coherency range of 2 inches.','This unit has a 2-inch coherency range.'),
 a('syl-drone','Deafening Drone','combat','If this unit did not charge this turn, an enemy in combat loses 1 melee Attack for the rest of the turn.','An eligible engaged enemy loses 1 melee Attack, subject to the no-charge condition.',army)
 ],
 'Spiterider Lancers':[
 a('syl-fighters','Forest Fighters','reference','This unit has a coherency range of 2 inches.','This unit has a 2-inch coherency range.'),
 a('syl-fade','Strike and Fade','end','If this unit charged this turn, reposition wholly within creeping overgrowth and more than 9 inches from enemies.','An eligible unit repositions within overgrowth and more than 9 inches from enemies.',{...army,window:'end'})
 ],
 'Awakened Wyldwood':[
 a('syl-budding','Budding Forests','reference','When this terrain is set up, give it one friendly overgrown token.','This terrain receives a friendly overgrown token on setup.'),
 a('syl-growing','Ever Growing','round','Choose the nearest terrain without a friendly overgrown token. If the opponent does not control it, give it a friendly overgrown token.','The nearest eligible terrain gains a friendly overgrown token if the opponent does not control it.',{window:'start',frequency:'Once per battle round, unit',limit:'round',limitScope:'unit'}),
 a('syl-vengeful','Vengeful Forest Spirits','combat','Roll D3 for each enemy within 3 inches of this terrain. On 2+, deal that much mortal damage to that enemy.','Nearby enemies can each take D3 mortal damage on 2+.',army)
 ]
 ,
 'Archmage Teclis and Celennar, Spirit of Hysh':[
 damaged('lum-teclis-damaged','At 10 or more allocated damage points, Celennar’s Moonbright Talons has 3 Attacks.'),
 a('lum-aura','Aura of Celennar','reference','Friendly Lumineth Wizards wholly within 12 inches gain +1 casting and banishment. This unit can use spells from the Lore of Hysh, Lore of the Awakened Realms, and warscrolls of friendly Lumineth Wizards on the battlefield.','Improve nearby eligible Wizards’ casting and banishment, and access the named lores and on-battlefield allied Wizard spells.'),
 a('lum-archmage','Archmage','hero','Choose: replace this unit’s next casting roll this turn with an unmodifiable 12; or reduce a visible enemy Wizard or Priest within 18 inches by 1 power level, minimum 0, until your next turn starts.','Choose an unmodifiable casting value of 12 or temporarily reduce an eligible enemy caster’s power level.',{...you,frequency:'Once per turn, unit'}),
 a('lum-truth','The Light of Truth','hero','Cast 7: any number of different visible enemies within 18 inches each take D3 mortal damage.','Any number of different eligible visible enemies each take D3 mortal damage.',{...you,type:'Spell'}),
 a('lum-discs','Discs of the Aelementiri','round','From round two onwards, depict any rune on the battle scripture without resolving Depict Rune’s effect.','Add an extra inscription without resolving the normal rune-selection effect, excluding the opening battle round.',{...armyBattle,window:'start'})
 ],
 'The Light of Eltharion':[
 a('lum-swordmaster','Supreme Swordmaster','reference','Ignore negative hit and wound modifiers for this unit’s combat attacks.','Ignore negative hit and wound modifiers for combat attacks.'),
 a('lum-valorous','Valorous Intervention','combat','Spend 1 CP while not in combat. Choose friendly Lumineth in combat and reposition this unit within 1 inch of both that ally and an enemy, in combat. This unit counts as having charged.','Spend 1 CP to reposition an unengaged unit beside an engaged ally and an enemy, counting as charged.',{type:'Army command',cost:1})
 ],
 'Avalenor, The Stoneheart King':[
 damaged('lum-avalenor-damaged','At 10 or more allocated damage points, Firestealer Hammers has 4 Attacks.'),
 a('lum-mountains','Call of the Mountains','reference','Visible friendly Alarith wholly within 12 inches count one extra Alaithi inscription for their warscroll abilities and can receive Depict Rune’s enhanced effects as if an Alaithi inscription existed.','Eligible nearby allies count an extra Mountain rune for warscroll abilities and the stated enhanced-rune qualification.'),
 a('lum-landslide','With the Force of a Landslide','reference','This unit’s relevant hammer weapon gains +1 Attack per Alaithi inscription on the battle scripture.','The relevant hammer weapon gains +1 Attack per Mountain rune inscription.'),
 a('lum-bulwark','Unbreakable Bulwark','combat','If this unit did not charge this turn, on 3+ select an enemy in combat. While it remains engaged this turn, all attacks by its models within this unit’s combat range must target this unit.','On 3+, an eligible engaged enemy’s nearby models must direct their attacks at this unit.',army)
 ],
 'Sevireth, Lord of the Seventh Wind':[
 a('lum-winds','Call of the Winds','reference','Visible friendly Hurakan wholly within 12 inches count one extra Oreali inscription for their warscroll abilities and can receive Depict Rune’s enhanced effects as if an Oreali inscription existed.','Eligible nearby allies count an extra Wind rune for warscroll abilities and the stated enhanced-rune qualification.'),
 a('lum-spirit-wind','Spirit of the Wind','shooting','If this unit shot this phase, move D6 inches plus 2 inches per Oreali inscription, finishing outside combat.','An eligible shooting unit moves D6 inches plus 2 per Wind rune inscription, ending outside combat.',army),
 a('lum-searing','Searing Desert Winds','combat','Choose up to three visible enemies within 6 inches. Roll D3 per target: on 2+, deal that much mortal damage and give its attacks -1 to wound for the rest of the turn.','Up to three eligible nearby enemies can take D3 mortal damage and -1 to wound on 2+.',army)
 ],
 'Alarith Spirit of the Mountain':[
 damaged('lum-mountain-damaged','At 10 or more allocated damage points, Stoneheart Worldhammer has 3 Attacks.'),
 a('lum-landslide','With the Force of a Landslide','reference','This unit’s relevant hammer weapon gains +1 Attack per Alaithi inscription on the battle scripture.','The relevant hammer weapon gains +1 Attack per Mountain rune inscription.'),
 a('lum-rain','Rain of Stone','combat','Roll D3 against an enemy in combat, adding 2 if it charged this turn. On 2+, deal mortal damage equal to the adjusted roll.','An adjusted D3 roll of 2+ causes that much mortal damage, with a bonus against a qualifying enemy.',army)
 ],
 'Hurakan Spirit of the Wind':[
 a('lum-beasts','Hunters of Majestic Beasts','reference','Bow of the Wind’s Vengeance has Damage 3 against Monsters.','The relevant ranged weapon has Damage 3 against Monsters.'),
 a('lum-spirit-wind','Spirit of the Wind','shooting','If this unit shot this phase, move D6 inches plus 2 inches per Oreali inscription, finishing outside combat.','An eligible shooting unit moves D6 inches plus 2 per Wind rune inscription, ending outside combat.',army),
 a('lum-hurricane','Hurricane Winds','shooting','On 3+, an enemy allocated damage by this unit’s shooting this turn gains Strike-last for the rest of the turn.','On 3+, an eligible shooting victim gains Strike-last.',army)
 ],
 'Lyrior Uthralle, Warden of Ymetrica':[
 a('lum-phoenix','Champion of the Lord Phoenix','reference','Visible friendly Vanari wholly within 12 inches count one extra Varinor inscription for their warscroll abilities and can receive Depict Rune’s enhanced effects as if a Varinor inscription existed.','Eligible nearby allies count an extra Strength rune for warscroll abilities and the stated enhanced-rune qualification.'),
 a('lum-fury','Focused Fury','hero','Cast 5, adding 2 while this unit is in combat: this unit gains Strike-first for the rest of the turn.','This unit gains Strike-first, with a casting bonus while engaged.',{...you,type:'Spell'})
 ],
 'Ellania and Ellathor, Eclipsian Warsages':[
 a('lum-prodigies','Equal Prodigies','hero','Choose a leader until your next turn starts: Ellania grants this unit +1 power level and Ward (4+); Ellathor adds the current round number to Altairi’s Damage.','Choose extra power level and Ward (4+), or a weapon Damage bonus equal to the battle round.',you),
 a('lum-translocation','Sudden Translocation','end','If this unit’s combat attacks slew enemy models this turn, heal D6 and reposition more than 9 inches from enemies.','A qualifying combat kill permits D6 healing and repositioning away from enemies.',{window:'end'}),
 a('lum-eclipse','Total Eclipse','hero','Cast 8: until your next turn starts, the first time an enemy within 18 inches uses a command it must pay 1 extra CP or the command has no effect, still counts as used, and its CP remain spent.','The first eligible nearby enemy command requires an extra CP or fails while its use and spent CP still count.',{...you,type:'Spell'})
 ],
 'Alarith Stonemage':[
 a('lum-stone','Strength of Stone','combat','Visible friendly Alarith Stoneguard wholly within 12 inches gain +1 melee Rend but cannot pile in for the rest of the turn.','An eligible nearby ally gains melee Rend but cannot pile in.',army),
 a('lum-earth','Raise the Earth','hero','Cast 7 on an objective within 18 inches. Until your next turn starts, any friendly or enemy non-Fly unit contesting it takes D6 mortal damage after each Move ability it uses.','An affected objective punishes contesting non-flying units of either side with D6 mortal damage for moving.',{...you,type:'Spell'})
 ],
 'Hurakan Windmage':[
 a('lum-windleap','Windleap','movement','Up to three visible friendly Hurakan wholly within 12 inches may run and still shoot or charge this turn.','Up to three eligible nearby allies may both run and shoot or charge.',{...armyBattle,...you}),
 a('lum-vortex','Transporting Vortex','hero','Cast 7: reposition visible friendly Lumineth wholly within 12 inches and not in combat more than 9 inches from all enemies.','An eligible nearby unengaged ally repositions away from enemies.',{...you,type:'Spell'})
 ],
 'Scinari Cathallar':[a('lum-darkness','Darkness of the Soul','hero','On 3+, a visible enemy within 18 inches cannot use commands until your next turn starts.','On 3+, an eligible visible enemy cannot use commands.',{...army,...you})],
 'Scinari Calligrave':[a('lum-realmscribe','Realmscribe','round','When declaring Depict Rune, replace one inscription on the battle scripture with Varinor, Ydriliqi, Alaithi or Oreali.','Replace an existing inscription with one of the four specified runes.',{...armyBattle,...reaction('You declare Depict Rune.')})],
 'Scinari Enlightener':[
 a('lum-enthlai','Rune of Enthlai','hero','When this unit declares an Unlimited spell, if successfully cast, on 4+ immediately cast it again after resolving it using the same casting roll. The repeat does not count toward this unit’s spell allowance.','On 4+, a successful eligible spell can be repeated using its existing casting roll without consuming another spell allowance.',{...army,...reaction('You declare an Unlimited spell for this unit.')}),
 a('lum-clarity','Clarity of Thought','hero','Cast 7, Unlimited: a visible friendly Lumineth Infantry unit wholly within 12 inches cannot suffer critical hits until your next turn starts; treat those hits as regular hits.','Attacks against an eligible nearby Infantry ally cannot score critical hits.',{...you,type:'Spell'})
 ],
 'Scinari Loreseeker':[
 a('lum-operative','Independent Operative','deployment','Reposition this unit more than 9 inches from all enemies.','Reposition this unit away from enemies.',armyBattle),
 a('lum-discovery','Arcane Discovery','movement','Choose non-faction terrain within 3 inches. For the rest of the battle, friendly and enemy units within 3 inches of it gain +1 to casting rolls.','A chosen eligible terrain feature grants a lasting nearby casting bonus to both sides.',{...armyBattle,...you})
 ],
 'Vanari Bannerblade':[a('lum-banner','World Banner','reference','Visible friendly Lumineth wholly within 12 inches may Rally even while in combat.','Eligible nearby allies may Rally while engaged.')],
 'Vanari Lord Regent':[
 a('lum-example','Shining Example','reference','Friendly Lumineth wholly within 12 inches make three extra rally rolls when using Rally.','Eligible nearby allies make three additional rally rolls.'),
 a('lum-wall','Wall of Blades','combat','Choose friendly Vanari Auralan Wardens wholly within 12 inches, then an enemy in combat with them. Roll per model in that allied unit within 3 inches of the target; each 5+ deals 1 mortal damage.','An eligible ally causes mortal damage to an engaged enemy on 5+ per allied model within 3 inches.',army)
 ],
 'Vanari Lord Regent on Lightcourser':[
 a('lum-lead','Lead the Charge','reference','Friendly Lumineth wholly within 6 inches can re-roll charge rolls.','Eligible nearby allies can re-roll charge rolls.'),
 a('lum-aetherquartz','Purest Aetherquartz','hero','This unit gains +1 to hit and incoming attacks suffer -1 to hit for the rest of the turn.','Improve this unit’s hit rolls and worsen incoming hit rolls.',{...battle,...you})
 ],
 'Alarith Stoneguard':[a('lum-fortitude','Fortitude of the Earth','reference','With at least two Alaithi inscriptions on the battle scripture, this unit’s Save characteristic is 3+.','At least two Mountain rune inscriptions give this unit Save 3+.')],
 'Vanari Auralan Sentinels':[a('lum-lofted','Lofted Shots','shooting','For the rest of the turn, Auralan Bows gain 6 inches Range, but this unit’s shooting attacks suffer -1 to hit.','Trade worse shooting hit rolls for 6 inches more bow Range.',you)],
 'Vanari Auralan Wardens':[a('lum-anticipated','Anticipated Strike','reference','If this unit has not charged this turn, ignore Charge (+1 Damage) for enemy combat attacks targeting it.','The no-charge condition negates incoming Charge (+1 Damage).')],
 'Vanari Bladelords':[
 a('lum-guardians','Guardians of the Scinari','reference','Friendly Scinari Heroes wholly within this unit’s combat range and this unit gain Ward (5+).','This unit and eligible nearby Heroes gain Ward (5+).'),
 a('lum-masters','Masters of Combat','reference','Sunmetal Blades gain +1 Rend per Varinor inscription on the battle scripture.','The relevant blades gain +1 Rend per Strength rune inscription.')
 ],
 'Vanari Dawnriders':[a('lum-charge','Dawnrider Charge','reference','If this unit charged this turn, its Dawnrider Lances and Blades gain +1 Rend.','The relevant lance and blade weapons gain +1 Rend, subject to the charge condition.')],
 'Hurakan Windchargers':[a('lum-guided','Guided by the Winds','reference','With at least two Oreali inscriptions on the battle scripture, Windcharger Bows gain 6 inches Range.','At least two Wind rune inscriptions give the relevant bows 6 inches more Range.')],
 'Vanari Starshard Ballista':[
 a('lum-scryhawks','Scryhawks','reference','Starshard Bolts gain 6 inches Range while wholly within 12 inches of friendly Vanari Auralan Sentinels.','Eligible nearby allied support grants the relevant ranged weapon 6 inches more Range.'),
 a('lum-blinding','Blinding Bolts','shooting','Choose an enemy targeted by all of this unit’s shooting this phase. On 3+, adding 1 against a Monster, its attacks suffer -1 to hit for the rest of the turn.','On an adjusted 3+, an eligible enemy suffers -1 to hit, with a bonus against Monsters.',army)
 ],
 'Shrine Luminor':[
 a('lum-cleansing','Cleansing Rituals','hero','While this terrain has a Shrine Guardian, re-roll a casting roll for a friendly Lumineth unit wholly within 12 inches that declared a spell.','With the required guardian, an eligible nearby ally may re-roll a casting roll.',{frequency:'Once per turn, unit',...reaction('You declare a spell for Lumineth wholly within 12 inches of this terrain.')}),
 a('lum-shrine-guardian','Shrine Guardian','reference','With a Shrine Guardian, this terrain has Move 6 inches and may use non-command, non-Charge Move abilities, ending outside enemy combat ranges. The guardian cannot Move separately and travels with it. Measure range and visibility to the terrain instead of the guardian; attacks target the terrain. If destroyed, deal D3 mortal damage to the guardian before removing the terrain, then set the guardian wholly within 3 inches and outside combat; if impossible it is slain. It then ceases to be a guardian.','A guardian makes this terrain mobile, redirects targeting and measurements to it, and must disembark with damage if it is destroyed.'),
 a('lum-enter','Enter the Shrine','hero','If no Shrine Guardian is present, place a friendly Lumineth Infantry Hero within 3 inches and not in combat on this terrain as its Shrine Guardian.','An eligible nearby unengaged Infantry Hero becomes this terrain’s guardian.',you),
 a('lum-exit','Exit the Shrine','movement','If its Shrine Guardian was not placed here this turn, set that Hero wholly within 6 inches and outside combat. It is no longer a Shrine Guardian.','An eligible guardian leaves the terrain, setting up nearby and outside combat.',you)
 ]

 };
 const api={reviewedOn:'2026-12-24 UTC',units,unitFactions:{"Tahlia Vedra, Lioness of the Parch": "Cities of Sigmar", "Freeguild Marshal and Relic Envoy": "Cities of Sigmar", "Freeguild Cavalier-Marshal": "Cities of Sigmar", "Alchemite Warforger": "Cities of Sigmar", "Amethyst Knellmage": "Cities of Sigmar", "Aqshian Pyrocaster": "Cities of Sigmar", "Fusil-Major on Ogor Warhulk": "Cities of Sigmar", "Galen and Doralia ven Denst": "Cities of Sigmar", "Jorvan Kreel, Heir of the Kraken": "Cities of Sigmar", "Pontifex Zenestra, Matriarch of the Great Wheel": "Cities of Sigmar", "Callis and Toll": "Cities of Sigmar", "Freeguild Marshal on Griffon": "Cities of Sigmar", "Freeguild Cavaliers": "Cities of Sigmar", "Freeguild Command Corps Adjutants": "Cities of Sigmar", "Freeguild Command Corps Auxiliaries": "Cities of Sigmar", "Freeguild Command Corps Whisperblade": "Cities of Sigmar", "Freeguild Fusiliers": "Cities of Sigmar", "Freeguild Grenadiers": "Cities of Sigmar", "Freeguild Steelhelms": "Cities of Sigmar", "Freeguild Gallants": "Cities of Sigmar", "Toll’s Companions": "Cities of Sigmar", "Wildercorps Hunters": "Cities of Sigmar", "Flagellants": "Cities of Sigmar", "Ironweld Great Cannon": "Cities of Sigmar", "Cannonade Cogfort": "Cities of Sigmar", "Conqueror Cogfort": "Cities of Sigmar", "Immolator Cogfort": "Cities of Sigmar", "Linebreaker Cogfort": "Cities of Sigmar", "Mallus Forgepriest": "Cities of Sigmar", "Dawners Triumph": "Cities of Sigmar", "Alarielle the Everqueen": "Sylvaneth", "Belthanos, First Thorn of Kurnoth": "Sylvaneth", "The Lady of Vines": "Sylvaneth", "Drycha Hamadreth": "Sylvaneth", "Spirit of Durthu": "Sylvaneth", "Treelord Ancient": "Sylvaneth", "Treelord": "Sylvaneth", "Warsong Revenant": "Sylvaneth", "Branchwych": "Sylvaneth", "Arch-Revenant": "Sylvaneth", "Grove Guardian": "Sylvaneth", "Kelthannor, the Forest Prince": "Sylvaneth", "Dryads": "Sylvaneth", "Tree-Revenants": "Sylvaneth", "Spite-Revenants": "Sylvaneth", "Gossamid Archers": "Sylvaneth", "Kurnoth Hunters with Greatbows": "Sylvaneth", "Kurnoth Hunters with Greatscythes": "Sylvaneth", "Kurnoth Hunters with Greatswords": "Sylvaneth", "Revenant Seekers": "Sylvaneth", "Spiterider Lancers": "Sylvaneth", "Awakened Wyldwood": "Sylvaneth", "Archmage Teclis and Celennar, Spirit of Hysh": "Lumineth Realm-lords", "The Light of Eltharion": "Lumineth Realm-lords", "Avalenor, The Stoneheart King": "Lumineth Realm-lords", "Sevireth, Lord of the Seventh Wind": "Lumineth Realm-lords", "Alarith Spirit of the Mountain": "Lumineth Realm-lords", "Hurakan Spirit of the Wind": "Lumineth Realm-lords", "Lyrior Uthralle, Warden of Ymetrica": "Lumineth Realm-lords", "Ellania and Ellathor, Eclipsian Warsages": "Lumineth Realm-lords", "Alarith Stonemage": "Lumineth Realm-lords", "Hurakan Windmage": "Lumineth Realm-lords", "Scinari Cathallar": "Lumineth Realm-lords", "Scinari Calligrave": "Lumineth Realm-lords", "Scinari Enlightener": "Lumineth Realm-lords", "Scinari Loreseeker": "Lumineth Realm-lords", "Vanari Bannerblade": "Lumineth Realm-lords", "Vanari Lord Regent": "Lumineth Realm-lords", "Vanari Lord Regent on Lightcourser": "Lumineth Realm-lords", "Alarith Stoneguard": "Lumineth Realm-lords", "Vanari Auralan Sentinels": "Lumineth Realm-lords", "Vanari Auralan Wardens": "Lumineth Realm-lords", "Vanari Bladelords": "Lumineth Realm-lords", "Vanari Dawnriders": "Lumineth Realm-lords", "Hurakan Windchargers": "Lumineth Realm-lords", "Vanari Starshard Ballista": "Lumineth Realm-lords", "Shrine Luminor": "Lumineth Realm-lords"}};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.WarPlannerAosOrderAbilities=api;
})(typeof window!=='undefined'?window:globalThis);
