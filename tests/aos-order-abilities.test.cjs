const test=require('node:test'),assert=require('node:assert/strict');
const F=require('../dist/aos-order-abilities.js'),C=require('../dist/aos-guide-core.js'),I=require('../dist/aos-unit-index.js'),Q=require('../dist/aos-practice.js'),M=require('../reports/aos-order-unit-coverage.json');
const factions=['Cities of Sigmar','Sylvaneth','Lumineth Realm-lords'],norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
const army=(faction,names)=>({gameSystem:'aos',faction,units:names.map((name,i)=>({id:'u'+i,name}))});
test('all 77 indexed units match the 169-card source-name inventory and canonical references',()=>{
 const units=I.units.filter(u=>factions.includes(u.faction)&&M.units.some(m=>m.unit===u.name&&m.faction===u.faction));assert.equal(units.length,77);assert.equal(Object.values(F.units).flat().length,169);
 for(const u of units){const m=M.units.find(m=>m.unit===u.name);assert.equal(m.source,u.sourceUrl);assert.equal(m.faction,u.faction);assert.match(m.sha256,/^[a-f0-9]{64}$/);assert.deepEqual(F.units[u.name].map(a=>norm(a.name)).sort(),m.abilities.map(norm).sort());
 const a=army(u.faction,[u.name]),before=JSON.stringify(a),cards=C.allCards(a).filter(c=>c.unitCoverageReviewed);assert.equal(C.coverage(a).units.length,u.coverageReview?1:0);assert.equal(cards.length,F.units[u.name].length);assert.ok(cards.every(c=>c.source===u.sourceUrl));assert.equal(JSON.stringify(a),before);}
});
test('command CP, spell values, off-turn effects and limited-use scopes remain separate',()=>{
 const rows=Object.values(F.units).flat(),find=id=>rows.find(r=>r.id===id);
 for(const [id,cost] of [['cos-commander',1],['syl-goddess',2],['syl-ambush',1],['lum-valorous',1]]){assert.equal(find(id).cost,cost);assert.equal(find(id).type,'Army command');}
 for(const r of rows.filter(r=>['Spell','Prayer'].includes(r.type)))assert.ok(r.cost==null);
 assert.equal(find('cos-tactician').owner,'opponent');assert.equal(find('cos-surgery').owner,undefined);assert.equal(find('syl-lifebloom').owner,undefined);
 const a=army('Cities of Sigmar',['Freeguild Marshal and Relic Envoy','Freeguild Marshal and Relic Envoy']),s=C.create(a),cards=C.allCards(a).filter(r=>r.id==='cos-commander');C.toggleUse(cards[0],s);assert.ok(s.used[C.usageKey(cards[1],s)]);
 assert.equal(find('cos-squire').limitScope,'unit');assert.equal(find('lum-windleap').limitScope,undefined);assert.equal(find('syl-growing').limit,'round');assert.equal(find('syl-growing').limitScope,'unit');
 assert.match(find('cos-consecrate').summary,/opponent controls/);assert.match(find('lum-earth').summary,/friendly or enemy/);assert.match(find('lum-discovery').summary,/friendly and enemy/);
});
test('shared passive effects never receive exclusive unit-owner questions',()=>{
 for(const [f,ids] of [['Cities of Sigmar',['cos-overheat','cos-sally','cos-venture']],['Sylvaneth',['syl-endurance','syl-fighters']],['Lumineth Realm-lords',['lum-landslide','lum-spirit-wind']]]){const b=Q.buildBank({faction:f});assert.ok(Object.values(b.counts).every(n=>n>0));assert.ok(!b.questions.some(q=>q.type==='units'&&ids.includes(q.ruleId)));assert.equal(b.coveredUnits.length,I.units.filter(u=>u.faction===f&&!u.legends&&!u.coverageReview&&!u.compatibilityReview).length);}
 assert.doesNotMatch(Q.redact('Tahlia follows Alarielle, Teclis and Celennar.'),/Tahlia|Alarielle|Teclis|Celennar/i);
});
test('existing guide sessions and starter review/use identities are preserved',()=>{
 const a=army('Cities of Sigmar',['Freeguild Steelhelms','Freeguild Fusiliers']),s=C.create(a),cards=C.allCards(a);for(const id of ['cos-steel','cos-fortified','cos-squire'])assert.ok(cards.some(r=>r.id===id));const limited=cards.find(r=>r.id==='cos-squire');C.toggleUse(limited,s);const restored=C.restore(JSON.parse(JSON.stringify(s)));assert.ok(restored.used[C.usageKey(limited,restored)]);
});
