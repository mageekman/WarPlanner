/* Original AoS study summaries; individual community references reviewed 24 Dec 2026 UTC.
   Curated pilot indexes only. No copied source prose, lore, images or complete profiles. */
(function(root){'use strict';
 const phases=['deployment','round','start','hero','movement','shooting','charge','combat','end'];
 const a=(name,phase,summary,quizEffect,extra={})=>({id:'aos4-batch4:'+name.toLowerCase().replace(/[^a-z0-9]+/g,'-'),name,abilityName:name,phase,summary,quizEffect,window:phase==='reference'?'reference':'during',frequency:phase==='reference'?'Passive':'Follow Rules of One and printed limits.',...extra});
 const army={frequency:'Once per turn, army'},battle={frequency:'Once per battle, unit',limit:'battle',limitScope:'unit'},armyBattle={frequency:'Once per battle, army',limit:'battle'},you={owner:'you'},enemy={owner:'opponent'},end={window:'end'},reaction=trigger=>({window:'reaction',trigger});
 const f=(faction,name,phase,summary,clue,extra={})=>a(name,phase,summary,clue,{faction,type:'Army ability',...extra});
 const formation=(faction,group,name,phase,summary,clue,extra={})=>f(faction,name,phase,summary,clue,{formation:group,type:'Formation ability',...extra});
 const O='Ossiarch Bonereapers',E='Flesh-eater Courts',K='Blades of Khorne';
 const rules=[
 f(O,'Immortal Elite','round','If a friendly Ossiarch Hero is on the battlefield, choose one and gain relentless discipline points equal to its Relentless Discipline value. Unspent points are lost at the end of this round.','Choose an eligible Hero to generate relentless discipline points equal to its keyword value.',{window:'start',frequency:'Once per battle round, army'}),
 f(O,'Remorseless March','movement','Spend 1 relentless discipline point for friendly Ossiarch that have not used a Relentless Discipline ability this phase. They gain +3 inches Move this phase and cannot Run this turn.','Spend one discipline point to improve an eligible ally’s Move with a restriction on running.',you),
 f(O,'Impassive Retreat','movement','Spend 1 relentless discipline point for friendly Ossiarch that have not used a Relentless Discipline ability this phase. They may retreat and still charge this turn.','Spend one discipline point to let an eligible ally both retreat and charge.',you),
 f(O,'Ruthless Extermination','shooting','When declaring Shoot for a unit that has not used Relentless Discipline this phase, spend 1 discipline point. Ward rolls against that shooting’s damage suffer -1.','Spend one discipline point to worsen ward rolls against an eligible shooting ability.',{...army,...reaction('You declare Shoot for a unit that has not used Relentless Discipline this phase.')}),
 f(O,'Pitiless Assault','combat','When declaring Fight for a unit that has not used Relentless Discipline this phase, spend 1 discipline point to give that Fight’s attacks +1 to wound.','Spend one discipline point to improve an eligible Fight’s wound rolls.',reaction('You declare Fight for a unit that has not used Relentless Discipline this phase.')),
 f(O,'Inviolate Legions','any','When an enemy Attack targets friendly Ossiarch, spend 1 discipline point to grant that unit Ward (5+) against that Attack’s damage. May be used repeatedly in a phase.','Spend one discipline point to grant the attacked ally Ward (5+) against that attack.',{phases:['shooting','combat'],...reaction('An opponent declares an Attack targeting friendly Ossiarch Bonereapers.')}),
 formation(O,'Border Guards','Grim Sentinels','reference','Friendly Ossiarch wholly within neutral territory, or wholly within 6 inches of both friendly and enemy territory, gain melee Anti-charge (+1 Rend).','Eligible allies in the required territorial position gain melee Anti-charge (+1 Rend).'),
 formation(O,'Ruthless Legion','Nadirite Wedge','combat','On 3+, friendly Ossiarch that charged this turn gain melee Crit (2 Hits), including Companion weapons, for the rest of the turn.','On 3+, an eligible ally gains melee Crit (2 Hits), including Companion weapons.',army),
 formation(O,'The Inevitable Empire','Silent Empire','hero','On 3+, a selected enemy has maximum control score 1 while in neutral or your territory until your next turn starts.','On 3+, cap a selected enemy’s control score at 1 in the required territory.',{...army,...you}),
 formation(O,'Remorseless Conquerors','Unfaltering Pace','movement','When friendly Ossiarch Run, optionally replace a run roll of 1–3 with 4.','Eligible allies can replace low run rolls with 4.',reaction('You declare Run for friendly Ossiarch Bonereapers.')),
 formation(O,'Tithe Guards','Plentiful Bone','hero','Choose a friendly non-Unique Ossiarch Wizard and up to three visible friendly non-Fly Ossiarch wholly within 12 inches of it. Roll D3 each: on 2+, heal the result if damaged, otherwise return models with combined Health no greater than the result.','An eligible Wizard can restore nearby non-flying allies with individual D3 rolls of 2+.',{...army,...you}),
 formation(O,'Hekatos Drillmasters','Disciplined Hekatoi','hero','Friendly non-Hero non-Fly Ossiarch Infantry gain one benefit until your next turn: Ward (5+), +1 charge, +1 to wound, or melee Anti-charge (+1 Rend).','An eligible Infantry ally gains a selected ward, charge, wound or anti-charge benefit.',{...army,...you}),
 f(E,'A Kingdom Deluded','start','Must choose a Delusion on the first turn from battle traits or an eligible friendly unit’s warscroll. Later roll D6: 1–2 requires a different Delusion; 3–4 repeats the last one, even from a destroyed unit as if it survived; 5–6 allows a fresh choice. Believe it for this turn.','Select the active Delusion using the required die table, with repeat and destroyed-source exceptions.',{...army,window:'start'}),
 f(E,'A Splendid Pageant','reference','Only while this Delusion is believed: allies wholly within 12 inches of a friendly Flesh-eater Hero may replace run rolls of 1–3 with 4. An Infantry Hero in combat range of friendly Flesh-eater Infantry with at least five models is invisible to enemies more than 6 inches away.','The active Delusion improves low run rolls near Heroes and hides eligible screened Infantry Heroes.'),
 f(E,'A Glorious Banquet','reference','Only while this Delusion is believed: friendly Flesh-eaters that charged this turn gain +1 combat hit rolls while wholly within 12 inches of friendly Flesh-eater Heroes.','The active Delusion grants eligible nearby charging allies better combat hit rolls.'),
 f(E,'Royal Blood','hero','Heal each chosen friendly Abhorrant D3.','Selected eligible allied Heroes each heal D3 damage.',{...army,...you}),
 f(E,'Summon Loyal Subjects','movement','Spend 1 CP using a friendly Abhorrant to replace destroyed friendly Serfs or Knights with half their models, rounded up, wholly within 6 inches of an edge and more than 9 inches from enemies.','Spend 1 CP to restore eligible destroyed allies at half strength near an edge.',{...army,...you,type:'Army command',cost:1}),
 f(E,'Muster Guard','movement','Choose any friendly Nobles. Each may return up to three slain models to friendly Serfs wholly within 12 inches, or one to friendly Knights there. No unit may regain models from this ability more than once per turn.','Eligible Nobles restore nearby Serfs or Knights, without repeated restoration of the same target.',{...army,...you}),
 f(E,'Feeding Frenzy','combat','Choose a friendly Flesh-eater Hero in combat. Friendly Flesh-eaters wholly within 12 inches of it gain +1 melee Attack, including Companion weapons, for the rest of the turn.','An eligible engaged Hero grants nearby allies +1 melee Attack, including Companion weapons.',armyBattle),
 formation(E,'Knightly Echelon','Sound the Charge','reference','Friendly Knights that charged this turn gain +1 melee Rend while wholly within 12 inches of friendly Flesh-eater Heroes.','Eligible nearby charging Knights gain +1 melee Rend.'),
 formation(E,'The Royal Hunt','Like Snapping Hounds','end','Each friendly Serfs unit in combat piles in, then rolls D3 against an enemy in combat; on 2+, deal that much mortal damage.','Eligible Serfs pile in and can deal D3 mortal damage on 2+.',{...army,...end}),
 formation(E,'Lords of the Manor','Raise the Banners','reference','When another ability returns models to unengaged allies, return one extra model for Serfs or, on 4+, one extra model for Knights.','Eligible unengaged allies regain an additional model, automatically for Serfs or on 4+ for Knights.'),
 formation(E,'Royal Menagerie','Indulge, My Pretties','reference','Friendly non-Hero Flesh-eater Monsters or Beasts wholly within 12 inches of friendly Flesh-eater Heroes may repeat their warscroll Rampages despite another friendly Monster’s use that turn. On an unmodified charge roll of 9+ they also gain Strike-first this turn.','Eligible nearby Monsters or Beasts can repeat their warscroll Rampages and gain Strike-first for a qualifying charge.'),
 formation(E,'Impassioned Serfs','Overwhelming Hordes','combat','Spend 1 CP using friendly Serfs in combat that did not charge this turn. An enemy in combat with them cannot pile in for the rest of the turn.','Spend 1 CP to prevent an eligible engaged enemy piling in.',{type:'Army command',cost:1}),
 formation(E,'Questing Courtiers','The Blessing of the Chalice','reference','Friendly Flesh-eater Heroes that have destroyed a unit this battle have Ward (5+).','Eligible victorious Heroes have Ward (5+).'),
 f(K,'Blood for the Blood God','reference','Gain one blood tithe point each time a friendly or enemy unit is destroyed. Spend points to unlock Blood Tithe abilities; an unlocked ability stays available without paying to unlock it again.','Destroyed units generate points that permanently unlock eligible Blood Tithe abilities.'),
 f(K,'Skulls for the Skull Throne','start','Choose a locked Blood Tithe ability and pay its blood tithe unlock cost. It stays unlocked for the battle. Check prerequisite unlocks; these costs are blood tithe points, not CP.','Spend blood tithe points to permanently unlock a new eligible ability.',{...army,window:'start'}),
 f(K,'Murderlust','charge','Already unlocked, cost 0 blood tithe. When declaring Charge, roll D6 and optionally replace one charge die with that result. If replaced, the charging unit takes D3 mortal damage after the charge resolves.','Replace one charge die with a new die result at the risk of D3 self mortal damage.',{...army,...reaction('You declare a Charge ability.')}),
 f(K,'Divine Scorn','start','Requires its 1-point blood tithe unlock. Choose up to three enemy Wizards or Priests within 6 inches of friendly Khorne units. On 3+ each loses 1 power level, minimum zero, until the next turn starts.','An unlocked ability can reduce eligible nearby enemy casters’ power levels on 3+.',{window:'start',frequency:'Once per turn'}),
 f(K,'Punish the Pacifist','combat','Requires its 1-point blood tithe unlock. All units of either side and enemy Manifestations outside combat are targets. On 1–2, each target takes 1 mortal damage; on 3+, only enemy targets do.','An unlocked ability damages unengaged enemies and can also harm unengaged allies on a low roll.',{...army,...you}),
 f(K,'Murder the Mystic','hero','Unlock for 2 blood tithe only after Divine Scorn. Choose up to four enemy Manifestations and roll 2D6 to banish each. Matching or beating its banishment value deals D3 mortal damage to each enemy within 3 inches of it, then removes it.','An unlocked ability can banish up to four enemy Manifestations with nearby enemy mortal damage.',{...army,...you}),
 f(K,'Glorious Combat or Naught','reference','Unlock for 2 blood tithe after Divine Scorn or Punish the Pacifist. While unlocked, shooting attacks targeting friendly Khorne suffer -1 to hit.','The unlocked ability worsens incoming shooting hit rolls.'),
 f(K,'Revel in Battle','reference','Unlock for 3 blood tithe after Punish the Pacifist. Against friendly Khorne, combat attacks from enemies that charged this turn have no weapon abilities except Companion.','The unlocked ability negates most incoming weapon abilities from qualifying charging enemies.'),
 f(K,'Slaughter Triumphant','reference','Unlock for 4 blood tithe after Murder the Mystic or Glorious Combat or Naught. Friendly Khorne that charged this turn gain +1 weapon Attack.','The unlocked ability gives qualifying charging allies +1 weapon Attack.'),
 f(K,'Cleave Wide the Grin of Khorne','reference','Unlock for 4 blood tithe after Revel in Battle or Glorious Combat or Naught. Friendly Khorne gain +1 to combat hit rolls.','The unlocked ability improves allied combat hit rolls.'),
 f(K,'Blood-drenched','start','After Skulls for the Skull Throne unlocks an ability this turn, choose friendly Khorne for lasting bonuses: ignore positive save modifiers; Bloodbound Blood-hungry weapons gain Crit (Mortal); non-Monster Daemon Blood-hungry weapons, including Companion, gain +1 Rend; Monsters gain +1 Blood-hungry weapon Damage.','A qualifying unlock grants a chosen ally lasting bonuses according to its keywords, with a positive-save-modifier drawback.',{frequency:'Once per turn',...reaction('You declare Skulls for the Skull Throne and unlock a Blood Tithe ability this turn.')}),
 formation(K,'Khornate Legion','Butchers of Nations','combat','When friendly Khorne Daemons declare Fight, friendly Bloodbound wholly within 12 inches that have not fought this turn may fight immediately afterwards.','An eligible nearby ally may fight immediately following the declaring Daemon unit.',{...army,...reaction('You declare Fight for a Blades of Khorne Daemon unit.')}),
 formation(K,'Bloodbound Warhorde','Tireless Conquerors','reference','Friendly Bloodbound gain +1 to combat hit rolls against enemies contesting an objective you do not control.','Eligible allies gain better combat hit rolls against enemies contesting the required objectives.'),
 formation(K,'Brass Stampede','Drawn to Carnage','reference','Friendly Khorne gain +1 to charge rolls per friendly Khorne Cavalry or Monster wholly within 12 inches that already charged this phase.','Nearby eligible allies that have already charged improve subsequent charge rolls.'),
 formation(K,'Murderhost','Eager Killers','end','Friendly Khorne Daemons that fought this turn and are now unengaged may move D6 inches, ending outside combat.','Eligible unengaged Daemons may move D6 inches without entering combat.',{...you,...end}),
 formation(K,'Tournament of Skulls','Bloody Competitors','hero','Choose friendly non-Hero Bloodbound and friendly non-Hero Khorne Daemons. Until your next turn, while wholly within 12 inches of each other, both gain +1 combat wound rolls.','A chosen eligible pair gains better combat wound rolls while staying near each other.',{...army,...you}),
 formation(K,'The Goretide','Tide of Savagery','movement','Choose a friendly Bloodbound Hero and up to two other friendly Bloodbound wholly within 12 inches of it. They gain +2 inches Move this turn.','An eligible Hero and nearby allies gain +2 inches Move.',{...army,...you})
 ];
 const damaged=(text,name='Battle Damaged')=>a(name,'reference',text,'',{quizEligible:false});

 const beast=()=>a('Beast','reference','This unit’s maximum control score is 1.','This unit has a maximum control score of 1.');
 const necro=(weapon,value)=>damaged('The '+weapon+' has at most 10 Attacks, reduced to '+value+' at 10 or more allocated damage points.','Necromantic Limits');
 const wicked=()=>a('Wicked Predator','combat','Choose an engaged enemy. Add one Attack to the relevant Skeletal Talons per champion, standard bearer and musician in that enemy, capped at 10 Attacks, for this phase. Extra attacks must target that enemy.','Enemy command models grant extra relevant talon Attacks with a cap and required target.',army);

 const slaughterCharge=()=>a('Slaughterous Charge','charge','If this unit charged this turn, choose a visible enemy within 1 inch. On D3 2+, cause that much mortal damage.','An eligible nearby visible enemy takes D3 mortal damage on 2+.');
 const rallyIcon=()=>a('Icon of the Blood God','reference','Friendly Bloodbound wholly within 12 inches make three extra rally rolls with Rally.','Eligible nearby allies make three extra rally rolls.');
 const units={
 'Katakros, Mortarch of the Necropolis':[
 damaged('At 10 or more allocated damage points, this unit’s Relentless Discipline value is 4.','Fractured Command'),
 a('Mortarch of the Necropolis','reference','Visible friendly Ossiarch that used a Relentless Discipline ability this turn gain +3 control score.','Eligible visible allies gain +3 control score for using discipline abilities.'),
 a('Supreme Lord of the Bonereaper Legions','combat','While this unit is unengaged, choose visible friendly Ossiarch wholly within 12 inches, in combat and not having used Relentless Discipline this phase. Spend discipline points equal to their Health: they may Fight twice this phase, gain Strike-last after the first Fight this turn, and cannot use Relentless Discipline again this phase.','Spend discipline points equal to an eligible ally’s Health for two fights, with Strike-last and further-discipline restrictions.'),
 a('You Dare?!','start','Only if at least half your starting units are destroyed: for this round, Inda-Khaat gains 5 Attacks, The Shield Immortis gains 3, and this unit cannot use Supreme Lord of the Bonereaper Legions.','A qualifying loss threshold grants extra weapon Attacks but disables the associated support ability.',{...battle,window:'start'}),
 a('Aviarch Spymaster','hero','On 3+, a visible enemy within 18 inches cannot use commands this turn.','On 3+, an eligible visible enemy loses command access.')
 ],
 'Arkhan the Black, Mortarch of Sacrament':[
 damaged('At 10 or more allocated damage points, Razarak’s Ebon Claws has 3 Attacks.'),
 a('The Staff of Spirits','reference','Gain +1 casting and heal 1 after each successfully cast spell resolves.','Gain +1 casting and healing from successful spells.'),
 a('The Doom of Traitors','combat','After charging this turn, choose an enemy in combat and roll D3, adding 1 against a Wizard or Priest. On 2+, add that result to Razarak’s Ebon Claws Attacks this phase; while still engaged with that enemy, all attacks with it must target that enemy.','An adjusted D3 roll can add relevant weapon Attacks with a required target.',army),
 a('Mortarch of Sacrament','any','When an enemy within 18 inches declares a spell, beat its casting roll on 2D6 to unbind it and prevent enemy use of that spell until your next turn starts.','Beat the casting roll on 2D6 to unbind a spell and temporarily deny further enemy use.',{phases,frequency:'Once per turn, unit',...reaction('An opponent declares a spell for a unit within 18 inches.')}),
 a('Curse of Years','hero','Cast 7 at a visible enemy within 12 inches. Start with ten dice at 6+, then re-roll only successes at 5+, 4+, 3+ and finally 2+. Each success adds one withering point. Reaching eight points after a roll destroys the target; otherwise deal mortal damage equal to points after the last roll. Clear the points.','Successive shrinking dice pools accumulate points that cause mortal damage or automatic destruction at eight.',{...you,type:'Spell'})
 ],
 'Arch-Kavalos Zandtos':[
 a('Unstoppable Charge','combat','If this unit charged this turn, all enemies in combat with it gain Strike-last this turn.','A qualifying charge gives engaged enemies Strike-last.',battle),
 a('Still Their Breath!','combat','Friendly non-Hero Ossiarch Cavalry wholly within 12 inches gain melee Charge (+1 Damage) this turn. Spend 1 discipline point, waived if this unit is in combat.','An eligible nearby Cavalry ally gains Charge (+1 Damage) for a discipline point, waived while the user is engaged.')
 ],
 'Vokmortian, Master of the Bone-tithe':[
 a('Voice of Nagash','hero','Spend 1 CP on a visible enemy within 12 inches. It cannot be targeted or affected by non-Core abilities of other enemy units this turn.','Spend 1 CP to deny an eligible enemy benefits from other enemy non-Core abilities.',{...enemy,type:'Army command',cost:1}),
 a('Mortal Contract','hero','Cast 6 at a visible enemy within 18 inches. Until your next turn, react to each Core ability it is picked to use: on D3 2+, deal that much mortal damage; if destroyed, do not resolve its Core ability.','An affected enemy risks D3 mortal damage for each Core ability, with destruction preventing resolution.',{...you,type:'Spell'})
 ],
 'Liege-Kavalos':[
 a('Master of Cavalry','combat','When this unit declares Fight, friendly Kavalos Deathriders in combat range that have not fought this turn may fight immediately afterwards, gaining +1 combat hit rolls this turn.','An eligible nearby Cavalry ally may fight in succession with +1 combat hit rolls.',reaction('You declare Fight for this unit.')),
 a('Deathrider Commander','reference','This unit and visible friendly Kavalos Deathriders wholly within 12 inches move 12 inches instead of 10 with Deathrider Wedge.','The specified cavalry ability’s movement increases from 10 to 12 inches for eligible units.')
 ],
 'Liege-Kavalos on War Chariot':[
 a('Grind Them to Dust','movement','If this unit is engaged, choose it and up to two visible friendly Kavalos War Chariots wholly within 12 inches and engaged. Each piles in and rolls D3 against an engaged enemy, causing that much mortal damage on 2+.','Eligible engaged chariots pile in and can cause D3 mortal damage on 2+.',army),
 a('Masterful Charioteer','combat','If this unit is engaged and charged this turn, it and up to two visible friendly Kavalos War Chariots wholly within 12 inches that also charged and are engaged gain Ward (5+) this turn.','Eligible nearby engaged charging chariots gain Ward (5+).',army)
 ],
 'Liege-Mortek':[a('Clinical Efficiency','combat','When this unit declares Fight, choose visible friendly Mortek Guard, Triaxes or Crawler wholly within 12 inches that have not used Attack this phase. Immediately afterwards they may Shoot or Fight, gaining +1 to hit and Shoot in Combat this turn. If shooting while unengaged, all targets must be in combat with this unit.','An eligible nearby ally may attack in succession with better hit rolls and shooting permissions, subject to targeting restrictions.',{...army,...reaction('You declare Fight for this unit.')})],
 'Mortisan Boneshaper':[
 a('Boneshaper','hero','Spend 1 CP while unengaged to replace destroyed friendly Mortek Guard or Triaxes at half strength, rounded up, wholly within 12 inches and outside combat.','Spend 1 CP to restore an eligible destroyed unit at half strength nearby and outside combat.',{...you,type:'Army command',cost:1}),
 a('Legion Quartermaster','reference','Friendly non-Hero Ossiarch wholly within 12 inches make three extra rally rolls with Rally.','Eligible nearby allies make three extra rally rolls.')
 ],
 'Mortisan Ossifector':[a('Refined Creations','hero','On 3+, visible friendly Mortek Crawler, Gothizzar Harvester, Morghast Archai or Harbingers wholly within 12 inches gain +1 weapon Rend until your next turn.','On 3+, an eligible nearby ally gains +1 weapon Rend.',{...army,...you})],
 'Mortisan Soulmason':[a('Soul-guide','hero','Cast 7: visible friendly Ossiarch wholly within 12 inches gain Strike-first this turn.','An eligible nearby visible ally gains Strike-first.',{...you,type:'Spell'})],
 'Mortisan Soulreaper':[
 a('Soulreaper','reference','Enemies in combat with this unit suffer -1 to combat wound rolls.','Engaged enemies suffer -1 to combat wound rolls.'),
 a('Necrotic Blast','combat','Roll D3 for each engaged enemy; on 2+, cause that much mortal damage. Gain discipline points equal to total damage points allocated by this ability this turn.','Engaged enemies can take D3 mortal damage on 2+, generating discipline points from allocated damage.',army)
 ],
 'The Grand Necromystic':[
 a('Battlefield Enhancements','end','If this unit’s combat attacks destroyed a Hero or Monster this turn, one of its melee weapons gains D3 Attacks for the battle.','A qualifying Hero or Monster kill grants a lasting D3 melee weapon Attacks.',{...armyBattle,...end}),
 a('Crushing Bonebulk','combat','Against an engaged non-Monster, roll 2D6 and have the opponent roll D6. Deal mortal damage equal to the difference. This unit gains Strike-last this turn.','Opposed dice cause difference-based mortal damage to an eligible engaged enemy, with Strike-last for this unit.',army)
 ],
 'Mortek Guard':[a('Shields of the Legion','any','React to an enemy Attack targeting visible Ossiarch within this unit’s combat range. Weapons in that Attack lose 1 Rend against friendly Ossiarch within this unit’s combat range.','Reduce incoming weapon Rend against eligible nearby allies for the declared Attack.',{phases:['shooting','combat'],frequency:'Once per phase, army',...reaction('An opponent declares an Attack targeting visible Ossiarch within this unit’s combat range.')})],
 'Mortek Triaxes':[
 a('Balefire Braziers','reference','When first set up, place two Balefire Brazier tokens per ten models beside this unit.','Initial setup grants two required tokens per ten models.'),
 a('Cursed Flames','shooting','After declaring and resolving Shoot entirely against one enemy, if a Brazier token remains beside this unit, place one beside that enemy.','Concentrated shooting transfers one available token to its enemy target.',{...army,...reaction('You declare Shoot for this unit.')}),
 a('Atavistic Nightmares','reference','An enemy beside a Brazier makes enemies in its combat range lose 3 control score. An attempted heal or model return to the marked enemy has no effect and instead returns its Braziers to this unit.','The required enemy-side tokens reduce nearby enemy control and cancel one attempted restoration, with tokens returning to their unit.')
 ],
 'Mortis Reapers':[
 a('Necrocaches','end','Roll D3 per engaged enemy: on 2+, cause that much mortal damage. Then this unit may move 6 inches through enemy combat ranges, finishing outside combat.','Damage engaged enemies on D3 2+ and optionally move 6 inches out of combat.',{...army,...end}),
 a('No Escaping the Tithe','movement','If no enemy is within 6 inches, choose terrain within 3 inches and reposition wholly within 3 inches of it and more than 9 inches from enemies.','An eligible unit repositions beside nearby terrain and away from enemies.',army)
 ],
 'Kavalos Deathriders':[a('Deathrider Wedge','combat','If this unit charged this turn, cause D3 mortal damage to an engaged enemy, plus another D3 if choosing a friendly Liege-Kavalos in combat range. Then this unit and that Hero may move 10 inches through enemy combat ranges, finishing outside combat.','Cause mortal damage to an engaged enemy and move out of combat, with an extra damage benefit for the required nearby Hero.')],
 'Kavalos War Chariot':[
 a('Scything Assault','combat','If this unit charged this turn, cause D3 mortal damage to an engaged enemy, then optionally reposition this unit within 1 inch of that target.','An eligible charging unit damages an engaged enemy and may reposition beside it.'),
 a('Pinning Attacks','shooting','A visible enemy within 18 inches takes 1 mortal damage and cannot pile in this turn, automatically while wholly within 12 inches of friendly Liege-Kavalos on War Chariot or otherwise on 3+.','An eligible enemy takes mortal damage and cannot pile in, automatically with the required nearby support or otherwise on 3+.',{...army,...you})
 ],
 'Immortis Guard':[a('Immortal Bulwark','combat','An engaged enemy that charged this turn has no weapon abilities on its combat attacks except Companion for the rest of the turn.','Negate most combat weapon abilities of an eligible charging enemy.',army)],
 'Necropolis Stalkers':[a('Fourfold Slayers','combat','Roll per model in an engaged enemy; each 6 causes 1 mortal damage, improved to 5+ if this unit has at least three models.','An engaged enemy risks mortal damage per model, with a better threshold if this unit has enough models.',army)],
 'Morghast Archai':[
 a('Ebon-wrought Armour','reference','This unit has Ward (3+) against damage from spells, prayers and abilities of Manifestations.','Gain Ward (3+) against the specified magical damage sources.'),
 a('Discharge Armour','hero','On 3+, a visible friendly Ossiarch Wizard wholly within 12 inches gains +1 casting this turn.','On 3+, an eligible nearby Wizard gains +1 casting.',army)
 ],
 'Morghast Harbingers':[a('Harbingers of Death','reference','Roll one extra charge die, to a maximum of three dice.','Gain an extra charge die, to a maximum of three.')],
 'Teratic Cohort':[
 a('Beast','reference','This unit’s maximum control score is 1.','This unit has a maximum control score of 1.'),
 a('Hunters Unleashed','deployment','This unit may immediately Normal Move as in your movement phase.','This unit may make an immediate Normal Move.'),
 a('Bone-deep Savagery','hero','Move 3 inches. Enter combat if possible; if already in combat at the start, finish in combat.','Move 3 inches with required engagement where possible and restrictions on leaving combat.',army)
 ],
 'Gothizzar Harvester':[
 a('Bone Cage','reference','This unit tracks full or empty state and starts the battle full.','This unit begins full and tracks a full-or-empty state.'),
 a('Bone Harvest','end','Roll per enemy unit destroyed this battle, adding 1 if this unit fought this turn. If any result is 4+, this unit becomes full.','Qualifying destroyed enemies supply dice that can refill this unit on an adjusted 4+.',{...army,...end}),
 a('Repair Construct','hero','While full, restore one model to visible friendly Ossiarch wholly within 12 inches, or three if the target has Health 1. Then become empty.','Spend the full state to restore one eligible allied model, or three Health-1 models.',{...army,...you})
 ],
 'Mortek Crawler':[
 a('Deathly Barrage','shooting','After Shoot entirely at one enemy, on 4+ it gains Strike-last this turn. Add 1 while wholly within 12 inches of friendly Mortisan Ossifector, and 1 if another friendly Mortek Crawler shot entirely at that enemy this turn.','Concentrated shooting can give an enemy Strike-last on an adjusted 4+, with support and focus-fire bonuses.',{...army,...reaction('You declare Shoot for this unit.')}),
 a('Cursed Stele','shooting','Ranged weapons gain Anti-Faction Terrain (+1 Rend) and +1 Damage against faction terrain this turn.','Improve ranged Rend and Damage against faction terrain.',{...army,...you})
 ],
 'Bone-tithe Nexus':[a('Deathly Aura','reference','Enemies cannot be set up within this terrain’s exclusion radius: 9, 12, 15, 18 or 21 inches in battle rounds one through five respectively.','Prevent enemy setup within a radius that increases by battle round.')] ,
 'Ushoran, Mortarch of Delusion':[
 damaged('At 10 or more allocated damage points, Monstrous Talons has 4 Attacks.'),
 a('The One True King','reference','Only while believed: friendly Flesh-eaters gain +1 run and charge rolls; enemies suffer -1 run and charge rolls; friendly Serfs wholly within friendly territory that did not charge gain melee Anti-charge (+1 Rend).','The active Delusion improves allied movement rolls, worsens enemy movement rolls and grants conditional allied anti-charge Rend.'),
 a('Epicentre of Delusion','reference','You may add 1 to or subtract 1 from each delusion roll.','Modify each delusion roll by +1 or -1 if desired.'),
 a('Glimpse of Delusion','hero','Cast 7: choose a visible enemy model within 18 inches, then an enemy unit visible to it and in its combat range. Its own unit is eligible only with at least two models. Immediately resolve attacks with one chosen melee weapon of that model against the victim.','Force a selected enemy model to attack an eligible enemy victim with one melee weapon.',{...you,type:'Spell'}),
 a('Shroudcage Fragment','combat','For up to three engaged enemies, roll above their Control to give them Strike-last this turn.','Up to three engaged enemies gain Strike-last if rolls beat their Control.',army)
 ],
 'Abhorrant Archregent':[
 a('Musicians, Play!','reference','Only while believed: shooting attacks against friendly Flesh-eaters wholly within 12 inches of a friendly Flesh-eater Hero suffer -1 to hit.','The active Delusion protects eligible nearby allies from shooting hit rolls.'),
 a('Countless Servants','hero','Friendly Serfs or Knights wholly within 12 inches regain up to three slain Serfs or one slain Knight.','Restore up to three models to eligible Serfs or one to eligible Knights.',{...army,...you})
 ],
 'Abhorrant Ghoul King':[
 a('Code of Honour','reference','Only while believed: friendly non-Unique Flesh-eater Heroes gain +1 melee Damage against enemy Heroes.','The active Delusion improves eligible allied Heroes’ melee Damage against Heroes.'),
 a('Vassals, to Arms!','combat','When this unit declares Fight, friendly Serfs in combat range that have not fought this turn may fight immediately afterwards with +1 to wound this turn.','An eligible nearby Serfs ally may fight in succession with +1 to wound.',{...army,...reaction('You declare Fight for this unit.')})
 ],
 'Abhorrant Gorewarden':[
 a('Lord of the Marches','deployment','Deploy this unit and up to two undeployed friendly Flesh-eaters in its regiment in reserve patrolling the borders.','Deploy this unit and eligible regiment allies in the named reserve location.'),
 a('Trespassers!','movement','From patrolling the borders, set up this unit more than 6 inches from a chosen enemy and more than 9 inches from all others. Set accompanying reserve units wholly within 12 inches of it and more than 9 inches from all enemies.','Bring this unit and eligible reserve allies onto the battlefield, with shorter separation from one chosen enemy for this unit only.',you),
 a('Defenders of the Kingdom','reference','While believed and this unit is on the battlefield, friendly Flesh-eaters wholly within 12 inches of a friendly Flesh-eater Hero gain +1 charge, or +2 if set up this turn. This Delusion may be chosen while this unit patrols the borders.','The active Delusion improves charges near eligible Heroes, further improving arrivals, and can be selected from the named reserve.')
 ],
 'Abhorrant Cardinal':[
 a('Insular Contemplations','reference','While more than 6 inches from every enemy, gain +1 to chanting rolls.','Being sufficiently far from enemies grants +1 chanting.'),
 a('Banishing Liturgy','reference','Only while believed: friendly Flesh-eaters gain +2 banishment and Ward (4+) against damage from spells, prayers and Manifestation abilities.','The active Delusion improves allied banishment and wards against specified magical damage.')
 ],
 'Abhorrant Ghoul King on Royal Terrorgheist':[
 necro('Terrorgheist’s Skeletal Talons',4),
 a('Ferocious Hunger','combat','On 3+, this unit’s Companion melee attacks gain +1 to hit this turn.','On 3+, improve this unit’s Companion melee hit rolls.',army),
 a('A Majestic Menagerie','reference','Only while believed: friendly Flesh-eaters wholly within 12 inches of friendly Flesh-eater Heroes gain +1 Companion melee Attack.','The active Delusion grants eligible nearby allies extra Companion melee Attacks.'),wicked()
 ],
 'Abhorrant Ghoul King on Royal Zombie Dragon':[
 necro('Draconic Claws',5),
 a('For the Kingdom!','reference','Only while believed: friendly Knights and Flesh-eater Monsters wholly within 12 inches of friendly Flesh-eater Heroes gain +1 charge, improved to +2 while wholly within 12 inches of friendly Abhorrant Ghoul Kings on Royal Zombie Dragons.','The active Delusion grants eligible nearby allies charge bonuses, improved by the required mounted Hero.'),
 a('Monstrous Hunger','reference','Friendly non-Hero Flesh-eater Monsters wholly within 12 inches may run and still charge.','Eligible nearby non-Hero Monsters may both run and charge.'),
 a('Draconic Terror','combat','Roll above an engaged enemy’s Control to prevent its commands this turn.','Beat an engaged enemy’s Control to deny commands.',army)
 ],
 'Grand Justice Gormayne':[
 a('Arrest Those Miscreants!','charge','On 3+, a visible enemy within 18 inches gains Strike-last until your next turn while in combat with both friendly Flesh-eater Heroes and friendly Serfs or Knights.','On 3+, an eligible enemy gains conditional Strike-last while engaged with both required allied categories.',you),
 a('Accusations of Regicide','reference','Only while believed: friendly Serfs and Knights gain +1 melee Damage while wholly within 12 inches of friendly Flesh-eater Heroes allocated damage this turn.','The active Delusion improves eligible allies’ melee Damage near recently damaged Heroes.')
 ],
 'Varghulf Courtier':[beast(),a('Victory Feast','end','If this unit slew any model this turn, heal D6. If engaged, optionally move 10 inches through enemy combat ranges, ending engaged with the same units as at the start. If unengaged, optionally move 10 inches ending outside combat.','A qualifying kill grants healing and optional movement with engagement restrictions.',end)],
 'High Falconer Felgryn':[
 a('Be Mine Eyes','hero','If Grype is not beside an enemy, place its token beside an enemy within 18 inches and not in combat. Remove the token if that enemy is destroyed while marked.','Place an available token beside an eligible unengaged enemy.',you),
 a('Winged Reconnoitrer','reference','An enemy beside Grype cannot ward damage from this unit’s or friendly Serfs’ combat attacks.','The required enemy-side token denies wards against combat damage from this unit and eligible allies.'),
 a('Sir Felgryn Is Abroad!','reference','Only while believed: enemies in combat with friendly Serfs or friendly non-Hero Flesh-eater Monsters or Beasts lose 10 control score.','The active Delusion greatly reduces control of enemies engaged with the required allied units.')
 ],
 'Marrowscroll Herald':[
 a('The King’s Entreaty','charge','On 3+, a visible enemy within 6 inches must accept lasting Infected status or reject and gain Strike-last this turn.','On 3+, an eligible enemy chooses persistent infection or Strike-last.',{...army,...enemy}),
 a('Infected','any','Even if this unit is destroyed, react once per declared command, spell or prayer of an Infected enemy. On 5+, commands have no effect but still count and retain spent CP; spells or prayers fail. May repeat in a phase for different declarations.','On 5+, an eligible infected enemy’s command or magical ability fails, with command use and spent CP still counting.',{phases,...reaction('An opponent declares a command, spell or prayer for an Infected unit.')})
 ],
 'Royal Decapitator':[
 a('Executioner’s Entourage','combat','When this unit declares Fight, friendly Serfs in combat range that have not fought this turn may fight immediately afterwards and gain melee Crit (2 Hits) this turn.','An eligible nearby Serfs ally may fight in succession with melee Crit (2 Hits).',reaction('You declare Fight for this unit.')),
 a('Off With Their Head!','combat','After this unit’s declared Fight resolves, roll 2D6 against an engaged enemy Infantry Hero; a result above its Health destroys it.','A 2D6 result above an eligible engaged Infantry Hero’s Health destroys it.',reaction('You declare Fight for this unit.'))
 ],
 'Crypt Haunter Courtier':[
 a('Blessed Blood','hero','Heal D3 damage allocated to this unit.','This unit heals D3 damage.',you),
 a('Knightly Exemplar','combat','When this unit declares Fight, friendly Crypt Horrors in combat range that have not fought this turn may fight immediately afterwards with +1 to hit this turn.','An eligible nearby ally may fight in succession with +1 to hit.',reaction('You declare Fight for this unit.'))
 ],
 'Crypt Infernal Courtier':[
 a('On Winged Steeds','movement','Friendly Crypt Flayers wholly within 9 inches that used To Our Liege! this turn may immediately move D3 inches, ending outside combat.','An eligible nearby ally may move D3 inches and end outside combat.',{...army,...you}),
 a('Mind-shattering Cacophony','shooting','Choose an enemy damaged by this unit’s Piercing Death Screech this turn. Friendly Crypt Flayers gain +1 ranged Damage against that target this turn.','Eligible allies gain extra ranged Damage against a selected shooting victim.',{...army,...you})
 ],
 'Crypt Ghast Courtier':[a('Marshal of the Peasantry','combat','When this unit declares Fight, friendly Crypt Ghouls in combat range that have not fought this turn may fight immediately afterwards with +1 to hit this turn.','An eligible nearby ally may fight in succession with +1 to hit.',reaction('You declare Fight for this unit.'))],
 'Crypt Ghouls':[a('Royal Approval','reference','Melee weapons gain +1 Rend while wholly within 12 inches of friendly Nobles or Abhorrants.','Eligible nearby Hero support grants +1 melee Rend.')],
 'Cryptguard':[
 a('Royal Bodyguard','reference','Friendly non-Monster Flesh-eater Heroes wholly within this unit’s combat range and this unit gain Ward (5+).','This unit and eligible nearby non-Monster Heroes gain Ward (5+).'),
 a('Elite Guardians','combat','If engaged with an enemy that charged this turn, on 3+ gain Strike-first this turn but lose permission to make ward rolls.','On 3+, gain Strike-first against a qualifying charging enemy at the cost of ward rolls.',army)
 ],
 'Crypt Horrors':[a('Holy Blades of Bone','combat','Against an engaged enemy, roll two dice per model in this unit, adding 2 per die against Cavalry. Each 5+ causes 1 mortal damage.','An engaged enemy risks mortal damage on two dice per model, improved against Cavalry.',army)],
 'Crypt Flayers':[a('To Our Liege!','movement','If unengaged, reposition wholly within 12 inches of a friendly Flesh-eater Hero and more than 9 inches from enemies.','An eligible unengaged unit repositions near a friendly Hero and away from enemies.',{...army,...you})],
 'Morbheg Knights':[a('Predator Knights','end','An engaged enemy takes D3 mortal damage, then this unit may Retreat without retreat mortal damage.','Damage an engaged enemy and optionally Retreat without retreat mortal damage.',{...army,...enemy,...end})],
 'Royal Beastflayers':[a('Hunter’s Instincts','reference','Engaged enemy Monsters cannot Rampage. Engaged enemy Monsters and Beasts lose 1 melee weapon Damage.','Disable engaged Monsters’ Rampages and reduce engaged Monsters’ and Beasts’ melee Damage.')],
 'Royal Terrorgheist':[
 necro('Skeletal Talons',4),wicked(),
 a('Shriek of Terror','combat','Roll per model in engaged enemy Infantry; each 6 causes 1 mortal damage. Allocating at least three damage points gives the target’s attacks -1 to hit this turn.','An engaged Infantry enemy risks model-count mortal damage and a hit penalty if enough damage is allocated.',army)
 ],
 'Royal Zombie Dragon':[
 necro('Draconic Claws',5),
 a('On Rotten Wings','movement','Reposition this unit more than 9 inches from all enemies.','Reposition this unit away from enemies.',{...army,...you}),
 a('Soaring Terror','combat','If this unit charged this turn, on 3+ move 2D6 inches through enemy combat ranges, ending in combat. One enemy crossed takes D3 mortal damage.','On 3+, an eligible unit moves 2D6 inches into combat and damages a crossed enemy.',army)
 ],
 'Charnel Throne':[
 a('Reigning Champion','hero','If no Steward is present, place an unengaged friendly Flesh-eater Infantry Hero within 3 inches on this terrain as its Steward.','An eligible nearby Infantry Hero becomes this terrain’s Steward.',you),
 a('Duty Calls','movement','If not placed here this turn, set the Steward wholly within 6 inches and outside combat. It is no longer Steward.','An eligible Steward leaves the terrain, setting up nearby outside combat.',you),
 a('Ruler of All They Survey','movement','With a Steward, visible friendly non-Hero Flesh-eaters outside combat may move D3 inches, or D6 if set up this turn. They cannot enter combat during the move.','An eligible unengaged ally moves D3 inches, improved to D6 for an arrival, while staying outside combat.',you),
 a('Steward of the Realm','reference','The Steward cannot Move. Measure range and visibility to the terrain instead; attacks targeting the Steward target the terrain. If destroyed, before removal deal D3 mortal damage to the Steward and set it within 3 inches outside combat. It ceases to be Steward; if setup is impossible, it is slain.','The required Hero redirects targeting and measurements to the terrain and must leave with damage if it is destroyed.')
 ]
 ,
 'Skarbrand':[
 a('Skarbrand’s Rage','reference','Blood-drenched applies to this unit while it has at least 10 damage points or did not Fight last turn.','The specified battle-trait effects apply under the damage or inactivity condition.'),
 a('Inescapable Wrath','reference','Roll one extra charge die, to a maximum of three.','Gain an extra charge die, to a maximum of three.'),
 a('Roar of Total Rage','combat','Against an engaged enemy, roll either three dice or dice equal to this unit’s allocated damage; each 4+ causes 1 mortal damage.','An engaged enemy risks mortal damage on a fixed or damage-based dice pool.',army)
 ],
 'Korghos Khul':[
 a('Master of the Goretide','movement','Spend 3 blood tithe points to replace destroyed friendly Bloodbound that started with at least three models at half strength, rounded up. Set up wholly within 6 inches of an edge and more than 9 inches from enemies.','Spend three blood tithe points to restore an eligible destroyed ally at half strength near an edge.',{...army,...you}),
 a('Reality-splitting Axe','end','On 5+, slay one model in an enemy damaged by this unit’s combat attacks this turn.','On 5+, an eligible combat victim loses one model.',end),
 a('Retinue of Blood','charge','Each friendly Bloodbound Hero within combat range gains melee Charge (+1 Damage) this turn.','Eligible nearby allied Heroes gain melee Charge (+1 Damage).',battle)
 ],
 'Khul Ascended':[
 a('Ascended Warlord','combat','On 3+, Axe of Khorne gains one Attack per other friendly Khorne unit within this unit’s combat range and in combat.','On 3+, eligible nearby engaged allies generate extra Attacks for the relevant axe.',army),
 a('Reality Splitting Axe','end','On 5+, slay one model in an enemy damaged by this unit’s combat attacks this turn.','On 5+, an eligible combat victim loses one model.',end),
 a('Loathe the Arcane','any','When an opponent declares a spell, if this unit is unengaged it may move 3 inches, ending closer to the caster and never entering combat during the move.','An eligible unengaged unit may move closer to an enemy caster while staying outside combat.',{phases,...reaction('An opponent declares a spell.')})
 ],
 'Skarr Bloodwrath':[
 a('The Slaughterborn','movement','Only while destroyed: on 2D6 8+, set up a replacement more than 9 inches from enemies.','An eligible destroyed unit returns as a replacement on 8+, away from enemies.'),
 a('Murderous Paragon','reference','While this unit is in combat, friendly Wrathmongers wholly within 12 inches gain +1 melee Attack.','Being engaged grants eligible nearby allies extra melee Attacks.')
 ],
 'Scyla Anfingrimm':[
 a('Brass Collar of Khorne','reference','This unit can Unbind as Wizard (1).','This unit can Unbind as Wizard (1).'),
 a('Bestial Leap','charge','After charging this phase, on 3+ move 2D6 inches as if with Fly, ending in combat.','On 3+, an eligible unit makes a 2D6-inch flying move ending in combat.')
 ],
 'Valkia The Bloody':[
 a('Borne on Wings of Blood','deployment','Deploy this undeployed unit in reserve soaring above the battlefield.','Deploy this unit in the named airborne reserve.'),
 a('The Red Angel of Slaughter','movement','From soaring above the battlefield, set up more than 9 inches from enemies. Then a visible enemy within 10 inches takes mortal damage equal to a die result of 2+.','Arrive from airborne reserve away from enemies and potentially cause die-result mortal damage to a nearby visible enemy.',you),
 a('The Gaze of Khorne','reference','Friendly Bloodbound wholly within 12 inches make three extra rally rolls, but friendly Bloodbound within 12 inches cannot Retreat.','Improve nearby eligible allies’ rally rolls with a restriction on retreating.')
 ],
 'Mighty Lord of Khorne':[
 a('Lord of the Bloodbound','reference','Friendly Bloodbound Infantry wholly within 12 inches gain +1 to wound.','Eligible nearby Infantry allies gain +1 to wound.'),
 a('’Bring Me Their Skull!’','combat','Another friendly Bloodbound Infantry Hero wholly within 12 inches gains Strike-first this turn.','Another eligible nearby Infantry Hero gains Strike-first.',{...army,...you})
 ],
 'Lord of Khorne on Juggernaut':[
 a('Lord of the Brass Stampede','reference','If this unit charged this turn, friendly Khorne Cavalry wholly within 12 inches gain +1 charge this turn.','A qualifying charge grants eligible nearby Cavalry allies better charge rolls.'),slaughterCharge()
 ],
 'Slaughterpriest':[
 a('Blood Sacrifice','hero','Choose any friendly or enemy unit in combat range. On D3 2+, cause that much mortal damage and gain one ritual point.','An eligible nearby unit takes D3 mortal damage on 2+, generating a ritual point.',{frequency:'Once per turn, unit'}),
 a('Scorn of Sorcery','reference','This unit can Unbind as Wizard (1).','This unit can Unbind as Wizard (1).')
 ],
 'Bloodsecrator':[rallyIcon(),a('Rage of Khorne','combat','Friendly Bloodbound gain +1 melee Attack this turn.','Eligible allies gain +1 melee Attack.',armyBattle)],
 'Bloodstoker':[a('Whipped to Fury','movement','Friendly non-Hero Bloodbound within combat range may run and still charge this turn.','An eligible nearby ally may both run and charge.',{...army,...you})],
 'Realmgore Ritualist':[a('Desecrating Blood Runes','movement','Choose an objective or terrain within combat range. For the battle, friendly Bloodbound wholly within 12 inches of it gain +1 combat wound rolls.','A chosen nearby objective or terrain grants eligible nearby allies lasting better combat wound rolls.',{...armyBattle,...you})],
 'Skullgrinder':[
 a('Tempered by Fury','deployment','One melee weapon of another friendly Bloodbound Hero within 8 inches gains +1 Rend for the battle.','An eligible nearby Hero’s chosen melee weapon gains lasting +1 Rend.',armyBattle),
 a('Bone-crushing Strikes','combat','Roll no greater than an engaged enemy’s Control to give it Strike-last this turn.','An eligible engaged enemy gains Strike-last if the die result does not exceed its Control.',army)
 ],
 'Deathbringer':[
 a('Trophies of Glorious Deaths','any','When an enemy within 8 inches declares a command, on 5+ it has no effect but still counts as used and its CP remain spent. Only one attempt per command.','On 5+, cancel an eligible enemy command while its use and spent CP still count.',{phases,...reaction('An opponent declares a command for a unit within 8 inches.')}),
 a('Killer of Kings','end','Roll 2D6 per engaged enemy unit or Manifestation. Beating its Health slays one model, or automatically destroys a Manifestation.','Beating each engaged enemy’s Health on 2D6 slays a model or destroys a Manifestation.',{...army,...end})
 ],
 'Blood Warriors':[a('No Respite','reference','While contesting an objective you do not control, this unit has Ward (5+).','Contesting an objective you do not control grants Ward (5+).')],
 'Bloodreavers':[a('Blood for the Blood God!','reference','If this unit charged this turn, its melee weapons gain +1 Rend.','The charge condition grants +1 melee Rend.')],
 'Mighty Skullcrushers':[slaughterCharge()],
 'Skullreapers':[a('Trial of Skulls','reference','While in combat, add 8 to this unit’s control score.','Being engaged grants +8 control score.')],
 'Wrathmongers':[
 a('Crimson Haze','reference','While this unit is engaged, friendly Bloodbound wholly within 12 inches, excluding Wrathmongers, gain +1 melee Attack.','Being engaged grants eligible nearby allies extra melee Attacks, excluding units of this type.'),
 a('Bloodfury','end','Choose a visible enemy model within 3 inches and roll off. If you win, choose its melee weapon; the opponent chooses one of their visible units within 3 inches of that model, including its own unit even if single-model, to suffer its resolved attacks.','Winning a roll-off forces a selected enemy model to attack an eligible enemy-chosen allied victim.',{...army,...end})
 ],
 'Claws of Karanak':[
 a('The Scent of Blood','deployment','This unit may immediately Normal Move as in your movement phase.','This unit may make an immediate Normal Move.'),
 a('Pack Hunters','reference','While wholly within 12 inches of friendly Flesh Hounds or Karanak, this unit’s combat attacks score critical hits on unmodified 5+.','Eligible nearby support improves this unit’s combat critical-hit threshold to 5+.')
 ],
 'Khorgorath':[
 a('Horrific Predators','combat','On 3+, an engaged enemy cannot use commands this turn.','On 3+, an engaged enemy loses command access.',army),
 a('Feast Upon Their Bones','end','Engaged enemy non-Monsters lose 3 control score for this end-of-turn window.','Engaged eligible enemies lose 3 control score.',end)
 ],
 'Karanak':[
 a('First of the Pack','reference','While wholly within 12 inches of friendly Flesh Hounds, this unit gains +2 charge. Friendly Flesh Hounds wholly within 12 inches of it ignore Beast’s effect.','Eligible nearby hounds support this unit’s charges and can ignore their Beast control cap.'),
 a('Prey of the Blood God','movement','Choose an enemy Hero as quarry, including a Hero in reserve.','Mark an enemy Hero as quarry, including one in reserve.',{...you,frequency:'Once per turn, unit'}),
 a('Stalk the Prey','movement','If quarry is on the battlefield, reposition this unit and optionally one friendly Flesh Hounds unit more than 6 inches from quarry and more than 9 inches from all other enemies. Hounds must also be wholly within 12 inches of this unit.','Reposition this unit and an eligible ally near the marked Hero, keeping the specified enemy and ally spacing.',you)
 ],
 'Skulltaker':[
 a('Heroes’ Bane','combat','Choose an engaged enemy Hero. While still engaged with it this turn, gain Strike-first but direct all combat attacks at that Hero.','Gain conditional Strike-first with all combat attacks restricted to a chosen engaged Hero.'),
 a('The Eternal Duel','end','If an enemy Hero damaged by this unit’s combat attacks this turn was destroyed this turn, heal all damage allocated to this unit.','A qualifying enemy Hero’s destruction fully heals this unit.',end),
 a('Drawn by Blood','end','Choose an enemy Hero that fought this turn. Reposition in combat with it and no other enemy.','Reposition into combat with an eligible enemy Hero and no other enemies.',{...armyBattle,...enemy,...end})
 ],
 'Skullmaster, Herald of Khorne':[slaughterCharge(),a('Herald of Trampling Death','charge','This unit and friendly Bloodcrushers within its combat range gain weapon Charge (+1 Damage) this turn.','This unit and an eligible nearby ally gain Charge (+1 Damage).',battle)],
 'Bloodmaster, Herald of Khorne':[a('The Blood Must Flow','combat','When this unit declares Fight, friendly Bloodletters in combat range that have not fought this turn may fight immediately afterwards. Both units gain +1 combat hit rolls this turn.','This unit and an eligible ally improve combat hit rolls, and that ally may fight in succession.',reaction('You declare Fight for this unit.'))],
 'Herald of Khorne on Blood Throne':[
 a('Offering of Blood','hero','Allocate 3 unwardable damage to a friendly unit within 3 inches. This unit gains +1 power level this turn, maximum 2.','Damage an eligible nearby ally to improve this unit’s power level, capped at two.',{...army,...you}),
 a('Blood Marked','reference','This unit has Ward (4+) against damage from spells and Manifestation abilities.','Gain Ward (4+) against the specified magical damage sources.')
 ],
 'Flesh Hounds':[beast(),a('Hunters of Mystics','reference','Enemy Wizards within 12 inches miscast if their casting dice include at least two results of 1 or 2. Enemy Priests within 12 inches fail prayers on an unmodified chant of 2 and cannot gain ritual points for the rest of that phase.','Nearby enemy casters suffer expanded miscast or prayer-failure conditions, with ritual-point denial for the specified failed chant.')],
 'Bloodletters':[a('Ceaseless Violence','combat','While engaged, move 3 inches through enemy combat ranges, ending in combat.','An engaged unit moves 3 inches through combat ranges and must remain in combat.',army)],
 'Bloodcrushers':[a('Crushing Onslaught','reference','On an unmodified charge roll of 8+, cross enemy models this phase. Enemy Cavalry crossed this phase cannot pile in this turn.','A qualifying charge roll permits crossing enemy models and prevents crossed enemy Cavalry piling in.')],
 'Skull Cannon':[
 a('Grind Their Bones, Seize Their Skulls','reference','If this unit’s Fight slays enemy models, immediately Shoot after that Fight resolves.','A qualifying combat kill permits an immediate Shoot ability.'),
 a('Gruesome Bombardment','reference','An enemy allocated damage by this unit’s Shoot loses 3 control score this turn.','A shooting victim allocated damage loses 3 control score.')
 ],
 'Bloodthirster of Insensate Rage':[
 a('Outrageous Carnage','reference','Each critical hit by this unit causes D3 mortal damage to every enemy within 8 inches after its Fight resolves; continue the attack sequence.','Critical hits cause nearby enemy mortal damage without replacing the normal attack sequence.'),
 damaged('At 10 or more allocated damage points, Great Axe of Khorne has 3 Attacks.'),
 a('Shattering Charge','charge','If this unit charged this turn, choose a visible enemy within 1 inch. On D3 2+, cause that much mortal damage, plus 3 against Infantry.','An eligible nearby enemy takes D3 mortal damage on 2+, increased by three against Infantry.',army)
 ],
 'Bloodthirster of Unfettered Fury':[
 damaged('At 10 or more allocated damage points, Mighty Axe of Khorne has 4 Attacks.'),
 a('Beckon the Hunt','movement','Friendly non-Unique Khorne Daemons roll an extra charge die this turn, maximum three, then discard one chosen die.','An eligible ally gains an extra charge die and discards one.',{...army,...you}),
 a('Ensnaring Lash','combat','Choose an engaged enemy Monster. If still engaged with this unit when it Fights, it must pile in toward this unit and attacks from that Fight against this unit suffer -1 to hit and wound.','An eligible engaged Monster must direct its pile-in at this unit and suffers worse hit and wound rolls against it.',army)
 ],
 'Wrath of Khorne Bloodthirster':[
 damaged('At 10 or more allocated damage points, Mighty Axe of Khorne and Bloodflail has 4 Attacks.'),
 a('Wrathful Dominance','reference','This unit’s attacks gain +1 to hit against enemy Heroes.','Attacks gain +1 to hit against Heroes.'),
 a('Vengeance of Khorne','combat','Roll eight dice against an engaged enemy Hero; each 4+ causes 1 mortal damage.','An engaged Hero risks mortal damage on eight dice at 4+.',army),
 a('Commander of Tyrants','combat','Another visible friendly non-Unique Khorne Daemon gains +1 melee Attack this turn.','Another eligible visible ally gains +1 melee Attack.',army)
 ],
 'Skull Altar':[
 a('Words of Hate','reference','With an Invoker, that Priest gains +1 chanting and cannot Move. Measure range and visibility to the terrain; attacks targeting the Invoker target it instead. If destroyed, deal D3 mortal damage before removing it, then set the Invoker wholly within 3 inches outside combat. It ceases to be Invoker; if setup is impossible, it is slain.','The required Priest gains better chanting and redirects targeting to the terrain, but must leave with damage if it is destroyed.'),
 a('Ascend the Altar','hero','If no Invoker is present, place a friendly Khorne Infantry Priest within 3 inches and unengaged on this terrain as its Invoker.','An eligible nearby unengaged Infantry Priest becomes this terrain’s Invoker.',you),
 a('Hatred of Sorcery','hero','With an Invoker, select up to D3 enemy Endless Spells within 18 inches and roll 2D6 banishment for each. Resolve Banish Manifestation; if any are banished, gain one blood tithe point.','Attempt multiple nearby Endless Spell banishments, gaining one blood tithe point if any succeed.',{...you,frequency:'Once per turn, unit'}),
 a('Descend the Altar','movement','If its Invoker was not placed here this turn, set it wholly within 6 inches and outside combat. It is no longer Invoker.','An eligible Invoker leaves this terrain, setting up nearby outside combat.',you)
 ]

 };
 const api={reviewedOn:'2026-12-24 UTC',rules,units,unitFactions:{"Katakros, Mortarch of the Necropolis": "Ossiarch Bonereapers", "Arkhan the Black, Mortarch of Sacrament": "Ossiarch Bonereapers", "Arch-Kavalos Zandtos": "Ossiarch Bonereapers", "Vokmortian, Master of the Bone-tithe": "Ossiarch Bonereapers", "Liege-Kavalos": "Ossiarch Bonereapers", "Liege-Kavalos on War Chariot": "Ossiarch Bonereapers", "Liege-Mortek": "Ossiarch Bonereapers", "Mortisan Boneshaper": "Ossiarch Bonereapers", "Mortisan Ossifector": "Ossiarch Bonereapers", "Mortisan Soulmason": "Ossiarch Bonereapers", "Mortisan Soulreaper": "Ossiarch Bonereapers", "The Grand Necromystic": "Ossiarch Bonereapers", "Mortek Guard": "Ossiarch Bonereapers", "Mortek Triaxes": "Ossiarch Bonereapers", "Mortis Reapers": "Ossiarch Bonereapers", "Kavalos Deathriders": "Ossiarch Bonereapers", "Kavalos War Chariot": "Ossiarch Bonereapers", "Immortis Guard": "Ossiarch Bonereapers", "Necropolis Stalkers": "Ossiarch Bonereapers", "Morghast Archai": "Ossiarch Bonereapers", "Morghast Harbingers": "Ossiarch Bonereapers", "Teratic Cohort": "Ossiarch Bonereapers", "Gothizzar Harvester": "Ossiarch Bonereapers", "Mortek Crawler": "Ossiarch Bonereapers", "Bone-tithe Nexus": "Ossiarch Bonereapers", "Ushoran, Mortarch of Delusion": "Flesh-eater Courts", "Abhorrant Archregent": "Flesh-eater Courts", "Abhorrant Ghoul King": "Flesh-eater Courts", "Abhorrant Gorewarden": "Flesh-eater Courts", "Abhorrant Cardinal": "Flesh-eater Courts", "Abhorrant Ghoul King on Royal Terrorgheist": "Flesh-eater Courts", "Abhorrant Ghoul King on Royal Zombie Dragon": "Flesh-eater Courts", "Grand Justice Gormayne": "Flesh-eater Courts", "Varghulf Courtier": "Flesh-eater Courts", "High Falconer Felgryn": "Flesh-eater Courts", "Marrowscroll Herald": "Flesh-eater Courts", "Royal Decapitator": "Flesh-eater Courts", "Crypt Haunter Courtier": "Flesh-eater Courts", "Crypt Infernal Courtier": "Flesh-eater Courts", "Crypt Ghast Courtier": "Flesh-eater Courts", "Crypt Ghouls": "Flesh-eater Courts", "Cryptguard": "Flesh-eater Courts", "Crypt Horrors": "Flesh-eater Courts", "Crypt Flayers": "Flesh-eater Courts", "Morbheg Knights": "Flesh-eater Courts", "Royal Beastflayers": "Flesh-eater Courts", "Royal Terrorgheist": "Flesh-eater Courts", "Royal Zombie Dragon": "Flesh-eater Courts", "Charnel Throne": "Flesh-eater Courts", "Skarbrand": "Blades of Khorne", "Korghos Khul": "Blades of Khorne", "Khul Ascended": "Blades of Khorne", "Skarr Bloodwrath": "Blades of Khorne", "Scyla Anfingrimm": "Blades of Khorne", "Valkia The Bloody": "Blades of Khorne", "Mighty Lord of Khorne": "Blades of Khorne", "Lord of Khorne on Juggernaut": "Blades of Khorne", "Slaughterpriest": "Blades of Khorne", "Bloodsecrator": "Blades of Khorne", "Bloodstoker": "Blades of Khorne", "Realmgore Ritualist": "Blades of Khorne", "Skullgrinder": "Blades of Khorne", "Deathbringer": "Blades of Khorne", "Blood Warriors": "Blades of Khorne", "Bloodreavers": "Blades of Khorne", "Mighty Skullcrushers": "Blades of Khorne", "Skullreapers": "Blades of Khorne", "Wrathmongers": "Blades of Khorne", "Claws of Karanak": "Blades of Khorne", "Khorgorath": "Blades of Khorne", "Karanak": "Blades of Khorne", "Skulltaker": "Blades of Khorne", "Skullmaster, Herald of Khorne": "Blades of Khorne", "Bloodmaster, Herald of Khorne": "Blades of Khorne", "Herald of Khorne on Blood Throne": "Blades of Khorne", "Flesh Hounds": "Blades of Khorne", "Bloodletters": "Blades of Khorne", "Bloodcrushers": "Blades of Khorne", "Skull Cannon": "Blades of Khorne", "Bloodthirster of Insensate Rage": "Blades of Khorne", "Bloodthirster of Unfettered Fury": "Blades of Khorne", "Wrath of Khorne Bloodthirster": "Blades of Khorne", "Skull Altar": "Blades of Khorne"}};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.WarPlannerAosFourthExpansion=api;
})(typeof window!=='undefined'?window:globalThis);
