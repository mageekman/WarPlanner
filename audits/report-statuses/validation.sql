-- This entire schema/fixture validation is rolled back.
select set_config('test.report_user1',(select id::text from auth.users where id not in(select user_id from public.site_admins) order by id limit 1),true);
select set_config('test.report_user2',(select id::text from auth.users where id not in(select user_id from public.site_admins) order by id offset 1 limit 1),true);
select set_config('test.report_admin',(select user_id::text from public.site_admins limit 1),true);
insert into public.rule_reports(id,reporter_id,entity_name,faction,issue_type,change_text,missing_name) values
 ('01111111-0000-4000-8000-000000000001',current_setting('test.report_user1')::uuid,'Reply test','Test','missing','Test submission','Reply test'),
 ('01111111-0000-4000-8000-000000000002',current_setting('test.report_user2')::uuid,'Other user test','Test','missing','Test submission','Other user test');
insert into public.user_feedback(id,reporter_id,kind,area,title,description) values
 ('01111111-0000-4000-8000-000000000001',current_setting('test.report_user1')::uuid,'question','rules','Reply test','Test question'),
 ('01111111-0000-4000-8000-000000000002',current_setting('test.report_user2')::uuid,'question','rules','Other user test','Test question');
select set_config('request.jwt.claim.sub',current_setting('test.report_user1'),true);
set local role authenticated;
do $$ declare n integer; begin
 select count(*) into n from public.rule_reports where id in ('01111111-0000-4000-8000-000000000001','01111111-0000-4000-8000-000000000002');
 if n<>1 then raise exception 'Rule report ownership failed'; end if;
 select count(*) into n from public.user_feedback where id in ('01111111-0000-4000-8000-000000000001','01111111-0000-4000-8000-000000000002');
 if n<>1 then raise exception 'Feedback ownership failed'; end if;
 update public.rule_reports set admin_reply='Forged' where id='01111111-0000-4000-8000-000000000001';get diagnostics n=row_count;if n<>0 then raise exception 'Player could reply to own rule report';end if;
 update public.user_feedback set admin_reply='Forged' where id='01111111-0000-4000-8000-000000000001';get diagnostics n=row_count;if n<>0 then raise exception 'Player could reply to own feedback';end if;
 begin
  perform public.review_rule_report('{"id":"01111111-0000-4000-8000-000000000001","decision":"reject","reply":"Forged"}');
  raise exception 'Non-admin review was allowed';
 exception when insufficient_privilege then null;end;
 if has_column_privilege('authenticated','public.rule_reports','admin_reply','INSERT') or has_column_privilege('authenticated','public.user_feedback','admin_reply','INSERT') then raise exception 'Players can forge replies when submitting';end if;
end $$;
reset role;
select set_config('request.jwt.claim.sub',current_setting('test.report_admin'),true);
set local role authenticated;
do $$ declare r jsonb;begin
 r=public.review_rule_report('{"id":"01111111-0000-4000-8000-000000000001","decision":"reject","reply":"Please use the existing rule."}');
 if r->'report'->>'admin_reply'<>'Please use the existing rule.' or r->'report'->>'status'<>'rejected' then raise exception 'Atomic review/reply failed';end if;
 update public.user_feedback set admin_reply='Thanks for the details.',reviewed_at=now(),status='resolved' where id='01111111-0000-4000-8000-000000000001';
 -- Status-only changes must never apply a catalog proposal.
 r=public.review_rule_report('{"id":"01111111-0000-4000-8000-000000000002","decision":"backlog","reply":"Added to the update list.","expected_status":"pending"}');
 if r->'report'->>'status'<>'backlogged' or r->>'entry' is not null then raise exception 'Backlog did not preserve the catalog';end if;
 r=public.review_rule_report('{"id":"01111111-0000-4000-8000-000000000002","decision":"resolve","expected_status":"backlogged"}');
 if r->'report'->>'status'<>'approved' or r->'report'->>'admin_reply'<>'Added to the update list.' or r->>'entry' is not null then raise exception 'Resolve without a catalog change failed';end if;
 r=public.review_rule_report('{"id":"01111111-0000-4000-8000-000000000002","decision":"submit","expected_status":"approved"}');
 if r->'report'->>'status'<>'pending' or r->'report'->>'reviewed_at' is not null then raise exception 'Reopening as Submitted failed';end if;
 update public.user_feedback set status='rejected' where id='01111111-0000-4000-8000-000000000002';
 if not found then raise exception 'Reject feedback failed';end if;
 update public.user_feedback set status='in-progress' where id='01111111-0000-4000-8000-000000000002';
 update public.user_feedback set status='new',reviewed_at=null where id='01111111-0000-4000-8000-000000000002';

 begin
  perform public.review_rule_report(jsonb_build_object('id','01111111-0000-4000-8000-000000000002','decision','reject','reply',repeat('x',3001)));
  raise exception 'Oversized reply accepted';
 exception when raise_exception then if sqlerrm='Oversized reply accepted' then raise;end if;end;
end $$;
reset role;
select set_config('request.jwt.claim.sub',current_setting('test.report_user1'),true);
set local role authenticated;
do $$ begin
 if not exists(select 1 from public.rule_reports where id='01111111-0000-4000-8000-000000000001' and status='rejected' and admin_reply='Please use the existing rule.') then raise exception 'Owner cannot read rule decision/reply';end if;
 if not exists(select 1 from public.user_feedback where id='01111111-0000-4000-8000-000000000001' and status='resolved' and admin_reply='Thanks for the details.') then raise exception 'Owner cannot read feedback reply';end if;
end $$;
reset role;
select 'PASS: four-state rule/feedback transitions, status-only resolution, reply retention, reopening, owner isolation and admin-only writes' as validation;
