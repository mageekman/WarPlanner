const test=require('node:test'),assert=require('node:assert/strict');
const F=require('../dist/aos-sixth-expansion.js'),G=require('../dist/aos-guide-core.js'),I=require('../dist/aos-unit-index.js'),Q=require('../dist/aos-practice.js'),M=require('../reports/aos-sixth-unit-coverage.json');
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,''),roster=(faction,names)=>({gameSystem:'aos',name:'Synthetic review',faction,units:names.map((name,i)=>({id:'u'+i,name}))});
test('seven expanded factions have source-linked native coverage for every indexed unit',()=>{
 assert.equal(I.factions.length,26);assert.equal(M.entries.length,184);assert.equal(Object.keys(F.units).length,185);assert.equal(Object.values(F.units).flat().length,425);assert.equal(F.rules.length,76);
 for(const e of M.entries){const u=I.units.find(u=>u.faction===e.faction&&u.name===e.unit);assert.equal(u.sourceUrl,e.source);assert.match(e.sha256,/^[a-f0-9]{64}$/);const rows=F.units[e.faction+':'+e.unit],army=roster(e.faction,[e.unit]);assert.ok(rows,e.unit);assert.deepEqual(rows.map(r=>norm(r.name)).sort(),e.nativeAbilityInventory.map(norm).sort());assert.equal(G.coverage(army).units.length,0);assert.ok(G.allCards(army).filter(r=>r.unitName).every(r=>r.source===e.source));}
 for(const f of F.factions){assert.equal(F.rules.filter(r=>r.faction===f&&r.formation).length,f==='Fyreslayers'||f==='Maggotkin of Nurgle'?4:6);}
});
test('shared unit names retain their own faction-specific references and abilities',()=>{
 for(const [f,name] of [['Fyreslayers','Grombrindal, The White Dwarf'],['Disciples of Tzeentch','Gaunt Summoner'],['Ogor Mawtribes','Kragnos, the End of Empires'],['Sons of Behemat','Kragnos, the End of Empires']]){const cards=G.allCards(roster(f,[name])).filter(r=>r.unitName);assert.ok(cards.length);assert.ok(cards.every(r=>r.id.startsWith('aos6:')&&r.source===I.units.find(u=>u.faction===f&&u.name===name).sourceUrl));}
 for(const [f,name] of [['Kharadron Overlords','Grombrindal, The White Dwarf'],['Slaves to Darkness','Gaunt Summoner'],['Ironjawz','Kragnos, the End of Empires']])assert.equal(G.coverage(roster(f,[name])).units.length,0);
 assert.ok(G.allCards(roster('Disciples of Tzeentch',['Gaunt Summoner'])).some(r=>r.abilityName==='Leaden Limbs'));
 assert.ok(!G.allCards(roster('Slaves to Darkness',['Gaunt Summoner'])).some(r=>r.abilityName==='Leaden Limbs'));
 for(const name of ['__proto__','constructor','Unknown unit'])assert.equal(G.coverage(roster('Fyreslayers',[name])).units.length,1);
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
 for(const f of F.factions){const bank=Q.buildBank({faction:f});assert.ok(Object.values(bank.counts).every(n=>n>=5));assert.ok(Q.buildBank({faction:f,army:roster(f,I.units.filter(u=>u.faction===f&&!u.compatibilityReview&&!u.coverageReview).map(u=>u.name))}).unmappedUnits.length===0);assert.ok(!bank.questions.some(q=>q.explanation.name==='Battle Damaged'));for(const q of bank.questions){assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(o=>o.label)).size,4);}}
 assert.doesNotMatch(Q.redact('Mancrusher Gargants and a Magister support an Auric Runemaster.'),/Mancrusher|Magister|Runemaster/i);
});

test('every added indexed unit survives GW-format import with its faction identity',()=>{
 const P=require('../dist/aos-import.js');
 for(const f of F.factions){const names=I.units.filter(u=>u.faction===f&&!u.compatibilityReview&&!u.coverageReview).map(u=>u.name),text=`Synthetic audit 100/2000 pts\n${f}\nSelected formation\nGeneral's Regiment\n${names.map(n=>n+' (100)').join('\n')}`,a=P.parse(text).army;assert.equal(a.faction,f);assert.deepEqual(a.units.map(u=>u.name),names);assert.ok(a.units.every(u=>u.catalogUnitId));assert.equal(a.originalExport,text);}
});

test('native spell/prayer values, CP and printed usage scopes match the reviewed source headers',()=>{
 for(const e of M.entries)for(const s of e.metadata){const r=F.units[e.faction+':'+e.unit].find(r=>norm(r.name)===norm(s.name)),m=s.metadata;assert.ok(r);if(m.abCommandPointsN)assert.equal(r.cost,+m.abCommandPointsN);for(const [key,type,prefix] of [['abSpellPointsN','Spell','Cast'],['abPrayerPointsN','Prayer','Chant']])if(m[key]){assert.equal(r.type,type);assert.ok(r.summary.startsWith(prefix+' '+m[key]+'.'));assert.ok(r.cost==null);}if(/Once Per Turn \(Army\)/i.test(m.abHeader))assert.equal(r.frequency,'Once per turn, army');if(/Once Per Battle \(Army\)/i.test(m.abHeader)){assert.equal(r.limit,'battle');assert.notEqual(r.limitScope,'unit');}if(/Once Per Battle(?! \(Army\))/i.test(m.abHeader)){assert.equal(r.limit,'battle');assert.equal(r.limitScope,'unit');}}
});
test('shared army uses, per-unit uses and round-scoped uses retain their distinct keys',()=>{
 const t=roster('Disciples of Tzeentch',['Gaunt Summoner','Gaunt Summoner on Disc of Tzeentch','Kairos Fateweaver']),s=G.create(t),rows=G.allCards(t),shared=rows.filter(r=>r.abilityName==='All Belongs to Tzeentch');assert.equal(shared.length,2);G.toggleUse(shared[0],s);assert.ok(shared.every(r=>s.used[G.usageKey(r,s)]));
 const destiny=rows.find(r=>r.abilityName==='Master of Destiny');G.toggleUse(destiny,s);assert.ok(s.used[G.usageKey(destiny,s)]);s.round=2;assert.ok(!s.used[G.usageKey(destiny,s)]);
 const f=roster('Fyreslayers',['Grimhold Exile','Grimhold Exile']),session=G.create(f),use=G.allCards(f).filter(r=>r.abilityName==='Last of the Lodge-fire');G.toggleUse(use[0],session);assert.ok(session.used[G.usageKey(use[0],session)]);assert.ok(!session.used[G.usageKey(use[1],session)]);
});
test('corrected Pox-Wretches identity preserves the old catalog ID and saved-name compatibility',()=>{
 const u=I.units.find(u=>u.faction==='Maggotkin of Nurgle'&&u.name==='Pox-Wretches'),P=require('../dist/aos-import.js');assert.equal(u.id,'aos:maggotkin-of-nurgle:pox-wretches');const old=roster(u.faction,['Contagious Catarrh']);assert.equal(G.coverage(old).units.length,0);assert.ok(G.allCards(old).filter(r=>r.unitName).every(r=>r.source===u.sourceUrl));const a=P.parse("Synthetic 100/2000 pts\nMaggotkin of Nurgle\nGeneral's Regiment\nContagious Catarrh (100)").army;assert.equal(a.units[0].name,'Pox-Wretches');assert.equal(a.units[0].catalogUnitId,u.id);
});
