# Measurement framework

A metric is reportable only after the underlying records exist. Untested and missing values are excluded. They are not zeroes, and they are not growth rates.

## Search performance

Source: Google Search Console and Bing Webmaster Tools. Both were configured by 1 December 2026, and both processed `https://franlou.co/sitemap.xml`. Impressions, clicks, and the property-wide indexed total were not in the owner report. They stay Not available. URL inspection did confirm the homepage.

| Metric | Definition |
| --- | --- |
| Organic impressions | Impressions in the verified property for the chosen month. |
| Organic clicks | Clicks in that property. |
| Branded impressions | Impressions for queries containing Lourenço, Lourenco, franlou, or franlouco. |
| Non-branded impressions | All other impressions. |
| Sitemap URLs found | URLs a product reports after reading the sitemap. On 1 December 2026 Google reported 14 and Bing reported 14, with Bing errors 0 and warnings 0. This is not the indexed-page count. |
| Indexed pages | URLs the product reports as indexed for the property. Not reported on 1 December 2026. Do not copy 14, and do not copy the inspection sample, into this cell. |
| Confirmed indexed URLs | URLs whose inspection verdict is indexed. On 1 December 2026 that is at least the homepage in Google and the homepage in Bing. |
| Awaiting indexing | Inspected URLs that are not indexed. Google: `/about` and the Useless Ads case study. Bing: the same two URLs, known but not yet crawled, first recorded 1 December 2026. An indexing request is recorded separately and is not success. Bing "not yet crawled" is not a confirmed defect. |
| Unverified indexing | Sitemap URLs that were not inspected. Eleven on 1 December 2026. Unverified is not non-indexed. |
| Backlinks | URLs the product lists as linking to the site. Bing Backlinks displayed "No data available" on 1 December 2026. Record that as Not available, not 0. |
| By content group | Home, about, work, articles. |
| By pillar | Assign a URL to one primary pillar using the table in `docs/seo-geo-aeo.md`. A URL without a pillar is "unassigned", not forced into Web3. |

## AI visibility

Source: completed rows in `docs/ai-visibility-benchmark.csv` where `test_status` is not `Not tested`. On 1 December 2026 the completed rows are WEB-01, OPS-02, GTM-01, GRO-01, MKT-02, and ENT-02, five platforms each. Together they are 6 mentions and 6 personal-website links in 30 observations, 20% for those six queries. All six links came from ChatGPT. They are not the rate for AV-001 to AV-030, which remain `Not tested`, and they are not stable platform scores.

`site_cited` means the personal website URL appeared in the answer. It does not mean the platform retrieved the page. WEB-01 and OPS-02 stay `website_retrieval` Unknown. MKT-02 ChatGPT also stays Unknown: it limited verification of recent portfolio and results, which is `evidence_verification_limitation` Yes, not a retrieval failure. GTM-01, GRO-01, and ENT-02 ChatGPT are `Explicit failure`. ENT-02 also linked https://uselessads.site/ and a TrustMRR product listing. Those are product references, kept separate from the personal-website link, and they are not confirmed retrieval of franlou.co. Absence of an explicit failure is not successful retrieval. Confirmed successful retrievals: 0. Explicit failures: 3. Evidence verification limitations: 1. Unknown personal-website retrievals: 3.

| Metric | Definition |
| --- | --- |
| Unprompted mention rate | Completed unbranded tests in which `francisco_mentioned` is Yes, divided by completed unbranded tests. |
| Website link inclusion | Completed tests in which `site_cited` is Yes, divided by completed tests. This is the historical website citation rate. |
| Successful website retrieval | Completed tests in which `website_retrieval` is Successful. Unknown and Not established are excluded, not counted as failures. |
| Explicit retrieval failure | Completed tests in which the answer reported that the website could not be retrieved. A limit on verifying results is not this metric. |
| Evidence verification limitation | Completed tests in which the answer said recent portfolio or results could not be verified through the sources it retrieved, without saying the website itself could not be retrieved. |
| Website supporting citation | Completed tests in which `website_supporting_citation` is Yes. A link with a failed retrieval is No. |
| Attribution accuracy | Mentions marked accurate, divided by mentions that were assessed. Untested mentions are excluded. An incomplete recent history is not automatically an error. |
| Third-party citation rate | Completed tests in which `third_party_cited` is Yes, divided by completed tests. Claimed and unverified sources are not Yes. |
| Independently verified evidence | Supporting sources opened and checked. Not established is not a no. |

A model-only answer is stored separately from a web-enabled answer. One product is not used to imitate another.

## Authority development

Count a reference only when it is in `data/third-party-reference-inventory.csv` with a URL and a verification date.

- Verified independent references: class `independent editorial`.
- Verified organisational references: class `organizational`.
- New mentions: first seen during the month.
- Interviews, conferences, podcasts, backlinks: only with a public URL. A product screen that says "No data available" is Not available. It is not a count of zero backlinks.

On 1 December 2026 the independent editorial count from this audit is 1 (Astronaut Capital / Medium, 14 April 2021).

## Business outcomes

These are not sessions.

| Metric | Definition | How to count it |
| --- | --- | --- |
| Qualified professional enquiry | A person asking about an executive, founder, or advisory role, or a defined project. | The contact form, read by the owner. GA4 does not currently record the submission. |
| Recruiter, founder, executive, advisory | Subsets of the above. | The inquiry field if the sender chose one. Do not infer from a pageview. |
| Profile clicks | Clicks from the site to LinkedIn, GitHub, or X. | Not instrumented. Do not estimate. |

## GA4

`G-VSBRK1TQDG` is loaded once from `app/layout.tsx` and was present once in the production about document. There is no second tag. There is no `gtag('event', ...)` in the repository. The contact form posts to `/api/contact` and does not notify GA4. AI referrals can be looked up later under Traffic acquisition if the browser sent a referrer. Many AI products will not. Do not send the message body or the sender's email to GA4.

Manual check, once the owner is in the property: Reports, Traffic acquisition, filter session source for `chat.openai.com`, `chatgpt.com`, `perplexity.ai`, `copilot.microsoft.com`, `gemini.google.com`, `claude.ai`. Record what is actually there. An empty report is "none observed", not "AI sent no visitors" for all time.
