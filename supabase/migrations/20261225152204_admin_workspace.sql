-- Allow the game tags already used by AoS feedback, without collecting diagnostics by default.
alter table public.user_feedback drop constraint user_feedback_context_check;
alter table public.user_feedback add constraint user_feedback_context_check check (
 jsonb_typeof(context)='object' and octet_length(context::text)<=4000
 and (context-array['page','version','browser','language','timezone','viewport','guideMode','phase','turn','faction','gameSystem','source'])='{}'::jsonb
 and (not(context ? 'gameSystem') or (jsonb_typeof(context->'gameSystem')='string' and context->>'gameSystem' in ('wh40k','aos')))
 and (not(context ? 'source') or (jsonb_typeof(context->'source')='string' and context->>'source'='aos-beta'))
);

-- Standalone admin workspace. Aggregate metrics never expose auth.users rows.
create schema if not exists lyr_private;
revoke all on schema lyr_private from public, anon;
grant usage on schema lyr_private to authenticated;

create or replace function lyr_private.require_site_admin() returns void
language plpgsql stable security definer set search_path='' as $$
begin
 if auth.uid() is null or not exists(select 1 from public.site_admins where user_id=auth.uid()) then
  raise exception 'Administrator access required.' using errcode='42501';
 end if;
end $$;
revoke all on function lyr_private.require_site_admin() from public,anon;
grant execute on function lyr_private.require_site_admin() to authenticated;

create or replace function lyr_private.admin_dashboard_summary() returns jsonb
language plpgsql stable security definer set search_path='' as $$
declare users jsonb; beta bigint; reports bigint; feedback bigint;
begin
 perform lyr_private.require_site_admin();
 select jsonb_build_object('total',count(*),'confirmed',count(*) filter(where email_confirmed_at is not null),
 'new_today',count(*) filter(where created_at >= (date_trunc('day',now() at time zone 'America/Chicago') at time zone 'America/Chicago')))
 into users from auth.users where deleted_at is null and not coalesce(is_anonymous,false);
 select count(*) into beta from public.aos_beta_memberships where agreement_version='aos-beta-v1';
 select count(*) into reports from public.rule_reports where status='pending';
 select count(*) into feedback from public.user_feedback where status='new';
 return users||jsonb_build_object('beta_members',beta,'submitted',reports+feedback,'rule_reports',reports,'feedback',feedback,'as_of',now(),'timezone','America/Chicago');
end $$;
revoke all on function lyr_private.admin_dashboard_summary() from public,anon;
grant execute on function lyr_private.admin_dashboard_summary() to authenticated;
create or replace function public.admin_dashboard_summary() returns jsonb
language sql stable security invoker set search_path='' as $$select lyr_private.admin_dashboard_summary();$$;
revoke all on function public.admin_dashboard_summary() from public,anon;
grant execute on function public.admin_dashboard_summary() to authenticated;

-- Paginate on the server. Only the fields needed for review leave the database.
create or replace function lyr_private.admin_dashboard_inbox(p_game text,p_status text,p_kind text,p_offset integer) returns jsonb
language plpgsql stable security definer set search_path='' as $$
declare result jsonb;
begin
 perform lyr_private.require_site_admin();
 if p_game is null or p_game not in ('all','wh40k','aos') or p_status is null or p_status not in ('all','submitted','backlogged','resolved','rejected') or p_kind is null or p_kind not in ('all','rule','feedback') or p_offset is null or p_offset<0 or p_offset>1000000 then raise exception 'Invalid inbox filter.';end if;
 with items as (
  select r.id,'rule'::text kind,r.created_at,r.status raw_status,
   case r.status when 'pending' then 'submitted' when 'approved' then 'resolved' else r.status end status,
   case when r.context->>'gameSystem'='aos' then 'aos' else 'wh40k' end game,
   coalesce(nullif(r.entity_name,''),nullif(r.missing_name,''),'Rule report') title,r.change_text description,
   r.admin_reply,r.faction,r.issue_type area,r.entity_key,
   jsonb_build_object('shown',r.observed->>'summary','page',r.context->>'stepTitle') details
  from public.rule_reports r where p_kind in ('all','rule')
  union all
  select f.id,'feedback',f.created_at,f.status,
   case f.status when 'new' then 'submitted' when 'in-progress' then 'backlogged' else f.status end,
   case when f.context->>'gameSystem'='aos' then 'aos' else 'wh40k' end,
   f.title,f.description,f.admin_reply,f.context->>'faction',f.area,null::text,
   jsonb_build_object('steps',f.steps,'expected',f.expected,'frequency',f.frequency,'impact',f.impact,'kind',f.kind,'page',f.context->>'page')
  from public.user_feedback f where p_kind in ('all','feedback')
 ), filtered as (
  select * from items where (p_game='all' or game=p_game) and (p_status='all' or status=p_status)
 ), page as (select * from filtered order by created_at desc,id,kind limit 26 offset p_offset)
 select jsonb_build_object('rows',coalesce((select jsonb_agg(to_jsonb(p) order by p.created_at desc,p.id,p.kind) from (select * from page order by created_at desc,id,kind limit 25)p),'[]'::jsonb),'more',(select count(*)>25 from page)) into result;
 return result;
