# Optional email updates — local preview

Approved for release. Migration `20261225223542_email_update_preferences.sql` is applied. Existing accounts were verified to remain opted out. Live preference/unsubscribe tests used a rolled-back transaction. No production accounts were created and no emails were sent.

## User experience

- Email/password signup has an optional checkbox, unchecked by default, shown only in signup mode. The purpose is occasional Learn Your Rules news and feature updates planned for future use.
- Google signup can carry an explicitly checked choice through a short-lived, matched, same-browser return marker. Unchecked/default Google flows do not opt in. Expired/unmatched markers cannot subscribe an account; the marker is removed from the URL and browser storage without changing existing navigation history.
- My Account → Email updates is a separate settings page with the same checkbox, Save and an explicit Unsubscribe button when opted in.
- Accounts that exist when the migration runs start unsubscribed and see a homepage banner in both games. The checkbox starts unchecked. Closing the banner never subscribes anyone, even if its checkbox was checked. Choosing Save with it unchecked records the notice as addressed while keeping updates off.
- Preference and dismissal are stored with the account and survive reloads/devices. New accounts do not receive the existing-account banner.
- Auth/account and security emails are separate and unchanged. The Privacy Notice describes the new data and choices.

Preference loading runs after the app has opened. It is not part of startup's critical Promise.all, and its optional script can fail without blocking the app. Responses update only the banner/settings slots rather than rerendering the guide. Save errors preserve the checkbox choice; account switching/logout aborts pending work and ignores late responses. Each RPC checks the expected account ID against auth.uid().

## Server model

Preferences, consent history and hashed unsubscribe tokens live in a non-exposed private schema. RLS and explicit deny policies are enabled; direct client table/sequence privileges are revoked. Account deletion cascades to all three tables. No account email is duplicated in the preference rows.

The signup trigger only reads the initial boolean checkbox and exact consent version from signup metadata. These metadata fields are user-controlled consent input, **never an authorization source**. There is intentionally no auth-user UPDATE trigger: old signup metadata cannot resubscribe someone who later opts out. Existing accounts are backfilled off, regardless of metadata. The trigger is installed before the backfill to avoid missing a signup between the two steps.

The consent version is `email-updates-v1`: “Email me Learn Your Rules news and feature updates.” Accepted choices retain server timestamps and source; real on/off changes append consent history. Saving an unchanged choice does not invalidate existing unsubscribe links. No mailing-list provider, newsletter job or sender is enabled.

## Future email integration

A future sender must use the authoritative preference table rather than signup metadata. The admin-only `prepare_email_update_recipient` RPC refuses unsubscribed, deleted and unconfirmed accounts. It returns the account's current confirmed email and a relative unsubscribe path for a future email. Calling this helper does **not** send an email. A future send pipeline must still check consent at send time and integrate the provider's required sender/unsubscribe headers and delivery suppression.

Unsubscribe tokens use native random UUID generation and native SHA-256 hashing; only hashes are retained. The public unsubscribe operation is isolated in its own non-exposed function schema so anonymous callers receive no access to the existing private schema or its tables. A token can only disable optional updates, never sign in or change other account details. Links remain usable while their consent revision is current; old links cannot override a later explicit re-subscription. Repeated unsubscribe clicks are idempotent.

`email-preferences.html?token=...` works without signing in, strips the token from the visible URL, uses a no-referrer policy and requires the user to press Unsubscribe. Loading a GET link alone makes no preference change, reducing accidental changes by email scanners. This is a confirmation page, not an RFC 8058 mail-provider POST endpoint. A future bulk sender must add that endpoint if its provider requires it.

## Checks

All 160 Node test files passed, plus follow-up tests for preference failures and signup/auth flows. Syntax checks, static build and whitespace validation passed.

- Local PGlite: off-by-default signup and existing-account backfill, strict metadata choice/version, ownership checks, persistent dismissal, opt-in/unsubscribe, confirmed-recipient checks, token hashing, anonymous unsubscribe, idempotence, stale-link protection and deletion.
- Unit tests: default-off signup payloads, mode changes, matched/expired Google intent, account isolation, failed preference requests, optional-loader behavior and confirmation-only unsubscribe page.
- Real browser UI with sample backends: desktop/mobile signup off/on, Google intent, both-game banners, dismiss/decline/opt-in across reloads, account settings/unsubscribe, no horizontal overflow and public unsubscribe confirmation/invalid/stale links.
- No real signups, Resend sends or production preference changes were performed.

## Deployment after review

Apply the migration before publishing the static build. Verify the auth-user trigger and private/public function grants, zero opted-in existing accounts, and ordinary-account isolation. Deploy signup/app assets and the new unsubscribe page together. Existing sessions see the notice after refreshing into the new app. Keep future email sending disabled until its separate sender flow is built and reviewed.
