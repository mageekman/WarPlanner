const test=require('node:test'),assert=require('node:assert/strict'),C=require('../dist/content.js'),L=require('../dist/lessons.js'),A=require('../dist/activations.js');
const rows=require('./fixtures/army-guide-reminders.json');
test.afterEach(()=>C.reset());
test('reviewed army rules have one reference and idempotent action reminders with canonical edit links',()=>{
 const before=JSON.stringify(rows),out=L.guideReminders(rows.map(r=>r.data));
 assert.equal(JSON.stringify(rows),before);assert.deepEqual(L.guideReminders(out),out);
 for(const row of rows){const group=out.filter(r=>r.sourceCatalogKey===row.key),ref=group.filter(r=>r.guide.anyTime);assert.equal(ref.length,1,row.name);assert.equal(ref[0].summary,row.data.summary);assert.deepEqual(ref[0].conditions,row.data.conditions);
  for(const r of group.filter(r=>!r.guide.anyTime)){assert.ok(r.summary.length<700);assert.equal(r.category,row.data.category);assert.deepEqual(r.units,row.data.units);assert.equal(r.sourceRuleId,row.data.sourceRuleId);assert.ok(!/prebattle|react/.test(r.window));}
 }
});
test('every timing drawer shows only the relevant actions and keeps full references out of normal steps',()=>{
 const fixtures=[];for(const row of rows){const r=structuredClone(row),name='Audit bearer '+r.data.id;r.data.units=[name];fixtures.push(r,{key:'unit:'+r.data.id,kind:'unit',faction:r.faction,name,enabled:true,data:{id:r.data.id,name,faction:r.faction,keywords:[],modelCounts:[1],bodyguardIds:[],abilities:[{id:r.data.id}]}});}
 C.apply(fixtures);
 for(const row of rows){const army={faction:row.faction,units:[{id:'audit',name:'Audit bearer '+row.data.id,details:[]}]},session=A.createSession();
  for(let phase=0;phase<5;phase++)for(const turn of ['you','opponent']){const s={army,phase,turn,round:2,firstPlayer:'you'},extract=d=>[...d.shared,...d.unitCards.flatMap(c=>c.items)].filter(r=>r.sourceCatalogKey===row.key);
   const refs=extract(session.anyTime(s));assert.ok(refs.length<=1,row.name);assert.ok(refs.every(r=>r.guide.anyTime));
   const displayed=[];for(const step of A.steps(s)){const cards=extract(session.stepDeck(s,step));assert.ok(cards.every(r=>!r.guide.anyTime),row.name+' '+step.id);for(const card of cards)assert.ok(L.ruleMatchesContext(card,s));displayed.push(...cards);}
   const expected=L.guideReminders([{...row.data,units:['Audit bearer '+row.data.id]}]).filter(r=>!r.guide.anyTime&&L.ruleMatchesContext(r,s)&&A.steps(s).some(step=>L.timingMatches(r,s,step)||step.activationMode&&['act','select','before','after','arrivals'].includes(r.window))).map(r=>r.id);
   assert.deepEqual([...new Set(displayed.map(r=>r.id))].sort(),expected.sort(),row.name+' '+phase+' '+turn);assert.equal(displayed.length,new Set(displayed.map(r=>r.id)).size,'Repeated action: '+row.name);
  }
 }
});
test('private and allied rules are not rewritten, and unaffected army rules retain their timings',()=>{
 for(const r of rows){for(const flag of ['personalRule','allied']){const a={...r.data,[flag]:true};assert.deepEqual(L.guideReminders([a]),[a]);}}
 const r={id:'reanimation-protocols-necrons',name:'Reanimation Protocols',category:'army',phase:[0],turn:'you',window:'act'};assert.deepEqual(L.guideReminders([r]),[r]);
});
