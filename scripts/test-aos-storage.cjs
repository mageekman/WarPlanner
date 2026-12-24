/* Optional local PostgreSQL policy check. Pass a path to an installed pinned PGlite package.
   No network connections or production credentials are used. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {PGlite}=require(process.argv[2]||'@electric-sql/pglite');
(async()=>{const db=new PGlite(),u='00000000-0000-4000-8000-000000000001',v='00000000-0000-4000-8000-000000000002',ordinary='00000000-0000-4000-8000-000000000003';
try{await db.exec(`create role authenticated;create role anon;create schema auth;create table auth.users(id uuid primary key);create function auth.uid() returns uuid language sql stable as $$select (nullif(current_setting('request.jwt.claims',true),'')::jsonb->>'sub')::uuid$$;grant usage on schema auth,public to authenticated,anon;grant execute on function auth.uid() to authenticated,anon;create table public.site_admins(user_id uuid primary key references auth.users(id) on delete cascade);alter table public.site_admins enable row level security;grant select on public.site_admins to authenticated;create policy own_admin on public.site_admins for select to authenticated using(user_id=(select auth.uid()));insert into auth.users values('${u}'),('${v}'),('${ordinary}');insert into public.site_admins values('${u}'),('${v}');create table public.saved_army_lists(id integer);insert into public.saved_army_lists values(1);`);
await db.exec(fs.readFileSync(path.resolve(__dirname,'../supabase/aos-army-lists.sql'),'utf8'));
const army={gameSystem:'aos',name:'Synthetic roster',faction:'Seraphon',units:[{id:'unit-1',name:'Synthetic unit',modelCount:1,points:100}],limit:2000};
async function as(user,sql,params=[]){await db.exec('begin;set local role authenticated;');try{await db.query("select set_config('request.jwt.claims',$1,true)",[JSON.stringify({sub:user,role:'authenticated'})]);const value=await db.query(sql,params);await db.exec('commit');return value;}catch(e){await db.exec('rollback');throw e;}}
await as(u,'insert into public.aos_army_lists(user_id,list_id,army) values($1,$2,$3)',[u,'aos-test',army]);
assert.equal((await as(u,'select * from public.aos_army_lists')).rows.length,1);
await db.exec(fs.readFileSync(path.resolve(__dirname,'../supabase/migrations/20261224044030_aos_three_more_factions.sql'),'utf8'));
await db.exec(fs.readFileSync(path.resolve(__dirname,'../supabase/migrations/'+fs.readdirSync(path.resolve(__dirname,'../supabase/migrations')).find(n=>n.endsWith('_aos_order_factions.sql'))),'utf8'));
await db.exec(fs.readFileSync(path.resolve(__dirname,'../supabase/migrations/'+fs.readdirSync(path.resolve(__dirname,'../supabase/migrations')).find(n=>n.endsWith('_aos_skaven_nighthaunt_orruks.sql'))),'utf8'));
await db.exec(fs.readFileSync(path.resolve(__dirname,'../supabase/migrations/'+fs.readdirSync(path.resolve(__dirname,'../supabase/migrations')).find(n=>n.endsWith('_aos_bonereapers_courts_khorne.sql'))),'utf8'));
await db.exec(fs.readFileSync(path.resolve(__dirname,'../supabase/migrations/'+fs.readdirSync(path.resolve(__dirname,'../supabase/migrations')).find(n=>n.endsWith('_aos_khaine_deepkin_kharadron.sql'))),'utf8'));
await db.exec(fs.readFileSync(path.resolve(__dirname,'../supabase/migrations/'+fs.readdirSync(path.resolve(__dirname,'../supabase/migrations')).find(n=>n.endsWith('_aos_remaining_current_factions.sql'))),'utf8'));
const addedFactions=require('../dist/aos-unit-index.js').factions.slice(2);
for(const faction of addedFactions){const id='aos-new-'+faction;await as(u,'insert into public.aos_army_lists(user_id,list_id,army) values($1,$2,$3)',[u,id,{...army,faction}]);await assert.rejects(as(ordinary,'insert into public.aos_army_lists(user_id,list_id,army) values($1,$2,$3)',[ordinary,id,{...army,faction}]),/row-level security/);await as(u,'delete from public.aos_army_lists where list_id=$1',[id]);}
assert.equal((await as(u,'select * from public.aos_army_lists')).rows.length,1);
assert.equal((await as(v,'select * from public.aos_army_lists')).rows.length,0);
assert.equal((await as(ordinary,'select * from public.aos_army_lists')).rows.length,0);
await assert.rejects(as(v,'insert into public.aos_army_lists(user_id,list_id,army) values($1,$2,$3)',[u,'aos-stolen',army]),/row-level security/);
await assert.rejects(as(ordinary,'insert into public.aos_army_lists(user_id,list_id,army) values($1,$2,$3)',[ordinary,'aos-nonadmin',army]),/row-level security/);
await assert.rejects(as(u,'update public.aos_army_lists set user_id=$1 where list_id=$2',[v,'aos-test']),/row-level security/);
assert.equal((await as(u,'update public.aos_army_lists set revision=2 where list_id=$1 and revision=999 returning revision',['aos-test'])).rows.length,0);
await as(u,'delete from public.aos_army_lists where list_id=$1',['aos-test']);assert.equal((await as(u,'select * from public.aos_deleted_army_lists')).rows.length,addedFactions.length+1);
await assert.rejects(as(u,'insert into public.aos_army_lists(user_id,list_id,army) values($1,$2,$3)',[u,'aos-test',army]),/saved_list_deleted/);
await assert.rejects(as(u,'insert into public.aos_army_lists(user_id,list_id,army) values($1,$2,$3)',[u,'aos-wronggame',{...army,gameSystem:'wh40k'}]),/check constraint/);
await db.exec('begin;set local role anon;');try{await assert.rejects(db.query('select * from public.aos_army_lists'),/permission denied/);}finally{await db.exec('rollback');}
await as(u,'insert into public.aos_army_lists(user_id,list_id,army) values($1,$2,$3)',[u,'aos-cascade',army]);await db.query('delete from auth.users where id=$1',[u]);assert.equal((await db.query('select * from public.aos_army_lists')).rows.length,0);assert.equal((await db.query('select * from public.aos_deleted_army_lists')).rows.length,0);assert.equal((await db.query('select * from public.saved_army_lists')).rows.length,1);
console.log('PASS: AoS owner/admin RLS, anonymous denial, revision guards, tombstones, resurrection prevention, game marker, auth deletion cascade and 40K isolation.');
}finally{await db.close();}})().catch(error=>{console.error(error);process.exitCode=1;});
