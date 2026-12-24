/* Multiple-choice recall from the current catalog. No invented stats or rule text. */
(function(root){
 'use strict';
 const node=typeof module!=='undefined'&&module.exports,P=node?require('./unit-profiles.js'):root.WarPlannerUnitProfiles,M=node?require('./mechanics.js'):root.WarPlannerMechanics,L=node?require('./lessons.js'):root.WarPlanLessons;
 const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,''),text=s=>String(s||'').trim(),copy=x=>structuredClone(x);
 const modes={mixed:'Mixed practice',units:'Match rule text to a unit',timing:'Timing & triggers',abilities:'Unit abilities',stats:'Unit stats'};
 const opponentModes={mixed:'Mixed opponent practice',effects:'Recognize the effect',timing:'Spot the timing',units:'Match opponent rule text to a unit',abilities:'Know its abilities',stats:'Know its profile'};
 const categories={ability:'Ability',army:'Army / Detachment',core:'Core Rule','core-stratagem':'Core Stratagems',stratagem:'Stratagem',enhancement:'Enhancement'};
 function shuffle(items,random=Math.random){const result=[...items];for(let i=result.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;}
 function usable(rule){return !!text(rule.name)&&Object.hasOwn(categories,rule.category)&&!!text(rule.summary)&&(!M||M.summaryState(rule)==='available')&&!/needs a checked summary|no complete mechanics|no effect mechanics|check its full wording|source does not support a complete/i.test(rule.summary);}
 function format(value,key){return key==='M'?value+'″':['Sv','Ld','invuln_sv'].includes(key)?value+'+':String(value);}
 function known(value,key){return typeof value==='number'&&Number.isInteger(value)&&value>=(['Sv','Ld','invuln_sv'].includes(key)?1:0)&&value<=999||typeof value==='string'&&/^\d*D\d+(?:[+-]\d+)?$/.test(value);}
 function hideName(summary,name,replacement='this rule'){const escaped=name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');return summary.replace(new RegExp('(^|[^a-z0-9])'+escaped+'(?=$|[^a-z0-9])','gi'),(_match,prefix)=>prefix+replacement);}
 // Redact quiz clues only; source records and answer reveals keep their wording.
 function clueRedactor(units,rules){
  const generic=new Set('a an the of in on with and or for this that unit units model models squad squads team teams squadron squadrons pack brood swarms swarm infantry vehicle vehicles monster monsters character characters leader leaders captain captains commander commanders lord lords master masters ancient sergeant lieutenant armour armor terminator terminators dreadnought dreadnoughts strike force royal prime phobos gravis jump bike bikes winged mounted interceptor gunship fighter bomber transport tank platform platforms battlesuit battlesuits warriors heavy assault tactical primaris chaos space marines adeptus astartes death guard imperial imperium necron necrons tau aeldari drukhari ork orks tyranid tyranids genestealer cults'.split(' '));
  const originals=[...units.flatMap(u=>[u.name,...(Array.isArray(u.aliases)?u.aliases:[])]),...rules.flatMap(r=>r.units||[])].filter(name=>typeof name==='string'&&name.trim());
  const aliases=originals.flatMap(name=>{
   const parts=name.replace(/\([^)]*\)/g,'').trim().split(/\s+/),variants=[];
   // Keep distinctive shortened names, not generic words like INFANTRY or VEHICLE.
   while(parts.length>1&&generic.has(parts.at(-1).toLowerCase()))parts.pop();
   if(parts.length&&parts.join(' ')!==name&&!generic.has(parts[0].toLowerCase()))variants.push(parts.join(' '));
   const titled=[...parts];while(titled.length>1&&generic.has(titled[0].toLowerCase()))titled.shift();
   if(titled.length&&titled.join(' ').length>=5&&!generic.has(titled[0].toLowerCase()))variants.push(titled.join(' '));
   for(const part of name.split(/[\s‐‑–—-]+/)){const word=part.replace(/[^a-z0-9’']/gi,'');if(word.length>=6&&!generic.has(word.toLowerCase())){variants.push(word);if(/s$/i.test(word)&&!/ss$/i.test(word))variants.push(word.slice(0,-1));}}
   return variants;
  });
  const names=[...new Set([...originals,...aliases])].sort((a,b)=>b.length-a.length);
  if(!names.length)return value=>value;
  const pattern=new RegExp('(^|[^a-z0-9])(?:'+names.map(name=>name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/[’']/g,"[’']").replace(/[\s‐‑–—-]+/g,'[\\s‐‑–—-]+')).join('|')+')(?=$|[^a-z0-9])','gi');
  return value=>String(value||'').replace(pattern,(_match,prefix)=>prefix+'[REDACTED]');
 }
 // Show only the effect before an answer. Trigger clauses, duration, frequency,
 // phase labels and repeated rule titles belong in the unchanged answer reveal.
 function timingEffect(rule){
  let value=hideName(text(rule.summary),rule.name,'[REDACTED]');
  if(/\bEFFECT\s*:/i.test(value))value=value.split(/\bEFFECT\s*:/i).slice(1).join(' ');
  value=value.replace(/\b(?:WHEN|TIMING|TRIGGER|DURATION|USAGE|RESTRICTIONS?)\s*:[^\n]*(?:\n|$)/gi,'[REDACTED] ');
  // Removing the whole qualifying clause avoids leaving an event or turn as a hint.
  value=value.replace(/\b(?:when(?:ever)?|each time|every time|(?:just\s+|immediately\s+)?after|before|while|if|unless)\b[^,;:.!?\n]*/gi,'[REDACTED]');
  value=value.replace(/\b(?:once|twice|three times)\b[^,;:.!?\n]*/gi,'[REDACTED]');
  value=value.replace(/\b(?:until|during|throughout)\b[^,;:.!?\n]*/gi,'[REDACTED]');
  value=value.replace(/\b(?:at|in|for|from|since)\s+(?=(?:(?:the|your|their|our|either|any|each|every|this|that|same|current|next|previous|opponent[’']s|player[’']s|a|an)\s+)*(?:start|end|beginning|command|movement|shooting|charge|fight|phase|turn|round|battle|reinforcements?|arrivals?)\b)[^,;:.!?\n]*/gi,'[REDACTED]');
  value=value.replace(/\b(?:(?:the|your|their|our|either|any|each|every|this|that|same|current|next|previous|opponent[’']s|player[’']s)\s+)*(?:(?:start|end|beginning)\s+of\s+)?(?:(?:the|your|their|our|either|any|each|every|this|that|same|current|next|previous|opponent[’']s|player[’']s)\s+)*(?:(?:Command|Movement|Shooting|Charge|Fight)\s+phase|(?:battle\s+)?round|turn|phase)(?:\s+\d+)?\b/gi,'[REDACTED]');
  value=value.replace(/\b(?:has|have|had|just)\s+(?:shot|fought|charged|advanced|fallen back)|\bselected to (?:shoot|fight|move)|\b(?:reinforcements? step|start of turn|end of turn)\b/gi,'[REDACTED]');
  value=value.replace(/(?:\[REDACTED\][\s,;:.–—-]*){2,}/g,'[REDACTED] ').replace(/[ \t]+/g,' ').trim();
  // A timing-only summary should not turn into a wall of redaction markers.
  return value.replace(/\[REDACTED\]/g,'').replace(/[^a-z0-9]/gi,'').length>=12?value:'';
 }
 // A question must have one recorded timing, including all equivalent named entries.
 function timingQuestions(material,{faction,random,opponent=false,evidence=material,review}={}){
  const turn=value=>opponent?(value==='you'?'opponent':value==='opponent'?'you':'either'):value;
  const single=r=>{
   if(r.referenceOnly||r.sourceReview||r.summaryAudit?.unresolved===true)return null;
   const unique=new Map(L.ruleTimings(r).map(t=>[JSON.stringify([t.phase,t.turn,t.window]),t]));if(unique.size!==1)return null;
   if(r.timingAudit&&(!r.timingAudit.quizEligible||JSON.stringify([...unique.keys()].sort())!==JSON.stringify(r.timingAudit.timingKeys)))return null;
   const t=[...unique.values()][0];
   return t.phase?.length===1&&Number.isInteger(t.phase[0])&&t.phase[0]>=0&&t.phase[0]<=4&&['you','opponent','either'].includes(t.turn)&&L.timingWindows[t.window]&&!['round','round-end','prebattle'].includes(t.window)?t:null;
  };
  const signature=t=>t?JSON.stringify([t.phase,t.turn,t.window]):null,byName=new Map();
  const nameKey=r=>norm(r.name)+'|'+norm(r.detachment);
  for(const r of evidence){const key=nameKey(r);if(!byName.has(key))byName.set(key,new Set());byName.get(key).add(signature(single(r)));}
  const rows=material.flatMap(r=>{
   const t=single(r),variants=byName.get(nameKey(r));if(!t||variants?.size!==1||!variants.has(signature(t)))return [];
   return [{rule:r,label:L.timingLabel({...t,turn:turn(t.turn)})}];
  }),labels=[...new Set(rows.map(row=>row.label))];
  return rows.flatMap(({rule:r,label})=>{
   const others=labels.filter(value=>value!==label);if(others.length<3)return [];
   const effect=timingEffect(r);
   const options=shuffle([{id:label,label},...shuffle(others,random).slice(0,3).map(label=>({id:label,label}))],random).map(option=>({...option,faction}));
   return [{id:(opponent?'opponent-timing:':'timing:')+r.id,mode:'timing',category:r.category,faction,prompt:opponent?'When does your opponent’s '+r.name+' apply?':'When can you use '+r.name+'?',clue:[effect?'Effect: '+effect:'',r.detachment?(opponent?'Opponent detachment: ':'Detachment: ')+r.detachment:'',r.units?.length?'Applies to: '+r.units.join(' · '):'',opponent?'Recall its recorded phase, player turn and timing window. Turn labels are from your perspective.':'Choose the phase, player turn and trigger window recorded for this rule.'].filter(Boolean).join('\n'),correct:label,options,review:review(r),explanation:{summary:r.summary,conditions:r.conditions||[],sourceUrl:/^https?:\/\//i.test(r.sourceUrl||'')?r.sourceUrl:'',sourceLabel:r.sourceLabel||'Current catalog study summary',detachment:r.detachment||'',...(opponent?{opponentTiming:label}:{timing:label})}}];
  });
 }
 function buildBank({rules=[],units=[],faction,army=null,includeLegends=false,excludeReferenceOnly=true,detachments:catalogDetachments=[],random=Math.random}={}){
  // Catalog names and summaries recur in the choice/ownership loops. Keep this
  // cache local to one build so subsequent edits cannot retain stale values.
  const normalized=new Map(),norm=value=>{if(!normalized.has(value))normalized.set(value,String(value||'').toLowerCase().replace(/[^a-z0-9]/g,''));return normalized.get(value);};
  const legendOwnership=new Map();for(const u of units){if(norm(u.faction)!==norm(faction))continue;const key=norm(u.name);legendOwnership.set(key,(legendOwnership.get(key)??true)&&u.legend===true);}
  const legendsOnly=r=>r.legend===true||(r.units?.length&&r.units.every(name=>legendOwnership.get(norm(name))===true));
  const detachments=new Set((army?(L?.armyDetachments?L.armyDetachments(army,catalogDetachments):Array.isArray(army.detachments)?army.detachments:army.detachment?[army.detachment]:[]):[]).map(norm));
  const inScope=r=>(includeLegends||!legendsOnly(r))&&r.siteExcluded!=='combat-patrol'&&(army||!r.allied)&&(!r.alliedDetachment||detachments.has(norm(r.alliedDetachment)))&&r.enabled!==false&&!!norm(faction)&&!!norm(r.faction)&&norm(r.faction)===norm(faction);
  const reviewed=r=>(!r.personalRule||r.practiceEnabled===true)&&!r.sourceReview&&r.summaryAudit?.unresolved!==true,matches=r=>inScope(r)&&reviewed(r);
  const roster=army&&Array.isArray(army.units)?army.units:[],rosterNames=new Set(roster.map(u=>norm(u.name)));
  const validArmy=!army||!!roster.length&&!!norm(army.faction)&&(norm(army.faction)===norm(faction)||L?.factionMatches(army.faction,faction));
  const factionUnits=units.filter(matches),listUnits=validArmy?factionUnits.filter(u=>!army||roster.some(entry=>{const choices=factionUnits.filter(v=>norm(v.name)===norm(entry.name));return entry.catalogUnitId?u.id===entry.catalogUnitId:choices.length===1&&choices[0]===u;})):[];
  for(const d of catalogDetachments.filter(matches))if(detachments.has(norm(d.name)))for(const id of [d.id,d.importSource?.sourceId,d.importSource?.record?.id])if(id)detachments.add(norm(id));
  // Houndpack grants Strategic Commander only to three selected War Dogs.
  // Saved rosters do not reliably record that selection. Potential recipients
  // must never be wrong choices, but are not confirmed owners either.
  const houndpackIds=new Set(['houndpacklance',...catalogDetachments.filter(d=>norm(d.name)==='houndpacklance').flatMap(d=>[d.id,d.importSource?.sourceId,d.importSource?.record?.id]).filter(Boolean).map(norm)]);
  const houndpackPossible=norm(faction)==='chaosknights'&&(!army||[...detachments].some(id=>houndpackIds.has(id)));
  function possiblyHasRule(u,r){
   if(hasRule(u,r))return true;
   const strategic=[r.id,r.sourceRuleId].includes('strategic-commander-chaos-knights');
   return houndpackPossible&&strategic&&!r.personalRule&&(norm(u.name).startsWith('wardog')||(u.keywords||[]).some(k=>norm(k)==='wardog'));
  }
  const detachmentOf=r=>r.detachment||r.importSource?.record?.detachment_id||'';
  function equipped(r){if(r.automaticForDetachment)return roster.some(u=>L.enhancementEquipped(r,u,army));const name=r.enhancement||r.name,ids=new Set([r.id,r.sourceRuleId,r.importSource?.sourceId,...(r.sharedRuleIds||[]),...Object.keys(L?.aliases||{}).filter(id=>L.aliases[id]===r.id)].filter(Boolean));return roster.some(u=>u.enhancementId?ids.has(u.enhancementId):(u.details||[]).some(d=>/^enhancement\s*:/i.test(d)&&norm(d.replace(/^enhancement\s*:/i,''))===norm(name)));}
  function relevant(r){
   if(!army)return true;
   if(!validArmy)return false;
   if(r.allied&&!listUnits.some(u=>r.alliedUnitIds.includes(u.id)))return false;
   if(r.memberships){if(!L.ruleInArmy(r,army))return false;}
   else if(detachmentOf(r)&&!detachments.has(norm(detachmentOf(r))))return false;
   if((r.enhancement||r.category==='enhancement')&&!equipped(r))return false;
   if(r.units?.length)return listUnits.some(u=>r.units.some(name=>norm(name)===norm(u.name))&&(!u.allied||r.allied||['core','core-stratagem'].includes(r.category)));
   if(r.category==='ability')return listUnits.some(u=>hasRule(u,r));
   if(r.category==='core'&&factionUnits.some(u=>hasRule(u,r)))return listUnits.some(u=>hasRule(u,r));
   return true;
  }
  // A repeated name within a detachment represents one possible answer.
  const unique=new Map();
  const scoped=rules.filter(inScope).map(r=>({...(M?M.enrich(r):r),faction:r.faction})),eligible=scoped.filter(reviewed).filter(relevant).filter(r=>usable(r)&&(!excludeReferenceOnly||!r.referenceOnly));
  for(const r of eligible){const key=[r.category,norm(r.name),norm(r.detachment)].join(':');if(!unique.has(key))unique.set(key,r);}
  const all=[...unique.values()],questions=[];
  const choices=(correct,others)=>shuffle([correct,...shuffle(others,random).slice(0,3)],random).map(option=>({...option,faction}));
  const ruleView=r=>Object.fromEntries(['id','personalRule','practiceEnabled','sourceRuleId','sourceCatalogKey','originFaction','allied','name','faction','memberships','units','category','summary','conditions','sourceIds','sourceUrl','sourceLabel','status','referenceOnly','mechanicsDetails','targetText','triggerText','phase','turn','window','timings','timingAudit','detachment'].filter(key=>r[key]!==undefined).map(key=>[key,copy(r[key])]));
  const unitView=u=>({id:u.id,name:u.name,faction:u.faction,...(u.sourceCatalogKey?{sourceCatalogKey:u.sourceCatalogKey,originFaction:u.originFaction}:{}),...(u.fightsFirst?{fightsFirst:u.fightsFirst}:{})});
  const explain=r=>({summary:r.summary,conditions:Array.isArray(r.conditions)?r.conditions:[],sourceUrl:/^https?:\/\//i.test(r.sourceUrl||'')?r.sourceUrl:'',sourceLabel:r.sourceLabel||'Current catalog study summary',detachment:r.detachment||''});
  const unitNames=new Map();for(const u of listUnits){const key=norm(u.name);if(!unitNames.has(key))unitNames.set(key,u);}
  const selectedUnits=[...unitNames.values()];
  function hasRule(u,r){
   if(r.units?.length)return r.units.some(n=>norm(n)===norm(u.name));
   const ids=new Set([r.id,r.sourceRuleId].filter(Boolean));return (u.abilities||[]).some(a=>ids.has(a.id));
  }
  const redact=clueRedactor(factionUnits,scoped),effects=new Map();
  const effectFor=r=>{if(!effects.has(r))effects.set(r,hideName(redact(r.summary),r.name,'[REDACTED]'));return effects.get(r);};
  const meaningful=value=>value.replace(/\[REDACTED\]/g,'').replace(/[^a-z0-9]/gi,'').length>=12;
  for(const u of selectedUnits){
   const owned=all.filter(r=>['ability','core'].includes(r.category)&&hasRule(u,r));
   const evidence=scoped.filter(r=>possiblyHasRule(u,r)),ownedNames=new Set(evidence.map(r=>norm(r.name))),ownedSummaries=new Set(evidence.map(r=>norm(r.summary))),ownedEffects=new Set(evidence.map(r=>norm(effectFor(r)))),ownedSources=new Set(evidence.flatMap(r=>[r.id,r.sourceRuleId].filter(Boolean)));
   const asked=new Set();
   for(const r of owned){
    const description=effectFor(r),key=norm(description);if(!meaningful(description)||asked.has(key))continue;
    const seen=new Set(),other=all.filter(a=>{const description=effectFor(a),key=norm(description);if(a.category!==r.category||!meaningful(description)||ownedNames.has(norm(a.name))||ownedSummaries.has(norm(a.summary))||ownedEffects.has(key)||[a.id,a.sourceRuleId].some(id=>id&&ownedSources.has(id))||possiblyHasRule(u,a)||seen.has(key))return false;seen.add(key);return true;});
    if(other.length<3)continue;asked.add(key);
    questions.push({id:'unit-rule:'+u.id+':'+r.id,mode:'abilities',category:r.category,prompt:'Which ability is listed for '+u.name+'?',clue:'Choose the effect this unit has. Names that could give away the answer are redacted; normal conditions still apply.',correct:r.id,options:choices({id:r.id,label:description},other.map(a=>({id:a.id,label:effectFor(a)}))),review:{kind:'ability',rule:ruleView(r),units:[unitView(u)]},explanation:{...explain(r),summary:u.name+' — '+r.name+'\n'+r.summary}});
   }
  }
  const clues=new Map(),unitClues=new Set();
  const clueFor=r=>{if(!clues.has(r))clues.set(r,hideName(redact(r.summary),r.name));return clues.get(r);};
  for(const r of all.filter(r=>['ability','core'].includes(r.category))){
   const owners=selectedUnits.filter(u=>hasRule(u,r));
   const equivalent=scoped.filter(a=>norm(a.name)===norm(r.name)||norm(a.summary)===norm(r.summary)||norm(clueFor(a))===norm(clueFor(r))||(a.sourceRuleId||a.id)===(r.sourceRuleId||r.id));
   const allOwners=selectedUnits.filter(u=>equivalent.some(a=>possiblyHasRule(u,a)));
   const others=selectedUnits.filter(u=>!allOwners.includes(u));
   if(!owners.length||others.length<3||unitClues.has(norm(clueFor(r))))continue;
   unitClues.add(norm(clueFor(r)));
   const owner=shuffle(owners,random)[0];
   const description=clueFor(r);
   questions.push({id:'ability-unit:'+r.id,mode:'units',category:r.category,prompt:'Which of these units has this rule?',clue:description,correct:owner.id,options:choices({id:owner.id,label:owner.name},others.map(u=>({id:u.id,label:u.name}))),review:{kind:'ability',rule:ruleView(r),units:[unitView(owner)]},explanation:{...explain(r),summary:owner.name+' — '+r.name+'\n'+r.summary}});
  }
  const timingEvidence=scoped.filter(relevant).map(r=>Object.fromEntries(['name','detachment','referenceOnly','sourceReview','summaryAudit','timingAudit','phase','turn','window','timings'].filter(k=>r[k]!==undefined).map(k=>[k,copy(r[k])])));
  questions.push(...timingQuestions(all,{faction,random,evidence:timingEvidence,review:r=>({kind:'rule',rule:ruleView(r),units:selectedUnits.filter(u=>hasRule(u,r)).map(unitView)})}));
  const profiles=[];
  for(const u of selectedUnits){if(u.statsQuizEnabled===false)continue;const read=P?P.read(u):[],names=new Map();for(const p of read){const key=norm(p.name||u.name);names.set(key,(names.get(key)||0)+1);}for(const p of read){if(names.get(norm(p.name||u.name))>1)continue;for(const f of P.fields)if(!(f.key==='invuln_sv'&&p.invuln_sv_condition)&&known(p[f.key],f.key))profiles.push({unit:u,profile:p,field:f,value:format(p[f.key],f.key)});}}
  const statSeen=new Set();
  const statValues=new Map();for(const p of profiles){if(!statValues.has(p.field.key))statValues.set(p.field.key,new Set());statValues.get(p.field.key).add(p.value);}
  for(const item of profiles){
   const {unit:u,profile:p,field:f,value}=item,id=['stat',u.id,norm(p.name||u.name),f.key].join(':');if(statSeen.has(id))continue;statSeen.add(id);
   const values=[...statValues.get(f.key)].filter(v=>v!==value);if(values.length<3)continue;
   const profileLabel=p.name&&norm(p.name)!==norm(u.name)?' ('+p.name+' profile)':'';
   questions.push({id,mode:'stats',category:'stats',prompt:'What is '+u.name+'’s '+f.label+profileLabel+'?',clue:'Choose the value in the saved unit profile.',correct:value,options:choices({id:value,label:value},values.map(v=>({id:v,label:v}))),review:{kind:'stats',units:[unitView(u)],profile:copy(p),stat:f.key,sourceUrl:u.sourceUrl||'',sourceLabel:u.sourceLabel||'Current catalog unit profile'},explanation:{summary:u.name+profileLabel+': '+f.label+' '+value+'.',conditions:[],sourceUrl:/^https?:\/\//i.test(u.sourceUrl||'')?u.sourceUrl:'',sourceLabel:u.sourceLabel||'Current catalog unit profile'}});
  }
  for(const q of questions)if(q.mode!=='units')q.clue=redact(q.clue);
  return {studyRules:all.map(ruleView),timingEvidence,faction,scope:army?'list':'faction',listName:army?.name||'',unmatchedUnits:army?[...rosterNames].filter(name=>!factionUnits.some(u=>norm(u.name)===name)&&(includeLegends||!units.some(u=>norm(u.faction)===norm(faction)&&norm(u.name)===name&&u.legend===true))).map(name=>roster.find(u=>norm(u.name)===name).name):[],questions:questions.map(q=>({...q,faction})),counts:Object.fromEntries(['units','timing','abilities','stats'].map(mode=>[mode,questions.filter(q=>q.mode===mode).length]))};
 }
 function buildOpponentBank({detachment='',...args}={}){
  const chosen=(args.detachments||[]).find(d=>norm(d.faction)===norm(args.faction)&&norm(d.name)===norm(detachment)&&d.enabled!==false&&d.siteExcluded!=='combat-patrol');
  const ids=new Set(chosen?[chosen.name,chosen.id,chosen.importSource?.sourceId,chosen.importSource?.record?.id].filter(Boolean).map(norm):[]);
  const rules=(args.rules||[]).filter(r=>(!detachment||chosen&&(r.memberships?L.ruleInArmy(r,{faction:args.faction,detachments:[chosen.name]}):!text(r.detachment||r.importSource?.record?.detachment_id)||ids.has(norm(r.detachment||r.importSource?.record?.detachment_id)))));
  const base=buildBank({...args,army:null,excludeReferenceOnly:true,units:detachment&&!chosen?[]:args.units,rules:detachment&&!chosen?[]:rules}),material=base.studyRules||[],questions=base.questions.filter(q=>q.mode!=='timing').map(q=>({...q,prompt:q.mode==='units'?'Which of these opposing units has this rule?':q.mode==='abilities'?q.prompt.replace('Which ability is listed for ','Which ability should you check on the opposing '):q.mode==='stats'?q.prompt.replace('What is ','What is the opposing '):q.prompt}));
  const redact=clueRedactor(args.units||[],rules);
  const explanation=r=>({summary:r.summary,conditions:r.conditions||[],sourceUrl:/^https?:\/\//i.test(r.sourceUrl||'')?r.sourceUrl:'',sourceLabel:r.sourceLabel||'Current catalog study summary',detachment:r.detachment||''});
  const options=(correct,others)=>shuffle([correct,...shuffle(others,args.random).slice(0,3)],args.random).map(o=>({...o,faction:args.faction}));
  const review=r=>({kind:'rule',rule:copy(r),units:[]});
  const effect=r=>redact(hideName(r.summary,r.name));
  for(const r of material){
   const seen=new Set([norm(effect(r))]),others=material.filter(a=>{const key=norm(effect(a));if(a.category!==r.category||norm(a.name)===norm(r.name)||seen.has(key))return false;seen.add(key);return true;});
   if(others.length<3)continue;
   questions.push({id:'opponent-effect:'+r.id,mode:'effects',category:r.category,faction:args.faction,prompt:'What effect should you expect from your opponent’s '+r.name+'?',clue:[r.detachment?'Opponent detachment: '+r.detachment:'',r.units?.length?'Applies to: '+r.units.join(' · '):''].filter(Boolean).join('\n')||'Recall the effect; its targets and conditions still apply.',correct:r.id,options:options({id:r.id,label:effect(r)},others.map(a=>({id:a.id,label:effect(a)}))),review:review(r),explanation:explanation(r)});
  }
  questions.push(...timingQuestions(material,{faction:args.faction,random:args.random,opponent:true,evidence:base.timingEvidence||material,review}));
  for(const q of questions){q.clue=redact(q.clue);if(q.mode==='effects')q.options=q.options.map(o=>({...o,label:redact(o.label)}));}
  return {...base,perspective:'opponent',detachment:chosen?.name||'',invalidDetachment:!!detachment&&!chosen,questions,counts:Object.fromEntries(Object.keys(opponentModes).filter(m=>m!=='mixed').map(m=>[m,questions.filter(q=>q.mode===m).length]))};
 }
 const coreModes={mixed:'Mixed core rules',rules:'Rules recall',situations:'Tabletop situations',keywords:'Keyword effects',stratagems:'Core Stratagems',common:'Common misconceptions'};
 const coreQuestions=[
 [
  "rules",
  "Can one unit control more than one objective at the same time?",
  [
   "Yes, if it meets the control requirements for each objective.",
   "No, a unit must choose one objective.",
   "Only if it is a Character unit.",
   "Only during the Command phase."
  ],
  "A unit can control multiple objectives. A model’s OC can count toward each objective it is within range of.",
  "Objectives"
 ],
 [
  "rules",
  "What happens to a unit’s keywords when its only model with a particular keyword is destroyed?",
  [
   "That destroyed model no longer contributes the keyword.",
   "The unit keeps the keyword until the battle ends.",
   "The keyword transfers to the nearest model.",
   "The keyword remains until the end of the next battle round."
  ],
  "Destroyed models stop contributing keywords to their former unit. Models awaiting a fight-on-death ability remain an exception until they are removed.",
  "Units and models · 01.02"
 ],
 [
  "rules",
  "Can an attached unit have an Upgrade?",
  [
   "Yes. Upgrades are a type of enhancement.",
   "No. Only independent Characters can have Upgrades.",
   "Only if the unit has no bodyguard models.",
   "Only if every model is a Vehicle."
  ],
  "An attached unit can have an Upgrade. Upgrades count as enhancements, so a unit cannot have both an Upgrade and another enhancement.",
  "Enhancements and Upgrades"
 ],
 [
  "rules",
  "When are Feel No Pain rolls made?",
  [
   "During Resolve Damage within Inflict Damage.",
   "Before the Hit roll.",
   "Immediately after a successful Wound roll, before saves.",
   "At the end of the phase."
  ],
  "Feel No Pain is resolved during the Resolve Damage step of Inflict Damage.",
  "Attack sequence · 05.04"
 ],
 [
  "rules",
  "When a rule tells you to draw a line, what shape does that line have unless stated otherwise?",
  [
   "A straight line with no thickness.",
   "A curved line with no thickness.",
   "A straight line as wide as a model’s base.",
   "A path following the shortest route around terrain."
  ],
  "Unless a rule says otherwise, the line is straight and has no thickness.",
  "Drawing a line"
 ],
 [
  "rules",
  "Which source takes priority if the Munitorium Field Manual lists different attachment options from a datasheet?",
  [
   "The Munitorium Field Manual.",
   "The older datasheet always takes priority.",
   "The unit’s points value decides.",
   "The player can choose either set of options."
  ],
  "The Core Rules FAQ says to use the Munitorium Field Manual when its attachment options differ from the datasheet.",
  "Attachment options"
 ],
 [
  "rules",
  "Do players alternate resolving Scouts and other pre-battle rules when both players have them?",
  [
   "Yes, starting with the player taking the first turn.",
   "Yes, starting with the player taking the second turn.",
   "No, the first player resolves every rule before the second player.",
   "No, both players must resolve them simultaneously."
  ],
  "Players alternate resolving pre-battle rules, starting with the player who will take the first turn.",
  "Pre-battle abilities"
 ],
 [
  "rules",
  "Can a model be in range of a weapon without being visible?",
  [
   "Yes. Range and visibility are separate requirements.",
   "No. Being in range automatically makes the model visible.",
   "Only if the model is a Character.",
   "Only in the Fight phase."
  ],
  "A model can be in range without being visible. An attack still needs to meet its own targeting requirements.",
  "Range and visibility"
 ],
 [
  "rules",
  "How is line of sight checked between models?",
  [
   "From any part of the observing model to any part of the observed model.",
   "Only from the centre of one base to the centre of the other.",
   "Only from the observing model’s weapon barrel.",
   "Only between the models’ bases."
  ],
  "Line of sight uses any part of the observing model and any part of the observed model, subject to applicable visibility rules.",
  "Visibility"
 ],
 [
  "rules",
  "What does the X mean in Lone Operative X\"?",
  [
   "It is a placeholder for a distance in inches.",
   "It is the number of models the unit can contain.",
   "It is the number of attacks the unit can ignore.",
   "It is a fixed distance of 10 inches."
  ],
  "X is replaced by the distance stated in that particular rule, such as Lone Operative 15 inches.",
  "Lone Operative"
 ],
 [
  "situations",
  "Your Warlord has Strategic Commander but is destroyed at the start of a battle round. Do you gain its 1CP?",
  [
   "No. That CP is not gained while the Warlord is destroyed.",
   "Yes, because it is still listed as your Warlord.",
   "Only on a roll of 4+.",
   "Only if you spent no CP in the previous round."
  ],
  "The December update clarifies that Strategic Commander does not generate its CP while the Warlord is destroyed.",
  "CP generated by a Warlord"
 ],
 [
  "situations",
  "A rule gives a unit +1 OC until the end of the turn. Does that bonus still apply at the end of that turn?",
  [
   "Yes. It expires after that end-of-turn window.",
   "No. It expires before any end-of-turn rules are resolved.",
   "Only if the unit has not moved.",
   "Only if the unit is Battleline."
  ],
  "Effects lasting until the end of a phase or turn still apply at the end of that period. They no longer apply at the start of the next one.",
  "Effect duration"
 ],
 [
  "situations",
  "An enemy increases a Stratagem’s CP cost, and you no longer have enough CP. What happens?",
  [
   "No CP are spent and no effects resolve, but it counts as used that phase.",
   "You spend your remaining CP and resolve the Stratagem.",
   "You may borrow CP from the next battle round.",
   "The cost increase is ignored."
  ],
  "Insufficient CP means the Stratagem’s effects do not resolve and no CP are spent. It still counts as having been used that phase.",
  "Stratagem cost increases"
 ],
 [
  "situations",
  "An enemy increases your Stratagem’s CP cost and you can still afford it. Can you cancel that use just because its cost increased?",
  [
   "No. You must continue using it at the increased cost.",
   "Yes. All increased costs can be declined.",
   "Only if your Warlord is alive.",
   "Only during the Shooting phase."
  ],
  "The FAQ requires continuing with the selected Stratagem at the increased cost when you have the necessary CP.",
  "Stratagem cost increases"
 ],
 [
  "situations",
  "A Stratagem explicitly targets two units, but only one eligible unit is available. Can you use it on that one unit?",
  [
   "No. You need the stated number of eligible units.",
   "Yes. One eligible unit is always sufficient.",
   "Yes, if you pay twice its CP cost.",
   "Yes, but its effects last only half as long."
  ],
  "A Stratagem that specifically requires a stated number of units cannot be used with fewer eligible targets.",
  "Stratagem targets"
 ],
 [
  "situations",
  "An attached unit is split into two units. Which new unit benefits from its Character’s while-leading abilities?",
  [
   "Only the new unit containing that Character.",
   "Both new units for the rest of the battle.",
   "Neither unit, even if the Character remains attached.",
   "Whichever unit has the higher points value."
  ],
  "While-leading and this-unit abilities follow the Character into the new unit that actually includes it.",
  "Splitting attached units · 01.02.06"
 ],
 [
  "situations",
  "An attack with Ignores Cover targets a unit that has Stealth. What does Ignores Cover do?",
  [
   "It has no effect against that unit.",
   "It removes Stealth and the benefit of cover.",
   "It grants an automatic hit.",
   "It improves the attack’s AP by 1."
  ],
  "The December update specifies that Ignores Cover has no effect if the target unit has Stealth.",
  "Ignores Cover · 24.18"
 ],
 [
  "situations",
  "A unit performing an action becomes Battle-shocked and has no rule allowing it to act while Battle-shocked. What happens?",
  [
   "It stops performing the action.",
   "It completes the action immediately.",
   "It continues automatically because it already started.",
   "It transfers the action to a nearby unit."
  ],
  "Becoming Battle-shocked stops the action unless a rule allowing actions while Battle-shocked permits it to continue.",
  "Actions and Battle-shock"
 ],
 [
  "situations",
  "A rule explicitly allows a unit to start an action while Battle-shocked. It becomes Battle-shocked after starting that action. Can it continue?",
  [
   "Yes. That permission also allows it to continue.",
   "No. Every action always stops when Battle-shock occurs.",
   "Only if the unit makes no attacks next turn.",
   "Only after paying 1CP."
  ],
  "Permission to start an action while Battle-shocked also lets the unit continue that action if it becomes Battle-shocked after starting.",
  "Actions and Battle-shock"
 ],
 [
  "situations",
  "A unit is selected to shoot but makes no attacks. Does that selection alone make it lose hidden?",
  [
   "No. It remains hidden.",
   "Yes. Selection alone always removes hidden.",
   "Only if it is Infantry.",
   "Only if an enemy can see it."
  ],
  "The Core Rules FAQ confirms that selecting a unit to shoot without making attacks does not remove hidden.",
  "Shooting and hidden"
 ],
 [
  "keywords",
  "What does Lethal Hits let you do when an attack scores a critical hit?",
  [
   "Choose for that attack to wound automatically, without a Wound roll.",
   "Inflict mortal wounds equal to the weapon’s Damage immediately.",
   "Automatically hit with every other attack from that weapon.",
   "Ignore the target’s saving throw."
  ],
  "Lethal Hits lets you choose an automatic wound on a critical hit. Taking that option means there is no Wound roll, so it cannot generate a critical wound.",
  "Lethal Hits · 24.23"
 ],
 [
  "keywords",
  "A weapon has Sustained Hits 2. How many hits does one critical hit generate in total?",
  [
   "Three: the original hit and two additional hits.",
   "Two hits in total.",
   "Four hits in total.",
   "One hit with its Damage doubled."
  ],
  "Sustained Hits X adds X hits to the original critical hit. It does not replace the original hit.",
  "Sustained Hits · 24.36"
 ],
 [
  "keywords",
  "What does Twin-linked allow you to re-roll?",
  [
   "The Wound roll for that attack.",
   "The Damage roll for that attack.",
   "The Hit roll for that attack.",
   "The target’s successful saving throw."
  ],
  "Twin-linked permits re-rolling the attack’s Wound roll; it does not grant a Hit or Damage re-roll.",
  "Twin-linked · 24.38"
 ],
 [
  "keywords",
  "How does Torrent resolve the Hit step?",
  [
   "The attack hits automatically.",
   "The attack automatically scores a critical hit.",
   "You roll to hit twice and keep the higher result.",
   "The attack wounds automatically."
  ],
  "Torrent attacks hit automatically. An automatic hit is not a rolled critical hit, and you still resolve the subsequent attack steps.",
  "Torrent · 24.37"
 ],
 [
  "keywords",
  "A Rapid Fire 2 weapon has 3 Attacks and targets a unit within half range. How many attack dice do you gather?",
  [
   "Five.",
   "Six.",
   "Three.",
   "Two."
  ],
  "Rapid Fire X adds X attack dice at half range. Here, 3 plus 2 gives 5; it does not double the Attacks characteristic.",
  "Rapid Fire · 24.30"
 ],
 [
  "keywords",
  "A Blast 2 weapon with 3 Attacks targets a unit of 12 models. How many attack dice do you gather?",
  [
   "Seven.",
   "Five.",
   "Nine.",
   "Fifteen."
  ],
  "Blast 2 adds two attack dice for each full group of five models in the target at target selection. Twelve models gives two groups: 3 + 4 = 7.",
  "Blast · 24.05"
 ],
 [
  "keywords",
  "Which set of conditions grants Heavy its +1 to Hit in your Shooting phase?",
  [
   "The unit is unengaged, was not set up this turn, and no model moved more than 3 inches this turn.",
   "The attacking model did not move, regardless of what the rest of its unit did.",
   "The target is a Monster or Vehicle within half range.",
   "The unit Advanced and is within range of an objective."
  ],
  "Heavy checks the whole attacking unit: it must be unengaged, not set up this turn, and have no model that moved more than 3 inches. Remaining completely stationary is not required.",
  "Heavy · 24.16"
 ],
 [
  "keywords",
  "If every model in a unit has Stealth, what does it grant against ranged attacks?",
  [
   "The benefit of cover.",
   "A -1 modifier to every incoming Hit roll.",
   "An automatic successful saving throw.",
   "Immunity to ranged attacks beyond 6 inches."
  ],
  "In these 11th-edition rules, Stealth grants the benefit of cover against ranged attacks when every model has the ability.",
  "Stealth · 24.33"
 ],
 [
  "keywords",
  "When a Devastating Wounds attack scores a critical wound, what happens?",
  [
   "Its attack sequence ends and it inflicts mortal wounds equal to its Damage, affecting at most one model for that attack.",
   "The target makes only an invulnerable saving throw, with no other change.",
   "Its Damage is doubled and applied as normal damage.",
   "Its mortal wounds always spill over to every model in the target."
  ],
  "Devastating Wounds converts that critical wound into mortal wounds equal to the weapon’s Damage, resolved after normal damage. Those wounds can damage only one model per critical wound; excess wounds from that attack are lost.",
  "Devastating Wounds · 24.10"
 ],
 [
  "keywords",
  "What does One Shot limit?",
  [
   "Each individual weapon can be selected to attack only once per battle.",
   "The entire unit can shoot only once per battle.",
   "The model can make only one attack with any weapon each turn.",
   "The weapon can fire once each battle round."
  ],
  "One Shot applies to each weapon, not the whole unit. A model with two copies of that weapon can use each once per battle.",
  "One Shot · 24.26"
 ],
 [
  "keywords",
  "When do you make the hazard rolls required by Hazardous weapons?",
  [
   "After the selected unit has resolved all its attacks, one roll per Hazardous weapon selected.",
   "Before selecting targets, once for the whole army.",
   "After every failed Hit roll.",
   "Only at the end of the battle round."
  ],
  "After a unit selected to shoot or fight resolves all its attacks, Hazardous requires a hazard roll for each Hazardous weapon selected in Select Weapons.",
  "Hazardous · 24.15"
 ],
 [
  "keywords",
  "What must be true for a unit to count as a Fights First unit through the Fights First ability?",
  [
   "Every model in the unit must have the ability.",
   "At least one Character in the unit must have it.",
   "The unit must have more models than its opponent.",
   "The unit must be within range of an objective."
  ],
  "The Fights First ability makes a unit a Fights First unit while every model in it has that ability. Other rules can separately affect fight order.",
  "Fights First · 24.13"
 ],
 [
  "stratagems",
  "When can you use Rapid Ingress?",
  [
   "At the end of the opponent’s Movement phase, but not during the first battle round.",
   "At the start of your Command phase, including round one.",
   "Whenever an enemy unit declares a charge.",
   "Immediately after any friendly unit is destroyed."
  ],
  "Rapid Ingress costs 1CP and lets a friendly unit in Strategic Reserves, excluding Aircraft, make an ingress move at the end of the opponent’s Movement phase. Its own first-round restriction still applies.",
  "Rapid Ingress · 15.07"
 ],
 [
  "stratagems",
  "What kind of shooting does Fire Overwatch allow?",
  [
   "Snap shooting at the end of the opponent’s Movement phase.",
   "Normal shooting at the start of your next Shooting phase.",
   "An automatic hit with every ranged weapon during the opponent’s Charge phase.",
   "A full shooting attack whenever an enemy model moves."
  ],
  "Fire Overwatch costs 1CP and targets a friendly unengaged, non-Titanic unit at the end of the opponent’s Movement phase. It shoots using the snap-shooting rules.",
  "Fire Overwatch · 15.08–15.09"
 ],
 [
  "stratagems",
  "You use Command Re-roll on a charge roll. What must you re-roll?",
  [
   "The whole charge roll.",
   "Only the lowest die.",
   "Only the highest die.",
   "One die of your choice, keeping the other."
  ],
  "Command Re-roll normally selects one die when several are rolled together, but charge rolls are the explicit exception: re-roll them in full.",
  "Command Re-roll · 15.02"
 ],
 [
  "stratagems",
  "Which roll is NOT listed as eligible for Command Re-roll?",
  [
   "A Battle-shock roll.",
   "A Charge roll.",
   "A Save roll.",
   "A roll for a weapon’s number of attacks."
  ],
  "The permitted list includes Advance, Charge, Damage, hazard, Hit, Save and Wound rolls, and rolls for weapon attack counts. Battle-shock rolls are not on that list.",
  "Command Re-roll · 15.02"
 ],
 [
  "stratagems",
  "What does Epic Challenge grant to the selected Character model’s melee weapons?",
  [
   "Precision until the end of the phase.",
   "Devastating Wounds until the end of the battle.",
   "An extra 3 Damage against every target.",
   "Torrent until the end of the phase."
  ],
  "For 1CP, just after a friendly Character unit is selected to fight, Epic Challenge lets you choose one Character model in it whose melee weapons gain Precision for the phase.",
  "Epic Challenge · 15.03"
 ],
 [
  "stratagems",
  "When must you use Insane Bravery?",
  [
   "In the Battle-shock step of your Command phase, before making that unit’s Battle-shock roll.",
   "After failing any Battle-shock roll in either player’s turn.",
   "At the end of the Fight phase on any Battle-shocked unit.",
   "Whenever a unit loses a model."
  ],
  "Insane Bravery costs 1CP and makes the chosen Battle-shock roll automatically successful. Use it before the roll in your Command phase’s Battle-shock step, at most once per battle.",
  "Insane Bravery · 15.04"
 ],
 [
  "stratagems",
  "Which older Stratagem name refers to the same Stratagem as Explosives?",
  [
   "Grenades.",
   "Tank Shock.",
   "Smokescreen.",
   "Epic Challenge."
  ],
  "The December clarification says Grenades and Explosives are the same Stratagem. They are not separate Stratagems to use independently.",
  "Explosives / Grenades · 15.05"
 ],
 [
  "stratagems",
  "Which older Stratagem name refers to the same Stratagem as Crushing Impact?",
  [
   "Tank Shock.",
   "Grenades.",
   "Fire Overwatch.",
   "Rapid Ingress."
  ],
  "Tank Shock and Crushing Impact are the same Stratagem under the December clarification.",
  "Crushing Impact / Tank Shock · 15.06"
 ],
 [
  "stratagems",
  "How does Explosives resolve its damage roll after selecting a legal target?",
  [
   "Roll six D6; each 4+ inflicts one mortal wound.",
   "Roll one D6; the target suffers that many mortal wounds.",
   "Roll six D6; each 6 inflicts three mortal wounds.",
   "Automatically inflict six mortal wounds."
  ],
  "Explosives selects an eligible Explosives/Grenades model and an unengaged enemy visible to and within 8 inches of it. Roll six D6, inflicting one mortal wound per 4+.",
  "Explosives · 15.05"
 ],
 [
  "stratagems",
  "What determines the number of dice rolled for Crushing Impact?",
  [
   "The Toughness of the selected friendly model engaged with the selected enemy unit.",
   "The Strength of that model’s strongest melee weapon.",
   "The number of wounds the enemy has remaining.",
   "The distance the charging unit moved."
  ],
  "After the friendly Monster/Vehicle unit charges, select an engaged enemy and a friendly model engaged with it. Roll dice equal to that model’s Toughness: 1s harm your unit, 5+ results harm the enemy, capped at six mortal wounds per unit.",
  "Crushing Impact · 15.06"
 ],
 [
  "stratagems",
  "Which unit can be selected as the target of Smokescreen?",
  [
   "A friendly Smoke unit at the start of the opponent’s Shooting phase.",
   "Any friendly unit immediately after it is wounded.",
   "An enemy Vehicle at the start of your Shooting phase.",
   "Only a friendly Character during your Command phase."
  ],
  "Smokescreen costs 1CP and targets a friendly Smoke unit at the start of the opponent’s Shooting phase. Its cover effect also considers other units obscured by models in that Smoke unit.",
  "Smokescreen · 15.10"
 ],
 [
  "stratagems",
  "Heroic Intervention’s Into the Fray mode adds 1CP to its 1CP base cost. What is the original cost of that use before modifiers?",
  [
   "2CP.",
   "1CP, because the extra CP is a modifier.",
   "0CP, because it is a reactive Stratagem.",
   "3CP."
  ],
  "An optional additional CP cost is part of the original cost, not a cost modifier. Into the Fray therefore starts at 2CP before actual modifiers apply.",
  "Heroic Intervention · 15.11; additional CP costs FAQ"
 ],
 [
  "common",
  "A Torrent attack hits automatically. Does that automatic hit trigger Sustained Hits?",
  [
   "No. An automatic hit is not a critical hit.",
   "Yes. Every automatic hit counts as an unmodified 6.",
   "Only if the target is Infantry.",
   "Only at half range."
  ],
  "Sustained Hits needs a critical hit. Automatically hitting with Torrent does not supply a critical Hit roll.",
  "Torrent · 24.37; Sustained Hits · 24.36"
 ],
 [
  "common",
  "You choose Lethal Hits’ automatic wound. Can that same attack trigger Devastating Wounds from a critical Wound roll?",
  [
   "No. There is no Wound roll for that automatic wound.",
   "Yes. An automatic wound is always a critical wound.",
   "Yes, but only against Vehicles.",
   "Only if you re-roll the original Hit roll."
  ],
  "Choosing to wound automatically skips the Wound roll, so the attack cannot produce the critical wound needed for Devastating Wounds.",
  "Lethal Hits · 24.23"
 ],
 [
  "common",
  "A snap-shooting attack rolls an unmodified 6 to hit. Does that hit normally trigger Lethal Hits or Sustained Hits?",
  [
   "No. Snap-shooting hits are not critical hits.",
   "Yes. Every unmodified 6 is critical in every shooting type.",
   "Only Sustained Hits triggers.",
   "Only Lethal Hits triggers."
  ],
  "Snap shooting hits only on unmodified 6s, but those hits are explicitly not critical hits. It also prohibits re-rolling Hit rolls.",
  "Snap shooting · 15.09"
 ],
 [
  "common",
  "During snap shooting, can you re-roll failed Hit rolls using an ordinary Hit re-roll ability?",
  [
   "No. Snap shooting prohibits Hit re-rolls.",
   "Yes. A re-roll ability always overrides snap shooting.",
   "Only rolls of 1 can be re-rolled.",
   "Only if the weapon has Heavy."
  ],
  "The snap-shooting rules prohibit Hit re-rolls. A normal re-roll ability does not remove that restriction.",
  "Snap shooting · 15.09"
 ],
 [
  "common",
  "A Rapid Fire D6+3 weapon rolls its extra attacks. Can Command Re-roll re-roll the die, and is the +3 a modifier?",
  [
   "The die can be re-rolled; the +3 is not a modifier.",
   "The die cannot be re-rolled because Rapid Fire is an ability.",
   "The +3 is a modifier and must be removed before re-rolling.",
   "You re-roll the die and then add another +3 on top of the original total."
  ],
  "The FAQ treats this as a roll for a weapon’s number of attacks, so Command Re-roll is available. The +3 is part of the random value, not a modifier.",
  "Rapid Fire random values FAQ"
 ],
 [
  "common",
  "A model with a used One Shot weapon is destroyed and then returned to its unit. Can it fire that weapon again?",
  [
   "No. Returning that model does not reset its used One Shot weapons.",
   "Yes. Every returned model resets all once-per-battle weapons.",
   "Only if it returns in a different phase.",
   "Only if the weapon has Rapid Fire."
  ],
  "A returned destroyed model retains the used status of its One Shot weapons. Adding a genuinely new unit is treated separately by the rule.",
  "One Shot · 24.26"
 ],
 [
  "common",
  "A Transport uses Firing Deck to equip an embarked unit’s weapon. Do the embarked unit’s weapon bonuses automatically apply to that weapon on the Transport?",
  [
   "No. Bonuses applying while equipped by the embarked unit do not transfer that way.",
   "Yes. All embarked models’ abilities apply to the Transport.",
   "Only the embarked unit’s enhancements transfer.",
   "Only bonuses to Damage transfer."
  ],
  "Firing Deck equips the Transport with selected weapons. Abilities that affect those weapons while equipped by the embarked unit do not automatically affect them on the Transport.",
  "Firing Deck · 24.14; embarked weapons FAQ"
 ],
 [
  "common",
  "A weapon’s Damage characteristic is changed to 0 when its attack is allocated to a model. Is that change made before or after save rolls?",
  [
   "After save rolls.",
   "Before selecting a target.",
   "Before rolling to hit.",
   "Only at the end of the phase."
  ],
  "The Core Rules FAQ specifies that changing Damage to 0 at allocation occurs after save rolls.",
  "Damage-to-zero allocation FAQ"
 ],
 [
  "common",
  "Your unit is automatically successful on Desperate Escape tests. Does that automatically pass the Battle-shock roll for a desperate-escape fall-back?",
  [
   "No. Automatic success on those tests does not automatically pass that Battle-shock roll.",
   "Yes. Both rolls are always passed automatically.",
   "Only if every model has Fly.",
   "Only if the unit contains a Character."
  ],
  "The FAQ distinguishes the hazard rolls covered by automatic Desperate Escape success from the separate Battle-shock roll, which is not automatically passed.",
  "Desperate Escape FAQ"
 ],
 [
  "common",
  "An ordinary rule says a unit can embark after disembarking this turn. Does that permission override the set-up restriction on embarking?",
  [
   "Yes. That explicit permission overrides the restriction for that turn.",
   "No. A disembarked unit can never embark again that turn.",
   "Only if it starts an action first.",
   "Only if the Transport has no other passengers."
  ],
  "The FAQ confirms that explicit permission to embark in the same turn as disembarking overrides the set-up-move restriction. Other embarkation requirements still apply.",
  "Embarking after disembarking FAQ · 18.02"
 ],
 [
  "common",
  "A destroyed Character returns as a new independent unit. Do its while-leading abilities apply to it just because it led a unit earlier?",
  [
   "No. It is no longer leading that former unit.",
   "Yes, until the end of the battle.",
   "Only if it returns with full wounds.",
   "Only if its former bodyguards are still alive."
  ],
  "While-leading abilities require the Character to be leading a unit now. Returning as an independent new unit does not keep that condition satisfied.",
  "Revived Characters FAQ"
 ],
 [
  "common",
  "A model is destroyed but remains on the battlefield awaiting its fight-on-death ability. Do its keywords still contribute to its unit until it is removed?",
  [
   "Yes. That model still counts for those rules until removal.",
   "No. Its keywords vanish immediately in every case.",
   "Only its faction keyword remains.",
   "Only while its controlling player is taking their turn."
  ],
  "Models awaiting fight-on-death resolution remain on the battlefield for rules purposes, including their keywords, until removed. This is distinct from an ordinary destroyed model already removed from play.",
  "Fight on death · 05.04.05 FAQ"
 ]
];
 function buildCoreBank({random=Math.random}={}){
  const faction='Core Rules',questions=coreQuestions.map(([mode,prompt,answers,summary,section],i)=>({id:'core-rules:'+i,mode,category:mode==='stratagems'?'core-stratagem':'core',faction,prompt,clue:'',correct:'answer-0',options:shuffle(answers.map((label,index)=>({id:'answer-'+index,label,faction})),random),explanation:{summary,conditions:[],sourceUrl:'https://40k-rules.warhammer-community.com/en/core-rules',sourceLabel:'Official Core Rules · v1.7, December 9, 2026 · '+section}}));
  return {perspective:'core',scope:'core',faction,questions,unmatchedUnits:[],counts:Object.fromEntries(Object.keys(coreModes).filter(k=>k!=='mixed').map(k=>[k,questions.filter(q=>q.mode===k).length]))};
 }
 function createSession(bank,{mode='mixed',types,count=10,random=Math.random}={}){
  const registry=bank.perspective==='core'?coreModes:bank.perspective==='opponent'?opponentModes:modes,kinds=Object.keys(registry).filter(key=>key!=='mixed');
  if(!Object.hasOwn(registry,mode)||![5,10,20].includes(count))throw Error('Choose practice types and 5, 10 or 20 questions.');
  if(types!==undefined&&(!Array.isArray(types)||!types.length||types.some(type=>!kinds.includes(type))))throw Error('Select at least one valid question type.');
  const selected=[...new Set(types===undefined?(mode==='mixed'?kinds:[mode]):types)];
  const pools=Object.fromEntries(selected.map(m=>[m,shuffle(bank.questions.filter(q=>q.mode===m&&!!norm(bank.faction)&&norm(q.faction)===norm(bank.faction)&&q.options.length===4&&q.options.every(o=>norm(o.faction)===norm(bank.faction))),random)])),questions=[],availableTypes=selected.filter(m=>pools[m].length);
  while(questions.length<count){const available=shuffle(availableTypes.filter(m=>pools[m].length),random);if(!available.length)break;for(const m of available){if(questions.length>=count)break;questions.push(copy(pools[m].pop()));}}
  return {perspective:bank.perspective||'army',detachment:bank.detachment||'',faction:bank.faction,scope:bank.scope||'faction',listName:bank.listName||'',mode:availableTypes.length===1?availableTypes[0]:'mixed',types:availableTypes,requestedTypes:selected,questions,index:0,answers:[]};
 }

 function answer(session,id){const q=session.questions[session.index];if(!q||session.answers.length!==session.index||!q.options.some(o=>o.id===id))return false;session.answers.push({id,correct:id===q.correct});return true;}
 function retryMissed(session,{random=Math.random}={}){
  const questions=shuffle(session.questions.filter((q,i)=>session.answers[i]&&!session.answers[i].correct).map(q=>({...copy(q),options:shuffle(copy(q.options),random)})),random);
  const types=session.types.filter(type=>questions.some(q=>q.mode===type));
  return {...session,questions,index:0,answers:[],isRetry:true,types,mode:types.length===1?types[0]:'mixed'};
 }
 const api={coreModes,buildCoreBank,opponentModes,buildOpponentBank,retryMissed,modes,categories,shuffle,buildBank,createSession,answer};if(node)module.exports=api;else root.WarPlannerPractice=api;
})(typeof window!=='undefined'?window:globalThis);
