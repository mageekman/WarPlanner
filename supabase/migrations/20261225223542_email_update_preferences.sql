-- Optional future product emails. Essential authentication mail is unaffected.
create table lyr_private.email_update_preferences(
 user_id uuid primary key references auth.users(id) on delete cascade,
 subscribed boolean not null default false,
 existing_prompt boolean not null default false,
 banner_dismissed_at timestamptz,
 consent_at timestamptz,
 unsubscribed_at timestamptz,
 consent_version text,
 subscription_revision bigint not null default 0 check(subscription_revision>=0),
 last_source text check(last_source in ('signup','signup_google','account','existing_banner','unsubscribe_link')),
 updated_at timestamptz not null default now(),
 check(not subscribed or (consent_at is not null and consent_version is not null))
);
create table lyr_private.email_update_consent_history(
 id bigint generated always as identity primary key,
 user_id uuid not null references auth.users(id) on delete cascade,
 subscribed boolean not null,
 source text not null check(source in ('signup','signup_google','account','existing_banner','unsubscribe_link')),
 consent_version text not null,
 changed_at timestamptz not null default now()
);
revoke all on sequence lyr_private.email_update_consent_history_id_seq from public,anon,authenticated;
create index email_update_history_user_idx on lyr_private.email_update_consent_history(user_id);
create table lyr_private.email_update_unsubscribe_tokens(
 token_hash text primary key,
 user_id uuid not null references auth.users(id) on delete cascade,
 subscription_revision bigint not null,
 issued_at timestamptz not null default now(),
 used_at timestamptz
);
create index email_update_tokens_user_idx on lyr_private.email_update_unsubscribe_tokens(user_id);
alter table lyr_private.email_update_preferences enable row level security;
alter table lyr_private.email_update_consent_history enable row level security;
alter table lyr_private.email_update_unsubscribe_tokens enable row level security;
revoke all on lyr_private.email_update_preferences,lyr_private.email_update_consent_history,lyr_private.email_update_unsubscribe_tokens from public,anon,authenticated;
create policy "No direct preference access" on lyr_private.email_update_preferences as restrictive for all to anon,authenticated using(false) with check(false);
create policy "No direct consent history access" on lyr_private.email_update_consent_history as restrictive for all to anon,authenticated using(false) with check(false);
create policy "No direct unsubscribe token access" on lyr_private.email_update_unsubscribe_tokens as restrictive for all to anon,authenticated using(false) with check(false);

create function lyr_private.initialize_email_update_preferences() returns trigger
language plpgsql security definer set search_path='' as $$
declare chosen boolean:=coalesce(new.raw_user_meta_data->'email_updates_opt_in'='true'::jsonb,false)
 and coalesce(new.raw_user_meta_data->>'email_updates_consent_version'='email-updates-v1',false);
begin
 insert into lyr_private.email_update_preferences(user_id,subscribed,consent_at,consent_version,subscription_revision,last_source)
 values(new.id,chosen,case when chosen then now() end,case when chosen then 'email-updates-v1' end,case when chosen then 1 else 0 end,case when chosen then 'signup' end);
 if chosen then insert into lyr_private.email_update_consent_history(user_id,subscribed,source,consent_version) values(new.id,true,'signup','email-updates-v1');end if;
 return new;
end $$;
revoke all on function lyr_private.initialize_email_update_preferences() from public,anon,authenticated;
create trigger lyr_initialize_email_update_preferences after insert on auth.users for each row execute function lyr_private.initialize_email_update_preferences();
-- Deliberately no UPDATE trigger: editing auth metadata cannot resubscribe anyone.

-- Existing accounts start OFF. Eligibility for the one-time banner is server-owned.
insert into lyr_private.email_update_preferences(user_id,existing_prompt)
 select id,true from auth.users where deleted_at is null;


create function lyr_private.require_email_preference_account(p_expected_user_id uuid) returns uuid
language plpgsql stable security definer set search_path='' as $$
declare actor uuid:=auth.uid();
begin
 if actor is null or actor is distinct from p_expected_user_id or not exists(select 1 from auth.users where id=actor and deleted_at is null) then raise exception 'Please sign in again.' using errcode='42501';end if;
 return actor;
