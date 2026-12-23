const test=require('node:test'),assert=require('node:assert/strict');
const C=require('../dist/cloud-lists.js');
const army=name=>({name,faction:'Aeldari',detachment:'Warhost',units:[{id:'one',name:'Farseer',details:[]}],originalExport:name});
const list=(id,name)=>({id,army:army(name),warnings:[],renames:{}});
function backend(seed=[]){
 const tombstones=new Map(),rows=new Map(seed.map(r=>[r.user_id+':'+r.list_id,structuredClone(r)]));let writes=0,fail=false,hook=null;const rejections=[];
 function client(owner){return {auth:{getSession:async()=>({data:{session:{user:{id:owner},access_token:'test-user-token',expires_at:Date.now()/1000+3600}}}),refreshSession:async()=>({data:{session:{user:{id:owner},access_token:'test-user-token',expires_at:Date.now()/1000+3600}}})},from(name){const storage=name==='deleted_army_lists'?tombstones:rows;let operation='read',values,filters=[],range=null;
 const query={select(){return query;},eq(k,v){filters.push([k,v]);return query;},order(){return query;},range(from,to){range=[from,to];return query;},insert(v){operation='insert';values=v;return query;},update(v){operation='update';values=v;return query;},delete(){operation='delete';return query;},single:()=>run(true),maybeSingle:()=>run(true),then:(resolve,reject)=>run(false).then(resolve,reject)};
 async function run(single){
  if(operation!=='read'){writes++;if(rejections.length){const next=rejections.shift();return {status:next.status,error:{code:next.code,message:'Session rejected'}};}if(fail){fail=false;return {error:{message:'Offline'}};}if(hook){const h=hook;hook=null;await h();}}
  if(operation==='insert'){
   if(values.user_id!==owner)return {error:{code:'42501'}};const key=owner+':'+values.list_id;
   if(tombstones.has(key))return {error:{code:'P0001',message:'saved_list_deleted'}};
   if(rows.has(key))return {error:{code:'23505'}};rows.set(key,structuredClone(values));return {data:structuredClone(values)};
  }
  let matches=[...storage.values()].filter(r=>r.user_id===owner&&filters.every(([k,v])=>r[k]===v));
  if(operation==='read'&&range)matches=matches.slice(range[0],range[1]+1);
  if(operation==='delete')for(const row of matches){rows.delete(owner+':'+row.list_id);tombstones.set(owner+':'+row.list_id,{user_id:owner,list_id:row.list_id});}
  if(operation==='update')for(const row of matches)Object.assign(row,structuredClone(values));
  return {data:structuredClone(single?(matches[0]||null):matches)};
 }
 return query;}};}
 return {rows,tombstones,client,get writes(){return writes;},rejectNext(status=401,code='PGRST301'){rejections.push({status,code});},failNext(){fail=true;},beforeWrite(fn){hook=fn;}};
}
const row=(id,name,revision=1)=>({user_id:'owner',list_id:id,...C.payload(list(id,name)),revision});
test('fresh devices load the same account library without creating writes',async()=>{
 const b=backend([row('a','Aspects'),row('b','Wraiths')]);
 const first=await C.create(b.client('owner'),'owner').load();const second=await C.create(b.client('owner'),'owner').load();
 assert.deepEqual(first.lists.map(l=>l.army.name),['Aspects','Wraiths']);assert.deepEqual(first.lists,second.lists);assert.equal(b.writes,0);
 assert.equal((await C.create(b.client('other'),'other').load()).lists.length,0);
});
test('device migration deduplicates identical lists and adds all unique local imports idempotently',async()=>{
 const b=backend([row('list-1','Aspects')]);const drafts=[list('list-1','Aspects'),list('local-two','Bikes')];
 const first=await C.create(b.client('owner'),'owner').load(drafts);assert.equal(first.lists.length,2);
 const second=await C.create(b.client('owner'),'owner').load(drafts);assert.equal(second.lists.length,2);assert.equal(b.writes,1);
});
test('stale clean caches use the server version while unsaved conflicts are recovered separately',async()=>{
 const b=backend([row('a','Old')]);const old=(await C.create(b.client('owner'),'owner').load()).lists[0];
 b.rows.set('owner:a',row('a','New server',2));
 const clean=await C.create(b.client('owner'),'owner').load([old]);assert.equal(clean.lists.length,1);assert.equal(clean.lists[0].army.name,'New server');
 old.army.name='Local edit';const recovered=await C.create(b.client('owner'),'owner').load([old]);
 assert.equal(recovered.lists.length,2);assert.equal(b.rows.get('owner:a').army.name,'New server');assert.ok(recovered.lists.some(l=>l.army.name==='Local edit (Recovered copy)'));
});
test('imports save to the account and navigation does not produce repeated writes',async()=>{
 const b=backend(),service=C.create(b.client('owner'),'owner');await service.load();const draft=list('a','Aspect Host');
 service.schedule([draft]);await service.flush();assert.equal(b.rows.get('owner:a').army.name,'Aspect Host');
 for(let i=0;i<10;i++)service.schedule([draft]);await service.flush();assert.equal(b.writes,1);
});
test('a change reverted during an in-flight save still finishes with the latest content',async()=>{
 const b=backend([row('a','Aspects')]),service=C.create(b.client('owner'),'owner');const original=(await service.load()).lists[0];
 let release;const waiting=new Promise(r=>release=r);b.beforeWrite(()=>waiting);
 const changed=structuredClone(original);changed.renames.one='Renamed';service.schedule([changed]);
 service.schedule([original]);release();await service.flush();assert.deepEqual(b.rows.get('owner:a').renames,{});assert.equal(b.rows.get('owner:a').revision,3);
});
test('failed writes remain pending and Retry saves the draft without duplicates',async()=>{
 const b=backend(),statuses=[],service=C.create(b.client('owner'),'owner',{status:s=>statuses.push(s)});await service.load();
 b.failNext();service.schedule([list('a','Aspects')]);await assert.rejects(service.flush());assert.equal(service.dirty,true);assert.equal(statuses.at(-1),'error');assert.equal(b.rows.size,0);
 await service.flush();assert.equal(b.rows.size,1);assert.equal(service.dirty,false);assert.equal(statuses.at(-1),'saved');
});
test('concurrent device changes preserve the server row and save a recovered copy',async()=>{
 const b=backend([row('a','Aspects')]),saved=[],service=C.create(b.client('owner'),'owner',{saved:r=>saved.push(r)});const local=(await service.load()).lists[0];
 b.rows.set('owner:a',row('a','Other device',2));local.renames.one='Local label';service.schedule([local]);await service.flush();
 assert.equal(b.rows.get('owner:a').army.name,'Other device');assert.equal(b.rows.size,2);assert.equal(saved[0].remote.army.name,'Other device');assert.equal(saved[0].list.renames.one,'Local label');
});
test('disposing a session prevents pending account callbacks after switching users',async()=>{
 const b=backend(),notifications=[],service=C.create(b.client('owner'),'owner',{saved:r=>notifications.push(r)});await service.load();
 let release;const gate=new Promise(r=>release=r);b.beforeWrite(()=>gate);service.schedule([list('a','Aspects')]);const done=service.flush();service.dispose();release();await done;assert.equal(notifications.length,0);
 assert.equal((await C.create(b.client('other'),'other').load()).lists.length,0);
});

