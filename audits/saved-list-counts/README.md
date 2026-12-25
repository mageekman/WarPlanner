# Saved-list totals — local preview

Approved for release. Migration `20261225200942_admin_saved_list_counts` is applied. Live verification confirmed both game totals and owner counts, preserved existing usage metrics and denied regular/anonymous access. No lists were modified.

The dashboard shows the number of currently saved army lists and distinct accounts with lists, separately for Warhammer 40,000 and Age of Sigmar. Totals come from `saved_army_lists` and `aos_army_lists`, counting only rows/owner IDs. No army JSON, names or imported content is returned.

Both existing tables lack a creation timestamp. This change deliberately avoids adding one or inventing historical creation dates. These are current, all-date totals: imported/copied lists count as separate saved lists, edits do not increase the count, and deletion reduces it. Admin lists and accounts opting out of activity tracking remain part of these operational totals, as explained in the UI.

There are no new client requests or list-save hooks. The normal app, telemetry module, save paths and database list tables are untouched. The existing admin usage RPC is extended with one private, admin-checked aggregate, so it does not add a separate dashboard request either. Counts are fetched only on an admin load/refresh/date change; there is no polling.

A read-only live EXPLAIN ANALYZE of the two-table aggregate measured **0.969 ms execution** against 751 40K lists and 3 AoS lists at the time of inspection, with no temporary reads/writes. This is a snapshot, not a guarantee for all future load. Existing primary-key indexes support the owner/count scan. No indexes or triggers are added to the list tables, so no extra write work is introduced.

The migration creates a security-definer aggregate in the non-exposed private schema, with an explicit authoritative admin check and fixed empty search path. The public dashboard function remains invoker-only. Anonymous execution is revoked. Existing list RLS and client grants are unchanged. Both game totals are present even when zero.

Validation:
- Local PGlite: both game totals and owners, repeated edits, copied lists, deletion/zero totals, consistency across date selectors, existing usage fields and anonymous/ordinary-account denial.
- Desktop/mobile browser fixture: counts appear, refresh picks up new totals, date selection preserves an in-progress report reply, no horizontal overflow, existing Workshop navigation still works.
- Relevant Node tests, syntax checks, static build and whitespace checks.

Apply the approved migration before deploying the admin JavaScript/CSS. No changes to normal app files are needed.
