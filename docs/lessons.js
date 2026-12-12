/* Personal-study summaries. No original rulebook prose or upstream dataset bundled. */
(function(root){
 'use strict';
 const revision='11e-personal-2026-11-16.1';
 const sources={
  personal:{name:"Your custom rules",version:"Account private",url:"",status:"custom"},
  core:{name:'11th-edition Core Rules',version:'June 2026 · checked 13 Nov 2026',url:'https://assets.warhammer-community.com/eng_01-06_warhammer40k_new40k_core_rules-was6fbu1ix-hfewhmxyiy.pdf',status:'official-checked'},
  pack:{name:'Aeldari Faction Pack',version:'14 Oct 2026 · v1.4',url:'https://assets.warhammer-community.com/eng_14-10_wh40k_-faction_pack_aeldari-seqmcs1mu0-g8gzewikcm.pdf',status:'official-checked'},
  community:{name:'Aeldari community reference',version:'Export 12 Nov 2026 · compared with 40kdc snapshot',url:'https://wahapedia.ru/wh40k11ed/factions/aeldari/',status:'community-checked'},
  fuegan:{name:'Fuegan community reference',version:'11th edition · checked 13 Nov 2026; confirm in your app',url:'https://wahapedia.ru/wh40k11ed/factions/aeldari/Fuegan',status:'community-checked'}
 };
 sources.missions={name:'Mission deck — Secondary Missions',version:'Mission-pack-dependent reminder',url:'https://wahapedia.ru/wh40k11ed/the-rules/mission-deck-2026-27/',status:'source-reference'};
 const catalog=typeof module!=='undefined'&&module.exports?require('./aeldari-data.js'):root.WarPlannerAeldariData;
 sources.catalog={name:'40kdc Aeldari structured source',version:'Pinned '+catalog.pin.slice(0,7)+' · source reference, not official verification',url:'https://github.com/wn-mitch/40kdc-data/tree/'+catalog.pin+'/data/enrichment/aeldari',status:'source-reference'};
 const normalizedNames=new Map();
 const aliases={'battle-focus-aeldari':'battle-focus','diviner-of-futures-aeldari':'eldrad-cp','doom-aeldari':'doom','whirling-death-aeldari':'whirling','superlative-strategist-aeldari':'strategist','flickerjump-aeldari':'flickerjump','grenade-pack-flyover-aeldari':'hawks','path-of-the-warrior-aeldari':'path-warrior','hand-of-asuryan-aeldari':'asurmen-hand','bladestorm-aeldari':'bladestorm','aspect-shrine-token-aeldari':'token','inescapable-accuracy-aeldari':'reapers','assured-destruction-aeldari':'dragons','crystalline-targeting-aeldari':'walker','fire-support-aeldari':'falcon','tactical-acumen-aeldari':'asurmen-move','acrobatic-aeldari':'acrobatic','the-bloody-handed-aeldari':'avatar-aura','molten-form-aeldari':'avatar-defence','wave-serpent-shield-aeldari':'serpent-shield','storm-of-silence-aeldari':'jain-attacks','aspect-of-murder-aspect-host-aeldari':'murder','path-of-command-aeldari':'autarch-discount','khaines-vengeance-aspect-host-aeldari':'khaines','skyborne-sanctuary-aspect-host-aeldari':'skyborne','to-their-final-breath-aspect-host-aeldari':'final-breath'};
 function factionMatches(a,b){if(normalized(a||'Aeldari')===normalized(b||'Aeldari'))return true;const n=x=>{const key=normalized(x),f=catalog.factions?.find(f=>normalized(f.name)===key||(f.aliases||[]).some(a=>normalized(a)===key));return f?normalized(f.name):['asuryani','aeldari'].includes(key)?'aeldari':key;};return n(a||'Aeldari')===n(b||'Aeldari');}
 function ruleMemberships(rule){return Array.isArray(rule.memberships)?rule.memberships:[{faction:rule.faction,detachments:rule.detachment?[rule.detachment]:[]}];}
 function ruleFactions(rule){return [...new Set(ruleMemberships(rule).map(m=>m.faction))];}
 function ruleDetachments(rule,faction){return [...new Set(ruleMemberships(rule).filter(m=>m.faction==='*'||factionMatches(m.faction,faction)).flatMap(m=>m.detachments))];}
 function ruleInFaction(rule,faction){return ruleFactions(rule).some(f=>f==='*'||factionMatches(f,faction));}
 function ruleInArmy(rule,army){
  if(rule.membershipFaction&&rule.membershipFaction!=='*'&&!factionMatches(rule.membershipFaction,army.faction))return false;
  const memberships=ruleMemberships(rule).filter(m=>m.faction==='*'||factionMatches(m.faction,army.faction));
  if(!memberships.length)return false;if(memberships.some(m=>!m.detachments.length))return true;
  const selected=armyDetachments(army).map(normalized);return memberships.some(m=>m.detachments.some(d=>selected.includes(normalized(d))));
 }
 function unitInfo(entry,faction='Aeldari'){const allies=typeof module!=='undefined'&&module.exports?require('./allies.js'):root.WarPlannerAllies;if(allies)return allies.resolve(catalog,entry,faction);const key=normalized(typeof entry==='object'?entry.name:entry);return catalog.units.find(u=>normalized(u.name)===key&&factionMatches(u.faction,faction));}
 function unitInRule(unit,rule,army){const source=unitInfo(unit,army.faction),allies=typeof module!=='undefined'&&module.exports?require('./allies.js'):root.WarPlannerAllies;if(allies&&!allies.allowsRule(catalog,rule,source,army))return false;if(!source&&catalog.units.some(u=>u.allied&&factionMatches(u.faction,army.faction)&&normalized(u.name)===normalized(unit.name)))return false;return true;}
 function unitHasRule(unit,id,faction='Aeldari',army=null){if(unitInfo(unit,faction)?.abilities.some(a=>a.id===id))return true;const allies=typeof module!=='undefined'&&module.exports?require('./allies.js'):root.WarPlannerAllies;return !!(id==='deep-strike'&&army&&allies?.grantsDeepStrike(catalog,army,unit));}
 const categories={ability:'Ability',army:'Army / Detachment',core:'Core Rule','core-stratagem':'Core Stratagems',stratagem:'Stratagem',enhancement:'Enhancement'};
 function core(id,title,body,why,question,answer,section,window){return {id,title,body,why,question,answer,section,window,sourceIds:['core'],status:'official-checked',kind:'Core sequence',category:'core'};}
 const phases=[
  {name:'Command',intro:'Resolve the opening in order, then make your command decisions.',steps:[
   core('command-start','Start of Command','Resolve rules triggered at the start of the active player’s Command phase. This is a separate window from the later Command Abilities step.','Timing words matter: “at the start” happens before gaining Core CP.','Where does a start-of-phase ability belong?','In this opening window, before the Core CP step. Check whether the ability applies in your turn, the opponent’s turn, or both.','08.01','start'),
   core('command-cp','Gain Command Points','Each player gains one Core Command Point, even though only one player is taking this turn.','Separate Core CP from additional CP awarded by an army rule.','Does the opponent gain this CP too?','Yes. Both players gain the Core CP in each Command phase. This screen teaches the step; it does not keep a CP balance.','08.02','core-cp'),
   core('command-shock','Battle-shock','The active player checks units that are already battle-shocked or at or below half-strength. Roll 2D6 against an applicable Leadership value; meeting or exceeding it succeeds. A unit already battle-shocked recovers here if its roll succeeds.','Do not automatically clear Battle-shock at the start of the turn. The 11th-edition test includes units exactly at half-strength.','A five-model unit has two models left. Must you check it?','Yes: it is at or below half-strength. Attached units use the appropriate starting-strength rules; do not treat a surviving leader as a fresh unit without checking them.','01.06–01.07; 08.03','shock'),
   core('command-abilities','Command Abilities','Now resolve rules triggered in the Command phase that do not belong to a specific start, end, Core CP, or Battle-shock window.','A heading saying “Command” is not enough; the ability’s wording determines its place.','Should you resolve a start-of-phase rule here?','No. Keep specific triggers in their own windows. Optional choices need their conditions and eligible targets checked before you use them.','08.04','act'),
   core('command-end','End of Command','Resolve end-of-Command-phase rules other than mission rules first. Then consult the mission for anything achieved or triggered at this point.','Mission instructions come after the other end-of-phase rules in this sequence.','When do you consult scoring instructions?','At the mission’s specified timing. This app does not infer a mission or calculate score; consult the pack you are playing.','08.05','end')
  ]},
  {name:'Movement',intro:'Move one unit at a time, with a purpose and a clear view of what follows.',steps:[
   core('movement-start','Start of Movement','Resolve rules triggered at the start of the active player’s Movement phase before selecting units to move.','Opening triggers cannot be saved for an arbitrary point later in the phase.','What needs to happen before the first unit moves?','Check explicit start-of-phase wording. Movement-triggered abilities wait for their own selection, setup, or move-end event.','09.01','start'),
   core('movement-select','Unit Movement','Select an unselected friendly unit, including units in reserve or embarked in a transport, then choose a legal move type. Repeat until every unit has been selected—even units that remain stationary.','Movement is not just choosing the models you want to push forward.','Does an unmoving unit still need to be selected?','Yes. Remain stationary is a choice in the sequence. For other units, check normal, advance, fall-back, disembark, and ingress eligibility.','09.02–09.07','act'),
   core('movement-arrivals','Transports & Reserves','Disembark and ingress are move types in this edition, not a generic extra movement step after all other movement. Check their own eligibility and setup restrictions.','The order of a transport’s move and its passengers’ move can change their options.','Can you assume every disembarking unit may charge?','No. Rapid, tactical, and combat disembark modes have different consequences. Review section 18.04 before making the choice. Reserve arrival also needs its permitted round and placement checked.','18.03–18.04; 20.04','arrivals'),
   core('movement-end','End of Movement','After the move selections are complete, resolve rules triggered at the end of the Movement phase.','This is where a pending effect or a target choice may matter to the rest of your turn.','Did an earlier choice leave a consequence to resolve now?','Check any ability used earlier for an end-of-phase instruction. Also check for fresh choices whose trigger is specifically the end of Movement.','09.03','end')
  ]},
  {name:'Shooting',intro:'Choose your sequence deliberately. Earlier attacks may help later units.',steps:[
   core('shooting-start','Start of Shooting','Resolve rules triggered at the start of the active player’s Shooting phase.','Before-shooting and after-shooting abilities are different windows.','Must every ability usable in this phase happen now?','No. Look for its exact trigger. Some choices must be made before selecting a unit; others happen only after attacks resolve.','10.01','start'),
   core('shooting-select','Unit Shooting','Select an eligible unit that has not shot this phase. Check whether normal, assault, close-quarters, or indirect shooting is permitted. An Advance normally restricts you to eligible Assault weapons.','Do not apply an old-edition exception by memory. The shooting type determines the rules.','What should you check for a unit that Advanced?','Check assault-shooting eligibility and its Assault weapons. Also consider any special rule that changes the general restrictions. Fall-back consequences must be checked separately.','10.02; 10.04–10.07','select'),
   core('shooting-attacks','Attacks','Check range, visibility, and target restrictions for each selected weapon. Resolve attacks using the current attack sequence and the selected weapon’s characteristics.','A unit-level reminder does not establish that every model or weapon is eligible.','Does a bonus against vehicles apply to a different target?','Only if that target satisfies the rule’s keywords and other conditions. Read the attack’s target, not just its expected damage.','04; 10.02','act'),
   core('shooting-after','After Shooting','Resolve effects triggered by that unit’s completed shooting before choosing the next unit. Repeat the selection and attacks sequence for the units you choose to shoot with.','Earlier shooting can enable a later unit’s benefits; check the actual provider and target.','Could an earlier shooter help a later unit?','Possibly: check whether it hit a qualifying target and whether the later unit meets the benefit’s conditions. The army reminders below explain the roster-specific checks.','10.02; specific ability triggers','after'),
   core('shooting-end','End of Shooting','Resolve rules that explicitly trigger at the end of the Shooting phase. Review any effects that expire now before entering Charge.','“After a unit shoots” and “end of phase” do not mean the same thing.','Can you delay a just-after-shooting trigger until now?','Do not assume so. Resolve each ability in its specified window, and check the rules for simultaneous triggers where necessary.','10.03','end')
  ]},
  {name:'Charge',intro:'Check eligibility, roll, then determine which charge move is possible.',steps:[
   core('charge-start','Start of Charge','Resolve rules triggered at the start of the active player’s Charge phase.','Start with the timing window before choosing a charging unit.','Did an earlier move or ability prevent a charge?','Check the unit’s movement and every restriction still lasting this turn. An exception for one move type does not cancel unrelated charge restrictions.','11.01','start'),
   core('charge-declare','Charge Rolls','Choose a unit that can declare a charge and has not done so this phase. General restrictions include being engaged, having Advanced or Fallen Back, or lacking an enemy within 12 inches. Roll 2D6 to establish the maximum charge-move distance.','In this edition, the detailed charge-target selection belongs to making the move after the roll.','Does a high roll cancel an eligibility restriction?','No. The unit must first be eligible to declare the charge. A specific rule may create an exception, but the dice alone do not.','11.02','select'),
   core('charge-move','Charge Moves','For the charge move, select targets within both 12 inches and the rolled maximum distance. The final position must engage every charge target and no non-target enemy unit. Check model-level movement requirements and coherency.','A distance that looks sufficient may still fail because no legal final position exists.','What if a legal charge move is impossible?','The charge is resolved without that move. You may also choose not to make the move. A completed charge grants Fights First until the turn ends.','11.02–11.04','act'),
   core('charge-end','End of Charge','Resolve end-of-Charge rules. Notice which units actually completed charge moves and what effects carry into Fight.','The next phase begins with its own pile-in step, before units are selected to fight.','Does declaring a charge alone grant Fights First?','No. The charge-move rule grants it after the move. Distinguish a declaration, a roll, and a completed legal move.','11.03–11.04','end')
  ]},
  {name:'Fight',intro:'Follow the 11th-edition order: pile in, resolve fights, then consolidate.',steps:[
   core('fight-start','Start of Fight','Both armies participate in this phase. Resolve start-of-Fight rules before the separate pile-in step.','The opponent’s turn does not mean your engaged units are inactive.','Are you only watching during the opponent’s Fight phase?','No. Both players resolve eligible units, subject to the current sequence and any relevant exceptions.','12.01','start'),
   core('fight-pile','Pile In','The active player resolves the optional pile-in moves they choose with eligible units, then the other player does so. A unit may make no more than one pile-in move in this step. Check the full target and positioning requirements.','Do not insert a routine pile-in before every selected unit fights: this edition has a separate pile-in step.','Can every model in an eligible unit freely move 3 inches?','No. Models in base contact cannot move, and the move has target, closer-to, engagement, and coherency conditions. Some abilities modify the distance but not every restriction.','12.02–12.03','pile'),
   core('fight-resolve','Fight','Begin Fights First selections with the active player and alternate eligible units. When that group is exhausted, the player who moves the sequence into Remaining Combats makes the next selection. Alternate until eligible fights are resolved; return to Fights First if an eligible Fights First unit appears.','Do not replace this with a blanket “the non-active player always picks first” rule.','Who gets the next remaining-combat choice?','It depends on who transitions the sequence out of Fights First. Follow section 12.04 rather than assuming a fixed player. Select a legal normal or overrun fight type for the chosen unit.','12.04–12.06','act'),
   core('fight-consolidate','Consolidate','After the Fight step, the active player resolves their chosen eligible consolidation moves, then the opponent. Follow the required mode and keep coherency. In an Ongoing consolidation, each model that started engaged with an enemy unit must remain engaged with that enemy unit. Your opponent then selects each engaged enemy unit that has not been selected to fight this phase, one at a time; each becomes eligible and fights.','An engaging consolidation can give an enemy that has not fought a new opportunity to fight.','Is consolidation always a free move toward an objective?','No. The applicable mode has priority and restrictions. If you engage an enemy that has not fought, follow the extra fight instructions before continuing.','12.07–12.08','consolidate'),
   core('fight-end','End of Fight','Resolve the end-of-Fight window. Check remaining end-of-turn rules in their own window before passing the turn.','Some effects last a phase, others a turn or until a later Command phase.','Does every buff disappear at this point?','No. Read each effect’s duration. End of Fight and end of turn are distinct triggers; do not expire a longer effect early.','12.09; specific durations','end')
  ]}
 ];
 const abilities=[];
 function add(id,name,units,phase,turn,window,summary,conditions,question,answer,options={}){abilities.push({id,name,units,phase,turn,window,summary,conditions,question,answer,status:'community-checked',sourceIds:['community'],...options});}
 add('battle-focus','Battle Focus',[],[0],'either','round','Start each battle round with the Battle Focus allocation for the game size. Unspent tokens expire at the end of that battle round.',['Army rule must apply. Strike Force grants 4 tokens; Incursion 2; Onslaught 6.','Spending a token needs a matching Agile Manoeuvre trigger. Each unit normally performs at most one per phase; each manoeuvre is normally once per phase unless stated otherwise.'],'Do these tokens refresh at the start of both players’ turns?','No. The allocation is per battle round. This reminder appears before the first player’s Command phase, not before every Command phase.');
 add('eldrad-cp','Diviner of Futures',['Eldrad Ulthran'],[0],'you','start','Eldrad adds 1 CP at the start of your Command phase if he is on the battlefield.',['Not merely present in the roster: Eldrad must be on the battlefield.','This is additional to the Core CP both players gain in the following step.'],'Does Eldrad generate this CP in the opponent’s Command phase?','No. His rule specifies the start of your Command phase.');
 add('doom','Doom',['Eldrad Ulthran'],[1],'you','end','At the end of your Movement phase, Eldrad can select a visible enemy within 18 inches. Friendly Aeldari attacks against that target receive +1 to wound until the start of your next Command phase.',['Check Eldrad’s battlefield presence, visibility and range when selecting the target.','Only attacks against the selected enemy get this effect; apply normal modifier rules.'],'Is Doom limited to your Shooting phase?','Its stated duration extends beyond that phase. Check the target and the expiry at the start of your next Command phase.');
 add('whirling','Whirling Death',['Jain Zar'],[1],'you','act','While Jain Zar leads the unit, an Advance uses a fixed 6-inch increase instead of an Advance roll, and its Advance movement ignores vertical distance.',['Jain Zar must still be leading the unit.','This changes the Advance; it does not make the unit’s full move distance 6 inches.'],'Can you reroll the Advance roll here?','There is no Advance roll when this rule replaces it. Check other modifiers and restrictions separately.');
 add('strategist','Superlative Strategist',['Autarch'],[1],'either','act','While the Autarch leads a unit, that unit may reroll Advance rolls and rolls made while performing an Agile Manoeuvre.',['Applies only while leading.','An Advance-roll reroll cannot be used when another rule means no Advance roll is made.'],'Does this automatically reroll any movement-related die?','No. The wording identifies Advance rolls and rolls during an Agile Manoeuvre, not every movement-related roll.');
 add('flickerjump','Flickerjump',['Warp Spiders'],[1],'you','act','When selected for a Normal move in your Movement phase, the Spiders can use a 24-inch Move characteristic. They cannot declare a charge that turn, and must resolve the ability’s end-of-phase risk.',['Choose at the Normal-move selection window.','At the end of the phase roll once per model; each 1 inflicts a mortal wound on the unit.'],'Is this simply a longer move with no tradeoff?','No. Remember both the charge restriction and the pending risk roll, even if the move itself is already finished.');
 add('flickerjump-risk','Flickerjump: resolve the risk',['Warp Spiders'],[1],'you','end','If this unit used Flickerjump, now roll a D6 per model; each result of 1 causes one mortal wound to the unit.',['Only if Flickerjump was actually used this phase.','The charge restriction still lasts until the end of the turn.'],'Should a unit that chose an ordinary Normal move roll?','No. This consequence is conditional on using Flickerjump.');
 add('hawks','Grenade Pack Flyover',['Swooping Hawks'],[1],'you','act','Once per turn, after setup or after a Normal, Advance or Fall Back move, a Hawks unit can pick a visible enemy within 8 inches. Roll per Hawks model; 4+ results inflict mortal wounds, capped at 6.',['This is in your Movement phase.','After using it, that unit cannot be targeted by the Explosives Stratagem for the rest of the turn.'],'Do you count an attached character as a Swooping Hawk model?','The roll count specifies Swooping Hawks models. Check the model identities rather than assuming every model in an attached unit counts.');
 add('swift','Swift as the Wind',[],[1],'either','act','A Battle Focus option at selection for a Normal, Advance or Fall Back move increases the models’ Move characteristic by 2 inches for the phase.',['Spend a token on an eligible Battle Focus unit.','This manoeuvre may be used more than once in a phase with different units; the per-unit manoeuvre limit still applies.'],'Does a move-end trigger let you apply this retroactively?','No. This choice is at move selection.');
 add('flitting','Flitting Shadows',[],[1,3],'you','select','A Battle Focus option can prevent enemy Fire Overwatch against the selected unit for the rest of the turn.',['Trigger: selection for a Normal, Advance or Fall Back move, setup on the battlefield, or declaring a charge.','Spend a token, check the unit’s eligibility and the phase limits.'],'Can you wait for Overwatch to resolve and then cancel it?','No. Use the stated trigger window, not a later attack result.');
 add('star-engines','Star Engines',['Wave Serpent','Falcon'],[1],'you','act','When an eligible Vehicle is selected to Advance, this Battle Focus option gives its ranged weapons Assault until the turn ends.',['Requires the Vehicle keyword, Battle Focus eligibility and a token.','The trigger is Advance selection, not after shooting.'],'Does this grant Assault to passengers as well?','The effect describes the vehicle unit’s weapons. Do not extend it to a different unit without a rule doing so.',{sourceIds:['community','pack']});
 add('opportunity','Opportunity Seized',[],[1],'opponent','act','After an enemy finishes a Fall Back move, an eligible non-Titanic Battle Focus unit that began the phase engaged with it can use this manoeuvre for a D6+1-inch Normal move.',['Spend a token and check the phase’s manoeuvre limits.','The response is after the enemy move ends. The starting engagement condition still matters.'],'Can any nearby unit make this response?','No. The rule requires the responding unit to have started the phase engaged with that enemy.');
 add('fade','Fade Back',[],[2],'opponent','after','Just after an enemy shoots, a qualifying non-Titanic Battle Focus unit hit by those attacks can spend a token for a D6+1-inch Normal move.',['Requires a hit, not necessarily a lost wound.','Check all eligibility and phase-use restrictions before moving.'],'Can you save this response until every enemy unit has shot?','No. It is a just-after-this-unit-shoots window.');
 add('sudden','Sudden Strike',[],[3],'you','act','At the end of a qualifying charge move, this Battle Focus manoeuvre raises the unit’s pile-in and consolidation distance to 6 inches for the turn.',['A completed charge move and an available token are required.','Distance changes do not remove the movement’s other conditions.'],'Do you activate it when selecting a unit to fight?','No. Its trigger is when that unit’s charge move ends.',{sourceIds:['community','pack']});
 add('path-warrior','Path of the Warrior',[],[2,4],'either','select','When an eligible Aspect Warriors or Avatar of Khaine unit is selected to shoot or fight, choose rerolls of hit rolls of 1 or wound rolls of 1 for that unit until the phase ends.',['Requires Aspect Host and the appropriate unit keyword or Avatar identity.','Make the selection at the ability’s trigger, not after seeing attack results.'],'Does the unit receive both rerolls automatically?','No. This rule offers a choice. Your exported enhancement is Aspect of Murder, not Mantle of Wisdom, which is a separate rule.',{detachment:'Aspect Host'});
 add('asurmen-hand','Hand of Asuryan',['Asurmen'],[2],'you','select','Once in the battle, when Asurmen is selected to shoot, his Bloody Twins can gain Damage 3, Anti-Infantry 5+ and Devastating Wounds for that phase.',['The effect applies to his specified weapon, not every model in his attached unit.','Declare at selection to shoot; keep track of whether the battle-use remains.'],'Does it improve the Dire Avengers’ catapults too?','No. Its weapon scope is Asurmen’s Bloody Twins.',{sourceIds:['pack'],status:'official-checked'});
 add('bladestorm','Bladestorm',['Dire Avengers'],[2],'you','act','Ranged weapons in the unit gain Sustained Hits 1 against a target within half range.',['Check half range for the relevant weapon and target.','Any attached-model interactions and existing keywords still need the current rules applied.'],'Is half range measured once for the whole army?','No. Check the attacking weapon’s range and the target.');
 add('token','Aspect Shrine Token',['Dire Avengers','Howling Banshees','Dark Reapers','Fire Dragons','Swooping Hawks','Warp Spiders'],[2,4],'either','act','A remaining token can turn one hit or wound result for a non-Character model in that unit into an unmodified 6. Each token is available once per battle.',['The unit must actually have an unspent Aspect Shrine Token.','Character models are explicitly excluded, including attached leaders.'],'Can a token improve Asurmen’s own roll?','No. He is a Character even when attached to Dire Avengers. Token count belongs to the equipped unit, not every model.',{sourceIds:['pack'],status:'official-checked'});
 add('reapers','Inescapable Accuracy',['Dark Reapers'],[2],'you','act','For the unit’s ranged attacks, you may ignore any or all modifiers to Ballistic Skill and to the hit roll.',['This does not automatically ignore other defensive rules, saving throws or damage reductions.'],'Can you ignore a damage modifier with this ability?','No. Its scope is Ballistic Skill and hit-roll modifiers.');
 add('dragons','Assured Destruction',['Fire Dragons'],[2],'you','act','In your Shooting phase, attacks against a Monster or Vehicle unit can reroll hit, wound and damage rolls.',['The target must have one of those qualifying keywords.','Apply the rule to the specified ranged attacks, not every future attack.'],'Does it grant the same rerolls against ordinary infantry?','Not on the basis of this ability. Confirm the target’s keywords.');
 add('walker','Crystalline Targeting',['War Walkers'],[2],'you','after','After the Walkers shoot, choose an enemy they hit. Friendly Aeldari attacks against it improve AP by 1 until this phase ends.',['There must have been a hit on the selected enemy.','Each enemy unit can be selected for this ability only once per turn.'],'Why might you choose the Walkers earlier in the shooting order?','Their marked target can help subsequent Aeldari attacks. The effect does not retroactively change attacks already resolved.');
 add('falcon','Fire Support',['Falcon'],[2],'you','after','After the Falcon shoots, choose an enemy it hit. Friendly models that disembarked from that Falcon this turn may reroll wounds against that enemy until the turn ends.',['The benefiting models must have disembarked from this transport this turn.','The target must have been hit by the Falcon’s attacks.'],'Does a nearby Fire Dragons unit qualify without disembarking?','No. Proximity alone does not meet the passenger condition.');
 add('asurmen-move','Tactical Acumen',['Asurmen'],[2],'you','after','While Asurmen leads the unit, after it shoots in your Shooting phase it can make a Normal move of up to 6 inches. Taking that move prevents charging for the rest of the turn.',['Asurmen must still be leading.','This is a move after that unit shoots, not the end-of-phase window.'],'Can the unit shoot, take this move, then charge?','Not under this rule: choosing its move adds a charge restriction.');
 add('acrobatic','Acrobatic',['Howling Banshees'],[3],'you','select','Howling Banshees can declare a charge after Advancing or Falling Back that turn.',['This exception addresses those two move types.','It does not cancel a separate charge prohibition from a disembark mode or another ability.'],'Can “advance and charge” override every other restriction?','No. Read the scope of each exception and each remaining restriction.');
 add('avatar-aura','The Bloody-Handed',['Avatar of Khaine'],[1,3],'you','act','Friendly Aeldari units within 6 inches of the Avatar receive +1 on Advance and Charge rolls.',['Check the aura’s distance when applying the roll modifier.','A fixed movement replacement is not an Advance roll.'],'Does Jain Zar’s fixed Advance become an Advance roll?','No. A fixed replacement and a roll modifier are different mechanics.');
 add('avatar-defence','Molten Form',['Avatar of Khaine'],[2,4],'either','act','When an attack is allocated to the Avatar, its Damage characteristic is halved.',['Apply the current rounding and damage-modifier rules.','This is a defensive rule, not a blanket halving of every source of mortal wounds.'],'When should you check this?','At allocation of an attack to the Avatar, in either player’s turn.');
 add('serpent-shield','Wave Serpent Shield',['Wave Serpent'],[2],'either','act','A ranged attack with Strength greater than this model’s Toughness suffers −1 to its wound roll against the Wave Serpent.',['Compare Strength with Toughness; equality does not meet the condition.','This is ranged-only, and normal modifier rules still apply.'],'Does an equal-Strength attack trigger the shield?','No. The comparison is strictly greater.');
 add('fights-first','Fights First',['Jain Zar','Howling Banshees','Autarch'],[4],'either','act','The Banshees and Jain Zar have Fights First. The Autarch gains it from Aspect Training while leading Howling Banshees. A unit needs every model to have it for the unit-level rule.',['The Autarch’s Banshee attachment must still apply.','The current Fight sequence determines selection order; Fights First does not mean you always pick before the active player.'],'Why does the Autarch’s attachment matter?','The relevant part of Aspect Training provides Fights First while leading Banshees. Do not assume the unattached model has that ability.');
 add('jain-attacks','Storm of Silence',['Jain Zar'],[2,4],'either','act','Jain Zar may reroll wound rolls for her attacks targeting a Character unit.',['Check the target unit’s keyword and which model is attacking.','This rule does not itself give Precision.'],'Does a reroll against a Character unit let you allocate directly to its leader?','No. Targeting an attached unit and assigning wounds to its Character are distinct rules.');
 add('murder','Aspect of Murder',['Autarch'],[4],'either','act','Your equipped enhancement adds 1 to the bearer’s melee-weapon Damage and gives those weapons Precision.',['Only show this as equipped when the export lists Aspect of Murder.','Precision still requires its own allocation and visibility conditions.'],'Does it modify the Banshees’ weapons?','No. The enhancement is scoped to the bearer’s melee weapons.',{enhancement:'Aspect of Murder',detachment:'Aspect Host'});
 add('autarch-discount','Path of Command',['Autarch'],[0,1,2,3,4],'either','react','Once per battle round across the army, a model with this rule can reduce a Stratagem’s cost by 1 CP when its unit is targeted.',['It must be that model’s unit being targeted.','The battle-round allowance is shared across models with the ability.'],'Can the Autarch discount a Stratagem targeting a different unit?','Not from this wording. Check the exact target and any cost-modifier rules.');
 add('khaines','Khaine’s Vengeance',[],[1],'opponent','act','Aspect Host has a reaction when a non-Monster, non-Vehicle enemy is selected to Fall Back from an eligible Aspect Warriors or Avatar unit. Consult the Stratagem for the escape-test instructions.',['This is selection to Fall Back, earlier than Opportunity Seized’s move-end trigger.','Check CP cost, current target eligibility and Battle-shock effects in your reference.'],'Are these two Fall Back reactions the same window?','No. One is at selection; the other is after the move finishes.',{detachment:'Aspect Host'});
 add('skyborne','Skyborne Sanctuary',[],[4],'either','end','At the end of Fight, Aspect Host can use this Stratagem to embark an eligible unengaged Asuryani unit that was eligible to fight, if wholly within 6 inches of a compatible transport.',['Transport eligibility and available capacity still matter.','Check CP cost and the exact current Stratagem before declaring it.'],'Can any unit near a transport use it?','No. The unit must also have been eligible to fight and satisfy the unengaged, faction, and embark conditions.',{detachment:'Aspect Host',sourceIds:['community','pack']});
 add('aspect-stratagems','Before selecting an attacker',[],[2,4],'either','select','Aspect Host has before-selection options such as Warrior Focus. In your Shooting phase, Preternatural Precision and Doom Inescapable may also be relevant.',['These are not automatic effects. Check the full Stratagem, CP cost, eligible target and timing.','Preternatural Precision uses Aspect Warriors; Doom Inescapable uses the Avatar.'],'Should you decide after rolling the unit’s attacks?','No. Check the before-selection window. These reminders are reference prompts, not complete Stratagem instructions.',{detachment:'Aspect Host'});
 add('final-breath','To Their Final Breath',[],[4],'either','react','Aspect Host offers a fight-on-death reaction just after an enemy selects attack targets, for an eligible targeted Aspect Warriors or Avatar unit.',['Check the full Stratagem for its roll, timing, token option, CP cost and the requirement that the destroyed model has not fought.','This card is a timing reminder, not the full resolution procedure.'],'Can it let a model that already fought fight again?','Do not assume so. Its condition explicitly concerns models that have not fought this phase.',{detachment:'Aspect Host'});
 add('deep-strike','Deep Strike',[],[1],'you','arrivals','For an ingress move, a unit whose every model has Deep Strike can use its alternate setup option, more than 8 inches horizontally from enemy units, including in the enemy deployment zone.',['Check when that ingress move is permitted and all applicable setup restrictions.','An attached model without the ability can matter to the every-model condition.'],'Is Deep Strike an extra unrestricted move after arriving?','No. It changes the setup option for an ingress move; do not add a further move without another rule.',{sourceIds:['core'],status:'official-checked',faction:'*'});
 add('battle-focus-end','Unused Battle Focus expires',[],[4],'either','round-end','At the end of the battle round, discard unspent Battle Focus tokens. The next allocation belongs to the next round’s opening.',['This is after the second player’s turn, not after each Fight phase.'],'Can you carry an unspent token into the next round?','Not under the Battle Focus rule reviewed here.');
 add('deadly-demise','Deadly Demise',['Avatar of Khaine','Wave Serpent','Falcon'],[2,4],'either','act','When a model with Deadly Demise is destroyed, resolve any emergency passenger disembarkation first, then check its demise roll. A 6 causes the listed mortal-wound amount to nearby units.',['Use the destroyed model’s printed Deadly Demise value; units from both sides can be affected.','This is a destruction trigger, not an ability to use whenever you attack.'],'Does every vehicle automatically explode?','No. Check whether the model has the ability and whether its die result triggers it.',{sourceIds:['core','community'],status:'community-checked'});
 abilities.push({id:'fuegan-burning-lance',expanded:true,leadingUnitRequired:true,leadingBodyguard:'Fire Dragons',name:'Burning Lance · Fuegan leading',category:'ability',units:['Fuegan'],phase:[2],turn:'you',window:'before',status:'community-checked',sourceIds:['fuegan'],
   summary:'While Fuegan is still leading this unit, its Melta weapons add 6 inches to their Range characteristic. Check the resulting range before choosing targets.',
   conditions:['Requires Fuegan to be attached as a leader to this Fire Dragons unit and still leading it.','Only Melta weapons receive the increase. Keep each weapon’s other rules and limits.'],question:'Does a separate Fuegan elsewhere in your army extend this unit’s range?',answer:'No. Being in the same army is not enough; the leading relationship is required.'},);
 for(const extra of [
  {id:'warrior-focus-stratagem',name:'Warrior Focus',phase:[2,4],turn:'either',summary:'Consider this Stratagem before selecting an eligible unit to shoot or fight. Read the full effect and cost in your current rules.'},
  {id:'preternatural-precision-stratagem',name:'Preternatural Precision',phase:[2],turn:'you',summary:'A before-shooting option for an Aspect Warriors unit. Check the full rule, including its optional Aspect Shrine Token choice.'},
  {id:'doom-inescapable-stratagem',name:'Doom Inescapable',phase:[2],turn:'you',summary:'A before-shooting option for the Avatar of Khaine. Check the full current effect and cost before declaring it.'}
 ])abilities.push({units:[],detachment:'Aspect Host',window:'select',expanded:false,status:'community-checked',sourceIds:['community'],conditions:['This is an optional Stratagem window, not an automatic bonus.','Check the full current rule for CP cost, effect and restrictions before using it.'],question:'When do you decide?',answer:'Check the full rule before selecting the unit to attack.',...extra});
 add('draw-secondaries','Draw secondaries',[],[0],'you','start','If you are using Tactical Secondary Missions, draw the Secondary Mission cards required by your mission pack at the start of your Command phase, then resolve any When Drawn instructions. Check retained cards, draw limits and any mission-specific exceptions. If you are using Fixed Missions, keep your chosen missions instead of drawing new ones.',['This is a reminder to use your mission deck; it does not draw cards or track your active missions.','The number of cards drawn and whether you retain or refill cards depend on the mission pack you are playing.'],'Should you draw new cards while using Fixed Missions?','No. Follow your chosen mission pack and its Fixed/Tactical rules.',{faction:'*',expanded:true,timingOverride:true,guideShared:true,targetText:'You, when using Tactical Secondary Missions at the start of your Command phase. Follow your selected mission pack.',sourceIds:['missions'],sourceLabel:'Mission pack — Secondary Missions',sourceUrl:'https://wahapedia.ru/wh40k11ed/the-rules/mission-deck-2026-27/',status:'source-reference'});
 const prebattle=[{id:'scout-walkers',name:'War Walkers: pre-battle Scouts',summary:'Your War Walkers have a Scouts entry. Resolve its options in the pre-battle-abilities window, not as a bonus every Movement phase. Check the current datasheet value and the full scout-move restrictions before deploying.',sourceIds:['core','community'],status:'community-checked',units:['War Walkers']},{id:'attachments',name:'Confirm leaders and passengers',summary:'Your export identifies three attached groups, but does not identify transport passengers or reserve assignments. Confirm these in battle formations. A leader-dependent ability stops being available when its leading condition no longer holds.',sourceIds:['core','community'],status:'community-checked',units:[]}];
 const armyIds=new Set(['battle-focus','battle-focus-end','swift','flitting','star-engines','opportunity','fade','sudden','path-warrior']);
 const coreIds=new Set(['deep-strike','deadly-demise','fights-first','draw-secondaries']);
 const stratagemIds=new Set(['khaines','skyborne','aspect-stratagems','final-breath']);
 for(const a of abilities)a.category=a.enhancement?'enhancement':(stratagemIds.has(a.id)||a.id.endsWith('-stratagem'))?'stratagem':armyIds.has(a.id)?'army':coreIds.has(a.id)?'core':'ability';
 for(const p of prebattle)p.category='core';
 // Preserve existing reviewed summaries and extend their eligible unit lists from the source.
 for(const [sourceId,id] of Object.entries(aliases)){
  const rule=abilities.find(a=>a.id===id),entry=catalog.rules.find(a=>a.id===sourceId);
  if(rule&&entry?.detachment&&!rule.detachment)rule.detachment=entry.detachment;
  if(rule?.units.length&&entry?.units.length)rule.units=[...new Set([...rule.units,...entry.units])];
 }
 for(const [id,sourceId] of [['deadly-demise','deadly-demise'],['fights-first','fights-first']]){
  const rule=abilities.find(a=>a.id===id);rule.units=[...new Set([...rule.units,...catalog.units.filter(u=>u.abilities.some(a=>a.id===sourceId)).map(u=>u.name)])];
 }
 abilities.find(a=>a.id==='star-engines').units=catalog.units.filter(u=>u.keywords.some(k=>normalized(k)==='vehicle')&&u.abilities.some(a=>a.id==='battle-focus-aeldari')).map(u=>u.name);
 const duplicateStrats=new Set(['warrior-focus-aspect-host-aeldari','preternatural-precision-aspect-host-aeldari','doom-inescapable-aspect-host-aeldari']);
 for(const entry of catalog.rules){
  if(aliases[entry.id]||duplicateStrats.has(entry.id)||entry.id==='burning-lance-aeldari')continue;
  abilities.push({...entry,id:'expanded-'+entry.id,sourceRuleId:entry.id,question:'What must you confirm before applying '+entry.name+'?',answer:'Confirm the current source, the correct bearer or target, its precise timing, and every restriction. A reference reminder does not grant an effect.'});
 }
 // Pure string normalization is shared by the matching loops; bound its memory.
 function normalized(s){const text=String(s||'');if(normalizedNames.has(text))return normalizedNames.get(text);const value=text.toLowerCase().replace(/[^a-z0-9]/g,'');if(normalizedNames.size>=4096)normalizedNames.delete(normalizedNames.keys().next().value);normalizedNames.set(text,value);return value;}
 function isAeldari(army){return ['aeldari','asuryani'].includes(normalized(army.faction));}
 function armyDetachments(army,available=catalog.detachments){const names=Array.isArray(army.detachments)?army.detachments:army.detachment?[army.detachment]:[],core=typeof module!=='undefined'&&module.exports?require('./core.js'):root.WarPlan;return core?.resolveDetachmentNames?core.resolveDetachmentNames(names,available.filter(d=>factionMatches(d.faction,army.faction)),{knownOnly:true}):[...new Map(names.filter(Boolean).map(name=>[normalized(name),name])).values()];}
 function enhancementEquipped(ability,unit,army){
  const source=unitInfo(unit,army.faction),allies=typeof module!=='undefined'&&module.exports?require('./allies.js'):root.WarPlannerAllies;if(source?.allied&&(!allies?.allowsEnhancement(catalog,ability,source,army)||(ability.bearerKeywords||[]).some(k=>!source.keywords.some(v=>normalized(v)===normalized(k)))))return false;
  const constrained=ability.bearerRestrictions||[];if(constrained.length&&!constrained.some(r=>allies?.bearerRestrictionMatches?.(source,r)===true))return false;
  if(ability.automaticForDetachment){const source=unitInfo(unit,army.faction);return !source?.allied&&ruleInArmy(ability,army)&&(ability.bearerKeywords||[]).every(k=>source?.keywords.some(v=>normalized(v)===normalized(k)));}
  if(!ability.enhancement||!unit.details.some(d=>/^enhancement\s*:/i.test(d)&&normalized(d.replace(/^enhancement\s*:/i,'')).includes(normalized(ability.enhancement))))return false;
  const sourceId=ability.sourceRuleId||Object.keys(aliases).find(id=>aliases[id]===ability.id)||ability.id;
  if(unit.enhancementId)return unit.enhancementId===sourceId||(ability.sharedRuleIds||[]).includes(unit.enhancementId);
  const selected=armyDetachments(army).map(normalized);
  const candidates=catalog.rules.filter(a=>a.category==='enhancement'&&factionMatches(a.faction,army.faction)&&normalized(a.enhancement)===normalized(ability.enhancement)&&(a.memberships?ruleInArmy(a,army):selected.includes(normalized(a.detachment))));
  // Plain imported names may be ambiguous when several detachments share a name.
  return candidates.length===1&&candidates[0].id===sourceId;
 }
 function matches(ability,army){
  if(!ruleInArmy(ability,army))return false;
  if(ability.allied&&!army.units.some(u=>unitInRule(u,ability,army)))return false;
  if(ability.units.length&&!army.units.some(u=>unitInRule(u,ability,army)&&ability.units.some(n=>normalized(n)===normalized(u.name))))return false;
  if(['path-warrior','khaines','final-breath','aspect-stratagems'].includes(ability.id)&&!army.units.some(u=>{const source=unitInfo(u,army.faction);return source&&(source.name==='Avatar of Khaine'||source.keywords.some(k=>['aspectwarrior','aspectwarriors'].includes(normalized(k))));}))return false;
  if(ability.enhancement&&!army.units.some(u=>enhancementEquipped(ability,u,army)))return false;
  return true;
 }
 const sequencing={
  walker:{priority:10,steps:['shooting-start','shooting-select'],title:'Consider shooting War Walkers early',advice:'If other Aeldari units can attack the same target afterward, consider shooting the War Walkers first. Once they have shot and hit that target, resolve Crystalline Targeting before those later attacks. A unit that has already shot cannot benefit retroactively.'},
  falcon:{priority:20,steps:['shooting-start','shooting-select'],title:'Consider the Falcon before its passengers',advice:'If models disembarked from this Falcon this turn and can still attack the same target, consider shooting the Falcon before them. Resolve Fire Support after the Falcon shoots and hits. Being near the Falcon alone does not qualify those models.'}
 };
 const timingWindows={round:'Start of battle round','turn-start':'Start of turn',start:'Start of phase','core-cp':'Gain Command Points',shock:'Battle-shock',act:'During the phase',select:'When selected',before:'Before acting',after:'After acting',react:'Reaction to an event',arrivals:'Reinforcements / arrivals',end:'End of phase','turn-end':'End of turn','round-end':'End of battle round',prebattle:'Pre-battle / reference'};
 const ruleTimings=a=>Array.isArray(a.timings)?a.timings:[a];
 const timingContextMatches=(t,state)=>t.phase?.includes(state.phase)&&(t.turn==='either'||t.turn===state.turn);
 function ruleMatchesContext(a,state){return a.timings?ruleTimings(a).some(t=>timingContextMatches(t,state)):timingContextMatches(a,state);}
 function timingsFor(a,state){return ruleTimings(a).filter(t=>timingContextMatches(t,state));}
 function timingLabel(t){return [(t.phase||[]).map(i=>phases[i]?.name).filter(Boolean).join(' / ')||'No phase assigned',t.turn==='you'?'Your turn':t.turn==='opponent'?'Opponent’s turn':'Either turn',timingWindows[t.window]||t.window].join(' · ');}
 function ruleTimingLabel(a){return ruleTimings(a).map(timingLabel).join('; ');}
 function fightMovementWindows(a){if(a.window!=='before')return [];const id=a.sourceRuleId||a.id;return id==='adrenalised-onslaught-unending-swarm-tyranids'?['pile','consolidate']:id==='overrun-invasion-fleet-tyranids'?['consolidate']:[];}
 function timingMatches(a,state,step){
  if(!ruleMatchesContext(a,state))return false;
  return timingsFor(a,state).some(t=>{
   const window=t.window,moves=state.phase===4?fightMovementWindows({...a,window}):[];if(moves.length)return moves.includes(step.window);
   if(state.guideMode==='learn'&&((step.id==='movement-select'&&['select','before','after'].includes(window))||(['shooting-select','charge-declare'].includes(step.id)&&window==='before')||(step.id==='charge-move'&&window==='after')||(step.id==='fight-resolve'&&['select','before','after'].includes(window))))return true;
   if(a.timings||a.timingOverride)return window===step.window||(state.phase===4&&step.id==='fight-resolve'&&window==='select')||(window==='react'&&step.window==='act');
   const timing=(window===step.window&&!(state.phase===0&&step.window==='act'&&a.sourceRuleId?.startsWith('psychic-guidance')))||(state.phase===0&&step.window==='shock'&&a.sourceRuleId?.startsWith('psychic-guidance'))||(state.phase===4&&step.id==='fight-resolve'&&window==='select')||(a.id==='flitting'&&step.id==='movement-select')||(window==='react'&&step.window==='act');
   const preview=!a.adminManaged&&state.phase===2&&state.turn==='you'&&sequencing[a.id]?.steps.includes(step.id);
   return !!(timing||preview);
  });
 }
 // Guide preferences affect reminders only; keep Workshop/catalog records intact.
 function isDeepStrike(rule){return rule.category==='core'&&(rule.id==='deep-strike'||rule.sourceRuleId==='deep-strike'||rule.importSource?.sourceId==='deep-strike');}
 function guideRule(rule,state){
  const sourceId=rule.sourceRuleId||rule.importSource?.sourceId||rule.importSource?.record?.ability_id||rule.id.replace(/^core-/,'');
  // Fights First belongs on qualifying unit cards, not a separate reminder.
  if(sourceId==='fights-first'||rule.category==='core'&&normalized(rule.name)==='fightsfirst')return null;
  if(rule.category==='core'&&['benefit-of-cover','deadly-demise'].includes(sourceId))return null;
  if(rule.personalRule&&state.guideRuleTypes?.custom===false)return null;
  if(state.guideRuleTypes?.[rule.category]===false)return null;
  if(isDeepStrike(rule)){
   if(state.guideShowDeepStrike===false)return null;
   if(rule.id==='deep-strike'&&abilities.some(a=>a.id!=='deep-strike'&&isDeepStrike(a)))return null;
   if(ruleTimings(rule).some(t=>t.phase?.length&&t.window!=='prebattle'))return rule;
   return {...rule,phase:[1],turn:'you',window:'arrivals',timings:[{phase:[1],turn:'you',window:'arrivals'}],timingOverride:true};
  }
  if(rule.category!=='core-stratagem')return rule;
  if(state.guideShowCoreStratagems!==true)return null;
  // Respect authored timings. Imported reference cards carry their core timing
  // metadata separately, so project it into Guide reminders without editing them.
  if(ruleTimings(rule).some(t=>t.phase?.length&&t.window!=='prebattle'))return rule;
  const source=rule.importSource?.stratagem;
  if(!source)return null;
  const phase=(source.phases||[]).map(p=>['command','movement','shooting','charge','fight'].indexOf(p)).filter(p=>p>=0);
  if(!phase.length)return null;
  const turn=source.player_turn==='your-turn'?'you':source.player_turn==='opponent-turn'?'opponent':'either';
  const id=source.id||rule.sourceRuleId,window={'fire-overwatch':'end','rapid-ingress':'end','heroic-intervention':'end','smokescreen':'start','insane-bravery':'shock','epic-challenge':'select','crushing-impact':'after'}[id]||'react';
  const timings=[{phase,turn,window}];
  return {...rule,phase,turn,window,timings,timingOverride:true,triggerText:timings.map(timingLabel).join('; ')};
 }
 const armyGuideReminders={
  "acts-of-faith-adepta-sororitas":{"reference":"Acts of Faith — gain and spend Miracle dice","reminders":[{"name":"Gain your start-of-turn Miracle die","phase":[0],"turn":"either","window":"turn-start","summary":"Gain one Miracle die at the start of either player’s turn. Roll D6 and add that value to your pool. Check the Acts of Faith reference for exceptions and for dice gained when friendly units are destroyed."}]},
  "power-from-pain-drukhari":{"reference":"Power From Pain — collect and spend Pain tokens","reminders":[{"name":"Gain your Command-phase Pain token","phase":[0],"turn":"you","window":"start","summary":"Add 1 Pain token to your pool. Enemy destruction and failed enemy Battle-shock tests can generate further tokens; spend them only at the timing and cost of the relevant Pain ability."}]},
  "gate-of-infinity-grey-knights":{"reference":"Gate of Infinity — reserves reference","reminders":[{"name":"Select units for Gate of Infinity","phase":[4],"turn":"opponent","window":"end","summary":"You may place up to 2/3/4 eligible units in Strategic Reserves for Incursion/Strike Force/Onslaught. Each must be on the battlefield, unengaged, and have Gate of Infinity on every model. Use the ordinary ability, not the Crowe’s Sanctifiers replacement."},{"name":"Bring back your Gate of Infinity units","phase":[1],"turn":"you","window":"arrivals","summary":"Units placed in Strategic Reserves by Gate of Infinity may make an ingress move in your next Movement phase, including your first turn. Check their setup restrictions before placing them."}]},
  "for-the-greater-good-tau-empire":{"reference":"For the Greater Good — Observer and Guided reference","reminders":[{"name":"Choose your Observer units","phase":[2],"turn":"you","window":"start","summary":"Select units with For the Greater Good to become Observers for this Shooting phase. Plan which enemies they can see and which units you want to use as Guided shooters."},{"name":"Mark Spotted targets before Guided attacks","phase":[2],"turn":"you","window":"act","summary":"For each eligible Observer that has not been selected to shoot, select one visible enemy as its Spotted unit. Exclude FORTIFICATION and Battle-shocked Observers; each enemy can be Spotted only once this phase. Non-Observer units with this ability improve BS by 1 against Spotted enemies, and gain Ignores Cover if that target’s Observer has MARKERLIGHT."}]},
  "martial-katah-adeptus-custodes":{"reference":"Martial Ka’tah — readied units and options","reminders":[{"name":"Ready your Martial Ka’tah units","phase":[0],"turn":"you","window":"start","summary":"Friendly units with Martial Ka’tah become readied. A readied state alone does not grant Ka’tah abilities to units that lack the army rule."},{"name":"Consider Conservai for actions this turn","phase":[0],"turn":"you","window":"act","summary":"A readied unit can spend its readied state on Conservai: through this turn, engagement or Battle-shock does not stop it starting actions, and starting an action does not stop it shooting."},{"name":"Consider Calistus before moving","phase":[1],"turn":"you","window":"select","summary":"When a readied unit is selected to move, it can spend its readied state on Calistus to move through all types of model during Normal, Advance or Fall Back moves. The effect lasts until this Movement phase ends."},{"name":"Consider Salvus before shooting","phase":[2],"turn":"you","window":"select","summary":"When a readied unit is selected to shoot, it can spend its readied state on Salvus to ignore BS, Hit-roll and Wound-roll modifiers until this Shooting phase ends."},{"name":"Choose a start-of-Fight Ka’tah if needed","phase":[4],"turn":"either","window":"start","summary":"A readied unit can spend its readied state on Dacatarai or Kaptaris. Dacatarai re-rolls melee Hit rolls of 1 against non-MONSTER/non-VEHICLE units; Kaptaris gives incoming melee attacks -1 to Hit. These last until this Fight phase ends."},{"name":"Consider Rendax before fighting","phase":[4],"turn":"either","window":"select","summary":"When a readied unit is selected to fight, it can spend its readied state on Rendax for Lethal Hits against MONSTERS and VEHICLES until this Fight phase ends. Apply any explicitly granted re-readying or favoured Ka’tah benefits separately."}]},
  "the-shadow-of-chaos-chaos-daemons":{"reference":"The Shadow of Chaos — territory and Battle-shock reference","reminders":[{"name":"Check which territories are in your Shadow","phase":[0,1,2,3,4],"turn":"either","window":"start","summary":"Take a snapshot of controlled objectives now. Your deployment zone is always in the Shadow. Controlling at least half the objectives in No Man’s Land adds that territory for this phase; check the enemy deployment zone separately using the same threshold. Use the reference when resolving Battle-shock effects."}]},
  "harbingers-of-dread-chaos-knights":{"reference":"Harbingers of Dread — active Dread effects","reminders":[{"name":"Choose your next Dread abilities","phase":[0],"turn":"either","window":"round","summary":"At the start of battle rounds 1, 2 and 4, choose one new Dread ability or roll two D6 for two random abilities, re-rolling duplicates. Each ability can be selected only once per battle; selected abilities stay active. Deathly Terror is active from battle start."},{"name":"Resolve Despair if it is active","phase":[0],"turn":"you","window":"act","summary":"If Despair is active, select one enemy within 12 inches of a friendly CHARACTER with Harbingers of Dread. That enemy makes a Battle-shock roll. Despair is not an Aura."},{"name":"Check Dismay Battle-shock tests","phase":[0],"turn":"opponent","window":"shock","summary":"If Dismay is active, enemy units below Starting Strength within 9 inches of the model must test in this Battle-shock step. Apply active Aura-range changes, Leadership modifiers and failed-test effects from the reference."}]},
  "code-chivalric-imperial-knights":{"reference":"Code Chivalric — your Deed and Quality","reminders":[{"name":"Check your turn-end Deed","phase":[4],"turn":"either","window":"turn-end","summary":"If you chose Lay Low the Tyrant, check whether your nominated enemy CHARACTER has been destroyed. If you chose Reclaim the Realm, check only at your opponent’s turn end whether you control more objectives. On first completion become Honoured and gain the stated CP reward; do not award it again."},{"name":"Check Reap a Great Tally","phase":[4],"turn":"either","window":"round-end","summary":"If this is your chosen Deed, count enemy units destroyed this round, including those later returned. The total must exceed the battle round number. On first completion become Honoured and gain 1CP, or 2CP if either part of your Oath was randomly selected; this reward is exempt from the normal extra-CP cap."}]},
  "dark-pacts-chaos-space-marines":{"reference":"Dark Pacts — optional shoot or fight pact","reminders":[{"name":"Choose a Dark Pact before shooting","phase":[2],"turn":"you","window":"select","summary":"When a unit with Dark Pacts is selected to shoot, you may make a pact. Take its Leadership test first; failure causes D3 mortal wounds before the benefits. Then choose Lethal Hits or Sustained Hits 1 for its weapons until the phase ends."},{"name":"Choose a Dark Pact before fighting","phase":[4],"turn":"either","window":"select","summary":"When a unit with Dark Pacts is selected to fight, you may make a pact. Take its Leadership test first and resolve D3 mortal wounds on failure, then choose Lethal Hits or Sustained Hits 1 until the phase ends. The reference also covers shooting outside your turn, such as Overwatch."}]},
  "thrill-seekers-emperors-children":{"reference":"Thrill Seekers — shooting and charging after moving","reminders":[{"name":"Plan your Advance or Fall Back targets","phase":[1],"turn":"you","window":"act","summary":"Thrill Seekers can allow shooting and charging after Advancing or Falling Back. Before moving, plan around its target restrictions: exclude enemies engaged at the start of the turn and enemies already targeted by another unit’s charge or attack this phase."},{"name":"Check Thrill Seekers shooting targets","phase":[2],"turn":"you","window":"select","summary":"If using Thrill Seekers to shoot after Advancing or Falling Back, check its target restrictions before choosing targets. Do not target an enemy engaged at the start of the turn or already targeted by another unit’s charge or attack this phase."},{"name":"Check Thrill Seekers charge targets","phase":[3],"turn":"you","window":"act","summary":"If using Thrill Seekers to charge after Advancing or Falling Back, check its target restrictions before declaring the charge. Do not target an enemy engaged at the start of the turn or already targeted by another unit’s charge or attack this phase."}]},
  "voice-of-command-astra-militarum":{"reference":"Voice of Command — Orders reference","reminders":[{"name":"Issue your Command-phase Orders","phase":[0],"turn":"you","window":"act","summary":"Issue Orders from eligible Officers to eligible friendly units within 6 inches. Respect each Officer’s recipient restrictions and battle-round allowance. Do not issue Orders to Battle-shocked units. Only Astra Militarum models benefit; see the reference for Order effects."},{"name":"Check Orders after an Officer arrives","phase":[0,1,2,3,4],"turn":"either","window":"end","summary":"If an Officer disembarked or was set up on the battlefield this phase, check whether it can issue Orders now. Respect its remaining battle-round allowance, eligible recipients and 6-inch range. This is not permission for every Officer to issue Orders at every phase end."}]},
  "waaagh-orks":{"reference":"Waaagh! — Advance re-rolls and riled-up benefits","reminders":[{"name":"Decide whether to call your War Cry","phase":[0],"turn":"either","window":"start","summary":"Once per battle per army, you may call War Cry at the start of either player’s Command phase. Friendly ORKS units with Waaagh! become riled up until the end of the next turn. While riled up they gain a 5+ invulnerable save, Assault on ranged attacks, and permission to charge after Advancing. Units with Waaagh! may re-roll Advance rolls even outside War Cry."}]},
  "unstable-energies-orks":{"reference":"Unstable Energies — check your psychic-level budget","reminders":[]}
};
 // One reference plus action-specific reminders; canonical Workshop data and
 // quiz timings remain intact. Synthetic cards always edit the source rule.
 function guideReminders(rules){return rules.flatMap(rule=>{
  if(rule.guidePresentation||rule.personalRule||rule.allied)return [rule];
  const plan=armyGuideReminders[rule.id];
  if(plan){
   const sourceCatalogKey=rule.sourceCatalogKey||'rule:'+rule.id,base={...rule,sourceCatalogKey,guidePresentation:true,guideShared:true};
   const timings=ruleTimings(rule).filter(t=>t.phase?.length).map(t=>({...t,window:'react'}));
   const reference={...base,name:plan.reference,timings,guide:{...rule.guide,anyTime:true}};
   return [reference,...plan.reminders.map((r,i)=>({...base,...r,id:rule.id+'-guide-action-'+i,conditions:[],targetText:rule.targetText||'Eligible units with '+rule.name,triggerText:r.name,timings:[{phase:r.phase,turn:r.turn,window:r.window}],timingOverride:true,guide:{...rule.guide,anyTime:false,order:'normal'}}))];
  }
  if(rule.id!=='cult-ambush-genestealer-cults')return [rule];
  const sourceCatalogKey=rule.sourceCatalogKey||'rule:'+rule.id,base={...rule,sourceCatalogKey,guidePresentation:true,guideShared:true};
  const reminder=(suffix,name,turn,window,summary,triggerText)=>({...base,id:rule.id+'-guide-'+suffix,name,summary,targetText:suffix==='protect'?'Your Cult Ambush markers':suffix==='return'?'Units in Cult Ambush and surviving markers':'Units in Cult Ambush eligible for Strategic Reserves arrival',conditions:[],triggerText,phase:[1],turn,window,timings:[{phase:[1],turn,window}],timingOverride:true,guide:{...rule.guide,anyTime:false,order:'normal'}});
  return [{...base,name:'Cult Ambush — replace a destroyed unit',triggerText:'When an eligible unit is destroyed · optional Resurgence point spend',phase:[0,1,2,3,4],turn:'either',window:'react',timings:[{phase:[0,1,2,3,4],turn:'either',window:'react'}],guide:{...rule.guide,anyTime:true}},
   reminder('arrive','Bring in Cult Ambush reserves','you','arrivals','Choose whether to bring units in Cult Ambush onto the battlefield using the normal Strategic Reserves rules in a subsequent turn, including your first turn. Follow the normal placement restrictions. Rapid Ingress cannot target these units.','Your Movement phase · resolve eligible Strategic Reserves arrivals'),
   reminder('protect','Check your Cult Ambush markers','opponent','start','Keep an eye on your markers as your opponent moves: remove a marker when an enemy model (excluding AIRCRAFT) ends any kind of move within 8 inches of it.','Before your opponent moves · remember to check each completed enemy move'),
   reminder('return','Return units through surviving Cult Ambush markers','opponent','end','For each marker remaining at the end of your opponent’s next Movement phase, you can select one unit in Cult Ambush to make an ingress move. Set up at least one model touching the marker and every other model wholly within 3 inches of it, then remove that marker. This is allowed in battle round 1; enemy reserve-denial restrictions still apply.','End of your opponent’s next Movement phase · resolve surviving markers')];
 });}
 function forStep(state,step,candidates=abilities,armyMatched=false){return guideReminders(candidates).map(a=>guideRule(a,state)).filter(Boolean).filter(a=>{
  return timingMatches(a,state,step)&&(armyMatched||matches(a,state.army));
 }).map(a=>!a.adminManaged&&sequencing[a.id]&&sequencing[a.id].steps.includes(step.id)?{...a,sequencePreview:true,sequence:sequencing[a.id]}:a)
 .sort((a,b)=>(sequencing[a.id]?.priority??100)-(sequencing[b.id]?.priority??100));}
 function getSteps(state,{applyOverrides=true}={}){
  const steps=phases[state.phase].steps.map(s=>({...s}));
  if(state.turn==='opponent'){
   for(const step of steps){step.kind='Opponent’s core sequence';step.body=step.body.replace(/your unit/g,'the active unit');}
  }
  if(state.phase===0){
   const turnStart=core('turn-start','Start of Turn','Before entering Command, resolve rules triggered at the start of this player’s turn. Start of turn and start of Command are separate windows.','This walkthrough includes the opening windows here so they are not forgotten.','Is start of turn the same as start of Command?','No. A turn has a start step, five phases, and an end step. Follow each rule’s timing.','07.02','turn-start');turnStart.kind='Before Command';steps.unshift(turnStart);
   if(state.turn===(state.firstPlayer||'you')){
    const roundStart=core('round-start','Start of Battle Round','Before either player begins their turn, resolve rules triggered at the start of the battle round. Then the first player takes their turn.','The mission establishes the first player, who remains first in each round. Set that choice in session details.','Does this opening repeat before both players’ turns?','No. It happens once per battle round, before the first turn.','07.01–07.02','round');roundStart.kind='Before either turn';steps.unshift(roundStart);
   }
  }
  if(state.phase===4){
   const turnEnd=core('turn-end','End of Turn','After Fight has ended, resolve end-of-turn rules other than mission rules first, then resolve the mission’s end-of-turn instructions.','End of Fight and end of turn are separate windows.','Should you clear an effect lasting until your next Command phase now?','No. Read its actual expiry. Consult the mission for its own triggers; this app does not decide whether the battle has ended.','07.02; End of Turn step','turn-end');turnEnd.kind='After Fight';steps.push(turnEnd);
   if(state.turn!==(state.firstPlayer||'you')){
    const roundEnd=core('round-end','End of Battle Round','After the second player’s turn, resolve end-of-round rules other than mission rules first, then the mission’s end-of-round instructions. Check whether the mission ends the battle before beginning another round.','A round contains one turn for each player; do not advance the round number after only the first turn.','Does this app decide when the battle ends?','No. Follow your mission. Continue only if another battle round should be played.','07.03','round-end');roundEnd.kind='After both turns';steps.push(roundEnd);
   }
  }
  // Movement selection and charge declaration share the Flitting Shadows trigger.
  return applyOverrides?steps.map(applyStep):steps;
 }
 // Editable presentation hints do not change a rule's legal timing window.
 const defaultUnitGuides={
  'war-walkers':{order:'early',rank:10,phases:[2],turn:'you',label:'Early',note:'Consider early: its marked target can help later shooters.'},
  'shroud-runners':{order:'early',rank:15,phases:[2],turn:'you',label:'Early',note:'Consider early: Target Acquisition can remove cover before later shooters.'},
  falcon:{order:'early',rank:20,phases:[2],turn:'you',label:'Early',note:'Consider before models that disembarked from this Falcon.'}
 };
 function guideSettings(entry={},kind='rule'){
  const defaults=kind==='unit'&&factionMatches(entry.faction,'Aeldari')?defaultUnitGuides[entry.id]:null;
  return {order:'normal',rank:20,phases:[0,1,2,3,4],turn:'either',label:'',note:'',flags:[],...(entry.guide||defaults||{})};
 }
 function guideMeta(entry,kind,state){
  const hint=guideSettings(entry,kind),active=hint.phases.includes(state.phase)&&(hint.turn==='either'||hint.turn===state.turn);
  if(!active)return {priority:100,label:'',note:'',flags:[],order:'normal'};
  const priority=hint.order==='early'?hint.rank:hint.order==='late'?100+hint.rank:100;
  const verb=['Act','Move','Shoot','Charge','Fight'][state.phase];
  return {priority,order:hint.order,label:hint.order==='normal'?'':hint.label||verb+' '+hint.order,note:hint.note,flags:[...hint.flags]};
 }
 function ruleGuideMeta(rule,state){
  const det=catalog.detachments.find(d=>factionMatches(d.faction,state.army.faction)&&(rule.memberships?ruleDetachments(rule,state.army.faction).some(name=>normalized(name)===normalized(d.name))&&armyDetachments(state.army).some(name=>normalized(name)===normalized(d.name)):normalized(d.name)===normalized(rule.detachment)));
  const faction=catalog.factions?.find(f=>factionMatches(f.name,state.army.faction));
  return guideMeta(rule.guide?rule:det?.guide?det:faction?.guide?faction:rule,'rule',state);
 }
 // Beginner prompts supplement the current, editable core step; they do not track actions.
 const learningLessons={
 "round-start": {
  "intro": "A new battle round is starting. Before the first player begins their turn, check for rules that happen now.",
  "actions": [
   "Confirm who takes the first turn this round. The order normally stays the same throughout the game.",
   "Use any “start of the battle round” rules, then begin that player’s turn. A destroyed Warlord does not generate CP from its Warlord ability."
  ],
  "why": "A battle round contains both players’ turns. An ability that happens once per round does not refresh at the start of each turn."
 },
 "turn-start": {
  "intro": "Start with anything that happens at the start of this player’s turn. The Command phase comes next.",
  "actions": [
   "Check for start-of-turn abilities or effects that end now.",
   "Once those are finished, move into the Command phase."
  ],
  "why": "“Start of your turn” and “start of your Command phase” are different timings."
 },
 "command-start": {
  "intro": "Before anyone collects CP, take a moment to check for start-of-Command abilities.",
  "actions": [
   "Look for abilities that specifically say “at the start of the Command phase”.",
   "Resolve those first. Other Command abilities have their own step later."
  ],
  "why": "Doing these in order helps you avoid missing a choice before its window closes."
 },
 "command-cp": {
  "intro": "Both players collect 1 Command Point now—even the player whose turn it isn’t.",
  "actions": [
   "Add 1 CP to each player’s total.",
   "Then handle any extra CP from army rules at the timing those rules specify."
  ],
  "why": "You can spend CP on Stratagems during either player’s turn, provided the Stratagem allows it.",
  "example": "If you had 2 CP and your opponent had none, you now have 3 CP and they have 1, before any additional army-rule CP."
 },
 "command-shock": {
  "intro": "Check which of the active player’s units need a Battle-shock test. A unit can need a test even if it has not lost another model this turn.",
  "actions": [
   "Test each unit that is already battle-shocked or is at or below half-strength.",
   "Roll 2D6 for each unit. A result that meets or beats an applicable Leadership (Ld) value passes. A unit that was already battle-shocked recovers here if it passes.",
   "A battle-shocked unit cannot contribute Objective Control, be targeted by your Stratagems, or start or complete an action. Apply those effects until it recovers."
  ],
  "why": "Being exactly at half-strength counts. You also do not simply clear Battle-shock because a new turn has started.",
  "example": "A unit that started with 6 models and now has 3 is at half-strength, so it needs a test. Check the separate starting-strength rules for Attached units."
 },
 "command-abilities": {
  "intro": "Now work through your other Command-phase abilities. You do not have to use every optional ability.",
  "actions": [
   "Choose any remaining Command abilities you want to use.",
   "Check their targets, range and costs before resolving them. Keep start- and end-of-phase rules in their own steps."
  ],
  "why": "An ability is not automatically usable just because its card mentions the Command phase."
 },
 "command-end": {
  "intro": "Finish your Command abilities, then check whether your mission asks you to do anything at the end of this phase.",
  "actions": [
   "Resolve end-of-Command abilities first.",
   "Then follow the mission’s instructions for this timing, including any scoring."
  ],
  "why": "Different missions score at different times. The mission you are playing decides what happens here."
 },
 "movement-start": {
  "intro": "Before moving your first unit, check the opening abilities and think about where you want your army to end up.",
  "actions": [
   "Resolve any start-of-Movement abilities.",
   "Look at the objectives and your next shooting or charging choices before choosing a unit to move."
  ],
  "why": "A good move sets up the rest of the turn. Start-of-phase abilities need to happen before you begin those moves."
 },
 "movement-select": {
  "intro": "Choose one unit and decide how it will move. Finish its move and immediate effects before choosing the next unit.",
  "actions": [
   "Select a unit that has not been selected to move yet. Even units staying still, in reserve, or in a transport need a movement choice.",
   "For an unengaged unit, a Normal move is up to its Move (M) characteristic. To Advance, roll one D6 and add it to M. An Advance normally prevents charging and starting actions for the rest of the turn.",
   "An engaged unit can Fall Back up to M. Choose the appropriate fall-back mode; it normally cannot shoot, charge or start an action for the rest of that turn.",
   "During Normal and Advance moves, Monsters and Vehicles can pass through friendly models and enemy models other than enemy Monsters or Vehicles. Measure each path, follow other terrain and engagement restrictions, and finish in coherency."
  ],
  "why": "Moving farther can close off options later in the turn. Pick the move type before you move the models.",
  "example": "With M 6″ and an Advance roll of 4, the maximum move is 10″. That is a limit, not a requirement to move the full distance."
 },
 "movement-arrivals": {
  "intro": "Passengers and reserves have their own movement choices. Check these before putting the models on the table.",
  "actions": [
   "For a unit leaving a transport, check its disembark mode and whether the transport has already moved. A unit using rapid disembark cannot use Heroic Intervention that turn.",
   "For a unit arriving from reserves, check the allowed battle round and placement restrictions before setting up every model.",
   "Finish in coherency and follow the setup restrictions. Do not add another move unless a rule allows it."
  ],
  "why": "Disembarking and arriving are move types here, not a free extra movement step after the rest of your army has moved."
 },
 "movement-end": {
  "intro": "Once every unit has had its movement choice, wrap up the phase.",
  "actions": [
   "Check that every unit has been selected, including those remaining stationary.",
   "Resolve end-of-Movement abilities and any effects that were waiting for this moment."
  ],
  "why": "An effect that happens after one unit moves is not the same as an end-of-phase effect."
 },
 "shooting-start": {
  "intro": "Before choosing a shooter, check your opening abilities and think about your firing order.",
  "actions": [
   "Resolve start-of-Shooting abilities.",
   "Consider whether one unit can help another by shooting first. Check the exact ability rather than assuming the benefit applies."
  ],
  "why": "Some shooting abilities set up a later attack. The firing order can make a difference."
 },
 "shooting-select": {
  "intro": "Pick a unit that has not shot yet, then check which of its weapons can attack.",
  "actions": [
   "Check the shooting type your unit can use. Normal shooting requires it to be unengaged and not to have Advanced.",
   "An unengaged unit that Advanced can use Assault shooting if it has an Assault weapon; only its Assault weapons can fire. Falling Back normally prevents shooting unless a rule makes an exception.",
   "For each weapon, check target, range and visibility. Blast weapons cannot target an engaged enemy Monster or Vehicle. Range and visibility may come from different models in the same target unit."
  ],
  "why": "Your earlier movement choices matter here. Engaged units and indirect attacks also have their own shooting rules."
 },
 "shooting-attacks": {
  "intro": "Work through one weapon profile at a time. Keep its characteristics and any weapon abilities beside your dice.",
  "actions": [
   "Use the weapon’s Attacks (A) value to find its attack dice. Check cover for each attacking model and keep attacks facing cover separate. Ignores Cover has no effect against a unit with Stealth.",
   "Roll one D6 per attack to hit: an unmodified 1 fails and an unmodified 6 is a Critical Hit. Otherwise, match or beat Ballistic Skill (BS) for shooting, or Weapon Skill (WS) for melee, after modifiers. Apply any specific exception.",
   "Roll one D6 for each hit to wound: an unmodified 1 fails and an unmodified 6 is a Critical Wound. Otherwise, compare the weapon’s Strength (S) with the target’s Toughness (T) on the Wound-roll table, applying relevant modifiers and exceptions.",
   "The defender sets up their allocation groups and declares the order, then rolls one Save for each wound. AP affects armour saves; an invulnerable save can apply as described in the rules.",
   "Work through Save results from lowest to highest. In the current allocation group, choose a model that has already lost wounds if possible. For each unsaved attack, apply the weapon’s Damage (D) to that model. Apply any relevant damage-prevention rules, remove models that reach 0 wounds, and continue through the allocation groups."
  ],
  "why": "Hit rolls, Wound rolls and Save rolls answer different questions. Finish each stage before moving to the next.",
  "example": "With BS 3+ and no modifiers or special rules, a Hit roll of 4 hits. It still needs a successful Wound roll before the defender makes a Save."
 },
 "shooting-after": {
  "intro": "The unit has finished shooting. Check its after-shooting effects before you choose another shooter.",
  "actions": [
   "Resolve any abilities triggered by that unit finishing its shooting.",
   "After Normal or Assault shooting, that unit cannot start an action for the rest of the phase.",
   "If another unit can shoot, choose it and repeat. Otherwise, continue to End of Shooting."
  ],
  "why": "An after-shooting effect may help your next unit. It cannot normally wait until the end of the phase."
 },
 "shooting-end": {
  "intro": "Finished shooting? Check the end-of-phase abilities before moving on to charges.",
  "actions": [
   "Resolve effects that specifically happen at the end of the Shooting phase.",
   "Resolve end-of-phase checks while until-end-of-phase effects still apply, then let those effects expire. Keep longer effects in mind for the next phase."
  ],
  "why": "A rule lasting until the end of the turn keeps working after Shooting ends."
 },
 "charge-start": {
  "intro": "Check your charge options before picking up the dice.",
  "actions": [
   "Resolve start-of-Charge abilities.",
   "Look back at your movement choices. An Advance or Fall Back normally prevents a charge unless another rule allows it."
  ],
  "why": "Rolling well does not make an otherwise illegal charge legal."
 },
 "charge-declare": {
  "intro": "Choose a unit that can charge, then roll to find out how far its charge move can be.",
  "actions": [
   "Pick a unit that has not declared a charge this phase. It normally must be unengaged, must not have Advanced or Fallen Back, and needs an enemy unit within 12″.",
   "Roll 2D6. The total is the maximum distance of its charge move.",
   "Next, check the targets and whether you can make a legal move. In this sequence, the detailed target selection happens after the roll."
  ],
  "why": "The declaration, the roll and the completed move are separate parts of a charge.",
  "example": "A 3 and a 4 give a maximum charge move of 7″. You still need a legal route and final position; the roll alone does not guarantee a successful charge."
 },
 "charge-move": {
  "intro": "Use the charge roll to check where the unit can legally finish before moving any models.",
  "actions": [
   "Choose charge targets within both 12″ and the rolled maximum distance.",
   "Check the whole move: the unit must finish engaged with every charge target and no non-target enemy unit, while meeting model-level movement and coherency requirements.",
   "If no legal move is possible, do not move the unit. You may also choose not to move. After a completed charge move, the unit gains Fights First until the turn ends.",
   "Resolve any after-charge effects, then choose another charging unit if you want to."
  ],
  "why": "A successful charge needs a legal final position, not just enough inches on the dice."
 },
 "charge-end": {
  "intro": "Wrap up the charges before the Fight phase begins.",
  "actions": [
   "Resolve end-of-Charge abilities.",
   "Remember which units completed charge moves and gained Fights First. A declaration on its own does not grant it."
  ],
  "why": "Fight begins with its own opening and Pile In steps. Do not jump straight to rolling melee attacks."
 },
 "fight-start": {
  "intro": "Both players take part in Fight, even during the other player’s turn.",
  "actions": [
   "Resolve start-of-Fight abilities.",
   "Follow the separate steps: Pile In, resolve fights, then Consolidate."
  ],
  "why": "This is not a phase where only the active player gets to attack."
 },
 "fight-pile": {
  "intro": "First, both players make any pile-in moves they choose with units allowed to do so.",
  "actions": [
   "The player whose turn it is resolves their pile-ins first, followed by the other player.",
   "A pile-in is normally up to 3″. Select its targets first; models already in base contact cannot move. Moved models must finish closer to the closest selected target and engaged with it if possible.",
   "The unit must finish engaged and in coherency. Each unit can pile in only once in this step."
  ],
  "why": "Pile In is a separate step. Do not repeat it every time a unit is selected to fight."
 },
 "fight-resolve": {
  "intro": "Now choose units to fight in the correct order, finishing one unit’s attacks before selecting another.",
  "actions": [
   "Start with the player whose turn it is and alternate eligible Fights First units. If a player has none to choose, the other player chooses.",
   "When no eligible Fights First units remain, the player whose selection is next starts the remaining combats. Keep alternating eligible units. Return to Fights First if a new eligible Fights First unit appears.",
   "For each selected unit, check which models and melee weapons can attack, then work through Hit rolls, Wound rolls, Save rolls and damage.",
   "Keep going until all eligible units have been selected. A unit cannot be selected to fight again just because it has more than one melee weapon."
  ],
  "why": "Fights First changes the selection order; it does not let an otherwise ineligible unit fight."
 },
 "fight-consolidate": {
  "intro": "Once the fight selections are finished, work through the separate consolidation step.",
  "actions": [
   "The active player resolves their chosen consolidations, then the other player. A consolidation is normally up to 3″ for a unit that was eligible to fight.",
   "Choose the required mode in order: stay with an ongoing combat, engage a nearby enemy, or move toward a nearby objective if the earlier modes do not apply.",
   "In Ongoing consolidation, each model that started engaged with an enemy unit must stay engaged with that enemy unit. Keep coherency. Your opponent selects each engaged enemy unit that has not fought, one at a time; it becomes eligible and fights."
  ],
  "why": "Consolidation is not a free move in any direction. The required mode and destination depend on the unit’s position."
 },
 "fight-end": {
  "intro": "Check the end-of-Fight rules before you pass the turn.",
  "actions": [
   "Resolve end-of-Fight abilities.",
   "Clear effects that end with this phase. Keep effects that last longer until their stated end point."
  ],
  "why": "End of Fight, end of turn and end of battle round are separate timings."
 },
 "turn-end": {
  "intro": "Before the other player starts, finish the end-of-turn checks.",
  "actions": [
   "Resolve non-mission end-of-turn rules, then follow the mission’s end-of-turn instructions.",
   "Check coherency. Units out of coherency must remove models until they are coherent again. Those removals do not trigger “when destroyed” effects.",
   "Pass the turn only after these checks are finished."
  ],
  "why": "The end of the Fight phase does not automatically finish every end-of-turn requirement."
 },
 "round-end": {
  "intro": "Both players have taken a turn. Finish the battle-round effects before starting another round.",
  "actions": [
   "Resolve end-of-battle-round rules, then the mission’s instructions for this timing.",
   "Check whether the mission ends the battle here. If it continues, begin the next round with the same first-player order."
  ],
  "why": "Some resources and effects last for a whole battle round, rather than a single player’s turn."
 }
};
 const learningGlossary=[
 [
  [
   "Command Points (CP)",
   "Points you spend on Stratagems. Check each Stratagem’s cost and timing."
  ],
  [
   "Leadership (Ld)",
   "The number a Leadership roll must meet or beat. Battle-shock uses a Leadership roll."
  ],
  [
   "Battle-shock",
   "A condition that limits a unit’s objective control, actions and access to your Stratagems."
  ]
 ],
 [
  [
   "Move (M)",
   "The distance a Normal move can cover. An Advance adds a D6 roll to it."
  ],
  [
   "Coherency",
   "The spacing that keeps a unit together. For a unit with more than one model, every model must be within 2″ horizontally and 5″ vertically of another model, and within 9″ horizontally and 5″ vertically of every other model in its unit."
  ],
  [
   "Fall Back",
   "A move for an engaged unit. Its restrictions still matter in later phases."
  ]
 ],
 [
  [
   "Attacks (A)",
   "How many attacks a weapon makes. Some profiles use a dice roll for this value."
  ],
  [
   "Ballistic Skill (BS)",
   "The number a ranged Hit roll must normally meet or beat. Melee attacks use Weapon Skill (WS)."
  ],
  [
   "Strength (S) and Toughness (T)",
   "Compare these on the Wound-roll table to find the required result."
  ],
  [
   "Armour Penetration (AP)",
   "A modifier to the armour Save roll. An invulnerable save is handled separately."
  ],
  [
   "Damage (D)",
   "The wounds an unsaved attack removes from the selected model."
  ]
 ],
 [
  [
   "Charge roll",
   "Roll 2D6 to find the maximum distance for a charge move."
  ],
  [
   "Engaged",
   "A position where enemy models are within engagement range. It affects which moves and attacks are allowed."
  ],
  [
   "Charge move",
   "The move after the charge roll. Its targets, route and final position must all be legal."
  ]
 ],
 [
  [
   "Fights First",
   "A priority in choosing units to fight. The unit must still be eligible."
  ],
  [
   "Pile In",
   "A separate movement step before the Fight step, with its own targets and positioning rules."
  ],
  [
   "Consolidate",
   "A separate movement step after the Fight step. Its required mode depends on nearby enemies and objectives."
  ]
 ]
];
 function learningStep(step,state){
  const original=getSteps(state,{applyOverrides:false}).find(item=>item.id===step.id),note=learningLessons[step.id];
  const unchanged=!!note&&original?.body===step.body;
  const actions=unchanged?[...note.actions]:['Read the maintained step reminder above.','Work through its instructions before moving on.'];
  const perspective=state.turn==='opponent'?(state.phase===4?'You both take part in Fight, even during your opponent’s turn.':step.id==='command-cp'?'You both gain CP here, whoever is taking the turn.':"It’s your opponent’s turn. They work through this step; your army’s response rules are below."):'';
  const repeat=state.turn==='you'?({'shooting-after':{id:'shooting-select',label:'Choose another shooting unit'},'charge-move':{id:'charge-declare',label:'Choose another charging unit'},'movement-arrivals':{id:'movement-select',label:'Return to movement choices'}}[step.id]||null):null;
  return {intro:unchanged?note.intro:step.body,why:unchanged&&original.why===step.why?note.why:step.why,actions,perspective,example:unchanged?note.example||'':'',repeat,glossary:learningGlossary[state.phase]||[]};
 }

 const stepOverrides=new Map();
 const applyStep=step=>{const data=stepOverrides.get(step.id);if(!data)return step;const result={...step};for(const key of ['title','body','why','question','answer','section','sourceIds','status','sourceUrl','sourceLabel'])if(data[key]!==undefined)result[key]=data[key];return result;};
 const api={learningStep,isDeepStrike,guideReminders,guideRule,guideSettings,guideMeta,ruleGuideMeta,stepOverrides,applyStep,timingWindows,ruleTimings,timingsFor,ruleMatchesContext,timingLabel,ruleTimingLabel,timingMatches,fightMovementWindows,ruleMemberships,ruleFactions,ruleDetachments,ruleInFaction,ruleInArmy,factionMatches,armyDetachments,enhancementEquipped,catalog,aliases,unitInfo,unitInRule,unitHasRule,revision,sources,categories,phases,abilities,prebattle,getSteps,forStep,matches,isAeldari};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.WarPlanLessons=api;
})(typeof window!=='undefined'?window:globalThis);
