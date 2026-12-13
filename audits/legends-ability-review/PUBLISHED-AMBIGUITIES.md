# Published Legends ambiguities

At the owner's request, distinguish source accuracy from whether the published rule works cleanly with current terminology. A confusing rule is no longer held solely for confusion when its text can be verified against GW's publication.

Queried GW's public downloads listing and downloaded seven affected December faction packs. PDF text extraction confirms the complete normalized source effect and the named unit in the official publication for 18 of the 19 remaining holds: 16 Fortification references and the two Grey Knights references. The 16 include shared GSC/Astra listings, not 16 unique active datasheets. `published-ambiguities.json` records official URLs, PDF hashes and effect hashes. Raw PDFs and extracted source prose remain outside the repository.

These 18 now have checked status, no review hold, and a visible notice in expanded rule cards, guide cards and affected unit references:

> Legends rules are not always updated consistently. This published wording may be confusing or use older terminology. Agree how it works with your opponent before the game.

Keep Pistol/Desperate Escape terminology and the named Teleport Assault ability in their study summaries. Do not substitute Close-quarters, hazard rolls or Gate of Infinity. The disclaimer does not grant charge permission or resolve a missing ability definition. Timing questions remain disabled for these rules; phase-neutral reminders do not invent an activation window.

No Foe Shall Stand remains held: the current official download listing did not provide an applicable Custodes publication for comparison, and its community page lacks an activation trigger. This is an evidence gap, rather than a hold merely for awkward writing. Its hold can be lifted with the same disclaimer once official publication wording is verified.

Current total: 839 checked summaries/timings, 510 checked references and one hold, from 1,350 references. Accuracy remains separate from unresolved content permissions. Six attachment-source gaps remain unchanged.

Run `scripts/release-legends-ambiguities.py CSV_DIR OFFICIAL_PDF_CACHE_DIR` after the held-rule follow-up and before finalizing SQL. `ambiguity-baseline.json` preserves the original 19-item queue. Each promotion requires a verified PDF hash and exact normalized effect match; missing evidence does not lift a hold.

All 11 selected test files passed, including application, Legends, attachment and practice checks. Build, JavaScript syntax, Python compilation and whitespace checks passed. SQL batches were regenerated. Nothing published or applied to production.
