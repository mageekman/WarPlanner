const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const L=require('../dist/aos-learning.js'),C=require('../dist/aos-guide-core.js'),P=require('../dist/aos-import.js');
const army=()=>P.parse(fs.readFileSync('tests/fixtures/aos/gw-starboi.txt','utf8')).army;
test('each AoS phase has a complete lesson with actions, an example, glossary and hidden-answer content',()=>{
 for(const {id} of C.phases){for(const turn of ['you','opponent']){const lesson=L.lesson({phase:id,turn});assert.equal(lesson.phase,id);assert.ok(lesson.title&&lesson.intro&&lesson.perspective&&lesson.example&&lesson.question&&lesson.answer&&lesson.sections);assert.ok(lesson.actions.length&&lesson.actions.every(a=>typeof a==='string'&&a.length>20));assert.ok(lesson.glossary.length);assert.match(lesson.source,/^https:\/\/wahapedia\.ru\/aos4\//);}}
 assert.equal(L.lesson({phase:'unknown'}),null);
});
test('opponent turns teach reactions and alternating combat rather than your normal activations',()=>{
 assert.match(L.lesson({phase:'movement',turn:'opponent'}).actions.join(' '),/Redeploy/);
 assert.doesNotMatch(L.lesson({phase:'movement',turn:'opponent'}).actions.join(' '),/choose an eligible movement ability/);
 assert.match(L.lesson({phase:'hero',turn:'opponent'}).actions.join(' '),/unbinding/);
 assert.match(L.lesson({phase:'combat',turn:'opponent'}).actions.join(' '),/still fight/);
 assert.match(L.lesson({phase:'combat',turn:'you'}).answer,/No/);
});
test('learning and quick mode share the same roster, phase, reviewed marks and used abilities',()=>{
 const a=army(),before=JSON.stringify(a),s=C.create(a,'learn');s.phase='hero';s.first='opponent';s.turn='opponent';s.slot=0;s.reviewed[C.scope(s)+':coils']=true;C.toggleUse(C.cards(s.army,s).find(r=>r.id==='coils'),s);
 const progress=JSON.stringify({army:s.army,phase:s.phase,turn:s.turn,first:s.first,reviewed:s.reviewed,used:s.used});s.mode='quick';s.mode='learn';assert.equal(JSON.stringify({army:s.army,phase:s.phase,turn:s.turn,first:s.first,reviewed:s.reviewed,used:s.used}),progress);assert.equal(JSON.stringify(a),before);assert.equal(C.restore(JSON.parse(JSON.stringify(s))).mode,'learn');
 const legacy={...s};delete legacy.mode;assert.equal(C.restore(legacy).mode,'quick');
});
test('core-only learning permits no roster without creating faction abilities or allowing empty army quick guides',()=>{
 const core=C.newCoreArmy(),s=C.create(core,'learn');assert.equal(s.army.units.length,0);assert.ok(C.isCoreArmy(s.army));assert.ok(!C.allCards(s.army).some(r=>r.faction||r.unitId));assert.equal(C.restore(JSON.parse(JSON.stringify(s))).mode,'learn');assert.equal(C.restore({...s,mode:'quick'}),null);assert.throws(()=>C.create(core,'quick'),/army list/);assert.throws(()=>C.create({...army(),units:[]},'learn'),/saved/);
 C.next(s);s.first='you';C.next(s);assert.equal(s.phase,'start');
});
