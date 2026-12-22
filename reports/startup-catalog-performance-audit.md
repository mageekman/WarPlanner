# Startup and catalog performance audit

Audit date: December 22, 2026. Frontend baseline: 0a8e892. Database maintenance was applied on December 22, 2026 as migration 20261222233727. Frontend publication and post-release checks are recorded below.

## Findings

- Supabase security, performance, and health checks completed with no warning-or-higher findings.
- Last-24-hour edge-log aggregates: runtime manifest 267 requests, mean origin time 170.9 ms, p95 651.3 ms; runtime pages 769 requests, mean 242.7 ms, p95 632.6 ms; full Workshop catalog 72 requests, mean 209.8 ms, p95 480.1 ms. All three had zero HTTP 5xx. These are origin response times, not browser startup measurements.
- Prepared runtime catalog: 7,405 entries; 14,327,050 bytes as JSON before compression. A cold load used 15 page RPCs plus one manifest, dispatched in five sequential batches of up to three.
- Warm loads already validate the live manifest and reuse an account-scoped IndexedDB cache. They need no page RPCs when that cache is valid. Retained that consistency boundary.
- Existing partial included/key index is used. A sampled late 500-row aggregate completed in 24.1 ms, and an initial 1,000-row aggregate in 28.4 ms. These are single owner-role read-only EXPLAIN ANALYZE samples, not authenticated production percentiles. An alternative index-only key-page join sampled at 33.4 ms, so no index/query rewrite was shipped based on that experiment.
- The largest JSON field is timingAudit (2,807,026 bytes). Gameplay practice reads only quizEligible and timingKeys; much of the rest is Workshop review evidence and notes.

## Changes implemented locally

1. Cold runtime loading now uses the existing supported maximum of 1,000 rows per RPC: eight page calls rather than fifteen (46.7% fewer page requests at the audited count).
2. Three rolling workers replace fixed batches. A finished request starts the next page immediately without waiting for an unrelated slower request. Pages are reassembled in catalog order.
3. A failure stops dispatching queued pages. Active requests drain before version-change retry, preserving the three-request concurrency ceiling across retries. No partial catalog is published or cached.
4. Version checks, account disposal, cache validation, and required compatibility data remain enforced. Each page must contain exactly the expected number of rows.
5. Added browser-local User Timing entries for account verification, app scripts, account data, apply/render, total startup, and catalog loading. Catalog timing detail records only cache hit, request count, and row count. No identifiers, content, or external analytics are added.

Inspect local diagnostics from browser developer tools:

```js
performance.getEntriesByType('measure')
  .filter(entry => entry.name.startsWith('lyr.'))
  .map(({ name, duration, detail }) => ({ name, duration, detail }));
```

## Staged database payload fix

`supabase/compact-runtime-timing-audit.sql` adds a compact gameplay projection, updates the prepared-entry trigger, compacts existing prepared rows, and changes the manifest version in the same transaction. It retains the full original `rules_catalog` records, including Workshop evidence. Existing quiz eligibility and timing keys remain intact. No account data or RLS policies are changed; new helper execution is revoked from public/anon and granted to authenticated. All functions remain security invoker.

A read-only comparison over all 7,405 live prepared entries measured:

| Metric | Before | Proposed |
| --- | ---: | ---: |
| Uncompressed JSON bytes | 14,327,050 | 11,945,241 |
| Entries | 7,405 | 7,405 |
| Eligibility flags identical | — | Yes |
| Timing keys identical | — | Yes |
| All fields outside timingAudit identical | — | Yes |

Reduction: 2,381,809 bytes (16.6%) before compression. Compressed network savings, authenticated SQL execution cost, and end-to-end startup impact remain to be measured after deployment. The database DDL/update script has not been applied or transactionally exercised against production.

Maintenance uses a 5-second lock timeout and 60-second statement timeout. It briefly serializes source catalog writes while preparing the replacement, allowing ordinary MVCC readers to continue. A source write in flight can cause it to fail rather than wait indefinitely. `supabase/rollback-runtime-timing-audit.sql` restores full prepared data and republishes the manifest. The standard prepared rebuild also preserves optional compaction once deployed.

## Controlled benchmark

The benchmark uses 7,405 synthetic rules, not exported catalog content or real accounts. Simulated page latency is 180 ms + 0.08 ms/row, with an extra 400 ms on the first page; manifest latency is 20 ms. It exercises the actual old/new content loader with the same simulated transport.

| Trial | Baseline | Changed |
| --- | ---: | ---: |
| Cold run 1 | 1,604 ms / 15 page calls | 979 ms / 8 page calls |
| Cold run 2, with other tests running | 1,648 ms / 15 calls | 1,026 ms / 8 calls |
| Warm run 1 | 66 ms / 0 page calls | 65 ms / 0 page calls |
| Peak concurrent page requests | 3 | 3 |

Cold improvement was approximately 38–39% in this simulation. This is not a measured production sign-in improvement and does not model the full 14.3 MB payload or all browser rendering work. Warm-run differences under concurrent testing were noisy; no warm speedup is claimed.

Reproduce from the repository root:

```sh
git show 0a8e892:dist/content.js > /tmp/lyr-content-before.js
node scripts/benchmark-catalog-load.cjs /tmp/lyr-content-before.js
```

## Verification and release

- Full Node suite: 134 test files passed, zero failures.
- Additional focused tests passed after adding timing-diagnostic and compact-quiz parity coverage.
- Coverage includes rolling scheduling, ordered assembly, maximum concurrency, failure drain, warm-cache hits, corruption recovery, changed-version retry, disposed accounts, and own/opponent quiz parity with compact timing audits.
- Syntax checks, build, and whitespace checks passed.
- No real user login was performed; real cold/warm signed-in desktop/mobile timings remain a post-release check using the new local diagnostics.
- Apply the reviewed database maintenance and run its invariants/security checks, then publish the frontend and compare a real cold and warm load. Old cached snapshots will fail the new manifest version and refresh once. There is no need to increase compute based on the current findings.

## Audit boundary

Automatic approval review rejected exporting the full runtime catalog as unnecessary potential disclosure of proprietary rules content. No bulk export was completed. Aggregate SQL measurements, read-only query plans, and synthetic benchmark data were sufficient for this audit.

## Release verification

- Applied migration `20261222233727_compact_runtime_timing_audit` successfully.
- Post-change runtime JSON size: 11,945,241 bytes. Manifest and prepared counts both remain 7,405.
- Before/after gameplay hash (excluding the intentionally compacted audit object): `ef4c5ca9e04795c581539f3f1aa8621c`, unchanged.
- Before/after quiz eligibility/timing-key hash: `f9775c92d9ec716343093e637759bdcf`, unchanged.
- Before/after source key/revision hash: `797e9f5c667893f072ac4c660b7e7ac8`, unchanged.
- Read-only authenticated-role RPC check with a synthetic subject returned exactly 7,405 unique entries across eight 1,000-row page requests, all using one manifest version. No real user session or private account records were used.
- Post-migration Supabase security, performance, and health checks completed with no warning-or-higher findings.
- Auth, runtime catalog, and quiz regression tests passed after application.
