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
- [x] User chose a one-time Hostinger-terminal check (no test URL); script `scripts/db-check.mjs` added.
- [ ] User runs `npm install --no-save mysql2 && node scripts/db-check.mjs` in the Hostinger terminal and reports the result.
- [x] Step 1: add the server-only MySQL pool, lazy environment configuration, parameterized-query foundation and safe unavailable fallback without changing the public site.
- [ ] Step 2: add manual, non-destructive migrations and the standalone password-hash script.
- [ ] Step 3: add authentication, database-backed sessions and login throttling; verify trusted Hostinger proxy information and a forged forwarding header on the separate test app before relying on client IP addresses.
- [ ] Step 4: add message validation, Europe/Brussels publication rules, public reads and protected administration actions. MySQL privileges remain the primary SQL protection; the DDL source scan is only supplementary.
- [ ] Step 5: add the login/admin screens and public homepage messages.
- [ ] Step 6: add test-only `noindex, nofollow` meta/X-Robots-Tag behavior without blocking crawling through robots.txt; production indexing stays unchanged.
- [ ] Steps 7–10: tests and build, installation documentation, separate Hostinger test-app verification, then removal of temporary IP diagnostics. Production deployment requires separate approval.
