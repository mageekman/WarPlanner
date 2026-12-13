# Legends import preparation

Prepared December 12, 2026 (Wisconsin). Not deployed.

357 source Legends datasheets across 20 factions: 356 new units and one existing Venerable Dreadnought to classify. 352 cite 11th-edition publications; five Adepta Sororitas datasheets cite an edition-0 publication and are flagged for verification. No unmatched/ambiguous unit identities remain in this preparation. Source fingerprints and every resolved identity are included here.

Native source publication IDs determine Legends status. The legend CSV column is background prose and is never used as a boolean. The Workshop CSV importer accepts Source.csv, carries the publication metadata into classification and preserves reviewed unit data during source-only updates. Missing Source.csv produces a warning.

New datasheets contain identities, keywords, available numeric stat profiles, model-count options, source links and 1,350 ability-name references. Full rules descriptions, background, loadout and transport prose are not copied. Those new references have no inferred timings and remain reference-only/source-review flagged, so they cannot masquerade as ready-to-use guide effects or quizzes. Attachments for new units still need source review; bodyguard eligibility is not guessed. The existing datasheet's curated rules remain unchanged. This is catalog coverage, not fully reviewed Legends gameplay coverage.

Generic Space Marine units use shared chapter memberships; chapter-tagged source units stay restricted to the matching chapter plus the base Space Marine catalog. Rules references share the same memberships. Unit search and list details label Legends; imported names ending in [Legends] or (Legends) resolve to the same source unit. Existing exclusions of Legends from allied projections remain in place; this work does not assert allied eligibility.

Validation: every staged row passes content validation. Importer tests verify publication matching, background-column rejection, non-destructive classification and missing-table warnings. Applied staged data to an isolated in-memory catalog to verify source resolution and chapter availability. Legends/importer/list-builder/import-review/practice and existing allied regression suites passed; build, JavaScript checks and whitespace checks passed. No live catalog data was written.

Deploy supabase/import-legends.sql using the authorized database owner, then publish dist/docs changes. The transaction inserts missing stable IDs and merges only classification fields into the existing Venerable Dreadnought. Re-running skips existing insert keys; it is not a general synchronizer for subsequent source changes. Publish must verify counts/source flags and fresh runtime version.

Review permission scope and source summaries before promoting reference cards into gameplay. Source availability and a metadata-only import do not establish legal clearance. See CREDITS.md and the content-provenance audit.
