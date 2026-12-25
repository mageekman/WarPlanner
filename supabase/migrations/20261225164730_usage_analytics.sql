-- Private first-party app counts. Clients can record only their own bounded activity.
create table lyr_private.app_usage_daily (
 day date not null,
 user_id uuid not null references auth.users(id) on delete cascade,
 game text not null check(game in ('wh40k','aos')),
 feature text not null check(feature in ('app_open','guide_open','guide_start','practice_open','quiz_start')),
 hits smallint not null default 1 check(hits between 1 and 100),
 last_recorded_at timestamptz not null default now(),
 primary key(day,user_id,game,feature)
);
create index app_usage_user_id_idx on lyr_private.app_usage_daily(user_id);
alter table lyr_private.app_usage_daily enable row level security;
revoke all on lyr_private.app_usage_daily from public,anon,authenticated;
create table lyr_private.app_usage_config (singleton boolean primary key default true check(singleton),started_at timestamptz not null default now());
insert into lyr_private.app_usage_config(singleton) values(true);
alter table lyr_private.app_usage_config enable row level security;
revoke all on lyr_private.app_usage_config from public,anon,authenticated;

create function lyr_private.record_app_usage(p_game text,p_feature text) returns void
language plpgsql security definer set search_path='' as $$
declare actor uuid:=auth.uid(); today date:=(now() at time zone 'America/Chicago')::date;
begin
 if actor is null or not exists(select 1 from auth.users where id=actor and deleted_at is null) then raise exception 'Sign in required.' using errcode='42501';end if;
 if p_game is null or p_game not in ('wh40k','aos') or p_feature is null or p_feature not in ('app_open','guide_open','guide_start','practice_open','quiz_start') then raise exception 'Invalid usage event.';end if;
 if exists(select 1 from public.site_admins where user_id=actor) then return;end if;
 if p_game='aos' and not exists(select 1 from public.aos_beta_memberships where user_id=actor and agreement_version='aos-beta-v1') then raise exception 'AoS beta access required.' using errcode='42501';end if;
 insert into lyr_private.app_usage_daily(day,user_id,game,feature) values(today,actor,p_game,p_feature)
 on conflict(day,user_id,game,feature) do update set hits=least(app_usage_daily.hits+1,100),last_recorded_at=now()
 where app_usage_daily.last_recorded_at<=now()-interval '30 seconds' and app_usage_daily.hits<100;
end $$;
revoke all on function lyr_private.record_app_usage(text,text) from public,anon;
grant execute on function lyr_private.record_app_usage(text,text) to authenticated;
create function public.record_app_usage(p_game text,p_feature text) returns void
language sql security invoker set search_path='' as $$select lyr_private.record_app_usage(p_game,p_feature);$$;
revoke all on function public.record_app_usage(text,text) from public,anon;
grant execute on function public.record_app_usage(text,text) to authenticated;

create function lyr_private.admin_usage_summary(p_days integer) returns jsonb
language plpgsql stable security definer set search_path='' as $$
declare today date:=(now() at time zone 'America/Chicago')::date;result jsonb;
begin
 perform lyr_private.require_site_admin();
 if p_days is null or p_days not in (1,7,30,90) then raise exception 'Choose today, 7, 30 or 90 days.';end if;
 with activity as materialized (
  select * from lyr_private.app_usage_daily where day between today-(p_days-1) and today
 ), games as (
  select g.game,count(distinct a.user_id) users,
   count(distinct a.user_id) filter(where a.feature in ('guide_open','guide_start')) guide_users,
   count(distinct a.user_id) filter(where a.feature in ('practice_open','quiz_start')) practice_users,
   coalesce(sum(a.hits) filter(where a.feature='guide_open'),0) guide_opens,
   coalesce(sum(a.hits) filter(where a.feature='guide_start'),0) guide_starts,
   coalesce(sum(a.hits) filter(where a.feature='practice_open'),0) practice_opens,
   coalesce(sum(a.hits) filter(where a.feature='quiz_start'),0) quiz_starts
  from (values('wh40k'),('aos'))g(game) left join activity a on a.game=g.game group by g.game
 ), daily as (
  select d.day::date as day,count(distinct a.user_id) users,
   count(distinct a.user_id) filter(where a.feature in ('guide_open','guide_start')) guide_users,
   count(distinct a.user_id) filter(where a.feature in ('practice_open','quiz_start')) practice_users,
   coalesce(sum(a.hits) filter(where a.feature='quiz_start'),0) quiz_starts
  from generate_series(today-(p_days-1),today,interval '1 day')d(day) left join activity a on a.day=d.day::date group by d.day
 )
 select jsonb_build_object('days',p_days,'timezone','America/Chicago','as_of',now(),
 'started_at',(select started_at from lyr_private.app_usage_config where singleton),
 'users',(select count(distinct user_id) from activity),
 'guide_users',(select count(distinct user_id) from activity where feature in ('guide_open','guide_start')),
 'practice_users',(select count(distinct user_id) from activity where feature in ('practice_open','quiz_start')),
 'games',(select jsonb_agg(to_jsonb(g) order by g.game desc) from games g),
 'daily',(select jsonb_agg(to_jsonb(d) order by d.day desc) from daily d)) into result;
 return result;
end $$;
revoke all on function lyr_private.admin_usage_summary(integer) from public,anon;
grant execute on function lyr_private.admin_usage_summary(integer) to authenticated;
create function public.admin_usage_summary(p_days integer default 7) returns jsonb
language sql stable security invoker set search_path='' as $$select lyr_private.admin_usage_summary(p_days);$$;
revoke all on function public.admin_usage_summary(integer) from public,anon;
grant execute on function public.admin_usage_summary(integer) to authenticated;

create function lyr_private.purge_app_usage() returns void language sql security invoker set search_path='' as $$
 delete from lyr_private.app_usage_daily where day<(now() at time zone 'America/Chicago')::date-89;
$$;
revoke all on function lyr_private.purge_app_usage() from public,anon,authenticated;

-- Retention runs once daily, outside page requests.
create extension if not exists pg_cron with schema pg_catalog;
grant usage on schema cron to postgres;
grant all privileges on all tables in schema cron to postgres;
select cron.schedule('lyr-app-usage-retention','20 9 * * *','select lyr_private.purge_app_usage();');
