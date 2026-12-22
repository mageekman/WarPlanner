const test=require('node:test'),assert=require('node:assert/strict'),Q=require('../dist/practice.js'),C=require('../dist/content.js'),L=require('../dist/lessons.js');
function rng(seed=19){return ()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};}
const rule=(id,category='ability',extra={})=>({id,name:'Rule '+id,summary:'Effect '+id+' changes the attack in a distinct way.',category,faction:'Test',units:[],conditions:[],...extra});
function source(){const rules=Array.from({length:8},(_,i)=>rule('r'+i)),units=Array.from({length:5},(_,i)=>({id:'u'+i,name:'Unit '+i,faction:'Test',abilities:[{id:'r'+i}],profiles:[{name:'Model '+i,T:i+3,M:6+i,Sv:i+2,OC:i,invuln_sv:null}]}));return {rules,units,faction:'Test',random:rng()};}
test.afterEach(()=>C.reset());
test('rule text questions have four distinct unit choices and no rule-name matching type',()=>{
 const data=source();data.rules.push(rule('foreign','ability',{faction:'Other'}),rule('incomplete','ability',{summary:'This rule needs a checked summary.'}));
 const bank=Q.buildBank(data),questions=bank.questions.filter(q=>q.mode==='units');assert.ok(questions.length);assert.equal(Q.modes.rules,undefined);assert.equal(Q.opponentModes.rules,undefined);assert.ok(!bank.questions.some(q=>q.mode==='rules'));
 for(const q of questions){assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(o=>o.id)).size,4);assert.equal(q.options.filter(o=>o.id===q.correct).length,1);for(const o of q.options)assert.equal(data.units.find(u=>u.id===o.id).faction,'Test');}
 assert.throws(()=>Q.createSession(bank,{mode:'rules'}),/valid|Choose/);
});
test('text clues hide the rule title and equivalent-rule owners are excluded from incorrect choices',()=>{
 const data=source();data.rules[0].summary='Rule r0 gives this unit a special attack.';data.rules[1].summary=data.rules[0].summary;const q=Q.buildBank(data).questions.find(q=>q.id==='ability-unit:r0');assert.doesNotMatch(q.clue,/Rule r0/i);assert.equal(q.clue,'this rule gives this unit a special attack.');assert.ok(!q.options.some(o=>o.id==='u1'));assert.equal(q.review.rule.name,'Rule r0');
});
test('unit ability distractors exclude all of that unit’s abilities, aliases and equivalent descriptions',()=>{
 const data=source();data.units[0].abilities.push({id:'r1'},{id:'raw-r2'});data.rules[2].sourceRuleId='raw-r2';data.rules[3].units=['Unit 0'];data.rules.push(rule('duplicate','ability',{name:'Rule r0',summary:'A differently worded duplicate.'}),rule('same-effect','ability',{summary:data.rules[0].summary}));
 const bank=Q.buildBank(data),q=bank.questions.find(q=>q.id==='unit-rule:u0:r0');assert.ok(q);for(const option of q.options.filter(o=>o.id!==q.correct))assert.ok(!['r1','r2','r3','duplicate','same-effect'].includes(option.id));
});
test('unit stats use four real distinct values of the same field, keep profile names and skip missing stats',()=>{
 const data=source(),before=JSON.stringify(data);const bank=Q.buildBank(data);assert.ok(bank.counts.stats>0);const q=bank.questions.find(q=>q.id==='stat:u0:model0:T');assert.match(q.prompt,/Toughness.*Model 0 profile/);assert.equal(q.correct,'3');assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(o=>o.label)).size,4);q.options.forEach(o=>assert.ok(['3','4','5','6','7'].includes(o.label)));assert.ok(!bank.questions.some(q=>q.id.endsWith(':invuln_sv')));assert.equal(JSON.stringify(data),before);
});
test('stat values normalize suffixes and saved overrides take precedence over imports',()=>{
 const data=source();data.units[0].profiles=[{name:'Model 0',M:'9″',Sv:'2+',OC:0,T:null}];data.units[0].importSource={record:{profiles:[{name:'Old',M:99,T:99}]}};let bank=Q.buildBank(data);assert.equal(bank.questions.find(q=>q.id==='stat:u0:model0:M').correct,'9″');assert.equal(bank.questions.find(q=>q.id==='stat:u0:model0:Sv').correct,'2+');assert.equal(bank.questions.find(q=>q.id==='stat:u0:model0:OC').correct,'0');assert.ok(!bank.questions.some(q=>q.id==='stat:u0:model0:T'));data.units[0].profiles=[];bank=Q.buildBank(data);assert.ok(!bank.questions.some(q=>q.id.startsWith('stat:u0:')));
});
test('insufficient or ambiguous data does not invent questions or answers',()=>{
 const data=source();data.rules=data.rules.slice(0,3);data.units=data.units.slice(0,3);assert.equal(Q.buildBank(data).questions.length,0);
 const more=source();more.units[0].profiles.push({...more.units[0].profiles[0],T:99});assert.ok(!Q.buildBank(more).questions.some(q=>q.id.startsWith('stat:u0:')));
});
test('sessions randomize targets and correct positions, do not repeat, cap to available content and balance mixed types',()=>{
 const bank=Q.buildBank(source()),a=Q.createSession(bank,{count:20,random:rng(3)}),b=Q.createSession(bank,{count:20,random:rng(4)});assert.equal(a.questions.length,20);assert.equal(new Set(a.questions.map(q=>q.id)).size,20);assert.notDeepEqual(a.questions.map(q=>q.id),b.questions.map(q=>q.id));assert.equal(new Set(a.questions.map(q=>q.mode)).size,3);assert.ok(new Set(bank.questions.map(q=>q.options.findIndex(o=>o.id===q.correct))).size>1);
 const tiny=Q.createSession({faction:'Test',questions:bank.questions.slice(0,2)},{count:10});assert.equal(tiny.questions.length,2);assert.throws(()=>Q.createSession(bank,{mode:'unknown'}));assert.throws(()=>Q.createSession(bank,{count:4}));
});
test('answers lock once, reject invalid choices and record correctness without mutating the bank',()=>{
 const bank=Q.buildBank(source()),before=JSON.stringify(bank),s=Q.createSession(bank,{mode:'stats',count:5,random:rng()});assert.equal(Q.answer(s,'unknown'),false);assert.equal(Q.answer(s,s.questions[0].correct),true);assert.equal(Q.answer(s,s.questions[0].correct),false);s.index++;assert.equal(Q.answer(s,s.questions[1].options.find(o=>o.id!==s.questions[1].correct).id),true);assert.deepEqual(s.answers.map(a=>a.correct),[true,false]);assert.equal(JSON.stringify(bank),before);
});
test('real Aeldari catalog produces rule and unit ability practice and leaves absent stats unknown',()=>{C.apply(C.seed());const bank=Q.buildBank({rules:L.abilities,units:L.catalog.units,faction:'Aeldari',random:rng()});assert.ok(bank.counts.units>10);assert.ok(bank.counts.abilities>10);assert.equal(bank.counts.stats,0);const session=Q.createSession(bank,{count:10,random:rng()});assert.equal(session.questions.length,10);});
test('questions use the readable imported view instead of a legacy placeholder',()=>{const data=source();data.rules[0].summary='This rule needs a checked summary. Its imported details are under Conditions & sources.';data.rules[0].importSource={record:{},text:'A checked source description of a special effect.'};const q=Q.buildBank(data).questions.find(q=>q.id==='ability-unit:r0');assert.ok(q);assert.equal(q.clue,'A checked source description of a special effect.');assert.equal(q.review.rule.summary,q.clue);});
test('all question types and every answer stay strictly within the selected faction',()=>{
 const factions=['Aeldari','Grey Knights','Adeptus Mechanicus'],rules=[],units=[];
 factions.forEach((faction,index)=>{const data=source();rules.push(...data.rules.map(r=>({...r,id:index+'-'+r.id,name:faction+' '+r.name,summary:faction+' '+r.summary,faction,category:'ability'})));units.push(...data.units.map((u,i)=>({...u,id:index+'-'+u.id,name:faction+' '+u.name,faction,abilities:[{id:index+'-r'+i}],profiles:[{name:'Model '+i,T:index*20+i+3}]})));});
 rules.push(...['*','',undefined].flatMap((faction,index)=>Array.from({length:4},(_,i)=>rule('unscoped-'+index+'-'+i,'ability',{faction}))));units.push({id:'unknown',name:'Unknown unit',profiles:[{name:'Unknown',T:999}],abilities:[{id:'0-r0'}]});
 for(const faction of factions){const bank=Q.buildBank({rules,units,faction,random:rng()}),byId=new Map(rules.map(r=>[r.id,r]));assert.ok(bank.counts.units>0&&bank.counts.abilities>0&&bank.counts.stats>0&&bank.counts.units>0);for(const q of bank.questions){assert.equal(q.faction,faction);for(const o of q.options){assert.equal(o.faction,faction);if(q.mode==='units')assert.equal(units.find(u=>u.id===o.id).faction,faction);else if(q.mode!=='stats')assert.equal(byId.get(o.id).faction,faction);else{const start=factions.indexOf(faction)*20+3;assert.ok(Number(o.id)>=start&&Number(o.id)<start+5);}}}assert.ok(!bank.questions.some(q=>q.prompt.includes('Unknown unit')));}
});
test('sparse factions never borrow shared, unassigned or foreign choices',()=>{const data=source();data.rules=data.rules.slice(0,3).concat(data.rules.map(r=>({...r,id:'other-'+r.id,faction:'Other'})),Array.from({length:4},(_,i)=>rule('shared-'+i,'ability',{faction:'*'})));data.units=data.units.slice(0,3).concat(data.units.map(u=>({...u,id:'other-'+u.id,faction:'Other'})));assert.equal(Q.buildBank(data).questions.length,0);assert.equal(Q.buildBank({...data,faction:''}).questions.length,0);});
test('session construction rejects a mixed-faction question or answer pool',()=>{const bank=Q.buildBank(source());bank.questions[0].faction='Other';bank.questions[1].options[0].faction='Other';const session=Q.createSession(bank,{count:20,random:rng()});assert.ok(!session.questions.some(q=>q.id===bank.questions[0].id||q.id===bank.questions[1].id));assert.ok(session.questions.every(q=>q.faction==='Test'&&q.options.every(o=>o.faction==='Test')));});
test('identify-unit questions show the ability with four same-faction units and reveal its actual owner',()=>{const data=source(),bank=Q.buildBank(data),q=bank.questions.find(q=>q.id==='ability-unit:r0');assert.ok(q);assert.equal(q.mode,'units');assert.equal(q.prompt,'Which of these units has this rule?');assert.equal(q.clue,data.rules[0].summary);assert.doesNotMatch(q.clue,/Rule r0/);assert.equal(q.correct,'u0');assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(o=>o.label)).size,4);for(const o of q.options)assert.equal(data.units.find(u=>u.id===o.id).faction,data.faction);assert.equal(q.review.units[0].id,q.correct);assert.equal(q.review.rule.id,'r0');assert.equal(Q.createSession(bank,{mode:'units',count:5,random:rng()}).questions.length,5);});
test('other units with a shared ability or an equivalent alias are never incorrect options',()=>{const data=source();data.units.push({id:'shared',name:'Shared owner',faction:'Test',abilities:[{id:'r0'}]},{id:'alias',name:'Alias owner',faction:'Test',abilities:[{id:'raw-alias'}]});data.rules.push(rule('alias-rule','ability',{name:'Rule r0',sourceRuleId:'raw-alias',summary:'Other wording of the same named ability.'}));const q=Q.buildBank(data).questions.find(q=>q.id==='ability-unit:r0');assert.ok(q);for(const option of q.options)if(option.id!==q.correct)assert.ok(!['u0','shared','alias'].includes(option.id));});
test('duplicate rule records retain ownership evidence for identify-unit distractors',()=>{const data=source();data.rules.push({...data.rules[0],id:'duplicate-owner',units:['Unit 1']});const q=Q.buildBank(data).questions.find(q=>q.id==='ability-unit:r0');assert.ok(q);assert.ok(!q.options.some(o=>o.id==='u1'));});
test('identify-unit clues hide explicit owner names and keep full original text in the revealed card',()=>{const data=source();data.rules[0].summary='Unit 0 can move after shooting.';const q=Q.buildBank(data).questions.find(q=>q.id==='ability-unit:r0');assert.ok(q);assert.doesNotMatch(q.clue,/Unit 0/);assert.match(q.review.rule.summary,/Unit 0/);data.rules[0].name='Unit 0';assert.ok(Q.buildBank(data).questions.some(q=>q.id==='ability-unit:r0'));});
test('identify-unit questions skip abilities without enough non-owner units, without borrowing foreign units',()=>{const data=source();data.rules[0].units=data.units.map(u=>u.name);data.units.push(...Array.from({length:5},(_,i)=>({id:'foreign-'+i,name:'Foreign '+i,faction:'Other',abilities:[]})));assert.ok(!Q.buildBank(data).questions.some(q=>q.id==='ability-unit:r0'));});