end $$;
revoke all on function lyr_private.admin_dashboard_inbox(text,text,text,integer) from public,anon;
grant execute on function lyr_private.admin_dashboard_inbox(text,text,text,integer) to authenticated;
create or replace function public.admin_dashboard_inbox(p_game text default 'all',p_status text default 'submitted',p_kind text default 'all',p_offset integer default 0) returns jsonb
language sql stable security invoker set search_path='' as $$select lyr_private.admin_dashboard_inbox(p_game,p_status,p_kind,p_offset);$$;
revoke all on function public.admin_dashboard_inbox(text,text,text,integer) from public,anon;
grant execute on function public.admin_dashboard_inbox(text,text,text,integer) to authenticated;

-- Status/reply only. Applying a correction remains an explicit Workshop action.
create or replace function public.admin_dashboard_review(p_kind text,p_id uuid,p_expected_status text,p_expected_reply text,p_status text,p_reply text) returns jsonb
language plpgsql security invoker set search_path='' as $$
declare saved jsonb; next_status text;
begin
 perform lyr_private.require_site_admin();
 if p_kind is null or p_kind not in ('rule','feedback') or p_status is null or p_status not in ('submitted','backlogged','resolved','rejected') or p_expected_reply is null or p_reply is null or char_length(p_reply)>3000 then raise exception 'Invalid review.';end if;
 if p_kind='rule' then
  next_status=case p_status when 'submitted' then 'pending' when 'resolved' then 'approved' else p_status end;
  update public.rule_reports set status=next_status,admin_reply=btrim(p_reply),reviewed_by=auth.uid(),reviewed_at=case when p_status='submitted' then null else now() end
  where id=p_id and status=p_expected_status and admin_reply=p_expected_reply returning jsonb_build_object('id',id,'status',status) into saved;
 else
  next_status=case p_status when 'submitted' then 'new' when 'backlogged' then 'in-progress' else p_status end;
  update public.user_feedback set status=next_status,admin_reply=btrim(p_reply),reviewed_at=case when p_status='submitted' then null else now() end
  where id=p_id and status=p_expected_status and admin_reply=p_expected_reply returning jsonb_build_object('id',id,'status',status) into saved;
 end if;
 if saved is null then raise exception 'This item changed or was removed. Refresh before reviewing it.' using errcode='40001';end if;
 return saved;
end $$;
revoke all on function public.admin_dashboard_review(text,uuid,text,text,text,text) from public,anon;
grant execute on function public.admin_dashboard_review(text,uuid,text,text,text,text) to authenticated;

