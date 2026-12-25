# Standalone admin workspace — preview

Approved for release on December 25, 2026. Database migration `20261225152204_admin_workspace` has been applied. Screenshots use synthetic counts and feedback, not account data.

## Routes and loading

- `admin.html`: session verification, authoritative `site_admins` lookup, aggregate counts and a paginated reports/feedback inbox.
- `rules-workshop.html?game=wh40k`: existing 40K editor and catalog, loaded on demand.
- `rules-workshop.html?game=aos`: searchable AoS core/faction/formation/unit/selection rules, with revision-checked corrections and history.
- Admin links appear in both games. Legacy app `#/admin` links redirect to the standalone dashboard. The app view is reset before redirecting so returning to the app does not reopen the dashboard.
- No dashboard JavaScript/CSS or metrics calls in the player entry point. Admin accounts no longer start inbox polling while using the app. Guide quick-edit remains available.
- AoS corrections load only when an eligible account opens the AoS guide or quiz. Corrections reset with the account/beta context; they do not change stable rule or unit-instance keys. Existing running quiz sessions keep their questions.
- No visitor/page-view analytics added. Counts are accounts, confirmed emails, new accounts today in America/Chicago, active AoS beta members and Submitted items.

## Inbox

Both games share game/type/status filters, 25-item server-side pages, replies and Submitted/Backlogged/Resolved/Rejected states. Changes compare the previous status and reply to avoid overwriting another review. Resolving an inbox item does not silently apply a rule correction. A rule report's Workshop link opens its proposed edit; save the correction, then return to the inbox to resolve/reply.

The migration also allows the existing AoS feedback game/source tags through the database context constraint. New feedback includes the game tag even without optional browser diagnostics. Contact details and reporter IDs are not included in the dashboard response.

## Access and database

`supabase/migrations/20261225152204_admin_workspace.sql` prepares admin-only aggregate/inbox RPCs, status/reply review and AoS correction storage/history. Private security-definer functions check `auth.uid()` against `site_admins`; public wrappers are invoker functions. Anonymous execution is revoked. AoS reads require beta membership or administrator access. Direct client writes to corrections/history are revoked. Saves check revision and preserve prior entries in history.

The separate entry points isolate client startup/rendering, not the database server. They still share Supabase. The dashboard refreshes on demand rather than polling, and opening it does not load gameplay, lists or either full rule catalog.

## Verification

- Desktop (1440px) and mobile (390px) browser flows using a mock backend: dashboard game filters, status/reply saves, game selector, 40K catalog loading, AoS correction saves, logout and non-admin denial despite forged profile metadata. Dashboard did not request the app bundle or either catalog.
- Full player app fixture on desktop/mobile: administrator account does not query the admin inbox; dashboard bundle stays unloaded; AoS practice still opens.
- Local PGlite SQL integration: aggregate totals, legacy/WH40K/AoS classification, pagination, stale review rejection, anonymous/non-admin denial, beta read access, direct-write denial, AoS revision conflicts and history.
- Node tests: admin service authorization, lazy and account-scoped corrections, stable catalog keys, guide/quiz correction propagation and clue redaction; existing report queue harness explicitly selects its admin context.
- Full Node suite: **158/158 test files passed**. Syntax checks, static build and `git diff --check` passed.

Reproduce browser checks with `PLAYWRIGHT_MODULE` pointing to the installed Playwright module. Reproduce SQL checks with `PGLITE_MODULE` pointing to the installed `@electric-sql/pglite` module. Neither harness contacts production.

## Deployment order

Apply the migration before deploying the new static files. Deploy both new HTML entry points and associated assets from `docs/`. Then verify live authorization, metrics and existing user report history without submitting synthetic reports to production.