test('account libraries page beyond the first API batch without truncating lists',async()=>{
 const b=backend(Array.from({length:250},(_,i)=>row('list-'+i,'Roster '+i)));const loaded=await C.create(b.client('owner'),'owner').load();
 assert.equal(loaded.lists.length,250);assert.equal(b.writes,0);
});

test('deleting a list removes its account row and returns an empty library on another device',async()=>{
 const b=backend([row('a','Aspects')]),deleted=[],service=C.create(b.client('owner'),'owner',{deleted:id=>deleted.push(id)});await service.load();assert.equal(await service.remove('a'),'a');assert.equal(b.rows.size,0);assert.deepEqual(deleted,['a']);assert.ok(b.tombstones.has('owner:a'));assert.equal((await C.create(b.client('owner'),'owner').load()).lists.length,0);
});
test('old clean and dirty caches cannot recreate a deleted list, but a new import ID is allowed',async()=>{
 const b=backend([row('a','Aspects')]),s=C.create(b.client('owner'),'owner'),cached=(await s.load()).lists[0];await s.remove('a');
 const dirty=structuredClone(cached);dirty.army.name='Edited offline';for(const cache of [cached,dirty,list('a','Legacy cache')])assert.equal((await C.create(b.client('owner'),'owner').load([cache])).lists.length,0);
 const imported=await C.create(b.client('owner'),'owner').load([list('new-id','Aspects')]);assert.equal(imported.lists.length,1);assert.equal(imported.lists[0].id,'new-id');
});
test('a stale tab save notices deletion and does not create a recovered copy',async()=>{
 const b=backend([row('a','Aspects')]),removed=[],old=C.create(b.client('owner'),'owner',{deleted:id=>removed.push(id)}),cached=(await old.load()).lists[0];const second=C.create(b.client('owner'),'owner');await second.load();await second.remove('a');cached.renames.one='Stale edit';old.schedule([cached]);await old.flush();assert.equal(b.rows.size,0);assert.deepEqual(removed,['a']);assert.equal(old.dirty,false);
});
test('failed deletes keep the saved list available and can be retried',async()=>{
 const b=backend([row('a','Aspects')]),service=C.create(b.client('owner'),'owner');await service.load();b.failNext();await assert.rejects(()=>service.remove('a'));assert.ok(b.rows.has('owner:a'));assert.equal(b.tombstones.size,0);await service.remove('a');assert.equal(b.rows.size,0);
});
test('account deletion is owner scoped and cannot delete another account’s list',async()=>{
 const b=backend([row('a','Aspects')]),other=C.create(b.client('other'),'other');await other.load();await assert.rejects(()=>other.remove('a'),/confirm deletion/);assert.ok(b.rows.has('owner:a'));assert.equal(b.tombstones.size,0);
});
test('pending saves finish before deletion and navigation cannot reinsert the removed entry',async()=>{
 const b=backend([row('a','Aspects')]),service=C.create(b.client('owner'),'owner'),draft=(await service.load()).lists[0];draft.renames.one='New label';service.schedule([draft]);await service.remove('a');service.schedule([draft]);await service.flush();assert.equal(b.rows.size,0);assert.equal(service.dirty,false);
});

