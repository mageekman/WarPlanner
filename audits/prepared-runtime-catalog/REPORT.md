# Prepared runtime catalog

Implemented as `supabase/migrations/20261212025841_prepared_runtime_catalog.sql`. It has been tested transactionally but is not installed persistently or published yet.

## Behavior

- Compact gameplay entries are prepared once during migration and thereafter only when their source record changes.
- A singleton stores the version, active count and excluded keys. Reads no longer scan the full source catalog to calculate a version.
- Source insert/update/delete triggers prepare only affected entries. A statement trigger publishes the new version after the entry changes, in the same transaction. Version publication takes a row lock before calculating current totals, so another publisher's committed changes are included.
- Stored entries are indexed by key, including a partial index for active entries. Existing RPC names, parameters, format 1 payload, ordering, exclusions and client version-mismatch retry semantics are preserved.
- A source TRUNCATE reset clears prepared entries and publishes an empty manifest. The owner maintenance script `supabase/rebuild-prepared-runtime-catalog.sql` reconstructs the prepared data after a deliberate projection-format change or repair.
- Workshop full records and provenance remain in rules_catalog; personal rules stay in their existing account-private store. Browser cache scoping is unchanged.

## Permissions and integrity

New tables have RLS enabled and anonymous access revoked. Signed-in users can read shared prepared data. Writes require both existing admin membership and an executing database trigger. Neither regular users nor admins can directly forge a cache entry/version through the table API. Trigger functions run as SECURITY INVOKER, with execution grants revoked and an empty search path; they do not elevate privileges.

The one-time backfill holds a source-table SHARE ROW EXCLUSIVE lock, which blocks conflicting source writes but permits ordinary reads. Migration initialization and all cache/source edits are transactional. Existing source history and revisions remain intact. Source edits still incur projection work for the affected record and a scan of compact key/inclusion metadata at version publication; this work has moved away from every sign-in/page request.

## Measurements

Read-only authenticated database timings from two rolled-back validation runs:

| Operation | Previous implementation | Prepared implementation |
|---|---:|---:|
| 500-row page, run 1 | 543.665 ms | 24.713 ms |
| 500-row page, run 2 | 452.246 ms | 24.980 ms |
| Manifest, run 2 | 2421.986 ms | 1.080 ms |
| Entire 5,914-entry active catalog | Not benchmarked | 269.165–282.455 ms |

These are server-side SQL timings for this database and test workload, excluding browser startup, network transfer, simultaneous public requests and frontend rule application. They do not establish an end-to-end speed guarantee or prove that no timeout can occur under load.

## Validation

`validation.sql` checks every source row against its prepared equivalent, complete paging, metadata counts, disabled/shared/Combat Patrol exclusions, stale-version rejection, page input validation, normal-reader permissions, admin trigger-only writes, authenticated source inserts/edits/bulk changes, enable/disable, history preservation and owner deletion/reset handling. It uses fixtures under BEGIN/ROLLBACK and leaves no production records or schema changes behind. A final run also rebuilt the cache after the reset with the maintenance script (transaction wrappers removed inside the enclosing rollback), then compared the rebuilt count and gameplay data to the source.

All checks passed. The existing runtime-catalog, content and admin-cache suites passed (9 + 24 + 8 cases); build and whitespace checks passed. The existing client requires no JavaScript or HTML changes.

## Activation

Apply the migration as one database transaction when publication is authorized. Rerun validation.sql wrapped in BEGIN/ROLLBACK against the installed schema, verify advisors and current timings, then commit/push the migration and documentation. The UUID version changes once at rollout, causing each browser's old md5-version cache to refresh automatically. Run the owner maintenance script whenever runtime_catalog_data() is intentionally changed afterward.


Publication: the migration was applied successfully. Integration validation passed again against the installed schema in a rolled-back fixture transaction before releasing the changelog.
