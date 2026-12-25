const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {create}=require('../dist/admin-service.js');
test('Admin service checks authoritative membership before any metrics or writes',async()=>{
 const calls=[];let admin=false;const client={from:()=>({select(){return this},eq(){return this},async maybeSingle(){return {data:admin?{user_id:'admin'}:null}}}),async rpc(name,args){calls.push([name,args]);return {data:{rows:[],more:false}}}};
 const service=create(client,'admin');await assert.rejects(service.summary(),/Administrator/);assert.equal(await service.authorize(),false);assert.equal(calls.length,0);admin=true;assert.equal(await service.authorize(),true);await service.inbox({game:'aos',status:'submitted',offset:25});assert.deepEqual(calls[0],['admin_dashboard_inbox',{p_game:'aos',p_status:'submitted',p_kind:'all',p_offset:25}]);await assert.rejects(service.inbox({game:'x'}),/Invalid/);await service.review({kind:'rule',id:'1',raw_status:'pending'},'resolved','Adjusted!');assert.equal(calls[1][1].p_expected_status,'pending');assert.equal(calls[1][1].p_reply,'Adjusted!');service.dispose();await assert.rejects(service.summary(),/Administrator/);
});
test('Normal app has no dashboard bundle or eager admin inbox polling',()=>{
 const loader=fs.readFileSync('dist/app-loader.js','utf8');for(const file of ['admin-service.js','admin-workspace.js','admin-workspace.css'])assert.ok(!loader.includes(file));
 for(const file of ['dist/report-ui.js','dist/feedback.js'])assert.match(fs.readFileSync(file,'utf8'),/root\.LYR_ADMIN_WORKSPACE&&next\?\.isAdmin/);
 const entry=fs.readFileSync('dist/admin.html','utf8');assert.ok(!entry.includes('app-loader.js'));assert.ok(!entry.includes('auth.js'));assert.ok(!entry.includes('admin.js'));
});
test('AoS corrections are lazy, session-scoped and do not alter rule identity',async()=>{
 let requests=0,refreshed=0;const context={structuredClone,console,Map,Set,module:{exports:{}},document:{addEventListener(){}},refreshWarPlannerContent(){refreshed++}};vm.createContext(context);vm.runInContext(fs.readFileSync('dist/aos-rule-overrides.js','utf8'),context);const api=context.module.exports;
 const rule={id:'ability',unitName:'Slann Starmaster',title:'Old',phase:'hero'};const core={id:'rally',title:'Rally'};const key=api.key(rule,'Seraphon');const rows=[{key,patch:{title:'Changed',summary:'Original study summary',id:'malicious'}},{key:api.key(core,'Core rules'),patch:{summary:'Updated core study summary'}}];
 const client={from(){requests++;const q={select(){return q},order(){return q},range(){return Promise.resolve({data:rows})}};return q;}};
 api.setAccount({client,userId:'member',canAccessAos:true});assert.equal(requests,0);await api.load();assert.equal(requests,1);assert.equal(api.apply(rule,'Seraphon').title,'Changed');assert.equal(api.apply(rule,'Seraphon').id,'ability');assert.equal(api.apply(rule,'Stormcast Eternals').title,'Old');assert.equal(api.apply(core,'Seraphon').summary,'Updated core study summary');assert.equal(refreshed,1);api.reset();assert.equal(api.apply(rule,'Seraphon').title,'Old');await api.load();assert.equal(requests,1);
});
test('Workshop indexes core, faction and unit rules with unique stable keys',()=>{
 const guide=require('../dist/aos-guide-core.js');const rows=guide.workshopRows();assert.ok(rows.length>1000);assert.equal(new Set(rows.map(r=>r.workshopKey)).size,rows.length);for(const faction of ['Seraphon','Stormcast Eternals']){assert.ok(rows.some(r=>r.faction===faction&&r.unitName));assert.ok(rows.some(r=>r.faction===faction&&!r.unitName));}assert.ok(rows.some(r=>r.faction==='Core rules'));
});
test('Saved AoS corrections reach guide cards and quiz explanations with the same rule keys',async()=>{
 const overlays=require('../dist/aos-rule-overrides.js'),guide=require('../dist/aos-guide-core.js'),quiz=require('../dist/aos-practice.js'),index=require('../dist/aos-unit-index.js');
 global.WarPlannerAosRuleOverrides=overlays;global.WarPlannerAosPractice=quiz;
 try{
 const army={gameSystem:'aos',faction:'Seraphon',units:index.units.filter(u=>u.faction==='Seraphon'&&!u.requiredGroup)};
 const original=guide.allCards(army).find(r=>r.unitName==='Slann Starmaster'&&r.phase==='hero'&&r.type==='Unit ability');assert.ok(original);
 const key=overlays.key(original,'Seraphon');const patch={title:'Revised study ability',abilityName:'Revised study ability',summary:'This unit helps a nearby friendly unit recover lost health after a successful roll.',phase:'hero',owner:'you',quizEffect:'An eligible friendly unit recovers lost health.'};
 const client={from(){return {select(){return this},order(){return this},async range(){return {data:[{key,patch,revision:1}]}}}}};
 overlays.setAccount({client,userId:'beta',canAccessAos:true});await overlays.load();const revised=guide.allCards(army).find(r=>r.key===original.key);assert.equal(revised.title,patch.title);assert.equal(revised.summary,patch.summary);assert.equal(revised.phase,'hero');
 const bank=quiz.buildBank({faction:'Seraphon',army,rng:()=>0.42});const changed=bank.questions.filter(q=>q.ruleId===original.id);assert.ok(changed.length);assert.ok(changed.every(q=>q.explanation.summary===patch.summary));assert.ok(changed.every(q=>!q.clue.includes(patch.title)));assert.equal(quiz.redact(patch.title),'[ability]');
 }finally{overlays.reset();delete global.WarPlannerAosRuleOverrides;delete global.WarPlannerAosPractice;quiz.refreshCatalog();}
});
