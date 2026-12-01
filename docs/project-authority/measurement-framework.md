# Measurement framework

A metric is reportable only after the underlying records exist. Untested and missing values are excluded. They are not zeroes, and they are not growth rates.

## Search performance

Source: Google Search Console and Bing Webmaster Tools, after the owner verifies the properties. Not available on 1 December 2026.

| Metric | Definition |
| --- | --- |
| Organic impressions | Impressions in the verified property for the chosen month. |
| Organic clicks | Clicks in that property. |
| Branded impressions | Impressions for queries containing Lourenço, Lourenco, franlou, or franlouco. |
| Non-branded impressions | All other impressions. |
| Indexed pages | URLs the product reports as indexed. Compare with the 14 sitemap URLs. Do not count the two noindex work URLs as failures if they stay out. |
| By content group | Home, about, work, articles. |
| By pillar | Assign a URL to one primary pillar using the table in `docs/seo-geo-aeo.md`. A URL without a pillar is "unassigned", not forced into Web3. |

## AI visibility

Source: completed rows in `docs/ai-visibility-benchmark.csv` where `test_status` is not `Not tested`. On 1 December 2026 the denominator is zero. Do not publish a rate.

| Metric | Definition |
| --- | --- |
| Unprompted mention rate | Completed unbranded tests in which `francisco_mentioned` is Yes, divided by completed unbranded tests. |
| Website citation rate | Completed tests in which `site_cited` is Yes, divided by completed tests. |
| Attribution accuracy | Mentions marked accurate, divided by mentions that were assessed. Untested mentions are excluded. |
| Third-party citation rate | Completed tests in which `third_party_cited` is Yes, divided by completed tests. |

A model-only answer is stored separately from a web-enabled answer. One product is not used to imitate another.

## Authority development

Count a reference only when it is in `data/third-party-reference-inventory.csv` with a URL and a verification date.

- Verified independent references: class `independent editorial`.
- Verified organisational references: class `organizational`.
- New mentions: first seen during the month.
- Interviews, conferences, podcasts, backlinks: only with a public URL.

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
