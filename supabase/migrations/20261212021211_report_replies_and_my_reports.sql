-- Existing ownership/admin RLS remains in force. Reply fields cannot be
-- supplied on player INSERTs; only existing admin UPDATE policies permit them.
alter table public.rule_reports add column admin_reply text not null default '' check(char_length(admin_reply)<=3000);
alter table public.user_feedback add column admin_reply text not null default '' check(char_length(admin_reply)<=3000);
alter table public.user_feedback add column reviewed_at timestamptz;
grant update(admin_reply) on public.rule_reports to authenticated;
grant update(admin_reply,reviewed_at) on public.user_feedback to authenticated;

create or replace function public.review_rule_report(payload jsonb) returns jsonb
language plpgsql security invoker set search_path='' as $$
declare report public.rule_reports; current_entry public.rules_catalog; saved public.rules_catalog; proposal jsonb; decision text; expected bigint; mode text;
begin
 if auth.uid() is null or not exists(select 1 from public.site_admins where user_id=auth.uid()) then raise exception using errcode='42501',message='Administrator access is required.'; end if;
 if payload is null or jsonb_typeof(payload)<>'object' or octet_length(payload::text)>160000 then raise exception 'Invalid review.'; end if;
 if payload ? 'reply' and (jsonb_typeof(payload->'reply')<>'string' or char_length(payload->>'reply')>3000) then raise exception 'Keep your reply within 3,000 characters.'; end if;
 decision=payload->>'decision';mode=coalesce(payload->>'mode','direct');
 if decision is null or decision not in ('approve','reject') or mode not in ('direct','edited') then raise exception 'Choose Approve or Reject.'; end if;
 select * into report from public.rule_reports where id=(payload->>'id')::uuid for update;
 if not found then raise exception 'Report not found.'; end if;
 if report.status<>'pending' then
  if report.reviewed_by=auth.uid() and report.status=(case decision when 'approve' then 'approved' else 'rejected' end) then return jsonb_build_object('report',to_jsonb(report),'entry',report.applied_entry); end if;
  raise exception 'This report has already been reviewed.';
 end if;
 if decision='approve' then
  proposal=payload->'proposal';expected=coalesce((payload->>'expected_revision')::bigint,0);
  if proposal is null or jsonb_typeof(proposal)<>'object' or jsonb_typeof(proposal->'data')<>'object' then raise exception 'Review a concrete proposed change first.'; end if;
  if report.entity_key is not null then
   select * into current_entry from public.rules_catalog where key=report.entity_key for update;
   if not found or proposal->>'key'<>report.entity_key or proposal->>'kind'<>current_entry.kind then raise exception 'The report must update its original entry.'; end if;
   if expected<>current_entry.revision then raise exception 'This entry changed. Use Edit to review the latest revision.'; end if;
   if mode='direct' and (expected<>report.base_revision or report.issue_type='other' or current_entry.kind='unit' or (current_entry.kind='step' and report.issue_type<>'summary')) then raise exception 'Use Edit to review this report before approving.'; end if;
   update public.rules_catalog set name=proposal->>'name',faction=proposal->>'faction',data=proposal->'data',enabled=(proposal->>'enabled')::boolean where key=current_entry.key and revision=expected returning * into saved;
   if not found then raise exception 'The entry changed while applying this report.'; end if;
  else
   if mode<>'edited' or report.issue_type<>'missing' or proposal->>'kind'<>'rule' or expected<>0 then raise exception 'Use Edit to set the missing rule’s scope and timing first.'; end if;
   insert into public.rules_catalog(key,kind,name,faction,data,enabled) values(proposal->>'key','rule',proposal->>'name',proposal->>'faction',proposal->'data',(proposal->>'enabled')::boolean) returning * into saved;
  end if;
 end if;
 update public.rule_reports set status=case decision when 'approve' then 'approved' else 'rejected' end,reviewed_at=now(),reviewed_by=auth.uid(),admin_reply=btrim(coalesce(payload->>'reply','')),applied_entry=case when decision='approve' then to_jsonb(saved) else null end where id=report.id returning * into report;
 return jsonb_build_object('report',to_jsonb(report),'entry',case when decision='approve' then to_jsonb(saved) else null end);
end; $$;
revoke all on function public.review_rule_report(jsonb) from public,anon;
grant execute on function public.review_rule_report(jsonb) to authenticated;
