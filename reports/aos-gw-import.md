# AoS GW-app text import

Status: admin-only modal-flow release. Existing admin-only AoS UI and database access controls are unchanged. No schema change is needed: imports use the existing AoS list JSON storage.

The AoS library offers **Import list**, using the same native-dialog presentation and paste → Review army → Use this army flow as 40K. Parsing and reviewing do not save anything. The user explicitly confirms Use this army to save and open the roster; Edit list before saving instead opens the existing draft editor. It supports the supplied `Name used/limit pts` format for Seraphon and Stormcast Eternals, regiment headers, General markers, reinforced markers, explicit model-count prefixes, priced units, unpriced faction terrain, optional enhancement/artefact/trait labels, drops, handbook/battlepack metadata and app/data version lines. Unknown priced unit names are retained for review rather than discarded. Other text and selections are retained in notes. The exact original export is also retained.

The supplied Starboi fixture imports as:

- Name Starboi; Seraphon; Swiftfeather Warhost.
- Limit 1,500; stated total 1,260; sum of priced entries 1,260.
- Four entries in the General's Regiment and three in Regiment 1.
- Slann Starmaster marked General.
- Realmshaper Engine retained as an eighth, faction-terrain entry.
- Great Plan heading/options retained in notes.
- General's Handbook 2024-25, Drops 2, App 1.42.0 and Data 514 retained.

The export supplies no model counts; all eight remain unknown. Terrain has no stated point cost, so it remains unknown rather than being assumed free. Imported lists can be saved with these unknown values and the editor makes them visible. Manual unit creation still requires an explicit positive model count. Reinforcement does not infer model or point multipliers.

Import-text recovery is account-scoped on the device, retained while reviewing, then cleared after a confirmed save, transfer to the list editor, or confirmed cancellation, and removed on account deletion. An unfinished pasted import participates in navigation/sign-out guards. Parser errors keep the text available for correction. Review drafts use the normal saved-list revision/session recovery safeguards.

Validation: the exact user fixture, Stormcast variation, explicit models/enhancements, duplicates, unknown units, point mismatches, line endings/escaped spaces, separators and invalid/unsupported text all passed focused tests. Desktop/mobile synthetic browser checks reviewed, saved and reopened the supplied example, confirming eight entries, 1,260/1,500 points and no guessed model counts. Existing auth/cloud-save/core regressions passed. No production account or list was changed.


## Modal-flow update

- The popup lives outside the page render tree, so a page refresh does not destroy the pasted text or dialog focus. It uses the 40K import/review styles with AoS gold accents and AoS-specific faction, formation, regiment, General and enhancement labels.
- Review shows every entry, totals, unknown values, warnings and unmatched starter-index names. Editing the pasted text invalidates the previous review. No model counts or rules are inferred.
- Native modal focus trapping, accessible labeling, Escape, close and Cancel are supported. Confirmed cancellation returns focus to the current page's import button/editor/roster action. On phones the dialog scrolls within the visible viewport and its confirmation actions remain reachable.
- Failed or unconfirmed saves retain the same draft/list ID and show Retry saving. Closing cannot discard an unconfirmed cloud write; users can retry or continue in the editor. Late save completions are ignored after the account epoch changes.
- Pasted imports recover in a modal after reload, including when startup lands on the homepage. Recovery loads AoS storage only when there is an unfinished AoS import; load failures have a retry action and can still be cancelled.
- The importer remains admin-only; it writes only the existing AoS tables. 40K parsing, lists and dialogs are unchanged. No migration or production-data operation is needed.
- Synthetic checks at 390px and 1440px cover manual editing, modal review and confirmation, revised text, invalid exports, no write before confirmation, failed-save retry, blocked loss of an unconfirmed save, text/review recovery, homepage recovery, Escape/focus, list CRUD, account isolation and non-admin denial. Relevant import/core/cloud/app/auth regression checks also pass.
