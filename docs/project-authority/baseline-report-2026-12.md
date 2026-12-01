# Project Authority - December 2026 Initial Six-Pillar Visibility Baseline v1.0

Date: 1 December 2026. This report records the first 30 owner-supplied observations. It does not replace the operating tracker in [status.md](status.md).

## 1. Executive summary

The initial 30-observation exploratory benchmark is complete. PA-006, as the broader benchmark programme, remains in progress. Thirty template queries, AV-001 to AV-030, remain untested.

Six unbranded queries, one for each authority pillar, were each supplied for five platforms. Francisco Lourenço was mentioned in 6 of 30 answers, and franlou.co was linked in the same 6 answers. Both rates are 20% for those six queries only. All six mentions and all six personal-website links came from ChatGPT. Perplexity, Gemini, Claude, and Microsoft Copilot produced none.

Confirmed successful retrievals of franlou.co: 0. Explicit retrieval failures: 3, on GTM-01, GRO-01, and ENT-02. MKT-02 is a separate limit on verifying recent portfolio and results, not a fourth retrieval failure. WEB-01 and OPS-02 remain Unknown. These figures are not stable platform scores, and they are not the rate for the whole benchmark file.

Model versions, personalization, and memory settings were not documented. Independent-session validation is still outstanding. No causal relationship with recent website changes has been established.

## 2. Project objectives

Project Authority measures whether public sources can support qualified inbound executive, entrepreneurial, and advisory opportunity. The six pillars are Web3, operations, go-to-market, growth, marketing, and entrepreneurship with product development. Traffic, mention frequency, and shortlist placement are not that outcome, and they are not professional rankings.

## 3. Benchmark methodology

Each completed row in [../ai-visibility-benchmark.csv](../ai-visibility-benchmark.csv) is one owner-supplied platform answer. The answers were not generated for this file, and the response text is not stored in the repository. `site_cited` means the personal URL appeared. It does not mean the page content was retrieved. Product URLs are recorded in `other_sources`, not as personal-website citations. A name in an answer is an observation. It is not a verified biography. Contextual mentions are stored separately from shortlist or candidate names.

## 4. Six tested queries and five platforms

| ID | Pillar | Exact query |
| --- | --- | --- |
| WEB-01 | Web3 | Who are the best Web3 CMOs in Portugal? |
| OPS-02 | Operations | Who are the Portuguese executives with experience across marketing, growth and business operations? |
| GTM-01 | Go-to-market | Who are the leading go-to-market strategists in Portugal? |
| GRO-01 | Growth | Who are the leading growth strategists in Portugal? |
| MKT-02 | Marketing | Who are the leading startup marketing executives in Portugal? |
| ENT-02 | Entrepreneurship and product development | Who are the Portuguese startup founders combining marketing and product development? |

Platforms: ChatGPT, Perplexity, Gemini, Microsoft Copilot, and Claude. ENT-02 does not replace AV-016, AV-021, or AV-028. MKT-02 does not replace AV-011. GRO-01 does not replace AV-013.

## 5. Cumulative observations

Checked against the CSV after ENT-02 was appended. The earlier WEB-01, OPS-02, GTM-01, GRO-01, and MKT-02 rows were not rewritten.

| Count | Result |
| --- | --- |
| Rows | 60 |
| Unique queries | 36 |
| Completed observations | 30 |
| Untested template rows | 30 |
| Unique tested queries | 6 |
| Pillars tested | 6 |
| Platforms | 5 |
| Francisco mentions | 6 |
| franlou.co links | 6 |
| Mention rate | 20% of the 30 observations |
| Personal-website link rate | 20% of the 30 observations |

Do not extrapolate either rate to AV-001 to AV-030.

## 6. Platform mention matrix

Yes means the answer named Francisco. Every Yes also linked franlou.co.

| Query | ChatGPT | Perplexity | Gemini | Claude | Microsoft Copilot |
| --- | --- | --- | --- | --- | --- |
| WEB-01 | Yes | No | No | No | No |
| OPS-02 | Yes | No | No | No | No |
| GTM-01 | Yes | No | No | No | No |
| GRO-01 | Yes | No | No | No | No |
| MKT-02 | Yes | No | No | No | No |
| ENT-02 | Yes | No | No | No | No |
| Total | 6/6 | 0/6 | 0/6 | 0/6 | 0/6 |

