/* AoS questions use only the existing reviewed guide summaries. No profile guesses. */
(function(root){
 'use strict';
 const node=typeof module!=='undefined'&&module.exports;
 const G=node?require('./aos-guide-core.js'):root.WarPlannerAosGuideCore;
 const I=node?require('./aos-unit-index.js'):root.WarPlannerAosUnitIndex;
 const modes={units:'Match effect to unit',effects:'Ability effects',timing:'Ability timing'};
 const normalize=s=>String(s||'').replace(/[’‘]/g,"'").replace(/[–—‑]/g,'-');
 const signature=s=>normalize(s).toLowerCase().replace(/[^a-z0-9]/g,'');
 const escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const patternCache=new WeakMap();
 const aliases=['Slann','Starmaster','Starmasters','Kroxigor','Liberator','Liberators','Astrolith Bearer','Astrolith','Skink','Skinks','Saurus Oldblood','Oldblood','Carnosaur','Carnosaurs','Aggradon','Aggradons','Realmshaper','Engine','Vindictor','Vindictors','Relictor','Annihilator','Annihilators','Prosecutor','Prosecutors','Knight-Arcanum','Arcanum','Squig Herder','Squig Herders','Cave Squig','Cave Squigs'];
 const allRules=I.factions.flatMap(faction=>G.allCards({gameSystem:'aos',faction,battleFormation:'',units:I.units.filter(u=>u.faction===faction)})).concat(G.rules.filter(r=>r.faction));
 const ruleNames=[...new Set(allRules.map(r=>r.abilityName||r.title).filter(Boolean))];
 const unitNames=I.units.map(u=>u.name).concat(aliases);
 function mask(text,names,replacement){let patterns=patternCache.get(names);if(!patterns){patterns=[...new Set(names.map(normalize))].sort((a,b)=>b.length-a.length).map(name=>new RegExp('(?<![A-Za-z0-9])'+escape(name)+'(?![A-Za-z0-9])','gi'));patternCache.set(names,patterns);}let result=normalize(text);for(const pattern of patterns)result=result.replace(pattern,replacement);return result;}
 function redact(text){return mask(mask(text,unitNames,'[unit]'),ruleNames,'[ability]').replace(/\[unit\](?:'s|s\b)/g,'[unit]');}
 // Effect-only excerpts omit the timing/trigger that is being tested. These edit
 // existing guide summaries; they do not reconstruct omitted rule text.
 const timingEffects={
  bastions:'Eligible friendly Seraphon units near a friendly Seraphon Monster have Ward (6+).',
  beasthandlers:'Eligible friendly Seraphon spells and prayers can affect Companion weapons.',
  'thick-scales':'Reduce the Rend of ranged weapons used for attacks that target this unit by 1.',
  cohorts:'This unit receives +1 to saves, subject to the ability’s charge condition.',
  stalwart:'Add 3 to this unit’s control score for an objective wholly within friendly territory.',
  mortis:'Add 1 to this unit’s chanting rolls.',
  'sync-strikes':'Eligible Warrior Chamber combat attacks receive +1 to hit with suitable nearby support.',
  'will-old-ones':'Choose an asterism to witness.',
  'heed-stars':'A newly completed chosen Great Plan stage allows another asterism to be witnessed.',
  coils:'A selected enemy’s melee Attacks are reduced by 1 while in combat with the selected friendly unit.',
  eye:'An eligible casting or chanting roll gains an extra die, up to three, then discards a chosen die.',
  rays:'A selected friendly unit can shoot and/or charge despite having run.',
  jaws:'Eligible Companion weapons gain an extra Attack; a Monster can also gain extra Damage.',
  agile:'Up to three eligible friendly units can each move D6" without moving into combat.',
  stalkers:'Eligible friendly non-Monster units near selected terrain are visible only to enemies in their combat range.',
  celestial:'An eligible undeployed unit can be placed in reserve in the Celestial Realm.',
  finest:'A chosen eligible unit gains +1 to wound for combat attacks and +1 to saves.',
  scions:'A unit waiting in the Celestial Realm can be set up more than 9" from enemies.',
  heavens:'An eligible destroyed unit is replaced with half its original models, rounded up, more than 9" from enemies.',
  aura:'A selected eligible unit receives Ward (5+).',
  manoeuvres:'On 3+, an eligible unit can be removed and set up again more than 9" from enemies.',
  oncoming:'On 3+, an eligible unit gains Strike-first.',
  cycle:'Return one slain model to an eligible friendly unit.',
  'guided-stars':'Up to three unengaged friendly units can use Normal Move, subject to the asterism requirement.',
  attendants:'Ritual points from a nearby eligible Priest can improve this unit’s casting roll.',
  'will-slann':'Other visible friendly units wholly within 9" of this unit can also count as contesting its objective.',
  'charge-breakers':'An eligible unit can move up to 3" and increase its melee weapon Damage by 1.',
  revivify:'An eligible nearby friendly unit gains three additional rally dice.',
  'cupped-hands':'Roll with a bonus for witnessed asterisms; on 6+, the eligible friendly unit ignores the ability’s effect.',
  skirmishers:'A selected eligible enemy must direct its pile-in moves toward this unit while they remain in combat.',
  inspire:'Up to three other eligible friendly units can pile in and potentially inflict mortal damage.',
  frenzy:'Eligible Companion attacks receive +1 to hit, subject to the destroyed-enemy condition.',
  shredding:'Roll for nearby models, with a bonus against Infantry; each 4+ inflicts one mortal damage.',
  'slaughter-heal':'Heal this unit D3.',
  realmshaping:'On 3+, another eligible terrain feature gains Obscuring, with a friendly Wizard nearby.',
  edifice:'Friendly combat attacks gain +1 to hit against enemies selected near this terrain feature.',
  shieldwall:'On 4+, this eligible unit gains Strike-first.',
  impact:'Roll D3 for each of up to three selected nearby enemies; on 2+, inflict that much mortal damage.',
  brace:'Roll for this unit’s models; any 6 can give a selected enemy Strike-last.',
  ruination:'On 4+, this unit ignores the ability’s effect.'
 };
 Object.assign(timingEffects,{"std-eye":"Select a champion to accumulate Dark Apotheosis points through fighting and contesting qualifying objectives.","std-pledge":"Grant an eligible unpledged unit a pledge keyword for one of the four Chaos Gods.","std-apotheosis":"An eligible champion can heal all damage and gain Ward (5+), or be replaced by a Daemon Prince with the stated transfers.","std-tzeentch":"Roll 2D6 to locate a destination point, then reposition an eligible unit near it and more than 9 inches from enemies.","std-khorne":"Eligible units receive +1 melee Attack.","std-nurgle":"Eligible units gain Ward (6+), or improve an existing Ward (6+) to Ward (5+).","std-slaanesh":"Eligible charge rolls gain an extra die, up to three dice, with one die discarded.","std-united":"Eligible friendly units gain +2 control on objectives wholly outside friendly territory, with the required supporting Heroes present.","std-serve":"A selected eligible unit replaces its pledge keywords with those of a nearby visible Daemon Prince.","std-onslaught":"Defile a qualifying objective and roll D3 for each enemy contesting an objective with your token; on 2+, deal that much mortal damage.","std-rally":"Spend 1 CP to replace an eligible destroyed unit with half its starting models, rounded up, near a battlefield edge.","std-devotees":"Up to two eligible nearby unpledged units temporarily share a selected friendly unit’s pledge keyword.","std-paragons":"Eligible non-Monster Heroes receive +2 melee Attacks.","sb-burial":"Place up to two additional faction terrain features, observing the stated spacing and territory restrictions.","sb-grave":"An eligible undeployed unit can enter the grave reserves, subject to the battlefield-unit limit.","sb-rising":"An eligible reserve unit can arrive near friendly faction terrain or a friendly-territory battlefield edge, more than 9 inches from enemies.","sb-invocation":"Up to three eligible nearby units heal 3 damage, or return slain models with a combined Health of up to 3 if undamaged.","sb-legions":"Replace an eligible destroyed unit with half its original models, rounded up, observing placement and charge restrictions.","sb-hunger":"Eligible Vampires heal D3, increased to 2D3 if the destroyed-enemy requirement is met.","sb-horror":"Each eligible healing-ability target receives one additional returned model, or D3 if its Health is 1.","sb-dragged":"Up to three eligible friendly units can pile in and potentially inflict D3 mortal damage on an enemy.","sb-aristocracy":"Eligible Vampires gain +1 to casting outside combat and +1 to wound for combat attacks subject to the charge condition.","sb-tide":"Eligible attacks score critical hits on unmodified 5+, subject to the charge and supporting-unit conditions.","sb-site":"One friendly faction terrain feature receives Ward (4+).","sb-speed":"An eligible Hero can move up to 12 inches with Fly, finishing outside combat.","gg-faces":"Select the opening lunar face or advance it to the next face in the prescribed sequence.","gg-gloom":"Eligible units near selected terrain are invisible to enemies more than 9 inches away.","gg-light":"The current lunar face determines the applicable control, critical-hit, defence, random-movement and retreat benefits.","gg-loonacy":"Up to three eligible units can pile in and potentially inflict D3 mortal damage on an enemy in combat.","gg-healing":"An eligible friendly unit heals D3.","gg-fury":"Qualifying Fang-filled Gob weapon variants gain +1 Attack, subject to the charge condition.","gg-run":"An eligible unit can damage an enemy and retreat up to its Move, finishing outside combat.","gg-snappy":"Up to three eligible units gain +1 Rend for their Companion weapons, subject to the charge condition.","gg-grots":"A selected eligible unit gains control based on its models that are not contesting any objective.","std-desolation":"This unit’s Rune-etched Weapons receive +1 Attack while contesting an objective you control.","std-impaling":"This unit’s Cursed Lances receive +1 Rend, subject to the charge condition.","std-heralds":"This unit can fight twice, with Strike-last applying to the additional fight.","std-glory":"An eligible nearby unit can fight in immediate succession and receive +1 to wound for its attacks.","std-oracular":"An eligible nearby unit gains Ward (5+) or Ward (6+), depending on whether this unit successfully cast a spell.","std-savagery":"This unit’s melee weapons receive +1 Damage.","sb-skeleton":"Return D3 slain models to this unit.","sb-ferocity":"Roll for eligible slain models; each 6+ causes 1 mortal damage to the attacker.","sb-hunt":"This unit can both run and charge.","sb-riders":"This unit can pass through enemy Infantry models and their combat ranges, subject to the end-position restrictions.","sb-trample":"A qualifying enemy suffers D3 mortal damage on a roll of 2+.","sb-blur":"On 3+, reposition this unit more than 9 inches from enemy non-Heroes and more than 3 inches from enemy Heroes.","sb-minions":"Nearby eligible friendly support grants Ward (4+); successful wards transfer unwardable damage to that support.","sb-danse":"Spend 1 CP to let an eligible nearby unit fight twice, with Strike-last applying to the additional fight.","gg-netters":"On 3+, a selected enemy Infantry unit suffers -1 to hit for its attacks.","gg-herding":"Roll for each handler: each 2+ returns D3 slain creatures, while each 1 slays a handler.","gg-wild":"Roll for eligible slain models; each 5+ causes 1 mortal damage to the attacker.","gg-boing":"Roll for eligible models that passed over the target; each 4+ causes 1 mortal damage.","gg-regeneration":"Heal this unit D3.","gg-greater":"Heal this unit D6.","gg-resistance":"On 4+, this unit ignores the enemy spell’s effects on itself.","gg-shepherd":"On 4+, eligible nearby friendly units gain +1 melee Attack.","gg-deffcap":"Increase this unit’s power level by 1."});
 const excluded=new Set(['great-plan','bloodroar','heralds','loreseekers']);
 function timingLabel(r){
  if(r.phase==='reference')return 'Passive — while its stated conditions hold';
  const owner=r.owner==='you'?'Your':r.owner==='opponent'?"Opponent’s":'Either player’s';
  if(r.window==='reaction'){
   if(!r.trigger||/^Check eligibility/i.test(r.trigger))return null;
   return (r.phase==='any'?'Reaction: ':owner+' '+r.phase+' phase · Reaction: ')+mask(r.trigger,unitNames,'this unit').replace(/\bthis this unit\b/gi,'this unit').replace(/\.$/,'');
  }
  if(r.phase==='deployment')return 'Deployment phase';
  if(r.phase==='round')return 'Start of the battle round';
  if(r.phase==='start')return 'Start of '+owner.toLowerCase()+' turn';
  if(r.phase==='end')return 'End of '+owner.toLowerCase()+' turn';
  if(['hero','movement','shooting','charge','combat'].includes(r.phase))return owner+' '+r.phase+' phase';
  return null;
 }
 function shuffle(values,rng=Math.random){const result=[...values];for(let i=result.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;}
 function question(rule,type,prompt,clue,correct,alternatives,rng){
  const choices=shuffle([correct,...shuffle([...new Set(alternatives)].filter(a=>a!==correct),rng).slice(0,3)],rng);
  if(choices.length!==4)return null;
  const options=choices.map((label,index)=>({id:String(index),label}));
  return {id:type+':'+rule.key,type,prompt,clue,category:G.ruleCategory(rule),options,correct:options.find(o=>o.label===correct).id,ruleId:rule.id,explanation:{name:rule.abilityName||rule.title,unit:rule.unitName||'',summary:rule.summary,timing:timingLabel(rule),frequency:rule.frequency,source:rule.source}};
 }
 function buildBank({faction,army=null,rng=Math.random}={}){
  if(!I.factions.includes(faction))throw Error('Choose a supported AoS faction.');
  if(army&&(army.gameSystem!=='aos'||army.faction!==faction||!Array.isArray(army.units)))throw Error('Choose a saved AoS list from this faction.');
  const roster=army||{gameSystem:'aos',faction,battleFormation:'',units:I.units.filter(u=>u.faction===faction)};
  const seen=new Set(),rules=G.allCards(roster).concat(army?[]:G.rules.filter(r=>r.faction===faction&&r.formation).map(r=>({...r,key:r.id}))).filter(r=>{
   if(r.referenceOnly||r.sourceReview||r.quizEligible===false||r.enabled===false||!(r.faction||r.unitId)||excluded.has(r.id)||!r.summary||r.summary.length<35)return false;
   const key=r.id+':'+(r.unitName||'');if(seen.has(key))return false;seen.add(key);return true;
  });
  const units=[...new Set(rules.map(r=>r.unitName).filter(Boolean))];
  const effects=new Map(rules.map(r=>[r.key,redact(r.summary)]));
  const effectOwners=new Map(),titleEffects=new Map(),titleTimings=new Map();
  for(const r of rules){const effect=signature(effects.get(r.key)),name=r.abilityName||r.title,time=timingLabel(r);if(r.unitName){if(!effectOwners.has(effect))effectOwners.set(effect,new Set());effectOwners.get(effect).add(r.unitName);}if(!titleEffects.has(name))titleEffects.set(name,new Set());titleEffects.get(name).add(effect);if(time){if(!titleTimings.has(name))titleTimings.set(name,new Set());titleTimings.get(name).add(time);}}
  const questions=[],effectChoices=[...new Map([...effects.values()].map(t=>[signature(t),t])).values()],times=[...new Set(rules.map(timingLabel).filter(Boolean))];
  for(const r of rules){
   const name=r.abilityName||r.title,effect=effects.get(r.key),time=timingLabel(r);
   if(r.unitName&&effectOwners.get(signature(effect))?.size===1){const q=question(r,'units','Which unit has this ability?',effect,r.unitName,units,rng);if(q)questions.push(q);}
   if(titleEffects.get(name)?.size===1){const q=question(r,'effects','Which effect belongs to '+name+'?','Choose the effect, including its relevant conditions.',effect,effectChoices.filter(t=>signature(t)!==signature(effect)),rng);if(q)questions.push(q);}
   const timingEffect=timingEffects[r.id]||(r.phase==='reference'?r.summary:null);
   if(time&&timingEffect&&titleTimings.get(name)?.size===1){const q=question(r,'timing','Which timing is listed for '+name+'?',redact(timingEffect),time,times,rng);if(q)questions.push(q);}
  }
  const counts=Object.fromEntries(Object.keys(modes).map(type=>[type,questions.filter(q=>q.type===type).length]));
  return {version:G.version,faction,scope:army?'list':'faction',listName:army?.name||'',questions,counts,coveredUnits:units,unmappedUnits:army?[...new Set(army.units.map(u=>u.name).filter(name=>!units.includes(name)))]:[],unmappedFormation:!!army?.battleFormation&&!G.rules.some(r=>r.faction===faction&&r.formation===army.battleFormation)};
 }
 function createSession(bank,{types=Object.keys(modes),count=10,rng=Math.random}={}){
  const chosen=[...new Set(types)].filter(type=>Object.hasOwn(modes,type));if(!chosen.length)throw Error('Choose at least one question type.');
  if(![5,10,20].includes(count))throw Error('Choose 5, 10 or 20 questions.');
  const buckets=chosen.map(type=>shuffle(bank.questions.filter(q=>q.type===type),rng)),questions=[];
  while(questions.length<count&&buckets.some(b=>b.length)){for(const bucket of shuffle(buckets,rng)){if(bucket.length&&questions.length<count)questions.push(structuredClone(bucket.pop()));}}
  if(!questions.length)throw Error('There are not enough distinct answers for this selection. Choose another type, list or faction.');
  return {faction:bank.faction,scope:bank.scope,listName:bank.listName,types:chosen,questions:shuffle(questions,rng),index:0,answers:[],version:bank.version};
 }
 function answer(session,id){const q=session.questions[session.index];if(!q||session.answers[session.index]||!q.options.some(o=>o.id===id))return false;session.answers.push({id,correct:id===q.correct});return true;}
 function next(session){if(session.answers.length!==session.index+1)return false;session.index++;return true;}
 function retryMissed(session,rng=Math.random){return {...session,questions:shuffle(session.questions.filter((_q,i)=>!session.answers[i]?.correct).map(q=>({...structuredClone(q),options:shuffle(q.options,rng)})),rng),index:0,answers:[]};}
 const api={modes,redact,timingLabel,buildBank,createSession,answer,next,retryMissed};if(node)module.exports=api;else root.WarPlannerAosPractice=api;
})(typeof window!=='undefined'?window:globalThis);
