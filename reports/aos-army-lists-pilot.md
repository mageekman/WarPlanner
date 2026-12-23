# AoS army-list pilot

Status: admin-only release. Database migration `20261223214458_aos_army_lists_admin_pilot` applied before frontend publication.

## Available

- AoS homepage Army Lists tile and navigation entry open a separate AoS workspace.
- Create Seraphon and Stormcast Eternals lists with name, points limit, formation and list notes.
- Search/choose from 59 starter unit names and reference links, or enter an unlisted unit marked for review.
- Enter explicit model counts, whole-unit points, regiment/group, reinforcement, general, enhancement/artefact and equipment notes.
- Duplicate units or lists, edit, save, reopen and delete lists.
- Points totals identify unknown values and over-limit totals without claiming full legality validation. Reinforcement does not guess or multiply points/models.
- Unit rules, eligibility restrictions, automated current points, warscroll profiles and import-format support are not claimed by this iteration. Guided Play, quizzes and custom rules remain Coming soon.

## Storage and security

AoS uses its own `aos_army_lists` and `aos_deleted_army_lists` tables, while reusing the established cloud-list write/session/revision/recovery machinery. The existing 40K table names and behavior remain the default. All AoS queries are owner-scoped. The staged RLS policies require both the authenticated owner and a row in `site_admins` for every read/write. Anonymous users have no table grants. New functions are security invoker, with direct execution revoked from public/anon/authenticated.

List IDs and data include AoS identity; server CHECK constraints reject a 40K game marker, unsupported factions, invalid basic roster shape, excessive unit counts and invalid limits. The storage contract matches the existing revision checks. Tombstones prevent stale drafts from resurrecting explicitly deleted lists; account deletion cascades safely without recreating markers for a removed parent user. No existing 40K rows are migrated or rewritten.

Draft recovery is local and account-scoped. An explicit Save is required for cloud persistence. Pending/unconfirmed saves cannot be discarded silently. Failed saves retain the draft and allow retries. Game navigation/sign-out respects unsaved AoS changes. Late responses after account changes are ignored and the previous service is disposed.

## Sources and coverage

`dist/aos-unit-index.js` contains only names and URLs from a selected subset of the AoS 4th-edition reference faction indexes. It includes no points, model counts, ability text or images. The index is a lookup convenience, not a completeness/current-legality guarantee. Points, model counts and list selections must be entered from the user's current source. Provenance scope is recorded in CREDITS.md.

## Validation

- Core tests cover both factions, cross-game/source rejection, unit duplication, unknown points and explicit model counts.
- Existing cloud-save tests plus the AoS scope test verify that AoS requests only its own tables.
- Auth tests verify that the workspace receives the verified account ID and loaded admin status, and is not initialized after failed account verification.
- Browser checks include a forced failed save, blocked discard of an unconfirmed write, successful retry, and at 390px and 1440px use synthetic accounts/storage to exercise create/save/reopen for both factions, duplication/general behavior, draft recovery, deletion, account isolation and non-admin denial. No production account or private data is used.
- Staged SQL executed in a temporary PGlite 0.6.4 PostgreSQL runtime: owner/admin RLS, other-account isolation, ordinary-user/anonymous denial, attempted owner reassignment, revision mismatch, deletion markers, resurrection rejection, wrong-game rejection, auth-user deletion cascade, and unchanged 40K table all passed.

Reproduce the independent storage-policy test with a pinned PGlite package installed outside the production app:

```sh
npm install --prefix /tmp/lyr-aos-postgres-test --ignore-scripts --no-audit --no-fund --save-exact @electric-sql/pglite@0.6.4
node scripts/test-aos-storage.cjs /tmp/lyr-aos-postgres-test/node_modules/@electric-sql/pglite
```

Production deployment still requires applying the reviewed SQL through the normal Supabase migration workflow and checking RLS on the deployed project. The local Postgres check does not certify every Supabase deployment setting.

The browser smoke test is preserved in `scripts/test-aos-list-browser.cjs`. It uses a mock storage transport and synthetic accounts, and requires a separately installed Playwright module plus Chromium. Set `PLAYWRIGHT_MODULE` and `CHROMIUM_PATH` if they are not available under their default names/paths.

## Deployment verification

The production migration applied successfully. RLS is enabled on both new tables, with four owner/admin policies on lists and two on deletion markers. Anonymous table SELECT is not granted. Supabase security, performance and health checks completed without warning-or-higher findings.

A transactional live-database check exercised admin create/read/update/delete, deletion markers, rejection of a resurrected deleted ID, and non-admin read/write denial. All temporary test writes were rolled back. The browser tests use synthetic accounts; no interactive user Google/password sign-in was performed for this release.
