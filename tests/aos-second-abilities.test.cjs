const test=require('node:test'),assert=require('node:assert/strict');
const F=require('../dist/aos-second-abilities.js'),C=require('../dist/aos-guide-core.js'),I=require('../dist/aos-unit-index.js'),Q=require('../dist/aos-practice.js'),M=require('../reports/aos-second-unit-coverage.json');
const factions=['Slaves to Darkness','Soulblight Gravelords','Gloomspite Gitz'],norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
const army=(faction,names)=>({gameSystem:'aos',faction,units:names.map((name,i)=>({id:'u'+i,name}))});
test('all 95 indexed units match their source ability-name inventory and individual references',()=>{
 const units=I.units.filter(u=>factions.includes(u.faction)&&M.units.some(m=>m.unit===u.name&&m.faction===u.faction));assert.equal(units.length,95);assert.equal(Object.values(F.units).flat().length,204);
 for(const u of units){const m=M.units.find(m=>m.unit===u.name);assert.equal(m.source,u.sourceUrl);assert.equal(m.faction,u.faction);assert.match(m.sha256,/^[a-f0-9]{64}$/);
 assert.deepEqual(F.units[u.name].map(a=>norm(a.name)).sort(),m.abilities.map(norm).sort());
 const a=army(u.faction,[u.name]),before=JSON.stringify(a),cards=C.allCards(a).filter(c=>c.unitCoverageReviewed);assert.equal(C.coverage(a).units.length,0);assert.equal(cards.length,F.units[u.name].length);assert.ok(cards.every(c=>c.source===u.sourceUrl));assert.equal(JSON.stringify(a),before);}
});
test('shared named units are scoped to the reviewed faction, not whichever index entry comes last',()=>{
 const name='Nagash, Supreme Lord of the Undead';assert.ok(C.allCards(army('Soulblight Gravelords',[name])).some(r=>r.id==='sb-invocation'));
 assert.ok(!C.allCards(army('Nighthaunt',[name])).some(r=>r.id==='sb-invocation'));assert.ok(C.allCards(army('Nighthaunt',[name])).some(r=>r.id==='nh-invocation'));assert.equal(C.coverage(army('Nighthaunt',[name])).units.length,0);
});
test('limits, command costs, passive placement and off-turn abilities follow the reviewed source',()=>{
 const rows=Object.values(F.units).flat(),find=id=>rows.find(r=>r.id===id);
 for(const id of ['sb-danse','gg-lairs']){assert.equal(find(id).cost,1);assert.equal(find(id).type,'Army command');assert.equal(find(id).owner,'you');}
 for(const r of rows.filter(r=>r.type==='Spell'))assert.ok(r.cost==null);
 assert.equal(find('std-drive').limit,'battle');assert.notEqual(find('std-drive').limitScope,'unit');assert.equal(find('std-oath-murder').limitScope,'unit');
 for(const id of ['sb-ferocity','gg-wild','gg-wall','sb-miasma'])assert.equal(find(id).phase,'reference');
 assert.equal(find('std-dark-master').owner,'opponent');assert.equal(find('gg-catch').owner,'opponent');assert.equal(find('gg-ambush').owner,undefined);assert.equal(find('std-lightning').owner,undefined);
 const a=army('Gloomspite Gitz',['Skragrott, the Loonking','Skragrott, the Loonking']),cards=C.allCards(a).filter(c=>c.id==='gg-entreaty'),s=C.create(a);C.toggleUse(cards[0],s);assert.ok(s.used[C.usageKey(cards[1],s)]);
});
test('shared effects have no exclusive-owner quiz questions and shortened names are masked',()=>{
 for(const [f,ids] of [['Slaves to Darkness',['std-heralds','std-relentless']],['Soulblight Gravelords',['sb-miasma']],['Gloomspite Gitz',['gg-netters','gg-greater','gg-regeneration','gg-wall','gg-resistance']]]){
 const b=Q.buildBank({faction:f});assert.ok(Object.values(b.counts).every(n=>n>0));assert.ok(!b.questions.some(q=>q.type==='units'&&ids.includes(q.ruleId)));
 }
 assert.doesNotMatch(Q.redact('Wilderfiends serve Be’lakor while Skragrott watches Trugg.'),/Wilderfiend|Be.lakor|Skragrott|Trugg/i);
 const b=Q.buildBank({faction:'Soulblight Gravelords'});assert.ok(b.questions.some(q=>q.ruleId==='sb-invocation'));assert.ok(!b.questions.some(q=>q.ruleId==='sb-nagash-damaged'));
});
