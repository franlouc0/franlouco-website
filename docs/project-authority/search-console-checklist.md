# Search Console and Bing checklist

Owner-confirmed on 1 December 2026. This repository still cannot open either account. The figures below are the owner's report, not a screenshot stored here. GA4 `G-VSBRK1TQDG` is not what proved ownership.

## Confirmed

| Item | Google Search Console | Bing Webmaster Tools |
| --- | --- | --- |
| Property | Configured | Configured through import |
| Sitemap | `https://franlou.co/sitemap.xml` processed | Same sitemap processed |
| URLs found | 14 | 14 |
| Errors | Not stated | 0 |
| Warnings | Not stated | 0 |
| Date | Submitted and last read 1 December 2026 | Last crawl 1 December 2026 |
| Backlinks | Not stated | "No data available". Record as Not available, not 0 |
| AI performance | Not inspected | Initial baseline captured. Three-month window. Citations 0. Average cited pages 0. Grounding queries: No data available. Completeness unknown. |
| Indexed pages, property-wide | Not reported | Not reported |
| Homepage inspection | Indexed. HTTPS confirmed. | Indexed. No SEO or GEO issues found. JSON-LD detected. |
| `/about` inspection | Not indexed. Indexing requested. | Known, not yet crawled. First recorded 1 December 2026. Indexing requested. |
| Useless Ads inspection | Not indexed. Indexing requested. | Known, not yet crawled. First recorded 1 December 2026. Indexing requested. |
| Other sitemap URLs | 11 unverified | 11 unverified |

14 is the number of URLs each product found in the sitemap. It is not an indexed-page count. Confirmed indexed URLs are at least one per engine, the homepage. A request is not indexing. The 11 uninspected URLs are not non-indexed. Bing "not yet crawled" is not a confirmed defect. Next review: 8 December 2026. PA-015 stays in progress. On that date, also recheck Google and Bing indexing, review Vercel firewall and bot protection if the dashboard is available, review crawler logs if they exist, and test direct website retrieval in a fresh AI session. PA-017 stays open. Declared user-agent tests are not proof of crawler access, and the three ChatGPT retrieval reports, on GTM-01, GRO-01, and ENT-02, are not a confirmed application defect. That check now has higher priority inside the same 8 December review.

On 2 December 2026 a direct retrieval of https://franlou.co/ through ChatGPT's web research tool returned an accessibility error. This is one audit-specific failure. It sits outside the original six-query benchmark, so the benchmark failure count stays at three. The one portfolio evidence limitation and the three Temporary Chat retrievals marked Unknown are unchanged. The 1 December HTTP 200 results for the declared user-agent strings still stand. Root cause is unknown. The 8 December review includes this incident. Crawler policy, DNS, firewall settings, and application code were not changed.

The same review includes three LinkedIn Featured previews from 2 December 2026. The homepage, the growth-strategy article, and the Useless Ads case study each displayed distinct artwork and metadata. These are positive social-sharing observations. They do not establish a fresh HTTP retrieval by LinkedIn, Google indexing, Bing indexing, or a successful AI crawler retrieval. Confirmed successful AI website retrievals remain 0.

The canonical host is `https://franlou.co`. Official reference for a domain property: [Add a property](https://support.google.com/webmasters/answer/34592).

## Google Search Console

Setup and sitemap submission are done. Homepage, `/about`, and Useless Ads were inspected on 1 December 2026. Recheck those three on 8 December 2026. The other sitemap URLs, including the raise case study and the product-led growth article, are still unverified:

1. Inspect a URL before recording it as indexed or not indexed.
2. In Pages, confirm the two placeholder work URLs are not treated as errors merely because they are `noindex`. They should stay out of the sitemap.
3. Open crawl stats only if the report has data. A new property often has none.
4. Open Core Web Vitals only if the report has data. Do not copy a lab score into the monthly review and call it field data.
5. Set the performance baseline from the first month that has impressions. The first month is the baseline, not a growth rate.

## Bing Webmaster Tools

Official add-and-verify guide: [Add and verify a site](https://www2.bing.com/webmasters/help/add-and-verify-site-12184f8b).

Import, sitemap processing, the 14 discovered URLs, zero errors, and zero warnings are done. Homepage, `/about`, and Useless Ads were inspected on 1 December 2026. Recheck those three on 8 December 2026. Still open:

1. Inspect the remaining sitemap URLs before recording an indexed count. Do not reuse 14, and do not treat "not yet crawled" as a defect.
2. AI Performance now has an initial baseline: 0 citations and 0 average cited pages. Grounding queries showed no data. Keep monitoring. Do not treat the zeros as all historical citations. The account was configured on 1 December 2026.
3. Backlinks displayed "No data available". Leave that as Not available until the report shows links.

## IndexNow

IndexNow tells participating engines that a URL changed. It does not make them index it. Documentation: [Get started](https://www2.bing.com/indexnow/getstarted).

Bing is now configured, and it has already read the sitemap. This site publishes occasionally. IndexNow is not worth a new key file, dependency, or deploy hook. It was not implemented.

## Crawler policy, left unchanged

Checked against vendor docs on 1 December 2026:

- [OpenAI crawlers](https://developers.openai.com/api/docs/bots): `OAI-SearchBot` is search. `GPTBot` is training. They are separate.
- [Anthropic crawlers](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler): `Claude-SearchBot` is search, `Claude-User` is user-initiated fetch, `ClaudeBot` is training.
- [Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers): `PerplexityBot` is search, not training. `Perplexity-User` is user fetch.

`robots.txt` allows `User-agent: *` and disallows `/api/` only. Search crawlers are not blocked. Training crawlers are not named, so they follow the `*` rule. That policy was not changed. Vercel's firewall rules were not visible from these HTTP checks. If a bot challenge exists, it has to be confirmed in the Vercel dashboard.