test('source aliases and alternate core/ability classifications still count as owners',()=>{const data=source();data.rules.push(rule('core-copy','core',{name:'Rule r0',units:['Unit 1']}),rule('renamed-copy','ability',{name:'Renamed source ability',summary:'Different summary',sourceRuleId:'r0',units:['Unit 2']}));data.units.push({id:'extra',name:'Extra unit',faction:'Test',abilities:[{id:'r4'}]});const q=Q.buildBank(data).questions.find(q=>q.id==='ability-unit:r0');assert.ok(q);assert.ok(!q.options.some(o=>['u1','u2'].includes(o.id)));});

test('incomplete duplicate descriptions still provide ownership evidence for unit choices',()=>{const data=source();data.rules.push(rule('unchecked-copy','ability',{name:'Rule r0',summary:'This rule needs a checked summary. Its imported details are under Conditions & sources.',units:['Unit 1']}));const q=Q.buildBank(data).questions.find(q=>q.id==='ability-unit:r0');assert.ok(q);assert.ok(!q.options.some(o=>o.id==='u1'));});
test('saved-list banks restrict unit questions, rule choices and stat values to unique roster units',()=>{const data=source(),army={name:'My four units',faction:'Test',detachment:'Selected',units:data.units.slice(0,4).map(u=>({name:u.name,details:[]}))};army.units.push({...army.units[0]});const before=JSON.stringify(army),bank=Q.buildBank({...data,army});assert.equal(bank.scope,'list');assert.equal(bank.listName,army.name);assert.ok(bank.questions.length);for(const q of bank.questions){if(q.mode==='rules'||q.mode==='abilities'){q.options.forEach(o=>assert.ok(!o.id.includes('r4')));}if(q.mode==='units')q.options.forEach(o=>assert.ok(!o.id.includes('u4')));if(q.mode==='stats'&&q.id.endsWith(':T'))q.options.forEach(o=>assert.ok(['3','4','5','6'].includes(o.id)));assert.ok(!q.review.units.some(u=>u.id==='u4'));}assert.equal(new Set(bank.questions.map(q=>q.id)).size,bank.questions.length);assert.equal(JSON.stringify(army),before);});
test('list practice includes selected detachments and equipped enhancements, excluding unrelated ones',()=>{const data=source();data.rules.push(...[0,1,2,3].map(i=>rule('selected-'+i,'army',{detachment:'Chosen',units:[]})),rule('foreign-det','army',{detachment:'Other',units:[]}),rule('equipped','enhancement',{detachment:'Chosen',enhancement:'Chosen boon',units:[]}),...[1,2,3].map(i=>rule('boon-'+i,'enhancement',{detachment:'Chosen',enhancement:'Boon '+i,units:[]})));const army={name:'Chosen list',faction:'Test',detachments:['Chosen'],units:data.units.map((u,i)=>({name:u.name,details:i<4?['Enhancement: '+(i===0?'Chosen boon':'Boon '+i)]:[]}))};let bank=Q.buildBank({...data,army});assert.ok(bank.studyRules.some(r=>r.id==='selected-0'));assert.ok(bank.studyRules.some(r=>r.id==='equipped'));assert.ok(!bank.studyRules.some(r=>r.id==='foreign-det'));assert.ok(!bank.questions.some(q=>q.options.some(o=>o.id==='foreign-det')));army.units[0].details=[];bank=Q.buildBank({...data,army});assert.ok(!bank.studyRules.some(r=>r.id==='equipped'));});
test('saved-list scope fails closed for empty, missing or wrong-faction rosters',()=>{const data=source();for(const army of [{name:'Empty',faction:'Test',units:[]},{name:'Other army',faction:'Other',units:data.units},{name:'Missing unit',faction:'Test',units:[{name:'Unknown',details:[]}]}]){const bank=Q.buildBank({...data,army});assert.equal(bank.questions.length,0);}const missing=Q.buildBank({...data,army:{name:'Missing',faction:'Test',units:[{name:'Unknown',details:[]}]}});assert.deepEqual(missing.unmatchedUnits,['Unknown']);});
test('selected question types produce a balanced custom mix and reject empty/invalid selections',()=>{const bank=Q.buildBank(source());const s=Q.createSession(bank,{types:['units','stats'],count:10,random:rng()});assert.deepEqual(new Set(s.questions.map(q=>q.mode)),new Set(['units','stats']));assert.equal(s.questions.filter(q=>q.mode==='units').length,5);assert.equal(s.questions.filter(q=>q.mode==='stats').length,5);assert.deepEqual(s.types,['units','stats']);assert.throws(()=>Q.createSession(bank,{types:[]}),/Select/);assert.throws(()=>Q.createSession(bank,{types:['mixed']}),/valid/);assert.throws(()=>Q.createSession(bank,{types:'stats'}),/valid/);const one=Q.createSession(bank,{types:['stats','stats'],count:5});assert.equal(one.mode,'stats');assert.ok(one.questions.every(q=>q.mode==='stats'));});
test('list sessions retain the list scope and never fill unavailable types from other material',()=>{const data=source(),army={name:'Two-unit list',faction:'Test',units:data.units.slice(0,2).map(u=>({name:u.name,details:[]}))},bank=Q.buildBank({...data,army}),session=Q.createSession(bank,{types:['stats','units'],count:10});assert.equal(session.scope,'list');assert.equal(session.listName,army.name);assert.equal(session.questions.length,0);assert.deepEqual(session.types,[]);});

