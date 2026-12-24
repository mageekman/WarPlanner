const test=require('node:test'),assert=require('node:assert/strict');
const F=require('../dist/aos-sixth-expansion.js'),G=require('../dist/aos-guide-core.js'),I=require('../dist/aos-unit-index.js'),Q=require('../dist/aos-practice.js'),M=require('../reports/aos-sixth-sources.json');
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,''),roster=(faction,names)=>({gameSystem:'aos',name:'Synthetic review',faction,units:names.map((name,i)=>({id:'u'+i,name}))});
test('seven remaining factions have source-linked indexes and explicitly partial reviewed unit coverage',()=>{
 assert.equal(I.factions.length,25);assert.equal(M.entries.length,184);assert.equal(Object.keys(F.units).length,42);assert.equal(Object.values(F.units).flat().length,76);assert.equal(F.rules.length,76);
 for(const e of M.entries){const u=I.units.find(u=>u.faction===e.faction&&u.name===e.unit);assert.equal(u.sourceUrl,e.source);assert.match(e.sha256,/^[a-f0-9]{64}$/);const rows=F.units[e.faction+':'+e.unit],army=roster(e.faction,[e.unit]);if(rows){assert.deepEqual(rows.map(r=>norm(r.name)).sort(),e.nativeAbilityInventory.map(norm).sort());assert.equal(G.coverage(army).units.length,0);assert.ok(G.allCards(army).filter(r=>r.unitName).every(r=>r.source===e.source));}else{assert.equal(G.coverage(army).units.length,1);assert.equal(G.allCards(army).filter(r=>r.unitName).length,0);}}
 for(const f of F.factions){const m=M.factionSources.find(s=>s.faction===f);assert.match(m.sha256,/^[a-f0-9]{64}$/);assert.equal(F.rules.filter(r=>r.faction===f&&r.formation).length,f==='Fyreslayers'||f==='Maggotkin of Nurgle'?4:6);}
});
test('faction-scoped shared names never borrow another faction’s reviewed mechanics',()=>{
 for(const [f,name] of [['Fyreslayers','Grombrindal, The White Dwarf'],['Disciples of Tzeentch','Gaunt Summoner'],['Ogor Mawtribes','Kragnos, the End of Empires'],['Sons of Behemat','Kragnos, the End of Empires']])assert.equal(G.coverage(roster(f,[name])).units.length,1);
 for(const [f,name] of [['Kharadron Overlords','Grombrindal, The White Dwarf'],['Slaves to Darkness','Gaunt Summoner'],['Ironjawz','Kragnos, the End of Empires']])assert.equal(G.coverage(roster(f,[name])).units.length,0);
 for(const name of ['__proto__','constructor'])assert.equal(G.coverage(roster('Fyreslayers',[name])).units.length,1);
});
test('resource costs, rune limits, temptation choice and same-roll movement remain explicit',()=>{
 const find=n=>F.rules.find(r=>r.name===n),unit=(f,u,n)=>F.units[f+':'+u].find(r=>r.name===n);
 for(const name of ['Rune of Fury','Rune of Farsight','Rune of Fiery Determination','Rune of Relentless Zeal','Rune of Searing Heat']){assert.equal(find(name).limit,'battle');assert.match(find(name).condition,/no.*Rune.*round/i);}
 assert.equal(find('Reserves of Daemonic Power').cost,1);assert.equal(find('Sadistic Tendencies').cost,1);
 assert.equal(unit('Disciples of Tzeentch','Magister','Imbued with Arcane Fire').cost,1);assert.equal(unit('Disciples of Tzeentch','Fatemaster','Long in the Planning').cost,undefined);assert.match(unit('Disciples of Tzeentch','Fatemaster','Long in the Planning').summary,/two fate points/);
 assert.match(find('Fixated on Feeding').summary,/that many inches/);assert.doesNotMatch(find('Fixated on Feeding').summary,/move.*D6/);assert.match(find('Paragons of Slaanesh').summary,/remove those units from the battlefield/);
 assert.match(find('Cutting Barbs').summary,/opponent chooses/);assert.match(find('Harness Daemonic Power').summary,/at most three/);assert.match(find('Haring Back').summary,/once-per-turn army limit/);
});
test('reviewed-only quiz banks retain meaningful choices and redaction for all seven factions',()=>{
 for(const f of F.factions){const bank=Q.buildBank({faction:f});assert.ok(Object.values(bank.counts).every(n=>n>=5));assert.ok(Q.buildBank({faction:f,army:roster(f,I.units.filter(u=>u.faction===f).map(u=>u.name))}).unmappedUnits.length>0);assert.ok(!bank.questions.some(q=>q.explanation.name==='Battle Damaged'));for(const q of bank.questions){assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(o=>o.label)).size,4);}}
 assert.doesNotMatch(Q.redact('Mancrusher Gargants and a Magister support an Auric Runemaster.'),/Mancrusher|Magister|Runemaster/i);
});

test('every added indexed unit survives GW-format import with its faction identity',()=>{
 const P=require('../dist/aos-import.js');
 for(const f of F.factions){const names=I.units.filter(u=>u.faction===f).map(u=>u.name),text=`Synthetic audit 100/2000 pts\n${f}\nSelected formation\nGeneral's Regiment\n${names.map(n=>n+' (100)').join('\n')}`,a=P.parse(text).army;assert.equal(a.faction,f);assert.deepEqual(a.units.map(u=>u.name),names);assert.ok(a.units.every(u=>u.catalogUnitId));assert.equal(a.originalExport,text);}
});
