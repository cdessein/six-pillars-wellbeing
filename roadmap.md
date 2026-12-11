# Open tasks

## Homepage update

- [x] Replace the homepage approach steps with the four approved steps.
- [x] Match both explanatory text links and place them below their section content.
- [x] Verify tests, automatic production build, link destinations and desktop/tablet/mobile presentation (19 tests passed; build OK; both destinations checked at all three sizes).

- [x] Check existing TanStack Start, server entry, CSRF middleware and deployment configuration for Hostinger Node.js 22.
- [ ] Implement direct server-only Resend contact delivery without changing hosting or enabling Cloud. Blocked: this workspace requires Lovable Cloud before new backend implementation, while the requested architecture explicitly excludes it. Do not activate Cloud or publish to resolve this conflict.
- [ ] Verify minimal practice notification, content-free receipt, applicant Reply-To for the practice notification, practice Reply-To for the receipt, validation, spam protection, deduplication and truthful success/failure states. Blocked by the implementation restriction above; the Hostinger-only RESEND_API_KEY is not available to this preview.

The user reports that praktijksanitas.be is verified in Resend and a domain-restricted Sending access key is configured only in Hostinger. No further DNS changes are requested or authorized.

## Sitemap XML repair

- [x] Inspect the live sitemap, response headers, route flags and XML generator.
- [x] Format the existing valid sitemap as readable, indented XML without changing its URLs or adding lastmod values.
- [x] Parse the generated XML in tests and verify the namespace, five url/loc elements, exact locations and character encoding.
- [x] Run the relevant tests, verify both public endpoints and check the automatic production build.