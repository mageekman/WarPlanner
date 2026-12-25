const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const fixtures=require('./fixtures/aos/expansion-pilot.json').concat(require('./fixtures/aos/order-pilot.json'),require('./fixtures/aos/third-pilot.json'),require('./fixtures/aos/fourth-pilot.json'),require('./fixtures/aos/fifth-pilot.json'),require('./fixtures/aos/sixth-pilot.json'),require('./fixtures/aos/sixth-expanded.json')),I=require('../dist/aos-unit-index.js'),C=require('../dist/aos-list-core.js'),P=require('../dist/aos-import.js'),G=require('../dist/aos-guide-core.js'),Q=require('../dist/aos-practice.js');
const roster=f=>({gameSystem:'aos',name:'Synthetic '+f.faction,faction:f.faction,battleFormation:f.formation,limit:2000,units:f.units.map((name,i)=>({id:'test-'+i,name,modelCount:1,points:100,catalogUnitId:I.units.find(u=>u.faction===f.faction&&u.name===name).id}))});
test('new factions have isolated name indexes, valid manual rosters and lossless GW-format imports',()=>{
 assert.equal(new Set(I.units.map(u=>u.id)).size,I.units.length);
 for(const f of fixtures){const a=roster(f);assert.equal(C.validate(a),a);assert.equal(C.search('',f.faction).length,I.units.filter(u=>u.faction===f.faction&&!u.legends).length);
  const text=`Synthetic import 600/2000 pts\n${f.faction}\n${f.formation}\nGeneral's Regiment\n${f.units.map((name,i)=>name+' (100)'+(i===0?'\n • General':'')).join('\n')}\nCreated with Warhammer Age of Sigmar: The App`;
  const parsed=P.parse(text);assert.equal(parsed.army.faction,f.faction);assert.equal(parsed.army.battleFormation,f.formation);assert.equal(parsed.army.units.length,6);assert.equal(parsed.army.units[0].general,true);assert.ok(parsed.army.units.every(u=>u.catalogUnitId&&u.modelCount===null));assert.equal(parsed.army.originalExport,text);assert.equal(parsed.army.points,600);C.validate(parsed.army);
  const wrong={...a,units:[{...a.units[0],catalogUnitId:I.units.find(u=>u.faction!==f.faction).id}]};assert.throws(()=>C.validate(wrong),/faction and reference/);
 }
});
test('guide sessions restore new factions, scope formation rules exactly, and reveal missing coverage',()=>{
 for(const f of fixtures){const a=roster(f),s=G.create(a);assert.equal(G.restore(JSON.parse(JSON.stringify(s))).army.faction,f.faction);assert.deepEqual(G.coverage(a).units,[]);assert.equal(G.coverage(a).formation,false);
  const cards=G.allCards(a);assert.ok(cards.some(r=>r.faction===f.faction));assert.ok(cards.some(r=>r.formation===f.formation));assert.ok(cards.every(r=>!r.faction||r.faction===f.faction));assert.ok(cards.every(r=>!r.formation||r.formation===f.formation));assert.equal(new Set(cards.map(r=>r.key)).size,cards.length);
  const unmapped={...a,battleFormation:'Unsupported formation',units:[...a.units,{id:'unknown',name:'Unknown unit',enhancement:'Unreviewed item'}]};assert.equal(G.coverage(unmapped).formation,true);assert.equal(G.coverage(unmapped).units[0].name,'Unknown unit');assert.ok(!G.allCards(unmapped).some(r=>r.formation));
  for(const phase of G.phases){s.phase=phase.id;for(const turn of ['you','opponent']){s.turn=turn;for(const r of G.cards(a,s))assert.ok(r.owner==='any'||r.owner===turn);}}
 }
});
test('per-unit once-per-battle uses stay independent and army reminders do not make duplicate questions',()=>{
 const a=roster(fixtures[0]);a.units.push({...a.units.find(u=>u.name==='Chaos Chosen'),id:'chosen-copy'});const s=G.create(a),rules=G.allCards(a).filter(r=>r.id==='std-heralds');assert.equal(rules.length,2);G.toggleUse(rules[0],s);assert.ok(s.used[G.usageKey(rules[0],s)]);assert.equal(s.used[G.usageKey(rules[1],s)],undefined);
 const bank=Q.buildBank({faction:a.faction,army:a});// A newly indexed shared effect can make this question ineligible; copies must never create duplicate questions.
 assert.ok(bank.questions.filter(q=>q.type==='units'&&q.ruleId==='std-heralds').length<=1);assert.ok(!bank.questions.some(q=>['std-eye-fight','std-eye-objective'].includes(q.ruleId)));
});
test('new quiz banks cover all three types, preserve selected-list scope and omit timing spoilers',()=>{
 for(const f of fixtures){const a=roster(f),b=Q.buildBank({faction:f.faction,army:a});for(const type of Object.keys(Q.modes))assert.ok(b.counts[type]>=4,f.faction+' '+type);assert.equal(b.coveredUnits.length,6);
  for(const q of b.questions){assert.match(q.explanation.source,new RegExp('/'+I.factionSources[f.faction].split('/').filter(Boolean).at(-1)+'/'));assert.equal(q.options.length,4);if(q.type==='units')assert.ok(q.options.every(o=>a.units.some(u=>u.name===o.label)));if(q.type==='timing')assert.doesNotMatch(q.clue,/\b(?:hero|movement|shooting|charge|combat|deployment) phase\b|\b(?:start|end) of\b|\b(?:this|next|same|current|following) (?:turn|phase|round)\b|\b(?:after|before|when)\b/i);}
 }
});
test('Order mechanics keep their distinct timing, costs and option/reference boundaries',()=>{
 const byId=id=>G.rules.find(r=>r.id===id);
 assert.equal(byId('cos-form').phase,'round');assert.equal(byId('cos-form').limit,undefined);assert.equal(byId('cos-sound').window,'reaction');assert.equal(byId('cos-sound').phase,'charge');
 assert.equal(byId('syl-fury').owner,'opponent');assert.equal(byId('syl-fury').cost,1);assert.equal(byId('syl-awakens').owner,'you');assert.equal(byId('syl-awakens').phase,'end');assert.equal(byId('syl-awakens').cost,1);
 assert.equal(byId('syl-growth').owner,'any');assert.equal(byId('syl-dread').phase,'start');assert.equal(byId('syl-dread').owner,'any');
 const lum=Q.buildBank({faction:'Lumineth Realm-lords'});assert.ok(lum.questions.some(q=>q.ruleId==='lum-depict'));assert.ok(!lum.questions.some(q=>['lum-varinor','lum-alaithi','lum-ydriliqi','lum-oreali','lum-thalari'].includes(q.ruleId)));
 const army={gameSystem:'aos',faction:'Sylvaneth',name:'Two woods',units:[{id:'wood-a',name:'Awakened Wyldwood'},{id:'wood-b',name:'Awakened Wyldwood'}]},session=G.create(army),growing=G.allCards(army).filter(r=>r.id==='syl-growing');assert.equal(growing.length,2);G.toggleUse(growing[0],session);assert.equal(session.used[G.usageKey(growing[1],session)],undefined);session.round=2;assert.equal(session.used[G.usageKey(growing[0],session)],undefined);
});
test('Orruk factions stay distinct, while the Swampcalla export alias resolves to the canonical unit',()=>{
 assert.ok(C.factions.includes('Ironjawz')&&C.factions.includes('Kruleboyz'));assert.throws(()=>C.newArmy('Orruk Warclans'),/supported/);
 const a=C.newArmy('Kruleboyz');a.name='Alias';const u=C.add(a,{name:'Swampcalla Shaman and Pot-grot',modelCount:1,points:100},'shaman');assert.equal(u.name,'Swampcalla Shaman with Pot-grot');C.validate(a);
 const parsed=P.parse("Alias 100/2000 pts\nKruleboyz\nKruleboyz Klaw\nGeneral's Regiment\nSwampcalla Shaman and Pot-grot (100)").army;assert.equal(parsed.units[0].catalogUnitId,u.catalogUnitId);assert.equal(C.search('and Pot-grot','Kruleboyz')[0].name,u.name);
 const iron=G.allCards(roster(fixtures.find(f=>f.faction==='Ironjawz'))),krule=G.allCards(roster(fixtures.find(f=>f.faction==='Kruleboyz')));assert.ok(iron.every(r=>!r.faction||r.faction==='Ironjawz'));assert.ok(krule.every(r=>!r.faction||r.faction==='Kruleboyz'));
});
test('shared quiz effects stay non-exclusive and army-wide uses stay shared across duplicate units',()=>{
 const b=Q.buildBank({faction:'Kruleboyz'});assert.equal(b.questions.filter(q=>q.type==='effects'&&q.explanation.name==='Pick ’Em Off').length,1);assert.equal(b.questions.filter(q=>q.type==='timing'&&q.explanation.name==='Pick ’Em Off').length,1);assert.ok(!b.questions.some(q=>q.type==='units'&&['kb-bolt-pick','kb-bow-pick'].includes(q.ruleId)));
 const a=roster(fixtures.find(f=>f.faction==='Nighthaunt'));a.units.push({...a.units[0],id:'second-chainrasps'});const s=G.create(a),hordes=G.allCards(a).filter(r=>r.id==='nh-horde');G.toggleUse(hordes[0],s);assert.ok(s.used[G.usageKey(hordes[1],s)]);
 const waaagh=G.rules.find(r=>r.id==='ij-waaagh');assert.equal(waaagh.owner,'you');assert.equal(waaagh.phase,'charge');assert.equal(waaagh.limit,undefined);
 const k=Q.buildBank({faction:'Kruleboyz'});assert.ok(!k.questions.some(q=>q.ruleId==='kb-tricks-reset'));
});