test('imported detachment identifiers also restrict saved-list material when the display field is absent',()=>{const data=source();data.rules.push(...[0,1,2,3].map(i=>rule('chosen-source-'+i,'army',{units:[],importSource:{record:{detachment_id:'source-choice'},text:'Chosen detachment effect '+i}})),rule('unselected-source','army',{units:[],importSource:{record:{detachment_id:'other-detachment'},text:'Unselected effect'}}));const army={name:'Source list',faction:'Test',detachment:'Friendly display name',units:data.units.map(u=>({name:u.name}))};const bank=Q.buildBank({...data,army,detachments:[{id:'copy-id',name:'Friendly display name',faction:'Test',importSource:{sourceId:'source-choice'}}]});assert.ok(bank.studyRules.some(r=>r.id==='chosen-source-0'));assert.ok(!bank.studyRules.some(r=>r.id==='unselected-source'));assert.ok(!bank.questions.some(q=>q.options.some(o=>o.id==='unselected-source')));});

test('older combined detachment imports use each selected existing detachment in list practice',()=>{
 const C=require('../dist/content.js'),L=require('../dist/lessons.js');C.reset();const source=structuredClone(L.abilities.find(r=>r.category==='army'));const rules=['Warhost','Aspect Host','Unselected'].flatMap((det,i)=>Array.from({length:4},(_,j)=>({...structuredClone(source),id:'combined-'+i+'-'+j,name:'Rule '+i+' '+j,faction:'Aeldari',category:'army',detachment:det,units:[],summary:'Distinct benefit '+i+' '+j,importSource:undefined}))),army={name:'Combined',faction:'Aeldari',detachment:'Warhost, Aspect Host',detachments:['Warhost, Aspect Host'],units:[{name:'Fire Dragons'}]};const bank=Q.buildBank({faction:'Aeldari',army,rules,units:L.catalog.units,detachments:L.catalog.detachments});assert.ok(bank.studyRules.length);for(const r of bank.studyRules)assert.ok(['Warhost','Aspect Host'].includes(r.detachment));assert.ok(bank.studyRules.some(r=>r.detachment==='Warhost'));assert.ok(bank.studyRules.some(r=>r.detachment==='Aspect Host'));C.reset();
});

