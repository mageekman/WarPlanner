const test=require('node:test'),assert=require('node:assert/strict'),C=require('../dist/content.js'),L=require('../dist/lessons.js'),B=require('../dist/list-builder.js'),Core=require('../dist/core.js');
const rows=require('./fixtures/csm-daemon-allies.json'),army=limit=>({faction:'Chaos Space Marines',limit:limit||2000,units:[]});
const add=(a,name)=>{const u=B.search(name,a.faction,a).find(u=>u.name===name);assert.ok(u,name);B.add(a,u.id,'u'+a.units.length);return a.units.at(-1);};
test.beforeEach(()=>C.apply(rows));test.afterEach(()=>C.reset());
test('CSM can add Daemons with source identity and isolated native rules',()=>{
 const a=army(),d=add(a,'Bloodletters'),native=add(a,'Legionaries'),source=B.info(d,a.faction);
 assert.equal(source.originFaction,'Chaos Daemons');assert.equal(d.catalogUnitId,source.id);assert.ok(!source.keywords.includes('Heretic Astartes'));assert.deepEqual(B.enhancements(a,d),[]);
 assert.ok(!source.abilities.some(r=>r.id.includes('shadow-of-chaos')));
 const own=L.abilities.find(r=>r.allied&&r.sourceRuleId==='bane-of-cowards-chaos-daemons');assert.ok(own);assert.ok(L.unitInRule(d,own,a));assert.ok(!L.unitInRule(native,own,a));
 const pact=L.abilities.find(r=>r.name==='Dark Pacts'&&!r.allied);assert.ok(pact);assert.ok(!L.unitInRule(d,pact,a));
 assert.ok(!B.search('Bloodletters','Aeldari').length);
});
test('imported Daemon names resolve under CSM without manual source reassignment',()=>{
 const a=Core.parseArmy('Allies test (415 Points)\nChaos Space Marines\nCHARACTERS\nBloodthirster (305 Points)\nBATTLELINE\nBloodletters (110 Points)');
 assert.equal(a.army?.faction||a.faction,'Chaos Space Marines');const roster=a.army||a;for(const u of roster.units)assert.equal(B.info(u,roster.faction)?.alliedKind,'daemons');assert.equal(roster.units.length,2);
});
test('Pact feedback checks points, each god, Warlord and enhancements',()=>{
 for(const [limit,cap] of [[1000,250],[2000,500],[3000,750]]){const a=army(limit),d=add(a,'Bloodthirster');let s=B.alliedStatus(a);assert.equal(s.cap,cap);assert.equal(s.unknown,1);assert.ok(s.notes.some(n=>n.includes('Khorne')));
 d.points=cap+1;d.warlord=true;d.enhancementId='invalid';s=B.alliedStatus(a);assert.ok(s.notes.some(n=>n.includes('exceed')));assert.ok(s.notes.some(n=>n.includes('Warlord')));assert.ok(s.notes.some(n=>n.includes('enhancements')));
 add(a,'Nurglings');assert.ok(B.alliedStatus(a).notes.some(n=>n.includes('Khorne')));add(a,'Bloodletters');assert.ok(!B.alliedStatus(a).notes.some(n=>n.includes('Khorne')));
 }
});
test('allied guide reminders retain canonical Workshop links and follow source edits',()=>{
 const a=army();add(a,'Bloodletters');const A=require('../dist/activations.js'),cards=[];
 for(let phase=0;phase<5;phase++)for(const turn of ['you','opponent']){const state={army:a,phase,turn,round:2,firstPlayer:'you'},session=A.createSession();for(const step of A.steps(state)){const d=session.stepDeck(state,step);cards.push(...d.shared,...d.unitCards.flatMap(c=>c.items));}const d=session.anyTime(state);cards.push(...d.shared,...d.unitCards.flatMap(c=>c.items));}
 assert.ok(cards.some(r=>r.sourceCatalogKey==='rule:bane-of-cowards-chaos-daemons'));
 assert.ok(!cards.some(r=>r.allied&&/shadow-of-chaos|dark-pacts/.test(r.sourceRuleId||r.id)));
 const edited=structuredClone(rows),r=edited.find(r=>r.key==='rule:bane-of-cowards-chaos-daemons');r.data.summary='Updated source reminder';C.apply(edited);assert.equal(L.abilities.find(r=>r.allied&&r.sourceCatalogKey==='rule:bane-of-cowards-chaos-daemons').summary,'Updated source reminder');
});
