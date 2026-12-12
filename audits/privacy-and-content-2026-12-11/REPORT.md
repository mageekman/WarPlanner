# Privacy and content audit — draft legal pages

## Delivered

- Public static Privacy Notice and Terms of Use drafts at privacy.html and terms.html, reachable before login through footer links.
- Operator-provided contact info@learnyourrules.com and Wisconsin, USA. Service identified by brand because no legal entity/person name was supplied.
- A 13+ service policy with higher local consent requirements and parent/guardian involvement for minors. It is not presented as a universal minimum age for every website. FTC COPPA guidance consulted: https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions . No DOB or age verification is added by these documents.
- Accurate disclosures for retained exports, optional default-selected diagnostics, providers/fonts, operator AI-assisted support, browser storage, historical identifiers, and deletion limits.
- Clear separation of private custom content and voluntarily submitted corrections that can become shared rule improvements. Terms preserve applicable open-licence rights and mandatory legal rights.
- Existing attribution preserved, licence notice added to dist so clean builds retain it, and CREDITS.md rebranded.

Details: DATA-INVENTORY.md and LICENCES.md. Provider notices: Supabase, Resend, GitHub, Google Fonts were retrieved; Cloudflare/OpenAI links are provided for their relevant services. This audit used read-only schema/provenance aggregates, not exports of customer records.

## Decisions / follow-up before relying on these as final legal notices

1. Obtain qualified rights review for GW-derived material, close paraphrases, Wahapedia redistribution scope and core-data licence scope. Credits and an unofficial disclaimer do not cure missing permissions. Keep any future monetisation decision separate from current licence assumptions.
2. Confirm the operator's legal identity and any legally required address/disclosures. A public email and Wisconsin location alone are not a universal substitute for jurisdiction-specific operator information.
3. Choose actual retention schedules for logs, backups, dormant accounts, support and legacy snapshots; verify provider account configurations and applicable processor/DPA/international-transfer arrangements. No invented retention durations or “fully GDPR compliant” claim appears in the drafts.
4. Review diagnostics as a true opt-in rather than default-selected; consider self-hosting fonts to reduce external requests. No consent-banner assumption is made merely because advertising isn't embedded.
5. An age policy is not an enforced age gate or parental-consent system. Review audience/children's privacy obligations and whether an eligibility acknowledgment is appropriate without collecting full dates of birth.
6. Consider a clear signup acknowledgment of the Terms and Privacy notice and an acceptance-version record after operator/legal review. This task adds accessible notices and does not silently create a contractual-consent log.
7. Shared revision/applied-entry JSON can retain contributor identifiers after FK cleanup. Review/minimise those snapshots and establish a manual personal-information removal process.
8. Review operational access through connected maintenance/AI tools and minimise account data/log fields shared there. Normal gameplay has no automatic OpenAI data call in the app source.

Both pages explicitly remain “Draft for review” and are noindexed. They are not published or described as legally approved. Before publication, review these items and final copy, replace the draft label with an accurate effective/updated date, and confirm the public contact details.


Validation: build passed. Chromium verified signed-out footer navigation to both standalone notices, contact/operator text, licence-rights carve-outs, and mobile/desktop layouts (390px/1440px) with no horizontal overflow or JavaScript errors. The pages contain no app/auth scripts and remain readable independently of Supabase availability. Existing mocked-account startup, homepage and guide navigation smoke checks also passed.


Publication authorised by the operator after reviewing previews. Contact updated to info@learnyourrules.com and incoming delivery confirmed by the operator following a test. The public pages now show “Last updated December 11, 2026” instead of the draft label; unresolved audit follow-ups above remain open and no legal-clearance claim is made.
