const test=require('node:test'),assert=require('node:assert/strict'),C=require('../dist/content.js'),L=require('../dist/lessons.js'),A=require('../dist/activations.js');
const rows=require('./fixtures/gsc-allies-catalog.json');
const state=(phase=1,turn='you')=>({army:{faction:'Genestealer Cults',detachment:'Host of Ascension',units:[{id:'n1',name:'Neophyte Hybrids',details:[]},{id:'n2',name:'Neophyte Hybrids',details:[]}]},phase,turn,round:1});
const cards=d=>[...d.shared,...d.unitCards.flatMap(c=>c.items)].filter(r=>r.sourceCatalogKey==='rule:cult-ambush-genestealer-cults');
test.afterEach(()=>C.reset());
test('Cult Ambush has one any-time reference and action-specific Movement reminders',()=>{
 C.apply(rows);const original=JSON.stringify(L.abilities.find(r=>r.id==='cult-ambush-genestealer-cults'));const session=A.createSession();
 for(let phase=0;phase<5;phase++)for(const turn of ['you','opponent']){const s=state(phase,turn);assert.equal(cards(session.anyTime(s)).length,1);const regular=A.steps(s).flatMap(step=>cards(session.stepDeck(s,step)));assert.ok(!regular.some(r=>r.name.includes('replace a destroyed unit')));if(phase!==1)assert.equal(regular.length,0);}
 const you=state(),opponent=state(1,'opponent');
 const own=A.steps(you).flatMap(step=>cards(session.stepDeck(you,step)));assert.equal(own.length,1);assert.equal(own[0].name,'Bring in Cult Ambush reserves');
 const other=A.steps(opponent).flatMap(step=>cards(session.stepDeck(opponent,step)));assert.deepEqual(other.map(r=>r.name),['Check your Cult Ambush markers','Return units through surviving Cult Ambush markers']);
 assert.equal(JSON.stringify(L.abilities.find(r=>r.id==='cult-ambush-genestealer-cults')),original);
 assert.equal(cards(session.anyTime({...you,guideRuleTypes:{army:false}})).length,0);
});
