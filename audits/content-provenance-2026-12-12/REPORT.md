# Learn Your Rules — content provenance audit

Audit date: December 12, 2026. Repository baseline: 38544ce. Production project: WarPlanner / zmhybqzodbpshpnnopvz.

## Conclusion

LYR has useful source tracking, but the evidence does not establish permission for all rules-derived content it distributes. The largest unresolved issue is the scope of the 40kdc licence for core data and the separate rights in underlying Games Workshop material. Existing CC BY credits should be preserved where applicable, but narrowed where they imply blanket coverage. Attribution, accuracy reviews, paraphrasing, account access and an unofficial disclaimer do not independently establish permission.

This is a technical provenance and permission-evidence audit, not a legal determination of infringement, fair use, commercial status, or enforceability. “Needs clarification” does not mean “unlawful.” No content was removed, backend changed, message sent, or site published for this audit.

## Scope and method

- Read-only aggregate queries across all 9,931 shared catalog rows and all 5,914 included gameplay rows; no account records, private army exports, personal rules or customer reports exported.
- Inspected import transformation, prepared-runtime projection, credits, Terms, guide printing, practice generation and build behavior.
- Inventoried 291 tracked files across docs, dist, branding, scripts, fixtures and credits with SHA-256 fingerprints; 71 are in the published docs tree. Inventory labels are triage categories, not automatic authorship findings. Untracked historical artifacts and Git history are not comprehensively inventoried.
- Retrieved the four upstream licence/README files at the exact pinned 40kdc commit; preserved files and fingerprints here. Checked current Wahapedia export and GW legal landing pages for availability. A successful HTTP fetch of a legal landing page is not a full policy review or permission.
- Verified the public Aeldari manifest is accessible and matches the local file. This task does not revalidate every deployed asset or inspect every sentence for copying.
- No exhaustive text-similarity comparison against codices, PDFs, Wahapedia or every historical source was performed. The results below separate source identification from rights clearance.

## Catalog evidence

| Measure | Count | Interpretation |
|---|---:|---|
| Shared stored entries | 9,931 | Includes disabled/archived variants |
| Active gameplay entries | 5,914 | Current runtime publication scope |
| Stored entries with importSource | 9,626 | Source metadata, not licence grants |
| Active entries with importSource | 5,610 | Most gameplay data is source-derived |
| Stored entries with summaryAudit | 7,259 | Accuracy/editorial history, not legal clearance |
| Non-empty importSource.text | 0 | Does not check nested record fields or displayed summaries |
| Stored entries with explicit importSource.commit | 454 | Other rows may resolve through a shared manifest; not proof they are untraceable |
| Stored entries without sourceUrl | 2,324 | Source file/ID may still exist |
| Active entries without sourceUrl | 1,261 | Metadata completion queue, not an infringement count |
| Active entries retaining fuller import records | 11 | Inspect/minimize separately; listed below |

Stored kinds: 7,374 rules, 2,021 units, 469 detachments, 34 factions and 33 steps. Active kinds: 4,415 rules, 1,000 units, 432 detachments, 34 factions and 33 steps.

Source URL host counts across all stored rows: Wahapedia 3,968; GitHub 2,916; official rules site 718; official assets 5; missing/unparsed 2,324. These are per-row sourceUrl values, not exclusive origins or licence classifications. An official correction URL can replace a source URL while the original imported record remains.

No top-level data fields matching licence/copyright/permission/author/provenance were found. Nested authored_by fields exist in 6,961 imported records, but their presence does not establish human authorship or permission. importSource.file/sourceId are populated on 9,626 rows. Directory strings mix full data/core paths with faction-relative paths, so these cannot safely classify every row as core versus enrichment automatically.

## Permission register

