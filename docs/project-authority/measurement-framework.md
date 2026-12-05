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

The headline source is rows in `docs/ai-visibility-benchmark.csv` whose `sample` is `baseline`. On 1 December 2026 those rows are WEB-01, OPS-02, GTM-01, GRO-01, MKT-02, and ENT-02, five platforms each. Together they are 6 mentions and 6 personal-website links in 30 observations, 20% for those six queries. All six links came from ChatGPT. They are not the rate for AV-001 to AV-030, which remain `Not tested`, and they are not stable platform scores.

CTRL-01, CTRL-02, and CTRL-03 are `sample` `control`. They repeat WEB-01, OPS-02, and ENT-02 in ChatGPT Temporary Chat. Francisco was mentioned in 3 of 3, and franlou.co was directly linked in 0 of 3. That 100% figure belongs to those three repeats only. It is not combined with the 20% baseline rate. Temporary Chat is a stronger control against saved memory and conversation history. It is not proof that custom instructions and every other influence were removed. Model version and the exact web-search setting were unknown.

`site_cited` means the personal website URL appeared in the answer. It does not mean the platform retrieved the page. WEB-01 and OPS-02 stay `website_retrieval` Unknown. MKT-02 ChatGPT also stays Unknown: it limited verification of recent portfolio and results, which is `evidence_verification_limitation` Yes, not a retrieval failure. GTM-01, GRO-01, and ENT-02 ChatGPT are `Explicit failure`. ENT-02 also linked https://uselessads.site/ and a TrustMRR product listing. Those are product references, kept separate from the personal-website link, and they are not confirmed retrieval of franlou.co. Absence of an explicit failure is not successful retrieval. Confirmed successful retrievals in the baseline: 0. Explicit failures in the baseline: 3. Evidence verification limitations in the baseline: 1. The baseline unknown count of 3 is the three linked baseline answers. The three control rows are also Unknown, and they stay in the control sample. They are not added to that baseline count of 3, and they add no explicit failure. On 2 December 2026 ChatGPT's web research tool returned an accessibility error for https://franlou.co/. That audit-specific failure is outside the six-query benchmark. It does not change the baseline 3, the control Unknown count of 3, or the one evidence limitation. Root cause is unknown.

| Metric | Definition |
| --- | --- |
| Unprompted mention rate | Baseline rows in which `francisco_mentioned` is Yes, divided by baseline rows. Control rows are excluded. |
| Website link inclusion | Baseline rows in which `site_cited` is Yes, divided by baseline rows. Control rows are excluded. This is the historical website citation rate. |
| Control mention rate | Control rows in which `francisco_mentioned` is Yes, divided by control rows. Reported beside the baseline rate, not inside it. |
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

On 1 December 2026 the independent editorial count from this audit was recorded as 1 (Astronaut Capital / Medium, 14 April 2021). That sentence remains in the baseline report. On 2 December 2026 the same article was reclassified as investor or commercial partner coverage. It is not independent journalism. The PA-008 pass the same day expanded the inventory to 29 rows, R-001 to R-029, and did not add an independent editorial row. The current independent editorial count is 0. That zero is not proof that no such coverage exists. Row count is not a quality score. GRACE-2025-XI is one event, not five.

The 2 December LinkedIn, GitHub, and X profile sprint is not a new external publication and is not a change to these baselines. Three LinkedIn Featured previews, for the homepage, the growth-strategy article, and the Useless Ads case study, are positive social-sharing observations. They are not a LinkedIn post series, not a fresh HTTP retrieval, and not indexing or AI retrieval. Featured links do not turn the LinkedIn editorial baseline into a rate.

## Proposed authority KPIs

Definitions for the 90-day proposal. A baseline is stated only where the record exists. Not established is not zero. Proposals are not commitments.

| KPI | Baseline | Boundary |
| --- | --- | --- |
| Verified external source inventory | 29 rows on 2 December 2026, R-001 to R-029. Independent editorial: 0. Investor or commercial partner: 1. Page or document text retrieved in the PA-008 pass: 11. Indexed only: 11. | Add a row only with a URL, a class, and a verification date. Do not add a regional or translated copy as a new row. |
| New external publications | Not established as a monthly series. | A pitch is not a publication. |
| Podcast appearances | Not established. No verified appearance URL. | Publisher-reported counts from other people are not this baseline. |
| Speaking and mentoring engagements | Not established. | A directory profile is not an engagement. |
| Professional recommendations | Not established. | Do not count recommendations that were not opened. |
| LinkedIn editorial activity | Not established as a series. R-002 is one launch post on 6 February 2026. | Do not turn one post into a rate. |
| Original six-query AI mention rate | 20%, 6 of 30 baseline observations. | Do not combine the control sample. Do not use the untested template rows. |
| AI platform coverage | All 6 baseline mentions were ChatGPT. The other four platforms in that sample did not mention him. | Report platforms separately. |
| Successful website retrieval | Confirmed successful in the baseline: 0. Explicit baseline failures: 3. Audit-specific failure on 2 December 2026: 1, outside the baseline. Control retrieval Unknown: 3. Portfolio evidence limitation: 1. | Do not add the audit failure to the baseline 3. |
| Qualified inbound executive opportunities | Not available. | Do not infer this from sessions. |

## Business outcomes

These are not sessions.

