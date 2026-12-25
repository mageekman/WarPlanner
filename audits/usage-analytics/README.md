# App usage tracking — local preview

Approved for release. Migrations `20261225164730_usage_analytics.sql` and `20261225164920_usage_analytics_access_policies.sql` are applied. Sample verification activity was rolled back. Live tracking begins with the static deployment.

## Scope and definitions

Signed-in app activity only. Anonymous login-page visitors are excluded. The dashboard compares Warhammer 40,000 and Age of Sigmar over today, 7, 30 or 90 calendar days in America/Chicago.

- Active users: distinct accounts with any recorded activity in the period, deduplicated across both games for the overall total.
- Guide users: distinct accounts opening/starting a guide. Guide opens include setup; guides started count successful starts.
- Practice users: distinct accounts opening practice or starting a quiz. Quiz sets started count successful starts; opening setup is separate.
- Daily table: distinct active/guide/practice users and quiz starts by calendar day.
- The same person can appear in both game totals. No historical activity is inferred or backfilled.

## Client behavior

`usage.js` is an optional app dependency. Tracking starts only after the verified account is configured. Calls run later in the background, time out after 2.5 seconds and have no gameplay error UI. Navigation/render duplication is suppressed; rapid repeat events are ignored. No third-party script or tracking cookie is used. The standalone admin entry points do not load the tracker. Administrator activity is excluded on both client and server.

Global Privacy Control and Do Not Track disable recording. My Account → Usage privacy provides a per-browser, per-account opt-out. Only the preference is persisted locally, not an analytics identifier. Signing out/account switching cancels queued calls and aborts in-flight requests.

## Database and privacy

The private daily table stores only account ID, day, game, feature, a bounded count and the timestamp used for throttling. No names, emails, IP addresses, browser/device data, full URLs, army lists, searches or rule text are collected by this feature. Account IDs are needed to count people across devices; this is account-linked data, not anonymous data. The Privacy Notice now explains that distinction and the browser choice.

The recording RPC derives the account from auth.uid(); the client cannot supply an account ID or day. Each account/game/feature accepts at most one increment per 30 seconds and 100 per day. AoS recording requires beta membership. Direct client reads/writes are revoked; admin-only aggregate RPCs expose no account IDs. Table RLS remains enabled in the private schema. Account deletion cascades to the records.

The migration enables pg_cron and schedules one daily retention job, deleting activity older than 90 calendar days. Cleanup is outside page requests. Only the aggregate query runs when the admin refreshes or changes the date filter. Changing that filter updates only the usage panel and preserves report reply drafts. A metrics query failure leaves account counts and the inbox usable.

## Validation

All 159 Node test files passed, along with follow-up checks for the optional script loader and usage hooks. Syntax checks, the static build and whitespace checks passed.

- Node tests cover whitelisted payloads, duplicate suppression, privacy signals, opt-out/account cleanup, optional script failure, both quiz hooks and admin metrics access.
- PGlite integration covers both games, distinct users, repeat throttling, administrator exclusion, role denial, deletion and 90-day purge. Its Cron scheduling call is stubbed because PGlite does not load pg_cron. The live pg_cron installation and active daily retention job were verified before release.
- Browser fixtures use synthetic sessions/data on desktop and mobile. They verify date filters, both game panels, reply draft preservation, quiz starts, privacy controls and ordinary-user isolation.
- Preview screenshots in `/workspace/lyr-usage-preview` show sample counts only.

## Deployment after approval

Apply the migration before publishing the static build; verify the installed extension/job, live role protections and aggregate responses. Then deploy the app and dashboard files together. Counts begin after deployment. No marketing analytics or anonymous website-visitor counts have been added.