const session=(owner='owner',token='current-token',expires=Date.now()/1000+3600)=>({user:{id:owner},access_token:token,refresh_token:'test-refresh-token',expires_at:expires});
function sessionClient(b){let current=session(),refreshResult,refreshCalls=0,getCalls=0;const c=b.client('owner');c.auth={getSession:async()=>{getCalls++;return {data:{session:current}};},refreshSession:async()=>{refreshCalls++;if(refreshResult)return refreshResult();current=session('owner','refreshed-'+refreshCalls);return {data:{session:current}};}};return {client:c,setSession(value){current=value;},onRefresh(fn){refreshResult=fn;},get refreshCalls(){return refreshCalls;},get checks(){return getCalls;},get session(){return current;}};}
test('expired sessions refresh before a write instead of attempting an anonymous insert',async()=>{const b=backend(),auth=sessionClient(b),service=C.create(auth.client,'owner');await service.load();auth.setSession(session('owner','expired',Date.now()/1000-1));service.schedule([list('a','Aspects')]);await service.flush();assert.equal(auth.refreshCalls,1);assert.equal(b.writes,1);assert.equal(b.rows.size,1);assert.equal(service.dirty,false);});
test('missing sessions that cannot refresh block list requests and preserve the pending draft',async()=>{const b=backend(),auth=sessionClient(b),statuses=[],service=C.create(auth.client,'owner',{status:(state,detail)=>statuses.push({state,detail})});await service.load();auth.setSession(null);auth.onRefresh(async()=>({data:{session:null},error:{message:'Missing session'}}));service.schedule([list('a','Aspects')]);await assert.rejects(service.flush(),e=>e.code==='LIST_SESSION_REQUIRED');assert.equal(b.writes,0);assert.equal(service.dirty,true);assert.equal(service.failed,true);assert.equal(statuses.at(-1).state,'error');assert.match(statuses.at(-1).detail,/session.*restored/);auth.setSession(session('owner','restored'));await service.resume(auth.session);assert.equal(b.rows.size,1);assert.equal(service.dirty,false);});
test('an authentication rejection refreshes once and retries once without duplicating the list',async()=>{const b=backend(),auth=sessionClient(b),service=C.create(auth.client,'owner');await service.load();b.rejectNext(401,'42501');service.schedule([list('a','Aspects')]);await service.flush();assert.equal(auth.refreshCalls,1);assert.equal(b.writes,2);assert.equal(b.rows.size,1);assert.equal(b.rows.get('owner:a').revision,1);});
test('a persistently rejected token cannot trigger an automatic refresh-save loop',async()=>{const b=backend(),auth=sessionClient(b),service=C.create(auth.client,'owner');await service.load();b.rejectNext();b.rejectNext();service.schedule([list('a','Aspects')]);await assert.rejects(service.flush(),e=>e.code==='LIST_SESSION_REQUIRED');assert.equal(b.writes,2);assert.equal(auth.refreshCalls,1);for(let i=0;i<5;i++)await service.resume(auth.session);assert.equal(b.writes,2);assert.equal(auth.refreshCalls,1);assert.ok(service.dirty);auth.setSession(session('owner','later-restored'));await service.resume(auth.session);assert.equal(b.rows.size,1);assert.equal(service.dirty,false);});
test('permission errors and network errors are not blindly retried as authentication failures',async()=>{for(const denied of [true,false]){const b=backend(),auth=sessionClient(b),service=C.create(auth.client,'owner');await service.load();if(denied)b.rejectNext(403,'42501');else b.failNext();service.schedule([list('a','Aspects')]);await assert.rejects(service.flush());assert.equal(b.writes,1);assert.equal(auth.refreshCalls,0);assert.equal(service.dirty,true);}});
test('a switched account cannot flush or resume another account’s pending lists',async()=>{const b=backend(),auth=sessionClient(b),service=C.create(auth.client,'owner');await service.load();auth.setSession(session('other','other-token'));service.schedule([list('a','Private roster')]);await assert.rejects(service.flush(),/Account changed/);assert.equal(b.writes,0);assert.equal(auth.refreshCalls,0);await service.resume(auth.session);assert.equal(b.writes,0);assert.equal(service.dirty,true);});
test('an account switch or disposal during a refresh never sends the delayed write',async()=>{for(const dispose of [false,true]){const b=backend(),auth=sessionClient(b),service=C.create(auth.client,'owner');await service.load();let finish;auth.setSession(session('owner','expired',1));auth.onRefresh(()=>new Promise(resolve=>finish=resolve));service.schedule([list('a','Private roster')]);const done=service.flush();await new Promise(r=>setImmediate(r));if(dispose)service.dispose();finish({data:{session:session('other','other-token')}});if(dispose)await done;else await assert.rejects(done,/Account changed/);assert.equal(b.writes,0);}});
test('edits made during session recovery finish with the newest draft and no duplicates',async()=>{const b=backend(),auth=sessionClient(b),service=C.create(auth.client,'owner');await service.load();let finish;auth.setSession(session('owner','expired',1));auth.onRefresh(()=>new Promise(resolve=>finish=resolve));service.schedule([list('a','Older draft')]);await new Promise(r=>setImmediate(r));service.schedule([list('a','Latest draft')]);const fresh=session('owner','fresh');auth.setSession(fresh);finish({data:{session:fresh}});await service.flush();assert.equal(b.rows.size,1);assert.equal(b.rows.get('owner:a').army.name,'Latest draft');assert.equal(auth.refreshCalls,1);});
test('loading recovery drafts and deleting lists also require the owning account session',async()=>{const b=backend([row('a','Aspects')]),auth=sessionClient(b),service=C.create(auth.client,'owner');auth.setSession(null);auth.onRefresh(async()=>({data:{session:null}}));await assert.rejects(service.load([list('local','Local draft')]),e=>e.code==='LIST_SESSION_REQUIRED');assert.equal(b.writes,0);auth.setSession(session());await service.load();auth.setSession(null);await assert.rejects(service.remove('a'),e=>e.code==='LIST_SESSION_REQUIRED');assert.ok(b.rows.has('owner:a'));assert.equal(b.tombstones.size,0);});

test('AoS storage scope never queries or writes 40K tables',async()=>{const b=backend(),c=b.client('owner'),names=[],from=c.from;c.from=name=>{names.push(name);return from(name==='aos_deleted_army_lists'?'deleted_army_lists':name==='aos_army_lists'?'saved_army_lists':name);};const service=C.create(c,'owner',{storageScope:'aos'});await service.load();service.schedule([list('aos-one','AoS scope')]);await service.flush();assert.ok(names.includes('aos_army_lists'));assert.ok(names.includes('aos_deleted_army_lists'));assert.ok(!names.includes('saved_army_lists'));assert.ok(!names.includes('deleted_army_lists'));assert.throws(()=>C.create(c,'owner',{storageScope:'unexpected'}),/Unknown list storage/);});