end $$;
revoke all on function lyr_private.require_email_preference_account(uuid) from public,anon,authenticated;
create function lyr_private.email_preference_view(actor uuid) returns jsonb
language sql stable security invoker set search_path='' as $$
 select coalesce((select jsonb_build_object('subscribed',p.subscribed,'show_banner',p.existing_prompt and p.banner_dismissed_at is null and not p.subscribed,'consent_at',p.consent_at,'updated_at',p.updated_at,'version','email-updates-v1') from lyr_private.email_update_preferences p where p.user_id=actor),jsonb_build_object('subscribed',false,'show_banner',false,'version','email-updates-v1'));
$$;
revoke all on function lyr_private.email_preference_view(uuid) from public,anon,authenticated;
create function lyr_private.get_email_update_preferences(p_expected_user_id uuid) returns jsonb
language plpgsql stable security definer set search_path='' as $$
begin return lyr_private.email_preference_view(lyr_private.require_email_preference_account(p_expected_user_id));end $$;
revoke all on function lyr_private.get_email_update_preferences(uuid) from public,anon;
grant execute on function lyr_private.get_email_update_preferences(uuid) to authenticated;
create function public.get_email_update_preferences(p_expected_user_id uuid) returns jsonb
language sql stable security invoker set search_path='' as $$select lyr_private.get_email_update_preferences(p_expected_user_id);$$;
revoke all on function public.get_email_update_preferences(uuid) from public,anon;
grant execute on function public.get_email_update_preferences(uuid) to authenticated;

create function lyr_private.set_email_update_preference(p_expected_user_id uuid,p_subscribed boolean,p_source text) returns jsonb
language plpgsql security definer set search_path='' as $$
declare actor uuid; current_row lyr_private.email_update_preferences;
begin
 actor:=lyr_private.require_email_preference_account(p_expected_user_id);
 if p_subscribed is null or p_source is null or p_source not in ('account','existing_banner','signup_google') then raise exception 'Invalid email preference.';end if;
 insert into lyr_private.email_update_preferences(user_id) values(actor) on conflict do nothing;
 select * into current_row from lyr_private.email_update_preferences where user_id=actor for update;
 if current_row.subscribed is distinct from p_subscribed then
  update lyr_private.email_update_preferences set subscribed=p_subscribed,existing_prompt=false,banner_dismissed_at=coalesce(banner_dismissed_at,now()),
   consent_at=case when p_subscribed then now() else consent_at end,
   consent_version=case when p_subscribed then 'email-updates-v1' else consent_version end,
   unsubscribed_at=case when p_subscribed then null else now() end,
   subscription_revision=subscription_revision+1,last_source=p_source,updated_at=now() where user_id=actor;
  insert into lyr_private.email_update_consent_history(user_id,subscribed,source,consent_version) values(actor,p_subscribed,p_source,'email-updates-v1');
 else
  update lyr_private.email_update_preferences set existing_prompt=false,banner_dismissed_at=coalesce(banner_dismissed_at,now()) where user_id=actor;
 end if;
 return lyr_private.email_preference_view(actor);
end $$;
revoke all on function lyr_private.set_email_update_preference(uuid,boolean,text) from public,anon;
grant execute on function lyr_private.set_email_update_preference(uuid,boolean,text) to authenticated;
create function public.set_email_update_preference(p_expected_user_id uuid,p_subscribed boolean,p_source text) returns jsonb
language sql security invoker set search_path='' as $$select lyr_private.set_email_update_preference(p_expected_user_id,p_subscribed,p_source);$$;
revoke all on function public.set_email_update_preference(uuid,boolean,text) from public,anon;
grant execute on function public.set_email_update_preference(uuid,boolean,text) to authenticated;

create function lyr_private.dismiss_email_updates_banner(p_expected_user_id uuid) returns jsonb
language plpgsql security definer set search_path='' as $$
declare actor uuid;
begin
 actor:=lyr_private.require_email_preference_account(p_expected_user_id);
 insert into lyr_private.email_update_preferences(user_id) values(actor) on conflict do nothing;
 update lyr_private.email_update_preferences set existing_prompt=false,banner_dismissed_at=coalesce(banner_dismissed_at,now()) where user_id=actor;
 return lyr_private.email_preference_view(actor);
end $$;
revoke all on function lyr_private.dismiss_email_updates_banner(uuid) from public,anon;
grant execute on function lyr_private.dismiss_email_updates_banner(uuid) to authenticated;
create function public.dismiss_email_updates_banner(p_expected_user_id uuid) returns jsonb
language sql security invoker set search_path='' as $$select lyr_private.dismiss_email_updates_banner(p_expected_user_id);$$;
revoke all on function public.dismiss_email_updates_banner(uuid) from public,anon;
grant execute on function public.dismiss_email_updates_banner(uuid) to authenticated;

