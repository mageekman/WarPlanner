# Local fonts and optional feedback diagnostics

Implemented December 12, 2026. Not published.

Feedback diagnostics now start unchecked for new drafts; reports omit context unless the user opts in. DM Sans and Manrope are hosted locally with their original SIL Open Font License notices. The build copies all font assets and notices to docs/fonts. The Privacy Notice and credits describe the updated behavior. Original font source URLs and hashes are in font-sources.json.

Validation: seven focused feedback/loader tests passed. Chromium checks at 390 × 844 and 1440 × 1000 verified default empty diagnostic context, explicit opt-in context, reset on a new report, loaded local fonts, no Google Fonts requests, no JavaScript errors or horizontal overflow, sign-in and guide navigation. Public Privacy/Terms navigation and layouts passed mobile/desktop checks. All built font files and notices match source bytes.