| Metric | Definition | How to count it |
| --- | --- | --- |
| Qualified professional enquiry | A person asking about an executive, founder, or advisory role, or a defined project. | The contact form, read by the owner. GA4 does not currently record the submission. |
| Recruiter, founder, executive, advisory | Subsets of the above. | The inquiry field if the sender chose one. Do not infer from a pageview. |
| Profile clicks | Clicks from the site to LinkedIn, GitHub, or X. | Not instrumented. Do not estimate. |

## GA4

`G-VSBRK1TQDG` is loaded once from `app/layout.tsx` and was present once in the production about document. There is no second tag. Media kit events and the PA-018 research events call that same `gtag` function. The contact form posts to `/api/contact` and does not notify GA4. AI referrals can be looked up later under Traffic acquisition if the browser sent a referrer. Many AI products will not. Do not send the message body or the sender's email to GA4.

Manual check, once the owner is in the property: Reports, Traffic acquisition, filter session source for `chat.openai.com`, `chatgpt.com`, `perplexity.ai`, `copilot.microsoft.com`, `gemini.google.com`, `claude.ai`. Record what is actually there. An empty report is "none observed", not "AI sent no visitors" for all time.

## Assisted research, PA-018

These events measure a visitor starting research in an external assistant. They do not measure a completed conversation, an AI referral, or a change in the PA-006 benchmark. Inbound referral traffic stays under PA-011. A later visit is not evidence that a particular outbound handoff caused it.

The production baseline for these events is Not available. It is recorded only after a production deployment. Local checks are not that baseline.

| Step | Event | Meaning |
| --- | --- | --- |
| Impression | `ask_ai_impression` | The control was meaningfully visible. One event per placement per page load. |
| Menu open | `ask_ai_menu_open` | The visitor opened the homepage provider menu. An expanded section does not send this. |
| Selection | `ask_ai_click` | The visitor chose a provider. This is handoff intent, not a finished answer. |
| Copy | `ask_ai_prompt_copy` | The clipboard write succeeded. |
| Copy failure | `ask_ai_copy_error` | The clipboard write failed. The parameter is `copy_error: clipboard_unavailable`. No error text or prompt text is sent. |
| Preview | `ask_ai_prompt_preview` | The visitor opened the prepared prompt. |

Parameters, when they apply, are `ai_provider`, `provider_category`, `prompt_id`, `prompt_version`, `placement`, `content_type`, `page_path`, `handoff_method`, and `component_variant`. `handoff_method` is `url_prefill`, `url_submit`, or `clipboard`. `url_submit` means the destination starts the query. It is not a completed research session.

Article research, PA-018.2, uses the same events. `content_type` is `article`. `placement` is `article_toolbar` or `article_footer`. `article_id` and `article_slug` identify the article. `primary_pillar` is included when the article has one. Toolbar and footer impressions are not added together into a unique reader count. A provider click is not a completed reading or an AI citation. The production baseline for article events is Not available.

Case study research, PA-018.3, uses the same events locally. `content_type` is `case_study`. `placement` is `case_study_toolbar` or `case_study_footer`. `work_id` and `work_slug` identify the case study. `primary_pillar` is the stable pillar id when one exists. Toolbar and footer impressions are not added together into a unique visitor count. A case study interaction is not evidence that the visitor is a recruiter, employer or investor, and it is not a job opportunity. Compare profile, article and case study events separately. The production baseline for case study events remains Not available. On 4 December 2026 the live Polkamarkets page dispatched one toolbar impression and one menu-open event during the release check. No collection request was observed in the resource timeline, and GA4 reporting was not inspected. Those events are release QA, not visitor engagement.

On 4 December 2026, local QA of the operations article sent production collection to region1.google-analytics.com. The observed events were page_view, ask_ai_impression, and scroll. The same day, a release check of the live operations article sent page_view, scroll, and ask_ai_impression for article_toolbar before the check was stubbed. Those requests are internal QA, not reader engagement, and they are not a baseline. The tag is omitted unless VERCEL_ENV is production. The live production HTML contains one tag. `page_path` is the path only. The prompt text, the conversation, the clipboard contents, and query strings are not sent. A provider value is included only after a provider is chosen. The same `G-VSBRK1TQDG` tag is used. There is no second tag.

`/media` reuses `G-VSBRK1TQDG`. The page can send `media_kit_view`, `bio_copy`, `media_reference_click`, and `media_contact_click` through the existing `gtag` function. Parameters are `page_path`, and where relevant `content_version`, `bio_type`, `reference_type`, `publisher_slug`, or `contact_type`. No biography text, name, or email is sent. `media_pdf_view_click` fires only from View PDF. `media_pdf_download` fires only from Download PDF. Neither event confirms that the file was received or read. `media_asset_download` is not fired because no photography download exists. A contact click is not a qualified enquiry. These events are not a reason to infer a change in AI mentions. Local checks did not send production events on purpose. `gtag` is absent until the layout script runs, so a call before that script does nothing.

## EA-019 campaign sessions

Filed 5 December 2026. External editorial links may add `utm_source`, `utm_medium`, `utm_campaign=ea019_dec2026_editorial`, and `utm_content` on the destination URL. Canonical metadata is unchanged. Ask AI prompts do not receive these parameters. A parameter must not contain a person's name, email, or employer.

Campaign sessions are GA4 sessions for that campaign name, on the existing `G-VSBRK1TQDG` tag. Until a tracked link is published, the measurement is Not available. After a report is read, 0 means the report showed no sessions, and the review names the report date. Ask AI events and AI referrals stay on their existing definitions. They are not campaign results. PA-018.5 is this measurement activity. It is not a new tag and not a new build.
