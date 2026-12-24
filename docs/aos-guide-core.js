/* AoS 4th-edition pilot: original study prompts, not a rules engine. */
(function(root){
 'use strict';
 const coreUrl='https://wahapedia.ru/aos4/the-rules/the-core-rules/';
 const factionUrls={Seraphon:'https://wahapedia.ru/aos4/factions/seraphon/','Stormcast Eternals':'https://wahapedia.ru/aos4/factions/stormcast-eternals/'};
 const version='aos4-guide-pilot-2026-12-23.1';
 const phases=[['deployment','Deployment'],['round','Start of battle round'],['start','Start of turn'],['hero','Hero phase'],['movement','Movement phase'],['shooting','Shooting phase'],['charge','Charge phase'],['combat','Combat phase'],['end','End of turn']].map(([id,name])=>({id,name}));
 function card(id,title,phase,summary,extra={}){return {id,title,phase,summary,type:'Core rule',owner:'any',window:'during',trigger:'Check eligibility in the reference before resolving.',cost:null,frequency:'Check the reference',target:'Confirm eligible targets in the linked rules',duration:'As stated in the reference',source:coreUrl,...extra};}
 const rules=[
  card('deploy','Confirm your battle setup','deployment','Agree the battlepack and battleplan, terrain, deployment, general, regiments, formations and chosen lores. Record reserves and pre-battle selections.',{window:'before'}),
  card('priority','Decide who takes the first turn','round','For round one, check who finished deploying first and the battlepack’s first-turn instructions. In later rounds, resolve priority; on a tied priority roll, the previous round’s first player decides. Choose the first player below.',{window:'start'}),
  card('cp','Gain command points','round','After priority, identify the player with fewer victory points; a tie has no underdog. Each player gains 4 CP, with 1 extra for the underdog. Apply any battlepack exceptions.',{window:'start'}),
  card('start-turn','Check expiring effects','start','Remove effects that end at the start of this turn before applying later bonuses. Keep effects whose duration has not ended. Resolve applicable start-of-turn abilities in their printed order.',{window:'start'}),
  card('battle-tactics','Check battle-tactic decisions','start','If your battlepack requires a battle-tactic choice or declaration at this timing, resolve it now. Otherwise review the requirements on your selected cards. Follow your actual battlepack; this guide does not draw cards or assume a tactics format.',{window:'start',owner:'you',trigger:'Your battlepack requires a tactic decision at the start of your turn.'}),
  card('rally','Rally','hero','If a friendly unit is not in combat, consider Rally to heal damage or return models. Use the rally rolls and Health costs in the command reference.',{type:'Command',cost:1,frequency:'Once per phase, army; one command per unit per phase'}),
  card('intervene','Magical Intervention','hero','Magical Intervention lets an eligible friendly wizard or priest attempt a spell, prayer or banishment as in your hero phase. Casting and chanting rolls suffer -1.',{owner:'opponent',type:'Command',cost:1,frequency:'Once per phase, army; one command per unit per phase'}),
  card('unbind','Check unbinding','hero','When an enemy declares a spell, check your wizards’ unbinding range, visibility requirements and remaining power before deciding whether to react.',{owner:'opponent',window:'reaction',trigger:'An enemy declares a spell.'}),
  card('double','At the Double','movement','At the Double replaces the run roll with +6" to Move for that run. Check restrictions on shooting and charging after running.',{owner:'you',window:'reaction',trigger:'You declare a RUN ability.',type:'Command',cost:1}),
  card('redeploy','Redeploy','movement','Redeploy allows an unengaged friendly unit to move up to D6". That move cannot pass through or finish within enemy combat range.',{owner:'opponent',type:'Command',cost:1,frequency:'Once per phase, army; one command per unit per phase'}),
  card('cover-fire','Covering Fire','shooting','Covering Fire can let a friendly unit shoot the closest eligible enemy target with -1 to hit. Check that the firing unit is not in combat and did not run this turn.',{owner:'opponent',type:'Command',cost:1}),
  card('reroll-charge','Forward to Victory','charge','Forward to Victory allows the charging unit to re-roll its charge roll.',{window:'reaction',trigger:'You declare a CHARGE ability.',type:'Command',cost:1}),
  card('counter-charge','Counter-charge','charge','Counter-charge lets a friendly unit that is not in combat use a charge ability as if it were your charge phase.',{owner:'opponent',type:'Command',cost:2}),
  card('attack-command','All-out Attack','any','When declaring an ATTACK ability, consider +1 to hit. In this reviewed rules snapshot, the attacker also suffers -1 to saves for the rest of the turn. Confirm the full command before committing.',{phases:['shooting','combat'],type:'Command',cost:1,window:'reaction',trigger:'You declare an ATTACK ability.'}),
  card('defence-command','All-out Defence','any','A unit targeted by an enemy ATTACK ability may receive +1 to saves until that attack ability finishes.',{phases:['shooting','combat'],type:'Command',cost:1,window:'reaction',trigger:'An opponent declares an ATTACK ability targeting your unit.'}),
  card('end-turn','Score objectives and battle tactics','end','Resolve end-of-turn abilities, check control scores, and score the battleplan and battle tactics at their stated timings. Review expiring effects; this guide does not calculate victory points.',{window:'end'}),
  card('power-through','Power Through','end','Power Through requires your unit to have charged this turn and an enemy in combat with a lower Health characteristic. Check the command’s damage and movement restrictions before resolving.',{type:'Command',cost:1,window:'end'}),
  card('round-end','Clear unspent command points','end','After the second player’s turn, resolve end-of-battle-round effects and discard unspent command points. Use the battlepack to decide whether the game ends before advancing.',{window:'roundEnd',lastTurn:true}),
  card('rules-one','Check command and ability limits','reference','Each unit normally uses only one command per phase; each command is normally used only once by your army per phase. Check the Rules of One and specific exceptions.',{type:'Core reference',window:'reference'}),
 ];
 function factionCard(faction,id,title,phase,summary,extra={}){return card(id,title,phase,summary,{faction,type:'Army ability',source:factionUrls[faction],...extra});}
 rules.push(
  factionCard('Seraphon','great-plan','Interpret the Great Plan','deployment','Keep the three stages chosen during army composition beside your roster. The guide does not infer stage selections from free text.',{window:'before'}),
  factionCard('Seraphon','will-old-ones','Will of the Old Ones','deployment','Use Will of the Old Ones to choose your opening asterism. Keep a record of the asterisms you have witnessed.',{window:'during',frequency:'Once per battle, army',limit:'battle'}),
  factionCard('Seraphon','heed-stars','Heed the Stars','start','For each chosen stage whose condition is now met and has not already been completed, consider Heed the Stars and witness an asterism. Multiple stages can be completed at this timing.',{window:'start',frequency:'Each newly completed stage',trigger:'Start of either player’s turn; a chosen stage condition is met.'}),
  factionCard('Seraphon','coils','Coils of Sotek','hero','If Coils of Sotek has been witnessed, select a friendly Seraphon unit, then an enemy in combat with it. The enemy’s melee Attacks are reduced by 1 while in combat with the target this turn. Three witnessed asterisms permit a second friendly target.',{frequency:'Once per battle round, army',duration:'Rest of turn',limit:'round',condition:'Coils of Sotek has been witnessed.'}),
  factionCard('Seraphon','eye','Eye of Tepok','hero','If Eye of Tepok has been witnessed, select a friendly Seraphon unit. Its next casting or chanting roll this turn gains an extra die, up to three, then discards one chosen die. Three witnessed asterisms permit a second target.',{frequency:'Once per battle round, army',duration:'Next qualifying roll this turn',limit:'round',condition:'Eye of Tepok has been witnessed.'}),
  factionCard('Seraphon','rays','Rays of Chotec','movement','If Rays of Chotec has been witnessed, a selected friendly Seraphon unit can shoot and/or charge after running this turn. Three witnessed asterisms permit a second target.',{frequency:'Once per battle round, army',duration:'Rest of turn',limit:'round',condition:'Rays of Chotec has been witnessed.'}),
  factionCard('Seraphon','jaws','Jaws of Itzl','combat','If Jaws of Itzl has been witnessed, select a friendly Seraphon unit. While within 6" of a damaged enemy this turn, its Companion weapons gain +1 Attack; a Monster also gains +1 Damage with those weapons. Three witnessed asterisms permit a second target.',{frequency:'Once per battle round, army',duration:'Rest of turn',limit:'round',condition:'Jaws of Itzl has been witnessed; target must meet the proximity condition.'}),
  factionCard('Seraphon','agile','Agile Skirmishers','end','With Swiftfeather Warhost, pick up to three friendly Seraphon units not in combat. Each may move D6" without moving into or ending in combat.',{formation:'Swiftfeather Warhost',type:'Formation ability',owner:'you',window:'end',frequency:'Once per turn, army'}),
  factionCard('Seraphon','stalkers','Stealthy Stalkers','hero','With Shadowstrike Warhost, select a terrain feature. Until your next turn starts, non-Monster Seraphon units with every model within 1" of it are visible only to enemies in their combat range.',{formation:'Shadowstrike Warhost',type:'Formation ability',owner:'you',frequency:'Once per turn, army'}),
  factionCard('Seraphon','bastions','Living Bastions','reference','With Thunderquake Warhost, friendly Seraphon units wholly within 12" of a friendly Seraphon Monster have Ward (6+).',{formation:'Thunderquake Warhost',type:'Formation ability',window:'reference'}),
  factionCard('Seraphon','beasthandlers','Expert Beasthandlers','reference','With Brightfang Warhost, friendly Seraphon spells and prayers can affect your Seraphon Companion weapons.',{formation:'Brightfang Warhost',type:'Formation ability',window:'reference'}),
  factionCard('Stormcast Eternals','celestial','The Celestial Realm','deployment','The Celestial Realm deployment ability requires more friendly Stormcast units already on the battlefield than in reserve. Check that condition before putting another undeployed unit in the Celestial Realm.',{window:'during'}),
  factionCard('Stormcast Eternals','finest','Their Finest Hour','hero','Choose a friendly Stormcast unit that has not used Their Finest Hour this battle. It gains +1 to wound for combat attacks and +1 to saves for the rest of this turn. Keep track of the chosen unit separately.',{owner:'you',frequency:'Once per turn, army; each chosen unit once per battle',duration:'Rest of turn'}),
  factionCard('Stormcast Eternals','scions','Scions of the Storm','movement','For each eligible unit in the Celestial Realm, consider Scions of the Storm. Set it up more than 9" from enemies, observing reserves and setup restrictions.',{owner:'you'}),
  factionCard('Stormcast Eternals','heavens','Heavens-sent','movement','Heavens-sent costs 1 CP. Choose a destroyed non-Unique Stormcast Infantry or Cavalry unit that started with at least two models. Its replacement has half its starting models, rounded up, and is set up more than 9" from enemies.',{owner:'you',cost:1,type:'Army command',frequency:'Once per battle, army',limit:'battle',condition:'Destroyed eligible unit; confirm keywords and original model count.'}),
  factionCard('Stormcast Eternals','aura','Ancient Aura','hero','Ancient Aura grants a chosen friendly Ruination Chamber unit Ward (5+) for the rest of this turn.',{formation:'Sentinels of the Bleak Citadels',type:'Formation ability',frequency:'Once per turn, army'}),
  factionCard('Stormcast Eternals','manoeuvres','Peerless Manoeuvres','movement','Peerless Manoeuvres requires an unengaged Vanguard Chamber unit that has not used a Move ability this turn. On 3+, remove and set it up again more than 9" from enemies.',{formation:'Vanguard Wing',type:'Formation ability',owner:'you',frequency:'Once per turn, army'}),
  factionCard('Stormcast Eternals','sync-strikes','Synchronised Strikes','reference','Thunderhead Host gives Warrior Chamber combat attacks +1 to hit while the unit is wholly within 12" of a friendly non-Hero, non-Beast Stormcast unit without the Warrior Chamber keyword.',{formation:'Thunderhead Host',type:'Formation ability',window:'reference'}),
  factionCard('Stormcast Eternals','oncoming','Oncoming Storm','combat','Oncoming Storm requires an Extremis Chamber unit that charged this turn. On 3+, it gains Strike-first for the rest of this turn.',{formation:'Lightning Echelon',type:'Formation ability',frequency:'Once per turn, army'}),
  factionCard('Stormcast Eternals','cycle','Cycle of the Storm','end','Cycle of the Storm can return one slain model to a friendly Sacrosanct Chamber unit that had models slain this turn.',{formation:'Sacrosanct Convocation',type:'Formation ability',owner:'you',window:'end',frequency:'Once per turn, army'})
 );
 const unitRules={
  'Slann Starmaster':[
   card('guided-stars','Consider your Slann’s predicted manoeuvres','round','If you have witnessed at least four asterisms, Guided by the Stars lets up to three unengaged friendly Seraphon units use Normal Move as if it were your movement phase.',{window:'start',frequency:'Once per battle, army',limit:'battle',limitId:'guided-stars',condition:'Four or more asterisms witnessed.'}),
   card('attendants','Consider ritual points to support your Slann’s spell','hero','Priestly Attendants can spend ritual points from a visible friendly Seraphon Priest within 12" of this Slann, adding 1 to its casting roll per point spent. Use at most once for each spell ability.',{owner:'you',window:'reaction',trigger:'This Slann declares a spell in your turn.',frequency:'Once per spell ability'}),
   card('will-slann','Cast Will of the Slann to help contest an objective','hero','Casting value 6. Until your next turn begins, while this Slann contests an objective, other visible friendly Seraphon units wholly within 9" of it also count as contesting that objective.',{owner:'you',type:'Spell',duration:'Until start of your next turn'})
  ],
  'Kroxigor':[
   card('charge-breakers','Check whether your Kroxigor can blunt a charge','charge','If this unit did not charge this turn and is in combat with an enemy that did, Charge Breakers allows up to a 3" move ending in combat with a charging enemy. If it does so, its melee weapons gain +1 Damage for the turn.',{frequency:'Once per turn, army'}),
   card('thick-scales','Remember Thick Scales against shooting','reference','Shooting attacks targeting this Kroxigor unit reduce their ranged weapon Rend by 1.',{window:'reference'})
  ],
  'Liberators':[
   card('stalwart','Remember your Liberators’ home-territory control','reference','Stalwart Defenders adds 3 to this unit’s control score while it contests an objective wholly within friendly territory.',{window:'reference'})
  ],
  'Saurus Astrolith Bearer':[
   card('revivify','Add the Astrolith Bearer’s rally support','hero','Revivifying Energies adds three rally dice when a friendly Seraphon unit wholly within 12" of this bearer uses Rally.',{window:'reaction',trigger:'A qualifying friendly unit uses Rally.'}),
   card('cupped-hands','Consider shielding a unit from a non-Core ability','any','Cupped Hands of the Old Ones can protect a visible friendly Seraphon unit wholly within 12" when it is targeted by a non-Core ability. Roll a die and add the number of witnessed asterisms; on 6+, that ability has no effect on the target.',{phases:phases.map(p=>p.id),window:'reaction',trigger:'A qualifying friendly unit is targeted by a non-Core ability.',frequency:'Once per turn, army'})
  ],
  'Skinks':[
   card('skirmishers','Use your Skinks to draw an enemy pile-in','combat','Cunning Skirmishers targets an enemy non-Monster, non-War Machine unit in combat with these Skinks. While it stays in combat with them this turn, that enemy must target these Skinks with its pile-in moves.',{frequency:'Once per turn, army',duration:'Rest of turn'})
  ],
  'Saurus Oldblood on Carnosaur':[
   card('inspire','Consider inspiring nearby units after the Carnosaur fights','combat','Declare Inspire Carnage with this unit’s Fight ability. After it resolves, choose up to three other visible friendly Seraphon units in combat and wholly within 12". Each can pile in, then pick an enemy in combat and roll D3; on 2+, that enemy suffers mortal damage equal to the roll.',{window:'reaction',trigger:'You declare Fight for this Oldblood.',frequency:'Once per turn, army'}),
   card('frenzy','Check whether a kill has roused Crimson Frenzy','combat','For the rest of this turn, this Carnosaur’s Companion attacks gain +1 to hit while any enemy unit has been destroyed this turn.',{frequency:'Once per turn, army',condition:'The hit bonus applies while an enemy unit has been destroyed this turn; activation can precede that condition.',duration:'Rest of turn'}),
   card('bloodroar','Remember the control penalty after your Carnosaur charges','reference','Bloodroar reduces enemy non-Monster control scores by 5 while in combat with this Carnosaur if it charged this turn. Also check the Battle Damaged rule when it has at least 10 damage points.',{window:'reference'})
  ],
  'Aggradon Lancers':[
   card('shredding','Resolve your Aggradons’ charge damage','charge','If these Aggradons charged this phase, Shredding Charge can target an enemy within 1". Roll for each model within 3" of that enemy, adding 1 against Infantry; each 4+ inflicts one mortal damage.',{frequency:'Once per turn, army',condition:'This unit charged this phase.'}),
   card('slaughter-heal','Remember to heal your Aggradons after fighting','combat','Invigorated by Slaughter heals this unit D3 after its Fight ability finishes.',{window:'reaction',trigger:'This unit has resolved a Fight ability.'})
  ],
  'Saurus Warriors':[
   card('cohorts','Remember your Warriors’ defensive formation','reference','Ordered Cohorts grants +1 to this unit’s save rolls while it has not charged in the current turn.',{window:'reference'})
  ],
  'Realmshaper Engine':[
   card('realmshaping','Consider obscuring another terrain feature','hero','With a friendly Seraphon Wizard within 3" of this Engine, Focused Realmshaping can target another terrain feature within 24". On 3+, that feature gains Obscuring for the rest of the battle.',{owner:'you',condition:'A friendly Seraphon Wizard is within 3" of the Engine.',duration:'Rest of battle'}),
   card('edifice','Identify enemies near your Realmshaper','combat','Sacred Edifice targets each enemy unit within 9" of this Engine. Friendly Seraphon combat attacks against those enemies gain +1 to hit for the rest of the turn.',{duration:'Rest of turn'})
  ],
  'Vindictors':[
   card('shieldwall','Try to strike first against a charging enemy','combat','Hold the Shieldwall applies if these Vindictors did not charge this turn and are in combat with an enemy that did. On 4+, they gain Strike-first for the rest of the turn.',{condition:'Did not charge this turn; in combat with an enemy that charged.',duration:'Rest of turn'})
  ],
  'Lord-Relictor':[
   card('mortis','Remember your Lord-Relictor’s prayer bonus','reference','Mortis Priest grants this Lord-Relictor +1 to chanting rolls.',{window:'reference'})
  ],
  'Annihilators':[
   card('impact','Resolve the impact of your arriving Annihilators','movement','If this unit arrived using Scions of the Storm this turn, Blazing Impact can target up to three enemies within 10". Roll D3 for each; on 2+, it suffers mortal damage equal to the roll.',{owner:'you',condition:'This unit was set up using Scions of the Storm this turn.'}),
   card('brace','Try to slow an enemy that charged your Annihilators','charge','Brace for Impact targets an enemy that charged this turn and is in combat with this unit. Roll one die for each Annihilator; any 6 gives that enemy Strike-last for the rest of the turn.',{condition:'An enemy in combat with this unit charged this turn.',duration:'Rest of turn'})
  ],
  'Prosecutors':[
   card('ruination','Consider resisting a non-Core ability','any','When these Prosecutors are targeted by a non-Core ability, their Ruination Chamber reaction can ignore that ability’s effect on them on a 4+.',{phases:phases.map(p=>p.id),window:'reaction',trigger:'This unit is targeted by a non-Core ability.',frequency:'Once per turn, army'}),
   card('heralds','Remember your Prosecutors’ charge dice and coherency','reference','Heralds of Righteousness adds one charge die, up to three dice. Dispersed Formation gives these Prosecutors a 2" coherency range.',{window:'reference'})
  ],
  'Knight-Arcanum':[
   card('loreseekers','Remember your Knight-Arcanum’s manifestation protection','reference','Indomitable Loreseekers improves this unit’s summoning casts and banishment rolls by 1. Check its restrictions on enemy manifestation movement and Ward (4+) against manifestation mortal damage.',{window:'reference'})
  ]
 };
 const unitAbilityNames={
  'guided-stars':'Guided by the Stars','attendants':'Priestly Attendants','will-slann':'Will of the Slann',
  'charge-breakers':'Charge Breakers','thick-scales':'Thick Scales','stalwart':'Stalwart Defenders',
  'revivify':'Revivifying Energies','cupped-hands':'Cupped Hands of the Old Ones','skirmishers':'Cunning Skirmishers',
  'inspire':'Inspire Carnage','frenzy':'Crimson Frenzy','bloodroar':'Bloodroar / Battle Damaged',
  'shredding':'Shredding Charge','slaughter-heal':'Invigorated by Slaughter','cohorts':'Ordered Cohorts',
  'realmshaping':'Focused Realmshaping','edifice':'Sacred Edifice','shieldwall':'Hold the Shieldwall','mortis':'Mortis Priest',
  'impact':'Blazing Impact','brace':'Brace for Impact','ruination':'Ruination Chamber',
  'heralds':'Heralds of Righteousness / Dispersed Formation','loreseekers':'Indomitable Loreseekers'
 };
 const unitFactions=Object.fromEntries([['Seraphon',['Slann Starmaster','Kroxigor','Saurus Astrolith Bearer','Skinks','Saurus Oldblood on Carnosaur','Aggradon Lancers','Saurus Warriors','Realmshaper Engine']],['Stormcast Eternals',['Liberators','Knight-Arcanum','Vindictors','Lord-Relictor','Annihilators','Prosecutors']]].flatMap(([faction,names])=>names.map(name=>[name,faction])));
 const slug=s=>s.replace(/[^a-zA-Z0-9]+/g,'-').replace(/^-|-$/g,'');
 function allCards(army){
  const result=rules.filter(r=>(!r.faction||r.faction===army.faction)&&(!r.formation||r.formation===army.battleFormation)).map(r=>({...r,key:r.id}));
  for(const u of army.units){if(unitFactions[u.name]!==army.faction)continue;for(const r of unitRules[u.name]||[])result.push({...r,key:r.id+':'+u.id,unitId:u.id,unitName:u.name,unitLabel:u.name+(army.units.filter(other=>other.name===u.name).length>1?' '+(army.units.filter(other=>other.name===u.name).findIndex(other=>other.id===u.id)+1):''),abilityName:unitAbilityNames[r.id]||r.title,type:r.type==='Core rule'?'Unit ability':r.type,source:factionUrls[army.faction]+slug(u.name)});}
  return result;
 }
 function cards(army,session){return allCards(army).filter(r=>(r.phase===session.phase||(r.phases||[]).includes(session.phase))&&(r.owner==='any'||r.owner===session.turn)&&(!r.lastTurn||session.slot===1));}
 function references(army){return allCards(army).filter(r=>r.phase==='reference');}
 function coverage(army){return {units:army.units.filter(u=>unitFactions[u.name]!==army.faction),selections:army.units.filter(u=>u.enhancement),formation:!!army.battleFormation&&!rules.some(r=>r.formation===army.battleFormation&&r.faction===army.faction)};}
 const coreListId='aos-core-learning';
 const isCoreArmy=army=>army?.gameSystem==='aos'&&army.origin==='aos-core-learning'&&army.faction==='Core rules'&&Array.isArray(army.units)&&army.units.length===0;
 const newCoreArmy=()=>({gameSystem:'aos',origin:'aos-core-learning',name:'Learn the AoS core rules',faction:'Core rules',units:[]});
 function snapshot(army){return {...(isCoreArmy(army)?{origin:'aos-core-learning'}:{}),gameSystem:'aos',name:army.name,faction:army.faction,battleFormation:army.battleFormation||'',battlepack:army.battlepack||'',notes:army.notes||'',units:army.units.map(u=>({id:u.id,name:u.name,catalogUnitId:u.catalogUnitId||null,regiment:u.regiment||'',enhancement:u.enhancement||'',notes:u.notes||'',modelCount:u.modelCount??null,general:!!u.general,reinforced:!!u.reinforced}))};}
 function create(army,mode='quick'){if(isCoreArmy(army)&&mode!=='learn')throw Error('Choose an army list for Quick guide.');if(army?.gameSystem!=='aos'||(!isCoreArmy(army)&&!Object.hasOwn(factionUrls,army.faction))||!Array.isArray(army.units)||(!isCoreArmy(army)&&!army.units.length)||army.units.length>200||army.units.some(u=>!u||typeof u.id!=='string'||typeof u.name!=='string'))throw Error('Choose a saved Seraphon or Stormcast Eternals list.');return {version,mode:mode==='learn'?'learn':'quick',army:snapshot(army),round:1,phase:'deployment',turn:'you',first:null,slot:0,reviewed:{},used:{},history:[],notes:'',finished:false};}
 const scope=s=>[s.round,s.slot,s.turn,s.phase].join(':');
 function next(s){if(s.finished)return;if(s.phase==='round'&&!['you','opponent'].includes(s.first))throw Error('Choose who takes the first turn this round.');s.history.push({round:s.round,phase:s.phase,turn:s.turn,first:s.first,slot:s.slot,finished:s.finished});s.history=s.history.slice(-150);if(s.phase==='deployment')s.phase='round';else if(s.phase==='round'){s.turn=s.first;s.phase='start';}else if(s.phase==='end'){if(s.slot===0){s.slot=1;s.turn=s.first==='you'?'opponent':'you';s.phase='start';}else{s.round++;s.phase='round';s.slot=0;s.first=null;}}else{s.phase=phases[phases.findIndex(p=>p.id===s.phase)+1].id;}return s;}
 function back(s){const previous=s.history.pop();if(previous)Object.assign(s,previous);return s;}
 function usageKey(r,s){return (r.limit==='round'?'round:'+s.round:'battle')+':'+(r.limitId||r.id);}
 function toggleUse(r,s){if(!r.limit)return;const key=usageKey(r,s);if(s.used[key])delete s.used[key];else s.used[key]={round:s.round,turn:s.turn,unitId:r.unitId||null};}
 function restore(value){if(!value||value.version!==version||(!isCoreArmy(value.army)&&!Object.hasOwn(factionUrls,value.army?.faction))||value.army.gameSystem!=='aos'||!Array.isArray(value.army.units)||(!isCoreArmy(value.army)&&!value.army.units.length)||value.army.units.length>200||!phases.some(p=>p.id===value.phase)||!Number.isInteger(value.round)||value.round<1||value.round>100||!['you','opponent'].includes(value.turn)||![0,1].includes(value.slot)||![null,'you','opponent'].includes(value.first)||!value.reviewed||typeof value.reviewed!=='object'||Array.isArray(value.reviewed)||!value.used||typeof value.used!=='object'||Array.isArray(value.used)||!Array.isArray(value.history)||value.history.length>150||value.history.some(h=>!h||!phases.some(p=>p.id===h.phase)||!['you','opponent'].includes(h.turn)||![0,1].includes(h.slot)||![null,'you','opponent'].includes(h.first)||!Number.isInteger(h.round)||h.round<1)||value.army.units.some(u=>!u||typeof u.id!=='string'||typeof u.name!=='string'))return null;if(isCoreArmy(value.army)&&value.mode!=='learn')return null;return {...value,mode:value.mode==='learn'?'learn':'quick'};}
 const ruleCategories={'Core rule':'core','Core reference':'core',Command:'core-stratagem','Army ability':'army','Formation ability':'army','Unit ability':'ability',Spell:'ability',Prayer:'ability','Army command':'stratagem',Enhancement:'enhancement'};
 const ruleCategory=rule=>Object.hasOwn(ruleCategories,rule.type)?ruleCategories[rule.type]:'core';
 const api={isCoreArmy,newCoreArmy,coreListId,ruleCategory,version,phases,coreUrl,factionUrls,rules,unitRules,allCards,cards,references,coverage,snapshot,create,next,back,scope,usageKey,toggleUse,restore};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.WarPlannerAosGuideCore=api;
})(typeof window!=='undefined'?window:globalThis);
