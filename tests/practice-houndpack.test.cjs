const test=require('node:test'),assert=require('node:assert/strict'),Q=require('../dist/practice.js');
const faction='Chaos Knights',baseId='strategic-commander-chaos-knights';
const names=['Knight Ruinator','War Dog Karnivore','War Dog Brigand','War Dog Huntsman','War Dog Executioner','War Dog Moirax'];
const units=names.map((name,i)=>({id:'ck-'+i,name,faction,keywords:i?['WAR DOG']:['CHARACTER'],abilities:[]}));
const rule=(id,name,summary,owners)=>({id,name,faction,summary,units:owners,category:'ability',phase:[0],turn:'either',window:'round',conditions:[],sourceUrl:'https://wahapedia.ru/wh40k11ed/factions/chaos-knights/'});
const rules=[rule(baseId,'Strategic Commander','At the start of the battle round, if a model with this ability is your Warlord, gain 1CP.',['Knight Ruinator']),...names.map((name,i)=>rule('native-'+i,'Native rule '+i,'Distinct native effect '+i+' improves this unit in its own specific way.',[name]))];
const detachments=[{id:'houndpack-lance',name:'Houndpack Lance',faction,importSource:{sourceId:'houndpack-source'}},{id:'traitoris-lance',name:'Traitoris Lance',faction}];
const army=selection=>({name:'Synthetic report roster',faction,detachments:selection,units:names.map((name,i)=>({id:'entry-'+i,name,catalogUnitId:units[i].id,details:[]}))});
const bank=a=>Q.buildBank({faction,units,rules,detachments,army:a,random:()=>.4});
test('Houndpack War Dogs are never incorrect Strategic Commander choices and are not assumed to be selected',()=>{
 const before=JSON.stringify({units,rules});for(const selected of [['Houndpack Lance'],['houndpack-lance'],['Houndpack Lance, Traitoris Lance'],['houndpack-source']]){
  const b=bank(army(selected));assert.ok(!b.questions.some(q=>q.id==='ability-unit:'+baseId),JSON.stringify(selected));
  for(const q of b.questions.filter(q=>q.mode==='abilities'&&q.review.units[0].name.startsWith('War Dog'))){assert.notEqual(q.correct,baseId);assert.ok(!q.options.some(o=>o.id===baseId));}
  assert.ok(b.questions.some(q=>q.mode==='abilities'));
 }
 assert.equal(JSON.stringify({units,rules}),before);
});
test('whole-faction and opponent practice avoid the same unknown conditional recipients',()=>{
 assert.ok(!bank(null).questions.some(q=>q.id==='ability-unit:'+baseId));
 const opponent=Q.buildOpponentBank({faction,units,rules,detachments,detachment:'Houndpack Lance',random:()=>.4});assert.ok(!opponent.questions.some(q=>q.id==='ability-unit:'+baseId));
});
test('outside Houndpack, War Dogs remain valid non-owners of the base rule',()=>{
 const q=bank(army(['Traitoris Lance'])).questions.find(q=>q.id==='ability-unit:'+baseId);assert.ok(q);assert.equal(q.correct,'ck-0');assert.ok(q.options.filter(o=>o.id!==q.correct).every(o=>o.label.startsWith('War Dog')));
});
test('an eligible question can still use confirmed Knight owners and known non-War-Dog alternatives',()=>{
 const extra=['A','B','C'].map(id=>({id:'other-'+id,name:'Synthetic ally '+id,faction,abilities:[]})),a=army(['Houndpack Lance']);a.units.push(...extra.map(u=>({id:u.id,name:u.name})));const b=Q.buildBank({faction,units:[...units,...extra],rules,detachments,army:a,random:()=>.4}),q=b.questions.find(q=>q.id==='ability-unit:'+baseId);assert.ok(q);assert.equal(q.correct,'ck-0');assert.ok(q.options.every(o=>!o.label.startsWith('War Dog')));
});
