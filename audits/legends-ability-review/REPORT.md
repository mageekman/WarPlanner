# Legends ability review — first checked batch

Seven effects across Autarch Skyrunner, Shadow Spectres, Wasp Assault Walker, Wraithseer, Hornet and Warp Hunter were compared with both the fetched CSV export and their live Wahapedia datasheet pages. All seven export effects matched the live page after HTML/whitespace normalization. sources.json records page/effect fingerprints without reproducing descriptions.

notes.json contains concise teaching summaries, explicit triggers and conditions. The checks preserve the leading requirement, fixed Advance movement instead of a roll, the army-wide per-round CP limit, movement target exclusions and dice, the unengaged/charge restriction for Shade of Twilight, and the distinction between a hit and damage for the two Battle-shock effects. No current non-Legends Autarch wording was substituted for the Legends source.

The three explicitly Shooting-phase effects can enter timing quizzes; four unrestricted event-based effects use Any time and cannot become misleading single-phase timing questions. Event-based effects retain all phases/either turn because the source does not impose an additional phase restriction.

Accuracy and permissions are separate: summaryAudit records the AI-assisted editorial comparison, while rightsReview remains unresolved. These are draft LYR summaries, not legally cleared content or an official rules certification. No messages to rights holders have been sent.

Seven reviewed references are staged for gameplay; 1,343 references remain excluded from active guide effects/quiz answers pending their own review. ledger.csv covers all 1,350 entries with source type, parameters, effect fingerprints, URL, accuracy status and permission status. Repeated ability names are not treated as evidence of identical mechanics. No missing summary was guessed.

Validation: all staged catalog records pass schema validation. Regression checks verify limits, triggers, timing-quiz eligibility, no remaining reference-only quiz answers, and preservation of current source summaries in quiz review. Existing practice and timing tests pass. The prepared database import was regenerated with these seven notes. No database write or site publication was performed.

Reproduce: run scripts/prepare-legends.py with fetched source directory and active catalog identities, then run node scripts/review-legends-abilities.cjs to reapply reviewed notes; the first command intentionally rebuilds the metadata baseline and the second preserves this reviewed layer.