test('opponent timing flips the army-owner turn and skips ambiguous or incomplete timings',()=>{
 const data=source();data.rules.forEach((r,i)=>Object.assign(r,{phase:[i%5],turn:i%2?'opponent':'you',window:i%2?'end':'start'}));
 data.rules.push(rule('unclear','ability',{phase:[1,2],turn:'you',window:'act'}),rule('unchecked-opponent','ability',{phase:[0],turn:'you',window:'start',sourceReview:true}),rule('reference-opponent','ability',{referenceOnly:true}));
 const before=JSON.stringify(data),bank=Q.buildOpponentBank(data),own=bank.questions.find(q=>q.id==='opponent-timing:r0'),reaction=bank.questions.find(q=>q.id==='opponent-timing:r1');
 assert.ok(own&&reaction);assert.match(own.correct,/Command.*Opponent’s turn.*Start/);assert.match(reaction.correct,/Movement.*Your turn.*End/);assert.equal(own.review.rule.turn,'you');
 assert.ok(!bank.questions.some(q=>q.id==='opponent-timing:unclear'));assert.ok(!bank.questions.some(q=>q.review.rule?.id==='unchecked-opponent'||q.review.rule?.id==='reference-opponent'));assert.equal(JSON.stringify(data),before);
 for(const q of bank.questions){assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(o=>o.label)).size,4);assert.equal(q.options.filter(o=>o.id===q.correct).length,1);assert.ok(q.options.every(o=>o.faction==='Test'));}
 const session=Q.createSession(bank,{types:['timing','effects'],count:10,random:rng()});assert.equal(session.perspective,'opponent');assert.equal(new Set(session.questions.map(q=>q.mode)).size,2);
});
test('opponent detachment selection retains faction-wide rules and excludes other detachments',()=>{
 const data=source();data.detachments=[{id:'chosen',name:'Chosen',faction:'Test'},{id:'other',name:'Other',faction:'Test'}];
 data.rules.push(rule('chosen-rule','ability',{detachment:'Chosen'}),rule('other-rule','ability',{detachment:'Other'}),rule('shared-choice','ability',{memberships:[{faction:'Test',detachments:['Chosen']},{faction:'Other',detachments:[]}]}));
 const all=Q.buildOpponentBank(data),chosen=Q.buildOpponentBank({...data,detachment:'Chosen'});assert.ok(all.studyRules.some(r=>r.id==='other-rule'));assert.ok(chosen.studyRules.some(r=>r.id==='chosen-rule'));assert.ok(chosen.studyRules.some(r=>r.id==='r0'));assert.ok(chosen.studyRules.some(r=>r.id==='shared-choice'));assert.ok(!chosen.studyRules.some(r=>r.id==='other-rule'));assert.equal(chosen.detachment,'Chosen');
 assert.equal(Q.buildOpponentBank({...data,detachment:'Unknown'}).questions.length,0);assert.equal(Q.createSession(chosen,{types:['effects'],count:5}).detachment,'Chosen');
});
test('opponent effect answers remain distinct after hiding rule names and never use foreign rules',()=>{
 const data=source();data.rules[0].summary='Rule r0 grants the same bonus.';data.rules[1].summary='Rule r1 grants the same bonus.';data.rules.push(rule('foreign-effect','ability',{faction:'Other'}));
 const bank=Q.buildOpponentBank(data),q=bank.questions.find(q=>q.id==='opponent-effect:r0');assert.ok(q);assert.ok(!q.options.some(o=>o.id==='r1'));assert.ok(!bank.questions.some(q=>q.options.some(o=>o.id==='foreign-effect')));assert.equal(new Set(q.options.map(o=>o.label)).size,4);
});
test('retry missed questions preserves scope, excludes correct answers and uses fresh answer state',()=>{
 const bank=Q.buildOpponentBank(source()),s=Q.createSession(bank,{types:['effects'],count:5,random:rng()});
 for(let i=0;i<s.questions.length;i++){const q=s.questions[s.index];Q.answer(s,i%2?q.options.find(o=>o.id!==q.correct).id:q.correct);s.index++;}
 const before=JSON.stringify(s),retry=Q.retryMissed(s,{random:rng(4)});assert.equal(retry.questions.length,2);assert.equal(retry.index,0);assert.deepEqual(retry.answers,[]);assert.equal(retry.perspective,'opponent');assert.deepEqual(new Set(retry.questions.map(q=>q.id)),new Set([s.questions[1].id,s.questions[3].id]));assert.equal(JSON.stringify(s),before);assert.equal(Q.answer(retry,retry.questions[0].correct),true);
});
test('opponent unit distractors retain ownership evidence from reference-only aliases',()=>{
 const data=source();data.rules.push(rule('reference-owner','ability',{name:'Rule r0',summary:'Unchecked wording for the same ability.',referenceOnly:true,units:['Unit 1']}));
 const bank=Q.buildOpponentBank(data),q=bank.questions.find(q=>q.id==='ability-unit:r0');assert.ok(q);assert.ok(!q.options.some(o=>o.id==='u1'));assert.ok(!bank.studyRules.some(r=>r.id==='reference-owner'));
});
test('own and opponent ability choices show effects without titles or changes to answer reveals',()=>{
 const data=source();data.rules[0].summary='Unit 0 can move after shooting.';const before=JSON.stringify(data);
 const q=Q.buildOpponentBank(data).questions.find(q=>q.id==='unit-rule:u0:r0');assert.ok(q);
 for(const o of q.options){const original=data.rules.find(r=>r.id===o.id);assert.equal(o.label,original.summary.replace(/Unit 0/g,'[REDACTED]'));assert.equal(o.description,undefined);assert.notEqual(o.label,original.name);}
 assert.equal(q.review.rule.summary,data.rules[0].summary);assert.match(q.explanation.summary,/Unit 0/);assert.equal(JSON.stringify(data),before);
 const own=Q.buildBank(data).questions.find(item=>item.id===q.id);assert.ok(own.options.every(o=>!o.description));for(const o of own.options)assert.equal(o.label,data.rules.find(r=>r.id===o.id).summary.replace(/Unit 0/g,'[REDACTED]'));
});
test('quiz clues redact catalog unit names with boundaries, longest matches and regex punctuation',()=>{
 const data=source();data.units[0].name='Rider';data.units[1].name='Rider Captain';data.units[2].name='Drone (Heavy)';
 data.rules[0].summary='Rider Captain helps RIDER and Drone (Heavy). Riders remain nearby.';
 for(const build of [Q.buildBank,Q.buildOpponentBank]){
  const bank=build(data),q=bank.questions.find(q=>q.id==='ability-unit:r0');
  assert.equal(q.clue,'[REDACTED] helps [REDACTED] and [REDACTED]. Riders remain nearby.');
  const unit=bank.questions.find(q=>q.id==='ability-unit:r0');assert.match(unit.clue,/\[REDACTED\]/);assert.equal(unit.options.find(o=>o.id===unit.correct).label,'Rider');assert.match(unit.review.rule.summary,/Rider Captain/);
 }
});
test('opponent effect and timing clues redact units named only in rule applicability',()=>{
 const data=source();data.rules.forEach((r,i)=>Object.assign(r,{units:['Uncatalogued '+i],phase:[i%5],turn:'you',window:'start'}));
 const bank=Q.buildOpponentBank(data);for(const mode of ['effects','timing']){const questions=bank.questions.filter(q=>q.mode===mode);assert.ok(questions.length);for(const q of questions){assert.match(q.clue,/Applies to: \[REDACTED\]/);assert.doesNotMatch(q.clue,/Uncatalogued/);}}
});

