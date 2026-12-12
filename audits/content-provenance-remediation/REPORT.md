# Steps 2 and 3 — scoped credits and eleven-rule payload review

Prepared December 12, 2026. Not published or applied to production.

## Changes

Narrowed CREDITS.md, the public footer, Terms, source-file headers and the licence notice to distinguish CC BY 4.0 enrichment contributions from unresolved core-data scope and underlying third-party rights. Preserved named attribution, source links, modification descriptions and Powered by 40kdc-data credit. Split the public Aeldari manifest into per-directory licence scope and added it to dist so clean builds preserve the correction. Historical audit documents remain historical evidence.

Reviewed all eleven fuller runtime import records. Every one has an existing usable summary; the compact projection preserves that summary, its summary state and timing fields. Removed runtime copies of effect, behavior, trigger, community_notes and other unnecessary original-record metadata for the exact reviewed versions. Retained source IDs and compact ID/detachment/game-mode/profile fields already used by gameplay. Full Workshop source records remain unchanged.

The prepared SQL in supabase/reviewed-runtime-provenance.sql replaces the projection and rebuilds the prepared cache with a new version in one transaction. It uses both exact-summary and source-record fingerprint guards. If either changes, legacy enrichment remains until separately reviewed. The historical bootstrap projection has the same guards. MD5 here is an equality/change guard, not an authorship certificate or security boundary.

## Validation

Read-only evaluation against the production catalog: 11 reviewed; 0 fuller imports left in the proposed output; 11 summaries and 11 sets of remaining gameplay fields unchanged. Local comparison of mechanics enrichment, summary availability and timing fields passed for all eleven. Focused mechanics, practice, timing and runtime-catalog tests passed, as did build, JavaScript checks and diff whitespace checks. No permanent database write was used in validation.

## Limits and follow-up

This reduces unnecessary client distribution; it does not establish rights in the displayed summaries. The eleven summaries include rules terminology and condensed effects, and have not been certified as original or independently licensed. Source permission/close-paraphrase review remains open for all eleven; no claim of legal clearance is made and no summaries were rewritten solely to disguise copying. Workshop records, database history, static source-derived fallbacks and Git history remain outside this runtime minimization.

Deployment requires publishing the static changes and applying supabase/reviewed-runtime-provenance.sql. After deployment, verify runtime_catalog_state changes version, inspect the eleven projected entries, and confirm full Workshop records remain unchanged. No messages to maintainers or rights holders were sent.
