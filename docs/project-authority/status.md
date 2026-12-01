# Status

Updated 1 December 2026 from owner-confirmed account evidence and the earlier live HTTP pass. Phase 1 and Phase 2 are complete. Phase 3 search activation is complete. Indexing monitoring is in progress. A sitemap count of 14 is not an indexed-page count. An indexing request is not indexing. An uninspected URL is not a non-indexed URL.

| Phase | Workstream | Status | Evidence |
| --- | --- | --- | --- |
| 01 | Technical SEO, GEO and AEO foundations | Complete | Owner-confirmed. Present in `lib/entity.ts`, sitemap, robots, article and work metadata, and on the public site. |
| 02 | Professional positioning and entity authority | Complete | Owner-confirmed. Public homepage and `/about` use the executive title and the Portugal sentence. `worksFor` is absent. |
| 03 | Production deployment and indexing | In progress | Technical deployment and search activation complete. `https://franlou.co` is the canonical serving host. Each product found 14 sitemap URLs. URL inspection confirmed the homepage indexed in Google and Bing. `/about` and the Useless Ads case study are awaiting indexing. The other 11 URLs were not inspected. Next review: 8 December 2026. |
| 04 | Independent AI visibility benchmark | Ready to begin | No independent AI benchmark tests have been executed. All 30 rows in `docs/ai-visibility-benchmark.csv` remain `Not tested`. |
| 05 | Content and editorial authority | Deferred | Managed in a separate editorial workflow. No articles were written here. |
| 06 | External professional authority | Initial audit completed | The reference inventory and roadmap exist. No outreach was sent. Remaining unbranded queries stay in PA-002 and PA-009. |
| 07 | Performance monitoring and inbound opportunities | Measurement infrastructure ready | Definitions, the monthly template, and the December baseline exist. Search Console and Bing are configured. The homepage is confirmed indexed in both. The property-wide indexed total, impressions, backlinks, AI performance, and enquiries are Not available. |

## Backlog

| ID | Description | Priority | Status | Dependencies | Evidence | Owner action | Next action |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PA-001 | Production deployment verification | High | Complete | None | HTTP inspection on 1 December 2026. See deployment-readiness.md. | None. The apex is now the serving host. | None. |
| PA-002 | Independent public visibility audit | High | In progress | Web access | Queries in `data/search-visibility-baseline.csv`. | None for the rows already run. | Run the remaining unbranded queries in the original brief. Do not invent the missing ones. |
| PA-003 | Google Search Console verification | High | Complete | DNS access | Owner-confirmed 1 December 2026. Search Console is configured. It processed `https://franlou.co/sitemap.xml`, reported 14 URLs found, and last read the sitemap that day. | None for setup. | Do not record 14 as indexed pages. That check is PA-015. |
| PA-004 | Bing Webmaster Tools verification | Medium | Complete | PA-003 | Owner-confirmed. Configured through import. The same sitemap was processed: 14 URLs found, 0 errors, 0 warnings. Last crawl 1 December 2026. Backlinks showed "No data available". AI Performance was not inspected. | None for setup. | Record backlinks as Not available. Do not write 0. |
| PA-005 | Sitemap submission and indexability checks | High | Complete | PA-003, PA-004 | Both products processed the sitemap on 1 December 2026 and each reported 14 URLs found. The same URLs returned HTTP 200 with `index, follow` in the live pass. | None for submission. | Indexed counts remain PA-015. |
| PA-006 | AI visibility baseline | High | Ready to begin | Access to each product | Benchmark file preserved. No test has been executed. | Run the 30 queries in fresh sessions. | Record results in the existing CSV. Leave untested rows as `Not tested`. |
| PA-007 | LinkedIn positioning audit | High | In progress | A live look at the profile | A retrieved profile snapshot disagrees with the site on Coompass and on Amplear versus Pharoll. Scrapes can duplicate roles. | Confirm the live LinkedIn experience list. | Resolve only the conflicts the owner confirms. |
| PA-008 | External professional reference inventory | Medium | Complete | None for this pass | `data/third-party-reference-inventory.csv`. Not an exhaustive crawl. | None | Add a source only when its URL has been opened. |
| PA-009 | Competitor visibility analysis | Medium | In progress | More unbranded queries | Two unbranded queries were run. Francisco was not in those results. | None | Repeat the other pillar queries before treating the peer list as stable. |
| PA-010 | External authority acquisition strategy | Medium | Complete | PA-008 | Roadmap written. No messages sent. | Choose which stale profiles to correct. | Do not buy links or start outreach from this file alone. |
| PA-011 | AI referral traffic monitoring | Low | Not started | GA4 access | One GA4 tag exists. No custom events. | In GA4, review referrals for chat and search hosts. | Do not add a second tag. |
| PA-012 | Monthly performance reporting | Medium | Not started | PA-003, PA-015 | December baseline records sitemap discovery and the three-URL inspection sample. | Fill the first review when impressions or a property-wide indexed count exist. | Use `Not available`, not zero, for missing metrics. Do not turn the 11 uninspected URLs into non-indexed URLs. |
| PA-013 | Canonical domain validation | High | Complete | The Vercel domain change | Live HTTP on 1 December 2026. All 15 checks passed. `https://franlou.co` is the serving host. `www` and HTTP return 308 to it. | None. | None. |
| PA-015 | Page indexing verification and monitoring | High | In progress | PA-003, PA-004, PA-005 | Owner-confirmed 1 December 2026. Three priority URLs inspected in each product. Homepage indexed in both. Google: `/about` and Useless Ads not indexed, indexing requested. Bing: those two known but not yet crawled, first recorded that day, indexing requested. Eleven sitemap URLs unverified. | Recheck the two awaiting URLs on 8 December 2026. A request is not indexing. Bing "not yet crawled" is not a confirmed defect. | On 8 December 2026, inspect the homepage, `/about`, and Useless Ads again in both accounts. Leave the other 11 unverified until each is inspected. |