test('matching text cannot use equivalent effects or redacted unit-specific copies as incorrect answers',()=>{
 const data=source();data.rules[0].summary='Rule r0: Unit 0 can reroll one save.';data.rules[1].summary='Rule r1: Unit 1 can reroll one save.';
 const bank=Q.buildBank(data),q=bank.questions.find(q=>q.id==='ability-unit:r0');assert.ok(q);assert.equal(q.clue,'this rule: [REDACTED] can reroll one save.');assert.ok(!q.options.some(o=>o.id==='u1'));assert.equal(bank.questions.filter(other=>other.mode==='units'&&other.clue===q.clue).length,1);
});
function timedSource(){const data=source();data.rules.forEach((r,i)=>Object.assign(r,{phase:[i%5],turn:i%2?'opponent':'you',window:i%2?'after':'select'}));return data;}
test('own-army timing questions teach phase, player turn and trigger window without flipping perspective',()=>{
 const data=timedSource(),before=JSON.stringify(data),bank=Q.buildBank(data),questions=bank.questions.filter(q=>q.mode==='timing');assert.equal(questions.length,8);assert.equal(bank.counts.timing,8);
 const q=questions.find(q=>q.id==='timing:r0');assert.match(q.prompt,/When can you use Rule r0/);assert.match(q.correct,/Command.*Your turn.*When selected/);assert.equal(q.review.rule.turn,'you');assert.equal(q.review.rule.id,'r0');assert.match(questions.find(q=>q.id==='timing:r1').correct,/Movement.*Opponent’s turn.*After acting/);
 for(const q of questions){assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(o=>o.label)).size,4);assert.equal(q.options.filter(o=>o.id===q.correct).length,1);assert.ok(q.options.every(o=>o.faction==='Test'));}
 assert.equal(JSON.stringify(data),before);const session=Q.createSession(bank,{types:['units','timing'],count:10,random:rng()});assert.equal(session.questions.filter(q=>q.mode==='timing').length,5);assert.equal(session.scope,'faction');
});
test('timing practice skips missing, invalid, reference-only and ambiguous timing records',()=>{
 const data=timedSource(),invalid=[{id:'no-phase',phase:[]},{id:'multi-phase',phase:[0,1]},{id:'bad-phase',phase:[8]},{id:'bad-turn',turn:'unknown'},{id:'reference',referenceOnly:true},{id:'prebattle',window:'prebattle'},{id:'multiple',timings:[{phase:[0],turn:'you',window:'start'},{phase:[2],turn:'you',window:'after'}]}];
 data.rules.push(...invalid.map(extra=>rule(extra.id,'army',{phase:[0],turn:'you',window:'start',...extra})));const bank=Q.buildBank(data);for(const {id} of invalid)assert.ok(!bank.questions.some(q=>q.id==='timing:'+id),id);
});
test('same-named rules with conflicting timings cannot create a misleading timing question',()=>{
 const data=timedSource();data.rules.push({...data.rules[0],id:'different-timing',phase:[3]});const bank=Q.buildBank(data);assert.ok(!bank.questions.some(q=>q.id==='timing:r0'));assert.ok(bank.counts.timing>0);
});
test('saved-list timing questions respect chosen detachments and equipped enhancements',()=>{
 const data=timedSource();data.rules.push(rule('chosen','army',{detachment:'Chosen',phase:[1],turn:'you',window:'start'}),rule('unselected','army',{detachment:'Other',phase:[1],turn:'you',window:'start'}),rule('equipped','enhancement',{detachment:'Chosen',enhancement:'Useful boon',phase:[4],turn:'you',window:'before'}));
 const army={name:'Timing list',faction:'Test',detachments:['Chosen'],units:data.units.map((u,i)=>({name:u.name,details:i===0?['Enhancement: Useful boon']:[]}))};let bank=Q.buildBank({...data,army});assert.ok(bank.questions.some(q=>q.id==='timing:chosen'));assert.ok(bank.questions.some(q=>q.id==='timing:equipped'));assert.ok(!bank.questions.some(q=>q.id==='timing:unselected'));
 assert.equal(Q.createSession(bank,{types:['timing'],count:5}).listName,'Timing list');army.units[0].details=[];bank=Q.buildBank({...data,army});assert.ok(!bank.questions.some(q=>q.id==='timing:equipped'));
});
test('opponent timing questions retain the opposite perspective without duplicating own-army questions',()=>{
 const bank=Q.buildOpponentBank(timedSource());assert.ok(bank.counts.timing>0);assert.ok(!bank.questions.some(q=>q.id.startsWith('timing:')));assert.equal(new Set(bank.questions.filter(q=>q.mode==='timing').map(q=>q.id)).size,bank.counts.timing);assert.match(bank.questions.find(q=>q.id==='opponent-timing:r0').correct,/Opponent’s turn/);
});

