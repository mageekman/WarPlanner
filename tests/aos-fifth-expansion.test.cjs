const test=require('node:test'),assert=require('node:assert/strict');
const F=require('../dist/aos-fifth-expansion.js'),C=require('../dist/aos-guide-core.js'),I=require('../dist/aos-unit-index.js'),L=require('../dist/aos-list-core.js'),P=require('../dist/aos-import.js'),Q=require('../dist/aos-practice.js'),M=require('../reports/aos-fifth-sources.json');
const factions=['Daughters of Khaine','Idoneth Deepkin','Kharadron Overlords'],norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
const roster=(faction,names)=>({gameSystem:'aos',name:'Synthetic army',faction,limit:2000,units:names.map((name,i)=>({id:'u'+i,name,modelCount:1,points:100,catalogUnitId:I.units.find(u=>u.faction===faction&&u.name===name)?.id}))});
test('61 indexed identities have 122 reviewed unit cards and the mapped standard formations',()=>{
 const units=I.units.filter(u=>factions.includes(u.faction)&&M.entries.some(m=>m.unit===u.name&&m.faction===u.faction));assert.equal(units.length,61);assert.equal(new Set(I.units.map(u=>u.id)).size,I.units.length);assert.equal(Object.values(F.units).flat().length,122);assert.equal(F.rules.length,33);
 for(const u of units){const m=M.entries.find(m=>m.unit===u.name&&m.faction===u.faction);assert.equal(m.source,u.sourceUrl);assert.match(m.sha256,/^[a-f0-9]{64}$/);assert.deepEqual(F.units[u.name].map(a=>norm(a.name)).sort(),m.abilities.map(norm).sort());const a=roster(u.faction,[u.name]);assert.equal(C.coverage(a).units.length,0);const cards=C.allCards(a).filter(c=>c.unitCoverageReviewed);assert.equal(cards.length,F.units[u.name].length);assert.ok(cards.every(c=>c.source===u.sourceUrl));L.validate(a);}
 for(const [f,n] of [[factions[0],6],[factions[1],6],[factions[2],4]])assert.equal(new Set(F.rules.filter(r=>r.faction===f&&r.formation).map(r=>r.formation)).size,n);
});
test('new factions and verified short/plural aliases import without losing original selections',()=>{
 for(const f of factions){const names=I.units.filter(u=>u.faction===f).slice(0,3).map(u=>u.name),raw=`Synthetic 400/2000 pts\n${f}\n${F.rules.find(r=>r.faction===f&&r.formation).formation}\nGeneral's Regiment\n${names.concat(names[0]).map((n,i)=>n+' (100)'+(i===0?'\n • General':'')).join('\n')}\nCreated with Warhammer Age of Sigmar: The App`,a=P.parse(raw).army;assert.equal(a.faction,f);assert.equal(a.originalExport,raw);assert.equal(a.units.length,4);assert.ok(a.units.every(u=>u.catalogUnitId&&u.regiment==="General's Regiment"));assert.equal(new Set(a.units.map(u=>u.id)).size,4);L.validate(a);}
 for(const [alias,name] of [['Brokk Grungsson','Brokk Grungsson, Lord-Magnate of Barak-Nar'],['Grombrindal','Grombrindal, The White Dwarf'],['Grundstok Gunhaulers','Grundstok Gunhauler']]){const a=P.parse(`Alias 100/2000 pts\nKharadron Overlords\nVeteran Ground Troops\nGeneral's Regiment\n${alias} (100)`).army;assert.equal(a.units[0].name,name);}
});
test('first-round anointing, shared round-scoped tides and tide prerequisites remain explicit',()=>{
 const a=roster('Daughters of Khaine',['Slaughter Queen']),s=C.create(a);s.phase='round';s.round=1;s.turn='you';assert.ok(C.cards(a,s).some(r=>r.abilityName==='Anointed Ritualist'));s.round=2;assert.ok(!C.cards(a,s).some(r=>r.abilityName==='Anointed Ritualist'));assert.ok(C.references(a).some(r=>r.abilityName==='Bloody Succession'));
 const deep=roster('Idoneth Deepkin',['Namarti Thralls']),d=C.create(deep),tides=C.allCards(deep).filter(r=>r.limitId==='aos5:tidal');assert.equal(tides.length,6);C.toggleUse(tides[0],d);assert.ok(tides.every(r=>d.used[C.usageKey(r,d)]));d.round=2;assert.ok(tides.every(r=>!d.used[C.usageKey(r,d)]));
 assert.match(F.rules.find(r=>r.name==='Swift Tide').summary,/Concealing Tide last round/);assert.match(F.rules.find(r=>r.name==='Concealing Tide').summary,/not used any Charge abilities/);assert.match(F.rules.find(r=>r.name==='Sea’s Embrace').summary,/Swift Tide last round/);
 assert.equal(Q.timingLabel(C.rules.find(r=>r.abilityName==='Anointed Ritualist')),'Start of the first battle round');
});
test('transport counts, permissions, CP and printed unit limits remain separate',()=>{
 const rows=Object.values(F.units).flat();assert.equal(F.rules.find(r=>r.name==='Blood in the Water').cost,1);
 for(const name of ['Flying High','The Flagship','Transport Skyfarers'])assert.equal(C.rules.find(r=>r.abilityName===name).cost,null);
 for(const r of rows.filter(r=>['Spell','Prayer'].includes(r.type)))assert.ok(r.cost==null);
 for(const [name,count] of [['Arkanaut Ironclad',22],['Arkanaut Frigate',12],['Grundstok Gunhauler',5]])assert.match(F.units[name].find(r=>r.name==='Transport Capacity').summary,new RegExp(''+count));
 assert.match(F.rules.find(r=>r.name==='Transport Skyfarers').summary,/already transported/);assert.match(F.rules.find(r=>r.name==='Transport Skyfarers').summary,/cannot charge/);assert.match(F.units['Arkanaut Frigate'].find(r=>r.name==='Assault Boat').summary,/cannot use another Core/);
 assert.match(F.units['Grundstok Gunhauler'].find(r=>r.name==='Long-line Slings').summary,/in combat/);
 assert.equal(rows.find(r=>r.name==='Two Bodies, One Soul').limitScope,undefined);assert.equal(rows.find(r=>r.name==='Command the Fleet').limitScope,'unit');
});
test('shared effects are not exclusive-owner questions and list-only choices stay scoped',()=>{
 for(const f of factions){const b=Q.buildBank({faction:f});assert.equal(b.coveredUnits.length,I.units.filter(u=>u.faction===f&&!u.legends&&!u.coverageReview&&!u.compatibilityReview).length);assert.ok(Object.values(b.counts).every(n=>n>0));assert.ok(!b.questions.some(q=>q.type==='units'&&['Mobile Repairs','Incoming!'].includes(q.explanation.name)));}
 const a=roster('Kharadron Overlords',['Arkanaut Admiral','Arkanaut Company','Arkanaut Frigate','Endrinmaster with Endrinharness']);for(const q of Q.buildBank({faction:a.faction,army:a}).questions.filter(q=>q.type==='units'))assert.ok(q.options.every(o=>a.units.some(u=>u.name===o.label)));
});
