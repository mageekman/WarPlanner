const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const code=fs.readFileSync(require.resolve('../dist/report-ui.js'),'utf8'),flush=()=>new Promise(resolve=>setImmediate(resolve));
const report=(id,status='pending')=>({id,status,entity_name:'Report '+id,issue_type:'summary',faction:'Aeldari',created_at:'2026-11-14T12:00:00Z',context:{},change_text:'Replacement '+id});
function harness(reports){
 const listeners={},calls=[],saved={entry:{key:'rule:example',revision:2}},service={isAdmin:true,records:[],async listReports(status){calls.push(['list',status]);return structuredClone(reports);},async reload(){calls.push(['reload']);},async reviewReport(r,decision,proposal,mode,reply){calls.push(['review',r.id,decision,mode,reply]);r=reports.find(x=>x.id===r.id);r.status=({approve:'approved',reject:'rejected',backlog:'backlogged',submit:'pending',resolve:'approved'})[decision];return {...saved,report:structuredClone(r)};}};
 const document={hidden:false,querySelectorAll:()=>[],querySelector:()=>null,addEventListener:(name,handler)=>(listeners[name]??=[]).push(handler)};
 const window={LYR_ADMIN_WORKSPACE:true,WarPlannerRuleReports:{types:{summary:'Rules Summary'},windows:{},directReviewReason:()=>'',proposal:()=>({key:'rule:example'})},WarPlannerContent:{apply:()=>calls.push(['apply'])},WarPlannerAdminPage:{openReport:()=>true,discardReport(){}},refreshWarPlannerContent(){},addEventListener(){}};
 vm.runInNewContext(code,{window,document,setInterval:()=>1,clearInterval(){},structuredClone,Date,Map,WeakMap});
 const ui=window.WarPlannerReports;ui.setService(service);
 async function click(action,id){for(const handler of listeners.click||[])await handler({target:{closest:()=>({dataset:{reportAction:action,reportId:id}})}});}
 return {ui,service,calls,document,click,async change(name,value,id){for(const fn of listeners.change||[])await fn({target:{value,dataset:name==='status'?{ruleStatus:id}:{},matches:s=>name==='filter'&&s==='[data-report-filter]',closest:()=>null}});},input(id,value){for(const handler of listeners.input||[])handler({target:{dataset:{ruleReply:id},value,closest:()=>null}});}};
}
test('the workshop opens with active reports and offers filters for all four states',async()=>{
 const h=harness([report('pending'),report('accepted','approved'),report('rejected','rejected')]);await flush();assert.equal(h.ui.count(),1);assert.match(h.ui.queueHTML(),/Report pending/);assert.doesNotMatch(h.ui.queueHTML(),/Report accepted|Report rejected|data-report-queue-mode|report-resolution/);assert.deepEqual(h.calls.filter(c=>c[0]==='list'),[['list','all']]);
});
test('approval and rejection remove reports immediately and keep them absent after reloading',async()=>{
 const rows=[report('approve'),report('reject')],h=harness(rows);await flush();await h.click('approve','approve');assert.equal(h.ui.count(),1);assert.doesNotMatch(h.ui.queueHTML(),/Report approve</);await h.click('reject','reject');assert.equal(h.ui.count(),0);assert.match(h.ui.queueHTML(),/No reports in this view/);assert.deepEqual(rows.map(r=>r.status),['approved','rejected']);assert.equal(rows.length,2);await h.ui.reload();assert.equal(h.ui.count(),0);assert.doesNotMatch(h.ui.queueHTML(),/report-card/);
});
test('approving an edited proposal also removes the report and clears its review banner',async()=>{
 const rows=[report('edited')],h=harness(rows);await flush();await h.click('edit','edited');assert.equal(h.ui.editing.id,'edited');await h.ui.approveEdited({key:'rule:edited'});assert.equal(h.ui.count(),0);assert.equal(h.ui.editing,null);assert.equal(h.ui.reviewBanner(),'');assert.ok(h.calls.some(c=>c[0]==='review'&&c[3]==='edited'));
});
test('a failed review keeps the pending report available for retry',async()=>{
 const h=harness([report('retry')]);await flush();h.service.reviewReport=async()=>{throw Error('Save failed');};await h.click('approve','retry');assert.equal(h.ui.count(),1);assert.match(h.ui.queueHTML(),/Report retry/);assert.match(h.ui.queueHTML(),/Save failed/);
});
test('a successful approval stays removed even when refreshing the catalog fails',async()=>{
 const rows=[report('saved')],h=harness(rows);await flush();h.service.reload=async()=>{throw Error('Offline');};await h.click('approve','saved');assert.equal(rows[0].status,'approved');assert.equal(h.ui.count(),0);assert.match(h.ui.queueHTML(),/Report resolved, but the rules could not refresh/);await h.ui.reload();assert.equal(h.ui.count(),0);
});
test('stale polling cannot put a resolved report back and no new poll starts during review',async()=>{
 const rows=[report('raced')],h=harness(rows);await flush();let finishPoll,finishReview,polls=0;
 h.service.listReports=()=>{polls++;return new Promise(resolve=>finishPoll=resolve);};const poll=h.ui.reload();
 h.service.reviewReport=()=>new Promise(resolve=>finishReview=()=>{rows[0].status='approved';resolve({report:structuredClone(rows[0]),entry:{key:'rule:x'}});});const review=h.click('approve','raced');await flush();await h.ui.reload();assert.equal(polls,1);finishReview();await review;assert.equal(h.ui.count(),0);finishPoll([report('raced')]);await poll;assert.equal(h.ui.count(),0);
});

