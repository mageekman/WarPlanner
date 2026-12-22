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
   const evidence=scoped.filter(r=>hasRule(u,r)),ownedNames=new Set(evidence.map(r=>norm(r.name))),ownedSummaries=new Set(evidence.map(r=>norm(r.summary))),ownedEffects=new Set(evidence.map(r=>norm(effectFor(r)))),ownedSources=new Set(evidence.flatMap(r=>[r.id,r.sourceRuleId].filter(Boolean)));
   const asked=new Set();
   for(const r of owned){
    const description=effectFor(r),key=norm(description);if(!meaningful(description)||asked.has(key))continue;
    const seen=new Set(),other=all.filter(a=>{const description=effectFor(a),key=norm(description);if(a.category!==r.category||!meaningful(description)||ownedNames.has(norm(a.name))||ownedSummaries.has(norm(a.summary))||ownedEffects.has(key)||[a.id,a.sourceRuleId].some(id=>id&&ownedSources.has(id))||hasRule(u,a)||seen.has(key))return false;seen.add(key);return true;});
    if(other.length<3)continue;asked.add(key);
    questions.push({id:'unit-rule:'+u.id+':'+r.id,mode:'abilities',category:r.category,prompt:'Which ability is listed for '+u.name+'?',clue:'Choose the effect this unit has. Names that could give away the answer are redacted; normal conditions still apply.',correct:r.id,options:choices({id:r.id,label:description},other.map(a=>({id:a.id,label:effectFor(a)}))),review:{kind:'ability',rule:ruleView(r),units:[unitView(u)]},explanation:{...explain(r),summary:u.name+' — '+r.name+'\n'+r.summary}});
   }
  }
  const clues=new Map(),unitClues=new Set();
  const clueFor=r=>{if(!clues.has(r))clues.set(r,hideName(redact(r.summary),r.name));return clues.get(r);};
  for(const r of all.filter(r=>['ability','core'].includes(r.category))){
   const owners=selectedUnits.filter(u=>hasRule(u,r));
   const equivalent=scoped.filter(a=>norm(a.name)===norm(r.name)||norm(a.summary)===norm(r.summary)||norm(clueFor(a))===norm(clueFor(r))||(a.sourceRuleId||a.id)===(r.sourceRuleId||r.id));
   const allOwners=selectedUnits.filter(u=>equivalent.some(a=>hasRule(u,a)));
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
 const coreModes={mixed:'Mixed core rules',rules:'Rules recall',situations:'Tabletop situations'};
 const coreQuestions=[
["rules","Can one unit control more than one objective at the same time?",["Yes, if it meets the control requirements for each objective.","No, a unit must choose one objective.","Only if it is a Character unit.","Only during the Command phase."],"A unit can control multiple objectives. A model’s OC can count toward each objective it is within range of.","Objectives"],
["rules","What happens to a unit’s keywords when its only model with a particular keyword is destroyed?",["That destroyed model no longer contributes the keyword.","The unit keeps the keyword until the battle ends.","The keyword transfers to the nearest model.","The keyword remains until the end of the next battle round."],"Destroyed models stop contributing keywords to their former unit. Models awaiting a fight-on-death ability remain an exception until they are removed.","Units and models · 01.02"],
["rules","Can an attached unit have an Upgrade?",["Yes. Upgrades are a type of enhancement.","No. Only independent Characters can have Upgrades.","Only if the unit has no bodyguard models.","Only if every model is a Vehicle."],"An attached unit can have an Upgrade. Upgrades count as enhancements, so a unit cannot have both an Upgrade and another enhancement.","Enhancements and Upgrades"],
["rules","When are Feel No Pain rolls made?",["During Resolve Damage within Inflict Damage.","Before the Hit roll.","Immediately after a successful Wound roll, before saves.","At the end of the phase."],"Feel No Pain is resolved during the Resolve Damage step of Inflict Damage.","Attack sequence · 05.04"],
["rules","When a rule tells you to draw a line, what shape does that line have unless stated otherwise?",["A straight line with no thickness.","A curved line with no thickness.","A straight line as wide as a model’s base.","A path following the shortest route around terrain."],"Unless a rule says otherwise, the line is straight and has no thickness.","Drawing a line"],
["rules","Which source takes priority if the Munitorium Field Manual lists different attachment options from a datasheet?",["The Munitorium Field Manual.","The older datasheet always takes priority.","The unit’s points value decides.","The player can choose either set of options."],"The Core Rules FAQ says to use the Munitorium Field Manual when its attachment options differ from the datasheet.","Attachment options"],
["rules","Do players alternate resolving Scouts and other pre-battle rules when both players have them?",["Yes, starting with the player taking the first turn.","Yes, starting with the player taking the second turn.","No, the first player resolves every rule before the second player.","No, both players must resolve them simultaneously."],"Players alternate resolving pre-battle rules, starting with the player who will take the first turn.","Pre-battle abilities"],
["rules","Can a model be in range of a weapon without being visible?",["Yes. Range and visibility are separate requirements.","No. Being in range automatically makes the model visible.","Only if the model is a Character.","Only in the Fight phase."],"A model can be in range without being visible. An attack still needs to meet its own targeting requirements.","Range and visibility"],
["rules","How is line of sight checked between models?",["From any part of the observing model to any part of the observed model.","Only from the centre of one base to the centre of the other.","Only from the observing model’s weapon barrel.","Only between the models’ bases."],"Line of sight uses any part of the observing model and any part of the observed model, subject to applicable visibility rules.","Visibility"],
["rules","What does the X mean in Lone Operative X\"?",["It is a placeholder for a distance in inches.","It is the number of models the unit can contain.","It is the number of attacks the unit can ignore.","It is a fixed distance of 10 inches."],"X is replaced by the distance stated in that particular rule, such as Lone Operative 15 inches.","Lone Operative"],
["situations","Your Warlord has Strategic Commander but is destroyed at the start of a battle round. Do you gain its 1CP?",["No. That CP is not gained while the Warlord is destroyed.","Yes, because it is still listed as your Warlord.","Only on a roll of 4+.","Only if you spent no CP in the previous round."],"The December update clarifies that Strategic Commander does not generate its CP while the Warlord is destroyed.","CP generated by a Warlord"],
["situations","A rule gives a unit +1 OC until the end of the turn. Does that bonus still apply at the end of that turn?",["Yes. It expires after that end-of-turn window.","No. It expires before any end-of-turn rules are resolved.","Only if the unit has not moved.","Only if the unit is Battleline."],"Effects lasting until the end of a phase or turn still apply at the end of that period. They no longer apply at the start of the next one.","Effect duration"],
["situations","An enemy increases a Stratagem’s CP cost, and you no longer have enough CP. What happens?",["No CP are spent and no effects resolve, but it counts as used that phase.","You spend your remaining CP and resolve the Stratagem.","You may borrow CP from the next battle round.","The cost increase is ignored."],"Insufficient CP means the Stratagem’s effects do not resolve and no CP are spent. It still counts as having been used that phase.","Stratagem cost increases"],
["situations","An enemy increases your Stratagem’s CP cost and you can still afford it. Can you cancel that use just because its cost increased?",["No. You must continue using it at the increased cost.","Yes. All increased costs can be declined.","Only if your Warlord is alive.","Only during the Shooting phase."],"The FAQ requires continuing with the selected Stratagem at the increased cost when you have the necessary CP.","Stratagem cost increases"],
["situations","A Stratagem explicitly targets two units, but only one eligible unit is available. Can you use it on that one unit?",["No. You need the stated number of eligible units.","Yes. One eligible unit is always sufficient.","Yes, if you pay twice its CP cost.","Yes, but its effects last only half as long."],"A Stratagem that specifically requires a stated number of units cannot be used with fewer eligible targets.","Stratagem targets"],
["situations","An attached unit is split into two units. Which new unit benefits from its Character’s while-leading abilities?",["Only the new unit containing that Character.","Both new units for the rest of the battle.","Neither unit, even if the Character remains attached.","Whichever unit has the higher points value."],"While-leading and this-unit abilities follow the Character into the new unit that actually includes it.","Splitting attached units · 01.02.06"],
["situations","An attack with Ignores Cover targets a unit that has Stealth. What does Ignores Cover do?",["It has no effect against that unit.","It removes Stealth and the benefit of cover.","It grants an automatic hit.","It improves the attack’s AP by 1."],"The December update specifies that Ignores Cover has no effect if the target unit has Stealth.","Ignores Cover · 24.18"],
["situations","A unit performing an action becomes Battle-shocked and has no rule allowing it to act while Battle-shocked. What happens?",["It stops performing the action.","It completes the action immediately.","It continues automatically because it already started.","It transfers the action to a nearby unit."],"Becoming Battle-shocked stops the action unless a rule allowing actions while Battle-shocked permits it to continue.","Actions and Battle-shock"],
["situations","A rule explicitly allows a unit to start an action while Battle-shocked. It becomes Battle-shocked after starting that action. Can it continue?",["Yes. That permission also allows it to continue.","No. Every action always stops when Battle-shock occurs.","Only if the unit makes no attacks next turn.","Only after paying 1CP."],"Permission to start an action while Battle-shocked also lets the unit continue that action if it becomes Battle-shocked after starting.","Actions and Battle-shock"],
["situations","A unit is selected to shoot but makes no attacks. Does that selection alone make it lose hidden?",["No. It remains hidden.","Yes. Selection alone always removes hidden.","Only if it is Infantry.","Only if an enemy can see it."],"The Core Rules FAQ confirms that selecting a unit to shoot without making attacks does not remove hidden.","Shooting and hidden"]
]
;
 function buildCoreBank({random=Math.random}={}){
  const faction='Core Rules',questions=coreQuestions.map(([mode,prompt,answers,summary,section],i)=>({id:'core-rules:'+i,mode,category:'core',faction,prompt,clue:'',correct:'answer-0',options:shuffle(answers.map((label,index)=>({id:'answer-'+index,label,faction})),random),explanation:{summary,conditions:[],sourceUrl:'https://40k-rules.warhammer-community.com/en/core-rules',sourceLabel:'Official Core Rules · v1.7, December 9, 2026 · '+section}}));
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
