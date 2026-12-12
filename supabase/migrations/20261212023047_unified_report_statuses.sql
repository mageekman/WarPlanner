-- Preserve legacy storage values so older clients can still submit reports.
-- Rule reports: pending=Submitted, approved=Resolved, backlogged, rejected.
-- Feedback: new=Submitted, in-progress=Backlogged, resolved, rejected.
alter table public.rule_reports drop constraint rule_reports_status_check;
alter table public.rule_reports drop constraint rule_reports_check1;
alter table public.rule_reports add constraint rule_reports_status_check check(status in ('pending','backlogged','approved','rejected'));
alter table public.rule_reports add constraint rule_reports_review_state_check check((status='pending' and reviewed_at is null) or (status<>'pending' and reviewed_at is not null));
alter table public.user_feedback drop constraint user_feedback_status_check;
alter table public.user_feedback add constraint user_feedback_status_check check(status in ('new','in-progress','resolved','rejected'));

create or replace function public.review_rule_report(payload jsonb) returns jsonb
language plpgsql security invoker set search_path='' as $$
declare report public.rule_reports; current_entry public.rules_catalog; saved public.rules_catalog; proposal jsonb; decision text; expected bigint; mode text; target_status text;
begin
 if auth.uid() is null or not exists(select 1 from public.site_admins where user_id=auth.uid()) then raise exception using errcode='42501',message='Administrator access is required.'; end if;
 if payload is null or jsonb_typeof(payload)<>'object' or octet_length(payload::text)>160000 then raise exception 'Invalid review.'; end if;
 if payload ? 'reply' and (jsonb_typeof(payload->'reply')<>'string' or char_length(payload->>'reply')>3000) then raise exception 'Keep your reply within 3,000 characters.'; end if;
 decision=payload->>'decision';mode=coalesce(payload->>'mode','direct');
 if decision is null or decision not in ('approve','reject','backlog','submit','resolve') or mode not in ('direct','edited') then raise exception 'Choose a valid review action.'; end if;
 target_status=case decision when 'approve' then 'approved' when 'resolve' then 'approved' when 'reject' then 'rejected' when 'backlog' then 'backlogged' else 'pending' end;
 select * into report from public.rule_reports where id=(payload->>'id')::uuid for update;
 if not found then raise exception 'Report not found.'; end if;
 if payload ? 'expected_status' and payload->>'expected_status'<>report.status then
  if report.reviewed_by=auth.uid() and report.status=target_status and report.admin_reply=btrim(coalesce(payload->>'reply',report.admin_reply)) then return jsonb_build_object('report',to_jsonb(report),'entry',report.applied_entry);end if;
  raise exception 'This report changed. Refresh reports before saving.';
 end if;
 if decision='approve' then
  if report.status='approved' and report.applied_entry is not null and report.reviewed_by=auth.uid() then return jsonb_build_object('report',to_jsonb(report),'entry',report.applied_entry);end if;
  if report.status not in ('pending','backlogged') then raise exception 'Move this report to Submitted or Backlogged before applying a correction.';end if;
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
 update public.rule_reports set status=target_status,reviewed_at=case when target_status='pending' then null else now() end,reviewed_by=auth.uid(),admin_reply=btrim(coalesce(payload->>'reply',report.admin_reply)),applied_entry=case when decision='approve' then to_jsonb(saved) else report.applied_entry end where id=report.id returning * into report;
 return jsonb_build_object('report',to_jsonb(report),'entry',case when decision='approve' then to_jsonb(saved) else null end);
end; $$;
revoke all on function public.review_rule_report(jsonb) from public,anon;
grant execute on function public.review_rule_report(jsonb) to authenticated;
