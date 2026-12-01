# Audit data

Verified on 1 December 2026 unless a row says otherwise.

The AI benchmark is not copied here. It lives at [../../ai-visibility-benchmark.csv](../../ai-visibility-benchmark.csv). AV-001 to AV-030 are still `no test run` / `Not tested`. WEB-01 adds five owner-supplied observations for one query. Do not turn an untested row into a negative result. Do not read the WEB-01 20% as the rate for the whole file.

Search rows in `search-visibility-baseline.csv` come from the web index available to this audit. That index is not Google, not Bing, and not an AI answer engine. The `position` column is `Not available` because that index does not provide a reliable rank.

`monthly-performance.csv` separates sitemap discovery from indexing. For December 2026, each engine found 14 sitemap URLs. `indexed_pages` stays `Not available` because neither product reported a property-wide total. `confirmed_indexed_urls` is `At least 1 per engine` from URL inspection. Three priority URLs were inspected per engine, one was indexed, and two are awaiting. `urls_indexing_unverified` is 11. Those 11 are not non-indexed. `next_indexing_review` is 2026-12-08. `bing_backlinks` is `Not available` because Bing displayed "No data available". `bing_sitemap_errors` and `bing_sitemap_warnings` are 0 because Bing reported zero. `ai_tests_completed` is 5 because WEB-01 was supplied for five platforms. `unprompted_mention_rate` and `website_citation_rate` are 20% for that query only. Bing AI Performance reported 0 citations and 0 average cited pages. Grounding queries stay `Not available`. The account was configured on 1 December 2026, so the zeros are not a complete history.

`indexing-baseline.csv` holds the six inspection rows. Do not add the other 11 sitemap URLs as `indexed=No`. An indexing request is not an indexed row.
