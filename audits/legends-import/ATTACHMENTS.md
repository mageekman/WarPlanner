# Legends attachment follow-up

All 65 active Legends units with Leader or Support were checked against their live Wahapedia datasheet pages. Added 156 explicit bodyguard links across 59 units. Source URLs, page hashes, resolved IDs and faction availability are recorded in `attachment-review.json`; source prose is not copied into the catalog.

Only the explicit bodyguard list is used. Character names in exception paragraphs are not bodyguards. Exalted Champion receives the canonical Support reference so the list builder uses its Support role. Disabled GSC aliases retain canonical Astra attachment IDs; runtime Brood Brothers projections continue to apply their existing restrictions.

Six variants have Leader listed but no attachment section on the source page:

- Chaos Daemons: Chaos Lord on Juggernaut, Chaos Lord on Steed of Slaanesh, Sorcerer on Steed of Slaanesh.
- Death Guard: Chaos Lord on Palanquin of Nurgle, Sorcerer on Palanquin of Nurgle.
- Thousand Sons: Chaos Lord on Disc of Tzeentch.

Their attachment lists remain empty with an explicit review flag. No targets are inferred from another faction's version. Four Chaos Daemons Lord/Sorcerer variants have only CSM bodyguards in their explicit lists; these IDs are recorded without creating faction access or unlocking new units. Mixed local/external options likewise remain subject to the list builder's faction checks.

To rebuild from a source cache, run `python scripts/review-legends-attachments.py CACHE_DIR CATALOG_IDENTITIES_JSON` after the ability-review scripts, then `node scripts/finalize-legends-import.cjs`. The cache must contain `sources.json` and per-unit HTML files; page hashes are verified before use. A complete baseline rebuild must also rerun this step.

Nine targeted regression test files passed. No production database writes or publication occurred.