| Material / delivery | Evidence | Current classification | Concrete action |
|---|---|---|---|
| 40kdc enrichment | Pinned README explicitly assigns data/enrichment/ CC BY 4.0; LICENSE-DATA names Alpaca Software and contributors | Documented upstream licence for covered contributions, subject to its terms and third-party rights | Preserve attribution, source, licence link, modification notice and applicable reuse rights |
| 40kdc core units, detachments, enhancements, stratagems, attachments and compositions | Same README licence table has no data/core/ row; core files are listed in public Aeldari manifest | Scope needs written clarification; not automatically CC BY/CC0 | Ask maintainers for exact scope at pinned revision and any underlying-rights permissions |
| 40kdc schemas | Pinned README + LICENSE-SCHEMAS CC0 | Documented schema licence only | Keep separate from rules-data classification |
| 40kdc tools | LICENSE-TOOLS MIT plus public deployment attribution provision | Documented software terms; incorporation extent not comprehensively compared | Preserve existing Powered by 40kdc-data credit; include full notice if incorporating substantial tool code |
| GW rules, faction updates, names, characteristics and mission content | Official sources linked in catalog, notes and fixtures; no written GW permission located in inspected material | Third-party rights/legal review required; factual mechanics and protected expression require different analysis | Review representative cards/quizzes against current policy; seek permission where needed, assess alternatives with counsel |
| Wahapedia consultation/imports | Export guidance describes research of mechanics and interface development; no blanket underlying-IP grant established | Source identified; permission scope unresolved | Avoid treating export access as rights clearance; review close prose and bulk reuse |
| LYR teaching copy, timing hints, quiz prompts and summaries | App source, audit notes and transformation functions | Project-created/edited presentation with underlying source dependency; authorship chain not fully documented | Keep authorship/edit records and review close paraphrases, rather than declaring all summaries independently cleared |
| User homebrew, private lists, submitted corrections | Personal-content features and Terms separate private content from shared submissions | Not inspected at customer-record level | Preserve privacy; document contributor permission before promoting third-party material into shared catalog |
| Fonts: DM Sans / Manrope | Eight unmodified WOFF2 files, original OFL notices, source URLs and hashes from local-font audit | Documented SIL OFL 1.1 distribution evidence | Keep notices and comply with OFL if modifying fonts |
| Supabase SDK 2.119.0 | package.json pin and docs/vendor/SUPABASE-LICENSE copied by build | Documented MIT notice for vendored SDK | Preserve notice; this audit is not a full transitive dependency SBOM |
| LYR logos/favicons and legacy WarPlanner PNGs | Branding README and user approval history; no formal asset ownership/permission ledger found | Authorship evidence incomplete | Record creator, generation/edit history, input rights and permission; remove unused legacy files from publication if appropriate |
| Official PDFs / artwork | No tracked PDF or hosted official rulebook PDF identified in inspected docs/dist tree | No bundled PDF found; no claim that all other images are cleared | Keep official documents as links; assess public fixture/repository content separately |

## Priority findings

### P1 — Blanket core-data licence wording exceeds documented scope

CREDITS.md repeatedly associates data/core faction paths with CC BY 4.0. docs/aeldari-source.json and docs/aeldari-data.js also use a blanket CC BY label for mixed core/enrichment-derived content. The manifest is only 1,058 bytes of paths/hashes, not a raw rules dump. Its label is nevertheless imprecise. The local notice LICENSE-40KDC-DATA.txt is an abbreviated notice with a full-licence link, not proof that every source directory is covered.

Resolution: obtain written clarification; then record licences per directory/material and narrow the credits/manifest statement without deleting valid enrichment attribution. Do not relabel uncertain material as public domain or assume permission from maintainers to use rights they do not own.

### P1 — No documented underlying GW permission located

The imported mechanics, summaries, official update text used in maintenance and source-derived fixtures need a qualified scope review. Site-wide disclaimers and the existing rights-complaint contact are useful but do not grant permission. Free access and optional support contributions are not automatic legal exemptions; CC BY itself permits commercial use of covered rights, while other rights remain separate.

Resolution: present counsel/GW with accurate examples of cards, quizzes, unit profiles, source inputs, downloadable guide output and optional support model. Obtain permission where required or redesign/remove uncertain material. Rewriting alone does not guarantee clearance.

### P2 — Provenance metadata is not a permission ledger

There are 1,261 active rows without sourceUrl, although many retain file/ID links. Only 454 stored rows have an explicit importSource.commit. Neither summaryAudit nor sourceDigest means licence review. Current import provenance(raw,file,text) records raw input and a source name/ID but no licence, permission reference, retrieval date or immutable revision automatically.

Resolution: create a separate administrative ledger with source URL, exact revision/date/hash, original author/rightsholder where known, licence scope, modifications, permission evidence, review owner/status and publication decision. Attach several source references where a correction and an original import have different origins. Keep this separate from player-facing accuracy flags.

### P2 — Source material exists beyond visible guide cards