test('review replies survive opening the editor and are sent with approvals and rejections',async()=>{
 const h=harness([report('reply'),report('reject-reply')]);await flush();h.input('reply','Fixed the timing.');await h.click('edit','reply');assert.match(h.ui.reviewBanner(),/Fixed the timing/);await h.ui.approveEdited({key:'rule:example'});assert.equal(h.calls.find(c=>c[0]==='review')[4],'Fixed the timing.');h.input('reject-reply','The current wording matches the source.');await h.click('reject','reject-reply');assert.equal(h.calls.filter(c=>c[0]==='review')[1][4],'The current wording matches the source.');
});

test('statuses can be backlogged, resolved without a catalog edit, reopened, and rejected',async()=>{
 const h=harness([report('status')]);await flush();for(const [stored,action] of [['backlogged','backlog'],['approved','resolve'],['pending','submit'],['rejected','reject']]){await h.change('status',stored,'status');await h.click('status','status');assert.equal(h.calls.filter(c=>c[0]==='review').at(-1)[2],action);}
 await h.change('filter','rejected');assert.match(h.ui.queueHTML(),/Report status/);await h.change('filter','pending');assert.doesNotMatch(h.ui.queueHTML(),/Report status</);assert.equal(h.calls.filter(c=>c[0]==='reload').length,0);
});
test('large queues use one catalog snapshot per version and render 20 cards at a time',async()=>{const h=harness(Array.from({length:120},(_,i)=>report(String(i))));await flush();let reads=0;h.service.version=1;Object.defineProperty(h.service,'records',{get(){reads++;return Array.from({length:12000},(_,i)=>({key:'rule:'+i}));}});assert.equal((h.ui.queueHTML().match(/class="report-card"/g)||[]).length,20);h.ui.queueHTML();assert.equal(reads,1);await h.click('more');assert.equal((h.ui.queueHTML().match(/class="report-card"/g)||[]).length,40);assert.equal(reads,1);h.service.version++;h.ui.queueHTML();assert.equal(reads,2);await h.change('filter','all');assert.equal((h.ui.queueHTML().match(/class="report-card"/g)||[]).length,20);});
test('opening a report with a loaded workshop avoids reloading and rebuilding the catalog',async()=>{const h=harness([report('edit-fast')]);await flush();h.service.workshopReady=true;await h.click('edit','edit-fast');assert.equal(h.ui.editing.id,'edit-fast');assert.ok(!h.calls.some(c=>['reload','apply'].includes(c[0])));});
test('approval uses the entry returned by a cache-aware service instead of downloading the catalog',async()=>{const h=harness([report('save-fast')]);await flush();h.service.reviewUpdatesCatalog=true;await h.click('approve','save-fast');assert.equal(h.ui.count(),0);assert.ok(!h.calls.some(c=>c[0]==='reload'));assert.equal(h.calls.filter(c=>c[0]==='apply').length,1);});
test('unchanged queue polling preserves the existing DOM',async()=>{const h=harness([report('stable')]);await flush();let renders=0;const box={set innerHTML(value){renders++;}};h.document.querySelector=()=>box;await h.ui.reload();assert.equal(renders,0);});
