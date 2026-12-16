const test=require('node:test'),assert=require('node:assert/strict'),{createClient}=require('@supabase/supabase-js'),Lists=require('../dist/cloud-lists.js');
const owner='11111111-1111-4111-8111-111111111111',key='lyr-session-sdk-test';
const token=serial=>[Buffer.from(JSON.stringify({alg:'HS256',typ:'JWT'})).toString('base64url'),Buffer.from(JSON.stringify({sub:owner,aud:'authenticated',role:'authenticated',iat:Math.floor(Date.now()/1000),exp:Math.floor(Date.now()/1000)+3600,serial})).toString('base64url'),'local-test-signature'].join('.');
async function setup(){
 const storage=new Map(),rows=new Map(),requests=[];let refreshes=0,rejects=0;
 const user={id:owner,aud:'authenticated',role:'authenticated',email:'test@example.invalid'};
 const client=createClient('https://example.supabase.co','sb_publishable_local_test',{auth:{autoRefreshToken:false,persistSession:true,detectSessionInUrl:false,storageKey:key,storage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)}},global:{fetch:async(input,options={})=>{
  const url=new URL(input),method=options.method||'GET',authorization=new Headers(options.headers).get('Authorization');requests.push({path:url.pathname,method,authorization});
  const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json'}});
  if(url.pathname==='/auth/v1/user')return json(user);
  if(url.pathname==='/auth/v1/token'){refreshes++;return json({access_token:token(refreshes),refresh_token:'local-refresh-'+refreshes,token_type:'bearer',expires_in:3600,user});}
  if(url.pathname==='/rest/v1/deleted_army_lists')return json([]);
  if(url.pathname==='/rest/v1/saved_army_lists'){
   if(method==='GET')return json([...rows.values()]);
   if(method==='POST'){
    if(rejects-->0)return json({code:'42501',message:'permission denied for table saved_army_lists'},401);
    if(!authorization?.startsWith('Bearer ey'))return json({code:'42501',message:'permission denied for table saved_army_lists'},401);const value=JSON.parse(options.body);rows.set(value.list_id,value);return json(value,201);
   }
  }
  throw Error('Unexpected test request: '+method+' '+url.pathname);
 }}});
 const result=await client.auth.setSession({access_token:token(0),refresh_token:'local-refresh-0'});assert.equal(result.error,null);
 return {client,storage,rows,requests,rejectNext(n=1){rejects=n;},get refreshes(){return refreshes;}};
}
const draft={id:'one',army:{name:'Recovery test',faction:'Aeldari',units:[]},warnings:[],renames:{}};
test('real SDK transport never sends a list request after its stored session disappears',async()=>{const b=await setup(),service=Lists.create(b.client,owner);await service.load();b.storage.delete(key);const before=b.requests.length;service.schedule([draft]);await assert.rejects(service.flush(),e=>e.code==='LIST_SESSION_REQUIRED');assert.equal(b.requests.length,before);assert.equal(service.dirty,true);const {data,error}=await b.client.auth.setSession({access_token:token(2),refresh_token:'restored-local-refresh'});assert.equal(error,null);await service.resume(data.session);assert.equal(b.rows.size,1);assert.equal(service.dirty,false);service.dispose();await b.client.auth.stopAutoRefresh();});
test('real SDK 401/42501 response is retried with a refreshed user JWT exactly once',async()=>{const b=await setup(),service=Lists.create(b.client,owner);await service.load();b.rejectNext();service.schedule([draft]);await service.flush();const writes=b.requests.filter(r=>r.path==='/rest/v1/saved_army_lists'&&r.method==='POST');assert.equal(writes.length,2);assert.equal(b.refreshes,1);assert.notEqual(writes[0].authorization,writes[1].authorization);assert.equal(b.rows.size,1);service.dispose();await b.client.auth.stopAutoRefresh();});

test('control: the SDK falls back to the public key after a stored session disappears',async()=>{const b=await setup();b.storage.delete(key);const result=await b.client.from('saved_army_lists').insert({user_id:owner,list_id:'unguarded',army:draft.army,revision:1}).select().single();assert.equal(result.status,401);assert.equal(result.error.code,'42501');const write=b.requests.find(r=>r.path==='/rest/v1/saved_army_lists'&&r.method==='POST');assert.equal(write.authorization,'Bearer sb_publishable_local_test');assert.equal(b.rows.size,0);await b.client.auth.stopAutoRefresh();});