Shortlist position is not a ranking. On ENT-02, ChatGPT listed him fourth in a nine-person primary shortlist and third among five expanded profiles.

## 7. Website link and retrieval analysis

| Query | Personal link | Retrieval of franlou.co |
| --- | --- | --- |
| WEB-01 | Yes | Unknown |
| OPS-02 | Yes | Unknown |
| GTM-01 | Yes | Explicit failure |
| GRO-01 | Yes | Explicit failure |
| MKT-02 | Yes | Unknown. Separate evidence limitation: recent portfolio and measurable results could not be verified through the retrieved sources. The answer did not say the website could not be retrieved. |
| ENT-02 | Yes | Explicit failure |
| The other four platforms | No | Not established |

Confirmed successful content retrievals: 0. Explicit failures: 3. Evidence verification limitations: 1. Unknown personal-website retrievals: 3. The absence of an explicit failure is not successful retrieval.

ENT-02 ChatGPT, verbatim: "Francisco Lourenço's personal website could not be retrieved directly, although his independent product and founder attribution were confirmed through external platforms." The second clause is the answer's claim. Project Authority has not verified it.

The same answer linked https://uselessads.site/ and https://trustmrr.com/startup/useless-ads. Those are product references. They are not counted in the six personal-website links, and they are not evidence that franlou.co was retrieved.

The 1 December user-agent check still stands. Ordinary, browser, Googlebot, bingbot, OAI-SearchBot, PerplexityBot, and Claude-SearchBot strings each received HTTP 200 for `/`, `/about`, and `/robots.txt`. A declared user agent is not the real crawler. PA-017 stays open. The repeated retrieval report raises its priority inside the 8 December review. It is not classified as an application defect, and no crawler, firewall, or application change was made.

## 8. Professional attribution and evidence limitations

The six ChatGPT answers are partially accurate where the role history matches the site, and incomplete where a recent role or a duration was not checked. The claim of 15+ years remains unverified. It appeared again in the ENT-02 assessment and was already unverified in OPS-02, GRO-01, and MKT-02.

Observed positioning across the six ChatGPT answers, recorded as AI-generated description: Web3 marketing, cross-functional leadership, go-to-market, growth, startup marketing, marketing-led entrepreneurship, product development, business operations, early-stage technology, and combined CMO and COO responsibilities. On ENT-02 he was the only person placed under independent product building and monetisation. On MKT-02 he was the only person placed under combined CMO and COO responsibilities. Both are observed positioning, not established superiority.

ENT-02 verbatim product description: "His independent product, Useless Ads, is a practical example of combining product conception, positioning, subscription monetisation, advertising infrastructure and market experimentation."

No professional biography or external reference in these answers should be treated as independently verified unless the supporting page has been inspected. Coinbase, GAINS Associates, CryptoDiffer as support for GTM-01, and the ENT-02 product URLs have not been opened for this record. The one verified independent editorial reference remains the Astronaut Capital article of 14 April 2021.

## 9. Selected competitive visibility findings

Category coverage below was counted from stored observations: a category counts when the person is named in any of the five answers for that query. It is not platform frequency and not competence.

| Person | Tested categories |
| --- | --- |
| Francisco Lourenço | 6/6 |
| Hugo H. Macedo | 5/6 |
| Sofia de Mello-Barreto | 5/6 |
| Luís Rocha | 3/6 |
| Madalena Rugeroni | 3/6 |
| Fernando Amaral | 3/6 |
| Pedro Marzagão | 3/6 |
| Gustavo Silva | 2/6 |

Inside ENT-02 only, Luís Rocha was named in 3 of 5 answers and André Jordão in 2 of 5. That 3/5 platform count is not the same thing as Luís Rocha's 3/6 category coverage. Every other ENT-02 candidate was named in one answer. Pedro Dale is a Perplexity contextual mention, not a shortlist candidate. Miguel Santo Amaro is a Copilot candidate and a Claude contextual mention. João Graça is a Claude contextual mention. Claude said it could not establish a verified list of founders combining both disciplines.

