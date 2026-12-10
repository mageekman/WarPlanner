const test=require('node:test'),assert=require('node:assert/strict');
const {update,source}=require('../scripts/update-sororitas-december.cjs'),before=require('./fixtures/sororitas-december-before.json');
const C=require('../dist/content.js'),L=require('../dist/lessons.js'),A=require('../dist/activations.js'),Q=require('../dist/practice.js');
const result=update(before),find=name=>result.after.find(r=>r.name===name&&r.enabled),suffix='-adepta-sororitas';
const army=names=>({faction:'Adepta Sororitas',detachment:'Hallowed Martyrs',units:names.map((name,i)=>({id:'u'+i,name,details:[],models:1}))});
function visible(names,phase,turn,firstPlayer='you'){
 const s={army:army(names),phase,turn,firstPlayer,round:2};const deck=A.createSession().anyTime(s);return [...A.steps(s).flatMap(step=>L.forStep(s,step)),...deck.shared,...deck.unitCards.flatMap(c=>c.items)];
}
test.afterEach(()=>C.reset());
test('update validates, preserves its input and leaves all unrelated entries unchanged',()=>{
 const clone=structuredClone(before);const second=update(before);assert.deepEqual(before,clone);assert.deepEqual(result,second);assert.equal(result.changes.length,15);
 assert.equal(result.changes.filter(r=>r.revision===0).length,3);assert.equal(result.changes.filter(r=>!r.enabled).length,2);
 result.changes.forEach(C.validate);
 const changed=new Set(result.changes.map(r=>r.key));for(const r of before)if(!changed.has(r.key))assert.deepEqual(result.after.find(x=>x.key===r.key),r);
 for(const r of result.changes.filter(r=>r.revision>0))assert.deepEqual(r.data.importSource,before.find(x=>x.key===r.key).data.importSource,'Historical imported snapshot remains intact: '+r.key);
 assert.throws(()=>update(result.after),/already exists/);
});
test('Strategic Commander belongs to exactly five datasheets and appears once at round start',()=>{
 C.apply(result.after);const r=find('Strategic Commander');assert.deepEqual(r.data.units,source.recipients);assert.match(r.data.summary,/WARLORD.*1CP/);
 for(const u of result.after.filter(r=>r.kind==='unit'))assert.equal(u.data.abilities.some(a=>a.id===r.data.id),source.recipients.includes(u.name),u.name);
 assert.equal(visible(['Canoness'],0,'you').filter(x=>x.id===r.data.id).length,1);
 assert.ok(!visible(['Canoness'],0,'opponent').some(x=>x.id===r.data.id));
 assert.ok(visible(['Canoness'],0,'opponent','opponent').some(x=>x.id===r.data.id));
 for(let phase=1;phase<5;phase++)assert.ok(!visible(['Canoness'],phase,'you').some(x=>x.id===r.data.id));
 assert.ok(!visible(['Palatine'],0,'you').some(x=>x.id===r.data.id));
});
test('Tactical Leader replaces both old rules, limits discount to core Stratagems, and shares the allowance',()=>{
 C.apply(result.after);const t=find('Tactical Leader');assert.match(t.data.summary,/Once per battle round, per army.*core Stratagem.*by 1/);
 assert.deepEqual(t.data.units,['Canoness','Canoness with Jump Pack','Junith Eruita']);
 for(const old of ['sacred-command','fiery-conviction']){
  assert.equal(result.after.find(r=>r.key==='rule:'+old+suffix).enabled,false);
  assert.ok(!L.abilities.some(r=>r.id===old+suffix));
  assert.ok(!result.after.some(r=>r.kind==='unit'&&r.data.abilities.some(a=>a.id===old+suffix)));
 }
 for(const name of t.data.units)assert.ok(visible([name],2,'you').some(r=>r.id===t.data.id),name);
 assert.ok(!visible(['Palatine'],2,'you').some(r=>r.id===t.data.id));
 assert.ok(!visible(['Junith Eruita'],0,'you').some(r=>/Leadership test|discard 1 Miracle die to gain/.test(r.summary)));
});
test('Divine Intervention FAQ preserves the target, return timing, cost and existing restrictions',()=>{
 const r=find('Divine Intervention').data,old=before.find(x=>x.name==='Divine Intervention').data;
 assert.match(r.conditions.join(' '),/generated when this Character was destroyed/);assert.equal(r.summary,old.summary);
 for(const key of ['targetText','phase','turn','window','timings'])assert.deepEqual(r[key],old[key]);
 assert.ok(r.conditions.includes('Cost: 1CP.'));assert.ok(r.conditions.some(c=>c.includes('Saint Celestine')));
});
test('October clarifications preserve Jump Pack aura, attack sequence, and the one-die-per-roll restriction',()=>{
 const blind=find('Blinding Radiance').data;assert.match(blind.summary,/If the selected unit has Jump Pack/);assert.doesNotMatch(blind.summary,/instead/);assert.match(blind.targetText,/INFANTRY.*or.*JUMP PACK/);
 assert.match(find('Acts of Faith').data.conditions.join(' '),/attacking unit.*Hit\/Wound\/Damage.*target unit.*Saves/);
 assert.match(find('Relics of the Matriarchs').data.conditions.join(' '),/does not allow two Miracle dice/);
 assert.equal(blind.sourceUpdate.publishedAt,'2026-10-23');assert.equal(find('Strategic Commander').data.sourceUpdate.publishedAt,'2026-12-09');
});
test('Immolator split reference stays out of turn-sequence Guide and timing quizzes',()=>{
 C.apply(result.after);const r=find('Immolator · split passengers');assert.equal(r.data.referenceOnly,true);assert.equal(r.data.window,'prebattle');assert.deepEqual(r.data.phase,[]);
 assert.match(r.data.summary,/as equal in size as possible/);assert.match(r.data.summary,/Cherub \(only one/);assert.match(r.data.summary,/must start embarked/);
 for(let p=0;p<5;p++)for(const t of ['you','opponent'])assert.ok(!visible(['Immolator'],p,t).some(x=>x.id===r.data.id));
});
test('practice uses current effects and does not invent phase questions for round or stratagem-event abilities',()=>{
 C.apply(result.after);const bank=Q.buildBank({faction:'Adepta Sororitas',rules:L.abilities,units:L.catalog.units.filter(u=>u.faction==='Adepta Sororitas'),random:()=>0.3});
 assert.ok(bank.questions.length>0);
 for(const q of bank.questions){
  assert.ok(!JSON.stringify(q).includes('fiery-conviction-adepta-sororitas'));assert.ok(!JSON.stringify(q).includes('sacred-command-adepta-sororitas'));
  if(q.mode==='timing')assert.ok(!['strategic-commander','tactical-leader','immolator-battle-formations'].some(id=>q.id.includes(id)));
 }
 assert.ok(bank.questions.some(q=>JSON.stringify(q).includes('tactical-leader'+suffix)));
});
