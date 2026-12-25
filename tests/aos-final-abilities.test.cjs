const test=require('node:test'),assert=require('node:assert/strict');
const F=require('../dist/aos-final-abilities.js'),C=require('../dist/aos-guide-core.js'),I=require('../dist/aos-unit-index.js'),Q=require('../dist/aos-practice.js'),M=require('../reports/aos-final-unit-coverage.json');
const factions=['Skaven','Nighthaunt','Ironjawz','Kruleboyz'],norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
const army=(faction,names)=>({gameSystem:'aos',faction,units:names.map((name,i)=>({id:'u'+i,name}))});
test('104 faction/unit entries match 220 reviewed cards with canonical source references',()=>{
 const units=I.units.filter(u=>factions.includes(u.faction)&&M.units.some(m=>m.unit===u.name&&m.faction===u.faction));assert.equal(units.length,104);assert.equal(units.reduce((n,u)=>n+F.units[u.name].length,0),220);
 for(const u of units){const m=M.units.find(m=>m.unit===u.name&&m.faction===u.faction);assert.equal(m.source,u.sourceUrl);assert.match(m.sha256,/^[a-f0-9]{64}$/);assert.deepEqual(F.units[u.name].map(a=>norm(a.name)).sort(),m.abilities.map(norm).sort());
 const a=army(u.faction,[u.name]),before=JSON.stringify(a),cards=C.allCards(a).filter(c=>c.unitCoverageReviewed);assert.equal(C.coverage(a).units.length,0);assert.equal(cards.length,F.units[u.name].length);assert.ok(cards.every(c=>c.source===u.sourceUrl));assert.equal(JSON.stringify(a),before);}
});
test('Nagash variants stay faction-specific and shared Kragnos works for both reviewed armies',()=>{
 const name='Nagash, Supreme Lord of the Undead',sb=C.allCards(army('Soulblight Gravelords',[name])).find(r=>r.id==='sb-invocation'&&r.unitName===name),nh=C.allCards(army('Nighthaunt',[name])).find(r=>r.id==='nh-invocation'&&r.unitName===name);
 assert.match(sb.summary,/Ward \(5\+\)/);assert.doesNotMatch(nh.summary,/Ward/);assert.match(nh.summary,/move up to 3 inches/);assert.notEqual(sb.source,nh.source);
 for(const f of ['Ironjawz','Kruleboyz'])assert.equal(C.allCards(army(f,['Kragnos, the End of Empires'])).filter(r=>r.id.startsWith('orruk-')).length,5);
 for(const name of ['__proto__','constructor','Unknown unit'])assert.equal(C.coverage(army('Nighthaunt',[name])).units.length,1);
});
test('command costs, usage scopes and tokens preserve their printed distinctions',()=>{
 const rows=Object.values(F.units).flat(),find=id=>rows.find(r=>r.id===id);
 assert.equal(find('sk-endless').cost,1);assert.equal(find('sk-endless').owner,'you');assert.equal(find('sk-endless').type,'Army command');
 for(const r of rows.filter(r=>['Spell','Prayer'].includes(r.type)))assert.ok(r.cost==null);
 assert.equal(find('sk-death-frenzy').owner,undefined);assert.equal(find('sk-cunning').owner,'opponent');assert.equal(find('nh-refashion').owner,undefined);
 const a=army('Nighthaunt',['Chainrasps','Chainrasps']),s=C.create(a),cards=C.allCards(a).filter(r=>r.id==='nh-horde');C.toggleUse(cards[0],s);assert.ok(s.used[C.usageKey(cards[1],s)]);
 assert.equal(find('kb-unleash').limitScope,'unit');assert.equal(find('kb-tough').frequency,'Once per turn, unit');assert.match(find('ij-momentum').summary,/capped at three/);assert.match(find('kb-stab-token').summary,/cannot attack/);
});
test('shared effects cannot create exclusive-owner quiz questions and every indexed pilot unit has guide coverage',()=>{
 for(const [f,ids] of [['Skaven',['sk-hidden','sk-cornered','sk-payload','sk-overwhelming','sk-regenerating-terror','sk-regenerating-monstrosity']],['Nighthaunt',['nh-hours','nh-spectral','nh-runaway']],['Ironjawz',['ij-victory','ij-momentum','ij-berserkers']],['Kruleboyz',['kb-bolt-pick','kb-bow-pick','kb-regeneration']]]){const b=Q.buildBank({faction:f});assert.ok(Object.values(b.counts).every(n=>n>0));assert.ok(!b.questions.some(q=>q.type==='units'&&ids.includes(q.ruleId)));assert.equal(b.coveredUnits.length,I.units.filter(u=>u.faction===f&&!u.legends&&!u.coverageReview&&!u.compatibilityReview).length);}
 for(const f of I.factions)assert.equal(C.coverage(army(f,I.units.filter(u=>u.faction===f&&!u.compatibilityReview&&!u.coverageReview).map(u=>u.name))).units.length,0);
 assert.doesNotMatch(Q.redact('Boneripper joins Gordrakk, Olynder, Kragnos and Gobsprakk.'),/Boneripper|Gordrakk|Olynder|Kragnos|Gobsprakk/i);
});