test('own and opponent timing clues show the effect but redact explicit timing, duration, usage and unit names',()=>{
 const data=timedSource();const r=data.rules[0];r.units=['Unit 0'];r.summary='Once per battle, at the end of your Movement phase, Unit 0 selects one visible enemy within 18 inches. Until the start of your next Command phase, friendly models add 1 to Wound rolls against that enemy.';const original=JSON.stringify(data);
 for(const build of [Q.buildBank,Q.buildOpponentBank]){const q=build(data).questions.find(q=>q.mode==='timing'&&q.review.rule.id===r.id);assert.ok(q);assert.match(q.clue,/Effect:/);assert.match(q.clue,/visible enemy within 18 inches/);assert.match(q.clue,/add 1 to Wound rolls/);assert.match(q.clue,/\[REDACTED\]/);const effect=q.clue.split('\n')[0];assert.doesNotMatch(effect,/Movement|Command|phase|once|per battle|Unit 0/i);assert.equal(q.review.rule.summary,r.summary);assert.equal(q.explanation.summary,r.summary);}
 assert.equal(JSON.stringify(data),original);
});
test('timing clues redact event triggers and embedded rule names without losing the effect',()=>{
 const data=timedSource();Object.assign(data.rules[0],{summary:'Rule r0: When an enemy unit has selected its targets, subtract 1 from Hit rolls until the end of the phase. Each time this unit is selected to shoot, gain Lethal Hits.'});
 const q=Q.buildBank(data).questions.find(q=>q.id==='timing:r0');assert.match(q.clue,/subtract 1 from Hit rolls/);assert.match(q.clue,/gain Lethal Hits/);assert.doesNotMatch(q.clue,/Rule r0|enemy unit has selected|selected to shoot|end of the phase/);assert.equal(q.review.rule.name,'Rule r0');
});
test('timing effect clues handle labelled exports and omit timing-only summaries',()=>{
 const data=timedSource();data.rules[0].summary='WHEN: Your Shooting phase. TARGET: One friendly unit. EFFECT: Ranged weapons gain Sustained Hits 1 until the end of that phase.';data.rules[1].summary='At the end of your Movement phase.';
 const bank=Q.buildBank(data),q=bank.questions.find(q=>q.id==='timing:r0');assert.match(q.clue,/Ranged weapons gain Sustained Hits 1/);assert.doesNotMatch(q.clue,/Shooting|TARGET:|that phase/);assert.doesNotMatch(bank.questions.find(q=>q.id==='timing:r1').clue,/Effect:/);
});

