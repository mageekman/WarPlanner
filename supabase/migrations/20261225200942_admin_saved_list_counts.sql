-- Count existing metadata only when an administrator requests the dashboard.
-- No list-save triggers, client events, creation timestamps or activity rows.
create function lyr_private.admin_saved_list_counts() returns jsonb
language plpgsql stable security definer set search_path='' as $$
declare result jsonb;
begin
 perform lyr_private.require_site_admin();
 select jsonb_build_object('as_of',now(),'games',jsonb_agg(to_jsonb(g) order by g.game desc)) into result
 from (
  select 'wh40k'::text game,count(*) saved_lists,count(distinct user_id) owners from public.saved_army_lists
  union all
  select 'aos'::text,count(*),count(distinct user_id) from public.aos_army_lists
 )g;
 return result;
end $$;
revoke all on function lyr_private.admin_saved_list_counts() from public,anon;
grant execute on function lyr_private.admin_saved_list_counts() to authenticated;

-- Reuse the existing admin request; normal app startup and save paths are untouched.
create or replace function public.admin_usage_summary(p_days integer default 7) returns jsonb
language sql stable security invoker set search_path='' as $$
 select lyr_private.admin_usage_summary(p_days)
  || jsonb_build_object('saved_lists',lyr_private.admin_saved_list_counts());
$$;
revoke all on function public.admin_usage_summary(integer) from public,anon;
grant execute on function public.admin_usage_summary(integer) to authenticated;
