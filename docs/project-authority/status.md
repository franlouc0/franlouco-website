# Status

Updated 1 December 2026. Phase 1 and Phase 2 are owner-confirmed complete. Deployment of that code was checked separately and is recorded in [deployment-readiness.md](deployment-readiness.md). Later phases are not complete.

| Phase | Workstream | Status | Evidence |
| --- | --- | --- | --- |
| 01 | Technical SEO, GEO and AEO foundations | Complete | Owner-confirmed. Present in `lib/entity.ts`, sitemap, robots, article and work metadata, and on the public site. |
| 02 | Professional positioning and entity authority | Complete | Owner-confirmed. Public homepage and `/about` use the executive title and the Portugal sentence. `worksFor` is absent. |
| 03 | Production deployment and indexing | In progress | The canonical host was verified live on 1 December 2026. `https://franlou.co` returns 200. `www` returns 308 to the apex. Search Console, Bing, and sitemap submission are still outstanding. |
| 04 | Independent AI visibility benchmark | Not started | `docs/ai-visibility-benchmark.csv` has 30 rows, all `Not tested`. No AI answer engine was queried in this pass. |
| 05 | Content and editorial authority | Deferred | Managed in a separate editorial workflow. No articles were written here. |
| 06 | External professional authority | Not started | An opportunity list exists. No outreach was sent. |
| 07 | Performance monitoring and inbound opportunities | Not started | No Search Console or GA4 account access. The monthly template is empty. |

## Backlog

| ID | Description | Priority | Status | Dependencies | Evidence | Owner action | Next action |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PA-001 | Production deployment verification | High | Complete | None | HTTP inspection on 1 December 2026. See deployment-readiness.md. | None. The apex is now the serving host. | None. |
| PA-002 | Independent public visibility audit | High | In progress | Web access | Queries in `data/search-visibility-baseline.csv`. | None for the rows already run. | Run the remaining unbranded queries in the original brief. Do not invent the missing ones. |
| PA-003 | Google Search Console verification | High | Ready for owner action | DNS access | No `google-site-verification` meta on the public homepage. | Verify the Domain property `franlou.co`. | Follow search-console-checklist.md. Do not invent a token. |
| PA-004 | Bing Webmaster Tools verification | Medium | Ready for owner action | PA-003 if importing | No Bing verification file in the repo. | Import from Search Console or verify by DNS. | Same checklist. |
| PA-005 | Sitemap submission and indexability checks | High | Ready for owner action | PA-003, PA-004 | `https://franlou.co/sitemap.xml` returned 200 and 14 apex URLs. Each returned 200 with `index, follow`. Placeholder work URLs were absent and `noindex`. | Submit the sitemap in Search Console and Bing. | Inspect `/`, `/about`, one case study, and one article inside those accounts. |
| PA-006 | AI visibility baseline | High | Not started | Access to each product | Benchmark file preserved. | Run the 30 queries in fresh sessions. | Record results in the existing CSV. Leave untested rows as `Not tested`. |
| PA-007 | LinkedIn positioning audit | High | In progress | A live look at the profile | A retrieved profile snapshot disagrees with the site on Coompass and on Amplear versus Pharoll. Scrapes can duplicate roles. | Confirm the live LinkedIn experience list. | Resolve only the conflicts the owner confirms. |
| PA-008 | External professional reference inventory | Medium | Complete | None for this pass | `data/third-party-reference-inventory.csv`. Not an exhaustive crawl. | None | Add a source only when its URL has been opened. |
| PA-009 | Competitor visibility analysis | Medium | In progress | More unbranded queries | Two unbranded queries were run. Francisco was not in those results. | None | Repeat the other pillar queries before treating the peer list as stable. |
| PA-010 | External authority acquisition strategy | Medium | Complete | PA-008 | Roadmap written. No messages sent. | Choose which stale profiles to correct. | Do not buy links or start outreach from this file alone. |
| PA-011 | AI referral traffic monitoring | Low | Not started | GA4 access | One GA4 tag exists. No custom events. | In GA4, review referrals for chat and search hosts. | Do not add a second tag. |
| PA-012 | Monthly performance reporting | Medium | Not started | PA-003, PA-006, PA-011 | Template only. | Fill the first review when account data exists. | Use `Not available`, not zero, for missing metrics. |
| PA-013 | Canonical domain validation | High | Complete | The Vercel domain change | Live HTTP on 1 December 2026. Apex 200. `www` and HTTP 308 to `https://franlou.co`. Sitemap, canonicals, Open Graph, Person `@id`, and legacy redirects match that host. One GA4 id. | None for the host. | Submit the sitemap. Do not treat this as Search Console verification. |
