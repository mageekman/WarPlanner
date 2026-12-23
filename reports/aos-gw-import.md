# AoS GW-app text import

Status: implemented locally; not published. Existing admin-only AoS UI and database access controls are unchanged. No schema change is needed: imports use the existing AoS list JSON storage.

The AoS library now offers **Import GW app list**. Pasted text is parsed into a review draft, not saved automatically. It supports the supplied `Name used/limit pts` format for Seraphon and Stormcast Eternals, regiment headers, General markers, reinforced markers, explicit model-count prefixes, priced units, unpriced faction terrain, optional enhancement/artefact/trait labels, drops, handbook/battlepack metadata and app/data version lines. Unknown priced unit names are retained for review rather than discarded. Other text and selections are retained in notes. The exact original export is also retained.

The supplied Starboi fixture imports as:

- Name Starboi; Seraphon; Swiftfeather Warhost.
- Limit 1,500; stated total 1,260; sum of priced entries 1,260.
- Four entries in the General's Regiment and three in Regiment 1.
- Slann Starmaster marked General.
- Realmshaper Engine retained as an eighth, faction-terrain entry.
- Great Plan heading/options retained in notes.
- General's Handbook 2024-25, Drops 2, App 1.42.0 and Data 514 retained.

The export supplies no model counts; all eight remain unknown. Terrain has no stated point cost, so it remains unknown rather than being assumed free. Imported lists can be saved with these unknown values and the editor makes them visible. Manual unit creation still requires an explicit positive model count. Reinforcement does not infer model or point multipliers.

Import-text recovery is account-scoped on the device, cleared when review begins or the import is cancelled, and removed on account deletion. An unfinished pasted import participates in navigation/sign-out guards. Parser errors keep the text available for correction. Review drafts use the normal saved-list revision/session recovery safeguards.

Validation: the exact user fixture, Stormcast variation, explicit models/enhancements, duplicates, unknown units, point mismatches, line endings/escaped spaces, separators and invalid/unsupported text all passed focused tests. Desktop/mobile synthetic browser checks reviewed, saved and reopened the supplied example, confirming eight entries, 1,260/1,500 points and no guessed model counts. Existing auth/cloud-save/core regressions passed. No production account or list was changed.