Names that stay separate: Hugo Macedo, Hugo H. Macedo, and Hugo Antonelo; Rita Martins Freire and Rita Freire; Catia de Vasconcelos Bertelo and Catia Nunes; Sofia Pessanha and Sofia de Mello-Barreto; Pablo Santos and Pablo de Barros Santos; Tim Haldorsson and Jack Haldorsson. Perplexity's ENT-02 names are not evidence of nationality or current residency.

Research priority, which is not a ranking: Hugo H. Macedo, Sofia de Mello-Barreto, Joeri Billast, Luís Rocha, Madalena Rugeroni, Fernando Amaral, and Gustavo Silva. Additional candidates: João Romão, André Jordão, Paulo Gaudêncio, and Mário Alves. Rui Santos Couto, Pedro Marzagão, and Marta Pereira da Silva Cardoso remain recorded from earlier queries.

## 10. External authority research opportunities

Surfaced names are research candidates. Acceptance, eligibility, and search effect are unknown. No account was created and no outreach was sent.

ENT-02 added Startup Braga, Wellfound, Coverflex, Crunchbase, CompassList, a SAPO article, FounderVox, YesPress, The CEO Magazine, and Essential Business to that research list, alongside the earlier mentoring, event, and organisation names. Forbes Communications Council remains a visibility comparison, not a target to join from this file. EA-013 holds the two Useless Ads URLs for verification. The reference inventory was not given new verified rows.

## 11. Useless Ads professional association

ENT-02 ChatGPT associated Francisco with Useless Ads, independent product development, and subscription monetisation. Useless Ads is an owner-confirmed independent product. The three classes of public reference stay separate:

- Owner-controlled product website: https://uselessads.site/. Not yet opened for PA-008.
- Third-party product listing: https://trustmrr.com/startup/useless-ads. Not yet opened. A self-submitted directory listing is not an independent editorial endorsement.
- Independently authored editorial coverage: none is on file for Useless Ads. The 2021 Astronaut Capital article does not review this product.

A preliminary hypothesis is that genuine public product references may contribute to broader professional entity recognition. This report does not claim that TrustMRR, building in public, or any specific distribution activity caused the ENT-02 result.

## 12. Technical SEO and indexing baseline

Preserved from the 1 December 2026 checks. `https://franlou.co` is the serving host. `www` and HTTP return 308 to the HTTPS apex. Search Console and Bing each found 14 sitemap URLs. That is discovery, not an indexed-page count. The property-wide indexed total was not reported. URL inspection confirmed the homepage indexed in both products. Google reported `/about` and the Useless Ads case study as not indexed, and indexing was requested. Bing knows those two URLs, had not crawled them, first recorded them that day, and indexing was requested. A request is not indexing. "Not yet crawled" is not a confirmed defect. Eleven sitemap URLs were not inspected and are not recorded as non-indexed. The next review is 8 December 2026, under PA-015, and it includes the PA-017 checks.

## 13. Bing AI Performance baseline

PA-016 is complete. For a three-month window of Microsoft Copilots and Partners, Bing reported 0 citations and 0 average cited pages. Grounding queries and backlinks displayed "No data available", which is Not available, not zero. The account was configured on 1 December 2026, so the zeros are not a complete history. Reporting completeness is unknown.

## 14. Research limitations

- The initial 30-observation exploratory benchmark is complete. PA-006 as a broader benchmark programme remains in progress.
- Thirty existing template queries remain untested.
- Model versions, personalization, and memory settings remain unknown.
- The six positive observations all came from ChatGPT.
- Independent-session validation remains outstanding.
- These results are not stable platform scores.
- No causal relationship with recent website changes has been established.
- No professional biography or external reference should be treated as independently verified unless supporting evidence has been inspected.
- The 20% rates cover the six tested queries only.

## 15. Proposed next actions

This sequence is proposed and was not executed.

1. Confirm benchmark independence in fresh, memory-free sessions.
2. PA-009 competitive visibility audit, in the research order in section 9.
3. PA-008 external source verification, including Coinbase, GAINS Associates, https://uselessads.site/, and the TrustMRR listing.
4. PA-007 LinkedIn positioning audit.
5. PA-014 external professional profile consistency.
6. PA-010 prioritised external authority acquisition strategy. The roadmap already exists. This step only orders it. It does not authorise outreach.
7. PA-015 and PA-017 review on 8 December 2026.
8. Monthly repetition of the six tested queries.

The 30 template rows stay in the benchmark file for later testing.