-- Future senders must check current consent and attach a link minted at send time.
-- No sender, campaign, mailing-list sync or email delivery is enabled by this migration.
create function lyr_private.prepare_email_update_recipient(p_user_id uuid) returns jsonb
language plpgsql security definer set search_path='' as $$
declare pref lyr_private.email_update_preferences; recipient text; token text;
begin
 perform lyr_private.require_site_admin();
 select * into pref from lyr_private.email_update_preferences where user_id=p_user_id for update;
 if not found or not pref.subscribed then raise exception 'This account has not opted in.';end if;
 select email into recipient from auth.users where id=p_user_id and deleted_at is null and email_confirmed_at is not null;
 if recipient is null then raise exception 'A confirmed email address is required.';end if;
 token:=replace(gen_random_uuid()::text||gen_random_uuid()::text,'-','');
 insert into lyr_private.email_update_unsubscribe_tokens(token_hash,user_id,subscription_revision) values(encode(sha256(convert_to(token,'UTF8')),'hex'),p_user_id,pref.subscription_revision);
 return jsonb_build_object('email',recipient,'unsubscribe_path','email-preferences.html?token='||token,'consent_version',pref.consent_version);
end $$;
revoke all on function lyr_private.prepare_email_update_recipient(uuid) from public,anon;
grant execute on function lyr_private.prepare_email_update_recipient(uuid) to authenticated;
create function public.prepare_email_update_recipient(p_user_id uuid) returns jsonb
language sql security invoker set search_path='' as $$select lyr_private.prepare_email_update_recipient(p_user_id);$$;
revoke all on function public.prepare_email_update_recipient(uuid) from public,anon;
grant execute on function public.prepare_email_update_recipient(uuid) to authenticated;

-- A token can only turn OFF optional updates; it cannot sign in or alter an account.
-- Isolate the anonymous operation so other private schemas stay inaccessible.
create schema lyr_email_ops;
revoke all on schema lyr_email_ops from public;
grant usage on schema lyr_email_ops to anon,authenticated;
create function lyr_email_ops.unsubscribe_email_updates(p_token text) returns jsonb
language plpgsql security definer set search_path='' as $$
declare link lyr_private.email_update_unsubscribe_tokens; pref lyr_private.email_update_preferences;
begin
 if p_token is null or p_token !~ '^[0-9a-f]{64}$' then return jsonb_build_object('unsubscribed',false,'reason','invalid');end if;
 select * into link from lyr_private.email_update_unsubscribe_tokens where token_hash=encode(sha256(convert_to(p_token,'UTF8')),'hex');
 if not found then return jsonb_build_object('unsubscribed',false,'reason','invalid');end if;
 select * into pref from lyr_private.email_update_preferences where user_id=link.user_id for update;
 if not found then return jsonb_build_object('unsubscribed',false,'reason','invalid');end if;
 if pref.subscribed and pref.subscription_revision<>link.subscription_revision then return jsonb_build_object('unsubscribed',false,'reason','stale');end if;
 if pref.subscribed then
  update lyr_private.email_update_preferences set subscribed=false,existing_prompt=false,banner_dismissed_at=coalesce(banner_dismissed_at,now()),unsubscribed_at=now(),subscription_revision=subscription_revision+1,last_source='unsubscribe_link',updated_at=now() where user_id=link.user_id;
  insert into lyr_private.email_update_consent_history(user_id,subscribed,source,consent_version) values(link.user_id,false,'unsubscribe_link','email-updates-v1');
 end if;
 update lyr_private.email_update_unsubscribe_tokens set used_at=coalesce(used_at,now()) where token_hash=link.token_hash;
 return jsonb_build_object('unsubscribed',true);
end $$;
revoke all on function lyr_email_ops.unsubscribe_email_updates(text) from public;
grant execute on function lyr_email_ops.unsubscribe_email_updates(text) to anon,authenticated;
-- Anonymous callers can invoke only this token-checked operation; no table grants.
create function public.unsubscribe_email_updates(p_token text) returns jsonb
language sql security invoker set search_path='' as $$select lyr_email_ops.unsubscribe_email_updates(p_token);$$;
revoke all on function public.unsubscribe_email_updates(text) from public;
grant execute on function public.unsubscribe_email_updates(text) to anon,authenticated;
