const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const C=require('../dist/aos-guide-core.js'),P=require('../dist/aos-import.js');
const seraphon=()=>P.parse(fs.readFileSync('tests/fixtures/aos/gw-starboi.txt','utf8')).army;
const stormcast=()=>({gameSystem:'aos',name:'Stormhost',faction:'Stormcast Eternals',battleFormation:'Thunderhead Host',units:[{id:'a',name:'Liberators'},{id:'b',name:'Knight-Arcanum'},{id:'c',name:'Unknown unit',enhancement:'Unmapped trait'}]});
test('walks deployment and both seven-phase turns, then asks priority again rather than forcing alternating turns',()=>{
 const s=C.create(seraphon());assert.equal(s.phase,'deployment');C.next(s);assert.equal(s.phase,'round');assert.throws(()=>C.next(s),/first turn/);s.first='opponent';C.next(s);
 for(const turn of ['opponent','you']){for(const phase of ['start','hero','movement','shooting','charge','combat','end']){assert.equal(s.turn,turn);assert.equal(s.phase,phase);C.next(s);}}
 assert.equal(s.round,2);assert.equal(s.phase,'round');assert.equal(s.first,null);s.first='you';C.next(s);assert.equal(s.turn,'you');assert.equal(s.phase,'start');
 C.back(s);assert.equal(s.phase,'round');assert.equal(s.first,'you');
});
test('army and formation rules follow the actual faction, selection, turn and trigger window',()=>{
 const army=seraphon(),s=C.create(army);s.phase='hero';s.turn='opponent';const hero=C.cards(army,s);
 assert.ok(hero.some(r=>r.id==='coils'));assert.ok(hero.some(r=>r.id==='eye'));assert.ok(hero.some(r=>r.id==='intervene'));assert.ok(!hero.some(r=>r.id==='magic'||r.id==='will-slann'||r.id==='finest'));
 s.phase='start';assert.ok(C.cards(army,s).some(r=>r.id==='heed-stars'));
 s.phase='movement';assert.ok(C.cards(army,s).some(r=>r.id==='redeploy'));assert.ok(C.cards(army,s).some(r=>r.id==='rays'));assert.ok(!C.cards(army,s).some(r=>r.id==='move'));
 s.phase='end';assert.ok(!C.cards(army,s).some(r=>r.id==='agile'));s.turn='you';assert.ok(C.cards(army,s).some(r=>r.id==='agile'));
 army.battleFormation='Unknown formation';assert.ok(!C.allCards(army).some(r=>r.formation));assert.ok(C.coverage(army).formation);
});
test('unit reminders belong only to actual matching-faction units; duplicate units keep independent review identities',()=>{
 const army=stormcast();army.units.push({id:'d',name:'Liberators'},{id:'e',name:'Slann Starmaster'});
 const refs=C.references(army);assert.equal(refs.filter(r=>r.id==='stalwart').length,2);assert.notEqual(refs.find(r=>r.key==='stalwart:a'),refs.find(r=>r.key==='stalwart:d'));
 assert.ok(!C.allCards(army).some(r=>r.id==='will-slann'));assert.ok(C.coverage(army).units.some(u=>u.name==='Slann Starmaster'));
 assert.ok(C.coverage(army).selections.some(u=>u.enhancement==='Unmapped trait'));
});
test('limited uses persist across navigation and separate battle limits from round limits',()=>{
 const s=C.create(seraphon());const opening=C.allCards(s.army).find(r=>r.id==='will-old-ones'),coils=C.allCards(s.army).find(r=>r.id==='coils');
 C.toggleUse(opening,s);C.toggleUse(coils,s);assert.ok(s.used[C.usageKey(opening,s)]);assert.ok(s.used[C.usageKey(coils,s)]);C.next(s);C.back(s);assert.ok(s.used[C.usageKey(opening,s)]);s.round=2;assert.ok(s.used[C.usageKey(opening,s)]);assert.ok(!s.used[C.usageKey(coils,s)]);C.toggleUse(opening,s);assert.ok(!s.used[C.usageKey(opening,s)]);
});
test('sessions snapshot the roster without changing it, and restore only this guide format',()=>{
 const army=seraphon(),before=JSON.stringify(army),s=C.create(army);assert.equal(JSON.stringify(army),before);army.units[0].name='Changed';assert.notEqual(s.army.units[0].name,'Changed');assert.equal(s.army.originalExport,undefined);
 assert.deepEqual(C.restore(JSON.parse(JSON.stringify(s))),s);assert.equal(C.restore({...s,version:'other'}),null);assert.equal(C.restore({...s,phase:'Fight phase'}),null);assert.equal(C.restore({...s,history:[{phase:'bad'}]}),null);assert.throws(()=>C.create({gameSystem:'wh40k',faction:'Seraphon',units:[]}),/saved/);assert.throws(()=>C.create({...army,faction:'__proto__'}),/saved/);
});
test('every guide prompt has an individual reference and explicit timing metadata; passive rules are not repeated across phases',()=>{
 for(const army of [seraphon(),stormcast()]){for(const r of C.allCards(army)){assert.match(r.source,/^https:\/\/wahapedia\.ru\/aos4\//);assert.ok(r.owner&&r.window&&r.trigger&&r.frequency&&r.duration);if(r.phase==='reference')for(const phase of C.phases)assert.ok(!C.cards(army,{phase:phase.id,turn:'you'}).some(c=>c.key===r.key));}}
});


test('the supplied Seraphon roster has unit prompts for each entry and reactive support is available in both turns',()=>{
 const army=seraphon(),s=C.create(army);assert.equal(C.coverage(army).units.length,0);
 s.phase='hero';s.turn='opponent';assert.ok(C.cards(army,s).some(r=>r.id==='cupped-hands'));assert.ok(C.cards(army,s).some(r=>r.id==='revivify'));assert.ok(!C.cards(army,s).some(r=>r.id==='realmshaping'));
 s.phase='combat';assert.ok(C.cards(army,s).some(r=>r.id==='skirmishers'));assert.ok(C.cards(army,s).some(r=>r.id==='inspire'));assert.ok(C.cards(army,s).some(r=>r.id==='edifice'));
 s.phase='end';s.slot=0;assert.ok(!C.cards(army,s).some(r=>r.id==='round-end'));s.slot=1;assert.ok(C.cards(army,s).some(r=>r.id==='round-end'));
});


test('core guide cards focus on concrete game tasks while teaching stays in Learn to Play',()=>{
 const tasks=C.rules.filter(r=>r.type==='Core rule').map(r=>r.id);
 assert.deepEqual(tasks,['deploy','priority','cp','start-turn','battle-tactics','unbind','end-turn','round-end']);
 const a=seraphon();assert.ok(C.cards(a,{phase:'round',turn:'you',slot:0}).some(r=>r.title==='Gain command points'));
 assert.ok(C.cards(a,{phase:'start',turn:'you',slot:0}).some(r=>r.id==='battle-tactics'));assert.ok(!C.cards(a,{phase:'start',turn:'opponent',slot:1}).some(r=>r.id==='battle-tactics'));
 assert.ok(C.cards(a,{phase:'movement',turn:'opponent',slot:1}).some(r=>r.title==='Redeploy'));
 const L=require('../dist/aos-learning.js');assert.match(L.lesson({phase:'movement',turn:'you'}).actions.join(' '),/normal move, run or retreat/);assert.match(L.lesson({phase:'combat',turn:'you'}).actions.join(' '),/alternate/);
});
