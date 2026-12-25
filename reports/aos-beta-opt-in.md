# AoS opt-in beta access

25 December 2026. **Opt-in beta release implementation.** This replaces the invitation idea with voluntary self-enrollment. Existing administrators retain their existing access; joining the beta never grants administrator permissions.

## User flow

- Signed-in users see a homepage link and a dedicated **My Account → Age of Sigmar beta** page.
- The page explains incomplete coverage, possible bugs, separate 40K lists, local guide progress and how to report problems. Joining requires an explicit checkbox acknowledgement.
- Confirmed membership enables the game switch, army lists/imports, Guided Play/Learn to Play and practice quizzes. AoS pages are labelled Beta. Custom Rules remains Coming soon.
- Leaving first checks for unfinished edits and flushes pending saves. A failed flush does not remove membership. Successful opt-out returns the current game preference to 40K and removes AoS access; saved AoS lists and local guide progress are retained for rejoining.
- Enrollment persists across devices. Game preferences remain account/device scoped. Local storage notifications cause a backend recheck across tabs; local flags and editable identity metadata never grant membership. Session refreshes recheck at most once per minute, and switching into AoS always rechecks.

## Storage and access

The migration adds `aos_beta_memberships`, containing only the account ID, acknowledgement version (`aos-beta-v1`) and a database-generated join timestamp. Members may read, join or leave **their own** membership. They cannot update timestamps/versions, enroll another account, or modify administrator records. Leaving deletes the membership record; account deletion cascades it. The Privacy Notice documents the new optional record.

AoS list and tombstone policies retain ownership checks and now accept either existing site-admin membership or a current beta membership. Non-members and anonymous clients remain denied. Update policies check both existing and resulting ownership; deletion markers remain trigger-only, and deleted-list resurrection stays blocked. No 40K table, policy, list or report status is changed. No security-definer function or privileged client key is introduced.

Authorization is loaded alongside the existing account startup requests, with a bounded timeout. An unavailable optional beta lookup leaves ordinary users on 40K and offers a retry rather than failing the whole login. Existing admin access remains available. Late responses and disposed account services cannot unlock another session.

The main loader also now loads `aos-faction-selections.js` before the selection adapter; the earlier standalone browser harnesses included it manually, while the full app loader omitted it.

## Validation

- Thirteen membership-service contracts cover explicit acknowledgement, version checks, durable enrollment, owner isolation, duplicate enrollment, load coalescing, timeouts/failures, opt-out, stale sessions, admin fallback and preference spoofing.
- Local PostgreSQL/PGlite checks exercise real RLS and column privileges: anonymous/non-member denial; self-only membership and list CRUD; server timestamp/version protection; no administrator grants; safe opt-out/rejoin; tombstones, anti-resurrection and account-deletion cascades; 40K isolation. Synthetic editable user metadata is deliberately set to fake beta/admin flags and grants no access.
- Full-app Chromium workflows at 390px and 1440px exercise the required acknowledgement, joining, actual reload/game switching, importing and saving a list, reloading it, opening its guide, completing a quiz answer, pending-save failure during opt-out, leaving, rejoining and recovering the list, and switching to another account with forged local preferences. Both have no page errors or horizontal overflow. Workshop access stays unavailable to participants.
- Existing AoS, auth, account, navigation, game preference, loader and cloud-session regression suites are checked. Production syntax/build and source/build consistency checks are required before release.

## Release sequence

1. Apply `supabase/migrations/20261225052650_aos_beta_opt_in.sql` to the existing project. It does not enroll anybody or change any administrator membership.
2. Verify production grants and policies, then publish the corresponding static build. Do not grant administrator access to testers.
3. Check a real ordinary account can explicitly join, switch games, save and reopen its own AoS list, leave, and rejoin. Verify another unjoined account remains closed. No real account was enrolled during local testing.

The operator has approved this release. Earlier AoS coverage changes are included. Preparation tests used synthetic accounts; live deployment verification is performed as part of publication.

## Beta feedback entry point

The AoS homepage links directly to the existing feedback dialog. Submissions enter the existing Rules Workshop feedback inbox as Submitted and display an Age of Sigmar beta label. A minimal game/source routing tag is retained even when optional technical diagnostics are disabled; browser/device details remain opt-in. AoS feedback does not attach unrelated 40K army context. No additional report table or message-delivery integration is introduced.

Production migration verification: applied as `20261225052650_aos_beta_opt_in`. AoS lists, deletion markers and beta memberships retain RLS. Anonymous membership access, membership UPDATE and caller-supplied join timestamps remain disallowed. Supabase security advisors reported no notices after application.