test('ability effect options redact rule and unit names with no duplicate displayed answers',()=>{
 const data=source(),original=JSON.stringify(data);data.rules[0].summary='Rule r0 lets Unit 0 re-roll Wound rolls.';data.rules[1].summary='Rule r1 lets Unit 1 re-roll Wound rolls.';data.rules[2].summary='Rule r2 lets Unit 2 re-roll Wound rolls.';
 const before=JSON.stringify(data);
 for(const build of [Q.buildBank,Q.buildOpponentBank]){const q=build(data).questions.find(q=>q.id==='unit-rule:u0:r0');assert.ok(q);assert.match(q.options.find(o=>o.id===q.correct).label,/re-roll Wound rolls/);assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(o=>o.label)).size,4);for(const o of q.options){assert.doesNotMatch(o.label,/Rule r\d|Unit \d/);assert.ok(!['r1','r2'].includes(o.id));}assert.equal(q.review.rule.summary,data.rules[0].summary);}
 assert.equal(JSON.stringify(data),before);assert.notEqual(before,original);
});
test('ability effect practice skips indistinguishable choices and descriptions consisting only of spoilers',()=>{
 const data=source();for(const r of data.rules)r.summary=r.name+' belongs to Unit 0 and improves its attacks.';assert.equal(Q.buildBank(data).counts.abilities,0);
 const blank=source();blank.rules[0].summary='Rule r0 Unit 0';assert.ok(!Q.buildBank(blank).questions.some(q=>q.id==='unit-rule:u0:r0'));
});

test('timing audits exclude passive or unsupported rules in both perspectives without hiding their effects',()=>{
 const data=timedSource();data.rules[0].timingAudit={quizEligible:false,status:'passive-or-contextual',timingKeys:[JSON.stringify([[0],'you','select'])]};
 for(const build of [Q.buildBank,Q.buildOpponentBank]){const bank=build(data);assert.ok(bank.studyRules.some(r=>r.id==='r0'));assert.ok(!bank.questions.some(q=>q.mode==='timing'&&q.review.rule.id==='r0'));assert.ok(bank.counts.timing>0);}
});
test('source-verified timing metadata survives review snapshots and rejects stale timing edits',()=>{
 const data=timedSource(),r=data.rules[0];r.timingAudit={quizEligible:true,timingKeys:[JSON.stringify([[0],'you','select'])]};
 for(const build of [Q.buildBank,Q.buildOpponentBank]){const q=build(data).questions.find(q=>q.mode==='timing'&&q.review.rule.id==='r0');assert.ok(q);assert.deepEqual(q.review.rule.timingAudit,r.timingAudit);}
 r.window='end';for(const build of [Q.buildBank,Q.buildOpponentBank])assert.ok(!build(data).questions.some(q=>q.mode==='timing'&&q.review.rule.id==='r0'));
});

test('opponent timing checks retain unverified duplicate evidence just like own-army practice',()=>{
 const data=timedSource();data.rules.push({...data.rules[0],id:'reference-copy',referenceOnly:true,phase:[3]});
 for(const build of [Q.buildBank,Q.buildOpponentBank]){const bank=build(data);assert.ok(bank.counts.timing>0);assert.ok(!bank.questions.some(q=>q.mode==='timing'&&q.review.rule.id==='r0'));assert.ok(bank.timingEvidence.some(r=>r.name===data.rules[0].name&&r.referenceOnly));}
});

test('own-army quizzes skip weapon/update reference cards in questions and answer choices while retaining ownership evidence',()=>{
 const data=source();data.rules.push(rule('weapon-update','ability',{name:'Weapon correction',summary:'Bolt pistol Strength 5, AP-1; other characteristics unchanged.',referenceOnly:true,units:['Unit 0']}));
 for(const build of [Q.buildBank,Q.buildOpponentBank]){const bank=build(data);assert.ok(bank.questions.length);assert.ok(!bank.studyRules.some(r=>r.id==='weapon-update'));assert.ok(!bank.questions.some(q=>q.review?.rule?.id==='weapon-update'||q.options.some(o=>o.id==='weapon-update')));}
});
test('unresolved summary audits are excluded from both practice modes without needing a separate sourceReview flag',()=>{
 const data=source();data.rules[0].summaryAudit={unresolved:true};
 for(const build of [Q.buildBank,Q.buildOpponentBank]){const bank=build(data);assert.ok(bank.questions.length);assert.ok(!bank.studyRules.some(r=>r.id==='r0'));assert.ok(!bank.questions.some(q=>q.review?.rule?.id==='r0'||q.options.some(o=>o.id==='r0')));}
});

