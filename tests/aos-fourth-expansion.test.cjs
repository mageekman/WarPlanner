const test=require('node:test'),assert=require('node:assert/strict');
const F=require('../dist/aos-fourth-expansion.js'),C=require('../dist/aos-guide-core.js'),I=require('../dist/aos-unit-index.js'),L=require('../dist/aos-list-core.js'),P=require('../dist/aos-import.js'),Q=require('../dist/aos-practice.js'),M=require('../reports/aos-fourth-sources.json');
const factions=['Ossiarch Bonereapers','Flesh-eater Courts','Blades of Khorne'],norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
const roster=(faction,names)=>({gameSystem:'aos',name:'Synthetic army',faction,limit:2000,units:names.map((name,i)=>({id:'u'+i,name,modelCount:1,points:100,catalogUnitId:I.units.find(u=>u.faction===faction&&u.name===name)?.id}))});
test('83 new identities have 176 source-matched unit cards and six standard formations each',()=>{
 const units=I.units.filter(u=>factions.includes(u.faction)&&M.entries.some(m=>m.unit===u.name&&m.faction===u.faction));assert.equal(units.length,83);assert.equal(new Set(I.units.map(u=>u.id)).size,I.units.length);assert.equal(Object.values(F.units).flat().length,176);assert.equal(F.rules.length,42);
 for(const u of units){const m=M.entries.find(m=>m.unit===u.name&&m.faction===u.faction);assert.equal(m.source,u.sourceUrl);assert.match(m.sha256,/^[a-f0-9]{64}$/);assert.deepEqual(F.units[u.name].map(a=>norm(a.name)).sort(),m.abilities.map(norm).sort());const a=roster(u.faction,[u.name]);assert.equal(C.coverage(a).units.length,0);const cards=C.allCards(a).filter(c=>c.unitCoverageReviewed);assert.equal(cards.length,F.units[u.name].length);assert.ok(cards.every(c=>c.source===u.sourceUrl));L.validate(a);}
 for(const f of factions){const groups=new Set(F.rules.filter(r=>r.faction===f&&r.formation).map(r=>r.formation));assert.equal(groups.size,6);assert.ok(F.rules.filter(r=>r.faction===f).every(r=>r.quizEffect));}
});
test('imports retain new faction identities, regiments, duplicate units and the verified Ushoran alias',()=>{
 for(const f of factions){const names=I.units.filter(u=>u.faction===f).slice(0,3).map(u=>u.name);const raw=`Synthetic 400/2000 pts\n${f}\n${F.rules.find(r=>r.faction===f&&r.formation).formation}\nGeneral's Regiment\n${names.concat(names[0]).map((n,i)=>n+' (100)'+(i===0?'\n • General':'')).join('\n')}\nCreated with Warhammer Age of Sigmar: The App`;const a=P.parse(raw).army;assert.equal(a.faction,f);assert.equal(a.originalExport,raw);assert.equal(a.units.length,4);assert.ok(a.units.every(u=>u.catalogUnitId&&u.regiment==="General's Regiment"));assert.equal(new Set(a.units.map(u=>u.id)).size,4);assert.equal(a.units[0].general,true);L.validate(a);}
 const a=P.parse("Alias 100/2000 pts\nFlesh-eater Courts\nKnightly Echelon\nGeneral's Regiment\nUshoran (100)").army;assert.equal(a.units[0].name,'Ushoran, Mortarch of Delusion');
});
test('discipline, blood tithe and chanting values never become CP charges; conditional unlocks stay explicit',()=>{
 const byName=name=>F.rules.find(r=>r.name===name),rows=Object.values(F.units).flat();
 for(const name of ['Remorseless March','Impassive Retreat','Ruthless Extermination','Pitiless Assault','Inviolate Legions','Divine Scorn','Punish the Pacifist','Murder the Mystic','Skulls for the Skull Throne']){const r=C.rules.find(r=>r.abilityName===name);assert.equal(r.cost,null);}
 assert.equal(byName('Summon Loyal Subjects').cost,1);assert.equal(byName('Overwhelming Hordes').cost,1);
 for(const r of rows.filter(r=>['Spell','Prayer'].includes(r.type)))assert.ok(r.cost==null);
 assert.match(byName('Murder the Mystic').summary,/after Divine Scorn/);assert.match(byName('Revel in Battle').summary,/after Punish/);assert.match(byName('A Kingdom Deluded').summary,/destroyed/);
 assert.ok(F.rules.filter(r=>['A Splendid Pageant','A Glorious Banquet','Glorious Combat or Naught'].includes(r.name)).every(r=>r.phase==='reference'));
 assert.equal(rows.find(r=>r.name==='Voice of Nagash').owner,'opponent');assert.equal(rows.find(r=>r.name==='Predator Knights').owner,'opponent');assert.equal(rows.find(r=>r.name==='Drawn by Blood').owner,'opponent');
});
test('shared effects avoid exclusive-owner questions, timing clues are safe and saved-list scope is retained',()=>{
 for(const f of factions){const b=Q.buildBank({faction:f});assert.equal(b.coveredUnits.length,I.units.filter(u=>u.faction===f&&!u.legends&&!u.coverageReview&&!u.compatibilityReview).length);assert.ok(Object.values(b.counts).every(n=>n>0));assert.ok(!b.questions.some(q=>q.type==='units'&&['Wicked Predator','Slaughterous Charge','Brass Collar of Khorne','Scorn of Sorcery'].includes(q.explanation.name)));}
 const a=roster('Blades of Khorne',['Slaughterpriest','Bloodsecrator','Bloodletters','Mighty Skullcrushers']);for(const q of Q.buildBank({faction:a.faction,army:a}).questions.filter(q=>q.type==='units'))assert.ok(q.options.every(o=>a.units.some(u=>u.name===o.label)));
 const same=roster('Blades of Khorne',['Bloodsecrator','Bloodsecrator']),s=C.create(same),r=C.allCards(same).filter(r=>r.abilityName==='Rage of Khorne');C.toggleUse(r[0],s);assert.ok(s.used[C.usageKey(r[1],s)]);
});
