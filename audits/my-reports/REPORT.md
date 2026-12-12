# My Reports and admin replies

My Account now includes private rule-report and feedback history, with status, original submission, review date and optional admin reply. Rule reports retain Pending/Approved/Rejected; general feedback retains New/In progress/Resolved. Fetches run only when the account section is displayed, in 20-row pages per source, filtered to the signed-in owner even when that user is an admin.

Workshop approvals, edited approvals and rejections accept an optional reply. Feedback status changes and Save reply retain draft replies through refresh/retry and save them with the update. Reply text is escaped and limited to 3,000 characters. Existing reports require no backfill; they display their saved status and have no reply until an admin supplies one through supported future review flows.

## Database rollout

Apply `supabase/migrations/20261212021211_report_replies_and_my_reports.sql` before publishing the browser files. It adds reply columns, a feedback review timestamp, narrowly scoped column grants under existing admin RLS, and reply validation/storage inside the existing atomic rule-review RPC. It preserves the current reviewer and catalog revision checks.

The migration and validation.sql were executed in one transaction ending in ROLLBACK. Owner isolation, denied player updates, denied non-admin reviews, insert-column restrictions, admin rejection plus reply, feedback resolution plus reply, owner readback, and excessive reply length all passed. No persistent schema or report changes were made. Security advisor found no report/RLS findings.

Frontend tests cover bounded owner-specific history queries, session changes during requests, retry after failure, safe reply rendering, pagination, direct/edited review reply forwarding, and existing feedback and account flows. Mobile Chromium test exercised admin rejection/reply, feedback resolution/reply, then My Account visibility without horizontal overflow or JavaScript errors. No live account writes were used in that browser test.


Production rollout: migration applied successfully before the frontend release. Ownership and reply checks passed again against the installed schema inside a rolled-back fixture transaction.