test('uncertain equivalent ownership remains evidence, not a false incorrect unit option or confident timing answer',()=>{
 const data=timedSource();data.rules.push({...data.rules[0],id:'unresolved-alias',units:['Unit 1'],phase:[3],summaryAudit:{unresolved:true}});
 for(const build of [Q.buildBank,Q.buildOpponentBank]){const bank=build(data);const q=bank.questions.find(q=>q.id==='ability-unit:r0');if(q)assert.ok(!q.options.some(o=>o.id==='u1'));assert.ok(!bank.questions.some(q=>q.mode==='timing'&&q.review.rule.id==='r0'));assert.ok(bank.timingEvidence.some(r=>r.summaryAudit?.unresolved));}
});
test('shortened unit names are redacted across factions without changing answer reveals or useful keywords',()=>{const cases=[['Space Marines','Stormhawk Interceptor','Stormhawk'],['Aeldari','Wraithknight','Wraithknight'],['Astra Militarum','Catachan Jungle Fighters','Catachan'],['Adeptus Mechanicus','Skitarii Rangers','Ranger'],['T’au Empire','Riptide Battlesuit','Riptide'],['Chaos Space Marines','Venomcrawler','Venomcrawler'],['Tyranids','Hive Tyrant','Tyrant'],['Necrons','Canoptek Reanimator','Reanimator'],['Orks','Gorkanaut','Gorkanaut'],['Drukhari','Ravager','Ravager']];for(const [faction,name,short] of cases){const data=source();data.faction=faction;data.units.forEach(u=>u.faction=faction);data.rules.forEach(r=>r.faction=faction);data.units[0].name=name;data.rules[0].units=[name];data.rules[0].summary=`This ${short} gains +1 to Hit against INFANTRY units that can FLY.`;for(const build of [Q.buildBank,Q.buildOpponentBank]){const bank=build(data),q=bank.questions.find(q=>q.id==='ability-unit:r0');assert.ok(q,`${faction}: matching question`);assert.ok(!q.clue.toLowerCase().includes(short.toLowerCase()),faction);assert.match(q.clue,/INFANTRY.*FLY/);assert.match(q.clue,/\[REDACTED\]/);assert.ok(q.explanation.summary.includes(short));for(const effect of bank.questions.filter(q=>['abilities','effects'].includes(q.mode))){assert.equal(new Set(effect.options.map(o=>o.label.toLowerCase())).size,effect.options.length);assert.ok(effect.options.every(o=>!o.label.toLowerCase().includes(short.toLowerCase())));}}}});
test('catalog aliases, apostrophe variants and dash variants do not expose names',()=>{const data=source();data.units[0].name='O’Shovah Battlesuit';data.units[0].aliases=['Farsight'];data.rules[0].summary="O'Shovah and Farsight gain an extra attack against MONSTER units.";let q=Q.buildBank(data).questions.find(q=>q.id==='ability-unit:r0');assert.doesNotMatch(q.clue,/Shovah|Farsight/i);assert.match(q.clue,/MONSTER/);data.units[0].name='Screamer-Killer';data.rules[0].summary='This Screamer Killer gains an extra attack against VEHICLE units.';q=Q.buildBank(data).questions.find(q=>q.id==='ability-unit:r0');assert.doesNotMatch(q.clue,/Screamer|Killer/i);assert.match(q.clue,/VEHICLE/);});
test('conditional invulnerable saves and minimum movement do not become unconditional numeric questions',()=>{const data=source();data.units.forEach((u,i)=>u.profiles[0].invuln_sv=i+2);Object.assign(data.units[0].profiles[0],{M:'20+',invuln_sv_condition:'Against ranged attacks only'});for(const build of [Q.buildBank,Q.buildOpponentBank]){const qs=build(data).questions.filter(q=>q.mode==='stats');assert.ok(qs.some(q=>q.review.stat==='invuln_sv'));assert.ok(qs.some(q=>q.review.stat==='T'&&q.review.units[0].id==='u0'));assert.ok(!qs.some(q=>q.review.units[0].id==='u0'&&['M','invuln_sv'].includes(q.review.stat)));assert.equal(data.units[0].profiles[0].M,'20+');assert.equal(data.units[0].profiles[0].invuln_sv,2);}});

test('compact runtime timing audits preserve own-army and opponent timing questions and answers',()=>{
 const data=timedSource();data.rules.forEach((r,i)=>{r.timingAudit={quizEligible:i!==0,timingKeys:[JSON.stringify([r.phase,r.turn,r.window])],sources:[{label:'Synthetic review evidence'}],reason:'Synthetic audit notes',status:'reviewed'};});
 const compact=data.rules.map(r=>({...r,timingAudit:{quizEligible:r.timingAudit.quizEligible,timingKeys:r.timingAudit.timingKeys}}));
 for(const build of [Q.buildBank,Q.buildOpponentBank]){const full=build({...data,random:rng()}),small=build({...data,rules:compact,random:rng()});const answers=bank=>bank.questions.map(q=>({id:q.id,mode:q.mode,prompt:q.prompt,clue:q.clue,correct:q.correct,options:q.options}));assert.deepEqual(answers(small),answers(full));assert.ok(small.questions.some(q=>q.mode==='timing'));assert.ok(!small.questions.some(q=>q.mode==='timing'&&q.review?.rule?.id==='r0'));}
});
