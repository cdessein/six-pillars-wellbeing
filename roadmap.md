# Open tasks

- [x] Check existing TanStack Start, server entry, CSRF middleware and deployment configuration for Hostinger Node.js 22.
- [ ] Implement direct server-only Resend contact delivery without changing hosting or enabling Cloud. Blocked: this workspace requires Lovable Cloud before new backend implementation, while the requested architecture explicitly excludes it. Do not activate Cloud or publish to resolve this conflict.
- [ ] Verify minimal practice notification, content-free receipt, applicant Reply-To for the practice notification, practice Reply-To for the receipt, validation, spam protection, deduplication and truthful success/failure states. Blocked by the implementation restriction above; the Hostinger-only RESEND_API_KEY is not available to this preview.

The user reports that praktijksanitas.be is verified in Resend and a domain-restricted Sending access key is configured only in Hostinger. No further DNS changes are requested or authorized.

## Sitemap XML repair

- [x] Inspect the live sitemap, response headers, route flags and XML generator.
- [x] Format the existing valid sitemap as readable, indented XML without changing its URLs or adding lastmod values.
- [x] Parse the generated XML in tests and verify the namespace, five url/loc elements, exact locations and character encoding.
- [x] Run the relevant tests, verify both public endpoints and check the automatic production build.
## Sanitas Berichtenbeheer
- [x] Read the brief and inspect the current branch, architecture, existing email integration and CSRF protection.
- [x] Document the proposed Hostinger-only module and required configuration in `.lovable/reviews/berichtenbeheer.md`.
- [x] Record the user's report that all five Hostinger database environment variables are configured and the Hostinger app has been rebuilt and restarted; `mysql2` is not installed here.
- [ ] Implement and run the protected, read-only `SELECT 1 AS database_connected` connectivity test on Hostinger. Blocked: this workspace requires Cloud for new backend functionality, while the requested Hostinger-only architecture excludes it; the Hostinger variables and database are also unavailable here. No tables, CRUD, admin pages or login may be added for this test.
- [ ] Confirm the actual Hostinger Node build/start settings and choose either a `DB_TEST_TOKEN`-protected temporary test URL or a one-time Hostinger-terminal check. Blocked: these settings are not accessible here and the protection choice is awaiting the user's answer.
- [ ] Implement and verify the authenticated MySQL-backed module and public homepage messages. Blocked: this workspace requires Cloud for new backend functionality, while the requested Hostinger-only architecture excludes it; do not enable Cloud or change hosting to bypass this restriction. Wait for the user's review of the connectivity test first.
