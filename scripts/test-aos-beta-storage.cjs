/* Local PostgreSQL RLS/privilege checks. No production credentials or writes. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {PGlite}=require(process.argv[2]||'@electric-sql/pglite');
(async()=>{const db=new PGlite(),admin='00000000-0000-4000-8000-000000000001',one='00000000-0000-4000-8000-000000000002',two='00000000-0000-4000-8000-000000000003',closed='00000000-0000-4000-8000-000000000004';
try{
 await db.exec(`create role authenticated;create role anon;create schema auth;create table auth.users(id uuid primary key);create function auth.uid() returns uuid language sql stable as $$select (nullif(current_setting('request.jwt.claims',true),'')::jsonb->>'sub')::uuid$$;grant usage on schema auth,public to authenticated,anon;grant execute on function auth.uid() to authenticated,anon;create table public.site_admins(user_id uuid primary key references auth.users(id) on delete cascade);alter table public.site_admins enable row level security;grant select on public.site_admins to authenticated;create policy own_admin on public.site_admins for select to authenticated using(user_id=(select auth.uid()));insert into auth.users values('${admin}'),('${one}'),('${two}'),('${closed}');insert into public.site_admins values('${admin}');create table public.saved_army_lists(id integer);insert into public.saved_army_lists values(1);`);
 await db.exec(fs.readFileSync(path.resolve(__dirname,'../supabase/aos-army-lists.sql'),'utf8'));
 for(const file of fs.readdirSync(path.resolve(__dirname,'../supabase/migrations')).filter(f=>/_aos_.*\.sql$/.test(f)&&!f.endsWith('_aos_army_lists_admin_pilot.sql')).sort())await db.exec(fs.readFileSync(path.resolve(__dirname,'../supabase/migrations',file),'utf8'));
 async function as(user,sql,params=[]){await db.exec('begin;set local role authenticated;');try{await db.query("select set_config('request.jwt.claims',$1,true)",[JSON.stringify({sub:user,role:'authenticated',user_metadata:{aosBeta:true,isAdmin:true}})]);const result=await db.query(sql,params);await db.exec('commit');return result;}catch(e){await db.exec('rollback');throw e;}}
 const army={gameSystem:'aos',name:'Synthetic beta list',faction:'Seraphon',limit:2000,units:[{id:'u',name:'Skinks'}]},insert='insert into public.aos_army_lists(user_id,list_id,army) values($1,$2,$3)',join="insert into public.aos_beta_memberships(user_id,agreement_version) values($1,'aos-beta-v1')";
 await as(admin,insert,[admin,'admin-list',army]);
 for(const faction of require('../dist/aos-unit-index').factions)await as(admin,'update public.aos_army_lists set army=$1 where list_id=$2',[{...army,faction},'admin-list']);
 await assert.rejects(as(admin,'update public.aos_army_lists set army=$1 where list_id=$2',[{...army,faction:'Unsupported faction'},'admin-list']),/check constraint/);
 await assert.rejects(as(closed,insert,[closed,'closed-list',army]),/row-level security/);
 assert.equal((await as(closed,'select * from public.aos_army_lists')).rows.length,0);
 await assert.rejects(as(closed,join,[one]),/row-level security/);
 await assert.rejects(as(one,"insert into public.aos_beta_memberships(user_id,agreement_version) values($1,'anything')",[one]),/check constraint|row-level security/);
 await assert.rejects(as(one,"insert into public.aos_beta_memberships(user_id,agreement_version,joined_at) values($1,'aos-beta-v1',now())",[one]),/permission denied/);
 await as(one,join,[one]);await as(two,join,[two]);
 assert.equal((await as(one,'select * from public.aos_beta_memberships')).rows.length,1);
 assert.equal((await as(one,'select joined_at from public.aos_beta_memberships')).rows[0].joined_at!==null,true);
 await assert.rejects(as(one,"update public.aos_beta_memberships set agreement_version='anything'"),/permission denied/);
 await assert.rejects(as(one,'insert into public.site_admins(user_id) values($1)',[one]),/permission denied/);
 await as(one,insert,[one,'retained-list',{...army,faction:'Khazalite Holds'}]);await as(two,insert,[two,'other-list',army]);
 assert.equal((await as(one,'select * from public.aos_army_lists')).rows.length,1);
 await assert.rejects(as(one,insert,[two,'stolen',army]),/row-level security/);
 assert.equal((await as(one,'update public.aos_army_lists set revision=2 where user_id=$1 returning *',[two])).rows.length,0);
 await assert.rejects(as(one,'update public.aos_army_lists set user_id=$1',[two]),/row-level security/);
 assert.equal((await as(one,'delete from public.aos_beta_memberships where user_id=$1 returning *',[two])).rows.length,0);
 await as(one,'update public.aos_army_lists set revision=2 where user_id=$1',[one]);
 await as(one,insert,[one,'delete-test',army]);await as(one,'delete from public.aos_army_lists where list_id=$1',['delete-test']);
 assert.equal((await as(one,'select * from public.aos_deleted_army_lists')).rows.length,1);
 await assert.rejects(as(one,'insert into public.aos_deleted_army_lists(user_id,list_id) values($1,$2)',[one,'forged-marker']),/row-level security/);
 await assert.rejects(as(one,insert,[one,'delete-test',army]),/saved_list_deleted/);
 await as(one,'delete from public.aos_beta_memberships where user_id=$1',[one]);
 assert.equal((await as(one,'select * from public.aos_army_lists')).rows.length,0);
 assert.equal((await as(one,'select * from public.aos_deleted_army_lists')).rows.length,0);
 assert.equal((await as(one,'delete from public.aos_army_lists returning *')).rows.length,0);
 await assert.rejects(as(one,insert,[one,'after-leaving',army]),/row-level security/);
 assert.equal((await db.query('select * from public.aos_army_lists where user_id=$1',[one])).rows.length,1);
 await as(one,join,[one]);assert.equal((await as(one,'select * from public.aos_army_lists')).rows[0].list_id,'retained-list');assert.equal((await as(one,'select * from public.aos_army_lists')).rows[0].army.faction,'Khazalite Holds');
 await assert.rejects(as(one,insert,[one,'delete-test',army]),/saved_list_deleted/);
 for(const table of ['aos_beta_memberships','aos_army_lists','aos_deleted_army_lists']){await db.exec('begin;set local role anon;');try{await assert.rejects(db.query('select * from public.'+table),/permission denied/);}finally{await db.exec('rollback');}}
 await db.query('delete from auth.users where id=$1',[one]);assert.equal((await db.query('select * from public.aos_beta_memberships where user_id=$1',[one])).rows.length,0);assert.equal((await db.query('select * from public.aos_army_lists where user_id=$1',[one])).rows.length,0);assert.equal((await db.query('select * from public.saved_army_lists')).rows.length,1);assert.equal((await db.query('select * from public.site_admins')).rows.length,1);
 console.log('PASS: explicit own-account opt-in, server timestamp/version, anonymous/non-member denial, participant CRUD and owner isolation, no admin grants, safe opt-out/rejoin, tombstones, cascade and 40K isolation.');
}finally{await db.close();}})().catch(error=>{console.error(error);process.exitCode=1;});