rules-import.js preserves a copy of raw input in importSource.record. Stored records include effect, trigger, community_notes and other nested fields; an empty importSource.text therefore does not prove no prose exists. Prepared runtime strips summaryAudit and minimizes most records but retains 11 fuller imports. Login requirements are access control, not permission. Public JS bundles and tracked fixtures also require review; an unused file in docs remains downloadable. build.py copies files without pruning obsolete published files.

Resolution: review the 11 records first, then compare displayed summaries/conditions, nested retained strings, static fallbacks, fixtures and exports against source text. Minimize client payloads where not needed, and inspect before removing anything required for mechanics. Plan rights retention/removal across database history and public Git history as well as current UI.

### P2 — Asset provenance needs a durable record

Current branding metadata describes a vector interpretation of the approved lyre-and-sword concept, but does not identify all creator/input permissions. Older WarPlanner images are still in docs. No conclusion is made that these assets are infringing.

Resolution: maintain an asset register; mark which are actually referenced and which can be retired; retain font/SDK notices. Do not introduce official faction art/symbols on the assumption that current branding review clears them.

## Eleven fuller runtime import records to inspect first

- `rule:expanded-adrenal-infusions-eldritch-raiders-aeldari` — Aeldari: Adrenal Infusions; sourceUrl: missing.
- `rule:expanded-exotic-munitions-eldritch-raiders-aeldari` — Aeldari: Exotic Munitions; sourceUrl: missing.
- `rule:expanded-impeding-fire-eldritch-raiders-aeldari` — Aeldari: Impeding Fire; sourceUrl: missing.
- `rule:expanded-no-prey-too-big-eldritch-raiders-aeldari` — Aeldari: No Prey too Big; sourceUrl: missing.
- `rule:expanded-nomads-of-the-hidden-way-path-of-the-outcast-aeldari` — Aeldari: Nomads of the Hidden Way; sourceUrl: missing.
- `rule:expanded-ruthless-killers-eldritch-raiders-aeldari` — Aeldari: Ruthless Killers; sourceUrl: missing.
- `rule:expanded-veterans-of-the-void-eldritch-raiders-aeldari` — Aeldari: Veterans of the Void; sourceUrl: missing.
- `rule:expanded-yriels-own-aeldari` — Aeldari: Yriel’s Own; sourceUrl: missing.
- `rule:psychic-dominion-grand-coven-thousand-sons` — Thousand Sons: Psychic Dominion; sourceUrl: https://github.com/wn-mitch/40kdc-data.
- `rule:regenerating-monstrosities-thousand-sons` — Thousand Sons: Regenerating Monstrosities; sourceUrl: https://github.com/wn-mitch/40kdc-data.
- `rule:walker` — Aeldari: Crystalline Targeting; sourceUrl: missing.

These are candidates for inspection, not confirmed copied prose. They remain fuller because the runtime transformation treats rules lacking summaryAudit differently. Shared compact import records on other entries may still contain profiles/IDs, and displayed summaries are outside this particular count.

## Recommended order of work

1. Send the prepared clarification request to 40kdc maintainers after operator review. No message was sent by this audit.
2. Narrow blanket licence claims and introduce the permission ledger; retain valid credits. Obtain legal review of sample content and intended financial-support use.
3. Review the 11 fuller runtime records and all public source-derived bundles/fixtures for unnecessary prose and source specificity.
4. Complete source metadata by faction (see faction-provenance.csv). Missing URLs alone should not trigger deletion.
5. Record brand-asset provenance and remove only confirmed-unused published assets after checking references.
6. Establish a review gate for future imported/shared content and rerun metadata checks on each catalog release.

## Files accompanying this audit

- catalog-aggregate.json: whole-catalog counts and source hosts.
- catalog-detail.json: active per-faction metadata coverage, 50 missing-pin/URL examples, and the eleven runtime records.
- faction-provenance.csv: sortable active faction coverage. Empty faction denotes faction records; * denotes shared/core scope.
- file-inventory.csv: tracked-file inventory with bytes and SHA-256; current tree only.
- upstream-README.md.txt, upstream-LICENSE-*.txt and upstream-retrieval.json: exact pinned permission evidence and hashes.
- current-source-checks.json: fresh HTTP/source fingerprints, not a legal-policy interpretation.
- NEXT-STEPS.md: checkable remediation tasks and unsent request drafts.

Previous evidence: audits/privacy-and-content-2026-12-11/LICENCES.md and REPORT.md. Font remediation is now published, superseding that historical audit's external-font finding. This report does not modify or certify the Privacy/Terms pages.
