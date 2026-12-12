# Unified report and feedback statuses

Both rule reports and general feedback expose exactly four statuses:

- Submitted: sent, but not yet addressed.
- Backlogged: received and added to the update list.
- Resolved: addressed and marked resolved.
- Rejected: reviewed and not accepted.

Existing stored statuses retain their stable values for compatibility: rule pending/approved map to Submitted/Resolved; feedback new/in-progress map to Submitted/Backlogged. Existing data and replies remain intact. The migration adds the missing Backlogged state for rule reports and Rejected state for feedback.

Rule-report filters now include open (Submitted and Backlogged), each individual state, and all. Status & reply updates do not alter catalog rules. Resolve & apply correction still applies a concrete catalog edit atomically; edited corrections can resolve backlogged reports as well as submitted ones. Submitted reopens a report for review. Resolved/rejected reports must be reopened before applying a new correction. Catalog revision checks remain enforced. Existing application snapshots are preserved on later status changes.

Migration `20261212023047_unified_report_statuses.sql` was validated together with validation.sql in a transaction ending in ROLLBACK. All status transitions, status-only resolution, reply retention, reopening, owner-only reads, denied player writes, and reply-length checks passed. The live schema is unchanged pending publication.

Unit tests cover the shared visible labels, all rule-report status actions, filters, no catalog reload on status-only transitions, privacy/session boundaries, draft replies and existing report/feedback flows. A mobile browser test exercised backlog, resolution without applying a rule, filtering, reopening and rejection, followed by My Account report display. No JavaScript errors or horizontal overflow occurred.

Before publishing, apply the migration and rerun validation.sql wrapped in BEGIN/ROLLBACK against the installed schema, then publish docs.


Production rollout: migration applied successfully. Validation passed again against the installed schema in a rolled-back fixture transaction before frontend publication.