-- AoS edits retain stable rule keys and are applied to both guide and quiz.
create table public.aos_rule_overrides(
 key text primary key check(char_length(key) between 1 and 700),
 patch jsonb not null check(jsonb_typeof(patch)='object' and octet_length(patch::text)<=20000),
 revision bigint not null default 1,
 updated_at timestamptz not null default now(),
 updated_by uuid not null references auth.users(id)
);
create table public.aos_rule_override_history(
 key text not null,revision bigint not null,patch jsonb not null,changed_at timestamptz not null default now(),changed_by uuid not null references auth.users(id),primary key(key,revision)
);
alter table public.aos_rule_overrides enable row level security;
alter table public.aos_rule_override_history enable row level security;
revoke all on public.aos_rule_overrides,public.aos_rule_override_history from public,anon,authenticated;
grant select on public.aos_rule_overrides,public.aos_rule_override_history to authenticated;
create policy "Beta members and admins read AoS corrections" on public.aos_rule_overrides for select to authenticated using(
 exists(select 1 from public.site_admins where user_id=(select auth.uid())) or exists(select 1 from public.aos_beta_memberships where user_id=(select auth.uid()) and agreement_version='aos-beta-v1')
);
create policy "Admins read AoS correction history" on public.aos_rule_override_history for select to authenticated using(exists(select 1 from public.site_admins where user_id=(select auth.uid())));
create or replace function lyr_private.admin_save_aos_rule(p_key text,p_patch jsonb,p_revision bigint) returns jsonb
language plpgsql security definer set search_path='' as $$
declare saved public.aos_rule_overrides; field text;
begin
 perform lyr_private.require_site_admin();
 if p_key is null or char_length(p_key) not between 1 and 700 or p_revision is null or p_revision<0 or p_patch is null or jsonb_typeof(p_patch)<>'object' or octet_length(p_patch::text)>20000 then raise exception 'Invalid AoS rule.';end if;
 for field in select jsonb_object_keys(p_patch) loop
  if field not in ('title','abilityName','summary','phase','phases','window','owner','trigger','target','frequency','duration','source','cost','quizEffect') then raise exception 'Unsupported AoS rule field.';end if;
  if field not in ('phases','cost') and (jsonb_typeof(p_patch->field)<>'string' or char_length(p_patch->>field)>6000) then raise exception 'Invalid AoS rule text.';end if;
 end loop;
 if coalesce(p_patch->>'title','')='' or coalesce(p_patch->>'summary','')='' or p_patch->>'phase' is null or p_patch->>'phase' not in ('deployment','round','start','hero','movement','shooting','charge','combat','end','any','reference') or p_patch->>'owner' is null or p_patch->>'owner' not in ('you','opponent','any') then raise exception 'Choose a title, summary, phase and turn.';end if;
 if p_patch ? 'source' and p_patch->>'source' !~ '^https://' then raise exception 'Use an HTTPS rules reference.';end if;
 if p_patch ? 'cost' and p_patch->'cost'<>'null'::jsonb and (jsonb_typeof(p_patch->'cost')<>'number' or (p_patch->>'cost')::numeric not between 0 and 10) then raise exception 'Invalid CP cost.';end if;
 if p_patch ? 'phases' and p_patch->'phases'<>'null'::jsonb then
  if jsonb_typeof(p_patch->'phases')<>'array' then raise exception 'Invalid phases.';end if;
  if exists(select 1 from jsonb_array_elements_text(p_patch->'phases') p where p not in ('deployment','round','start','hero','movement','shooting','charge','combat','end','reference')) then raise exception 'Invalid phases.';end if;
 end if;
 if p_revision=0 then
  insert into public.aos_rule_overrides(key,patch,updated_by) values(p_key,p_patch,auth.uid()) on conflict do nothing returning * into saved;
 else
  update public.aos_rule_overrides set patch=p_patch,revision=revision+1,updated_at=now(),updated_by=auth.uid() where key=p_key and revision=p_revision returning * into saved;
 end if;
 if saved.key is null then raise exception 'This rule changed. Reload it before saving.' using errcode='40001';end if;
 insert into public.aos_rule_override_history(key,revision,patch,changed_by) values(saved.key,saved.revision,saved.patch,auth.uid());
 return to_jsonb(saved)-'updated_by';
end $$;
revoke all on function lyr_private.admin_save_aos_rule(text,jsonb,bigint) from public,anon;
grant execute on function lyr_private.admin_save_aos_rule(text,jsonb,bigint) to authenticated;
create or replace function public.admin_save_aos_rule(p_key text,p_patch jsonb,p_revision bigint) returns jsonb
language sql security invoker set search_path='' as $$select lyr_private.admin_save_aos_rule(p_key,p_patch,p_revision);$$;
revoke all on function public.admin_save_aos_rule(text,jsonb,bigint) from public,anon;
grant execute on function public.admin_save_aos_rule(text,jsonb,bigint) to authenticated;
