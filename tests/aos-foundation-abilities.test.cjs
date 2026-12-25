const test=require('node:test'),assert=require('node:assert/strict');
const F=require('../dist/aos-foundation-abilities.js'),C=require('../dist/aos-guide-core.js'),I=require('../dist/aos-unit-index.js'),M=require('../reports/aos-foundation-unit-coverage.json');
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
test('all 59 indexed pilot units match the reviewed ability-name inventory',()=>{
 const units=I.units.filter(u=>['Seraphon','Stormcast Eternals'].includes(u.faction)&&M.units.some(m=>m.unit===u.name));
 assert.equal(units.length,59);assert.equal(Object.values(F.units).flat().length,134);
 for(const u of units){const m=M.units.find(m=>m.unit===u.name);assert.equal(m.source,u.sourceUrl);assert.match(m.sha256,/^[a-f0-9]{64}$/);assert.deepEqual(F.units[u.name].map(a=>norm(a.name)).sort(),m.abilities.map(norm).sort());
 const army={gameSystem:'aos',faction:u.faction,units:[{id:'test',name:u.name}]};assert.equal(C.coverage(army).units.length,0);const cards=C.allCards(army).filter(c=>c.unitCoverageReviewed);assert.equal(cards.length,F.units[u.name].length);assert.ok(cards.every(c=>c.source===u.sourceUrl));}
});
test('costs, durations and shared usage scopes remain explicit',()=>{
 const rows=Object.values(F.units).flat(),find=id=>rows.find(r=>r.id===id);
 assert.equal(find('realmshaping').duration,'Rest of battle');assert.equal(find('ser-pack').cost,1);
 for(const r of rows.filter(r=>['Spell','Prayer'].includes(r.type)))assert.ok(r.cost==null);
 assert.equal(find('sce-ordained').limit,'battle');assert.notEqual(find('sce-ordained').limitScope,'unit');assert.equal(find('sce-soulguide').limitScope,'unit');
 assert.equal(find('bloodroar').name,'Bloodroar');assert.equal(find('heralds').name,'Heralds of Righteousness');
 for(const id of ['ruination','impact','thick-scales','sce-vanguard']){const shared=rows.filter(r=>r.id===id);assert.ok(shared.length>1);assert.equal(new Set(shared.map(r=>r.summary)).size,1);}
});
