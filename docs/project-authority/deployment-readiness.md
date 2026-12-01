# Deployment readiness

Inspected 1 December 2026. Local `main` and `origin/main` were both `59831c4` (`Align the profile page with the article layout and widen selected work.`). The working tree was clean. Remote: `https://github.com/franlouc0/franlouco-website.git`.

Production is Vercel (`Server: Vercel`, `X-Vercel-Cache: PRERENDER` on HTML). There is no deployment config file in the repo. Environment example covers Resend only. No Search Console token is in the repo.

The public HTML included the Phase 2 headline, the Portugal sentence, `Professional profile`, Person `@id` `https://franlou.co/#person`, and `rounded-md` on the portrait markup. That last class shipped in `59831c4`, so this commit is on the public site. A Vercel deployment id is not a git SHA. This check is "the distinctive markup is present", not a platform release log.

## Host

An earlier pass on 1 December 2026 found `https://franlou.co/` returning 307 to `https://www.franlou.co/`. The owner then set the apex as the primary Vercel domain. The table below is a second live pass the same day, after that change. No application code was changed.

| Request | Status | Resolved URL | Outcome |
| --- | --- | --- | --- |
| `https://franlou.co` | 200 | `https://franlou.co` | Passed |
| `https://franlou.co/` | 200 | `https://franlou.co/` | Passed |
| `https://www.franlou.co/` | 308, then 200 | `https://franlou.co/` | Passed. One permanent hop. |
| `http://franlou.co/` | 308, then 200 | `https://franlou.co/` | Passed. One permanent hop. |
| `http://www.franlou.co/` | 308, 308, then 200 | `https://franlou.co/` | Passed. Two permanent hops: HTTP to HTTPS on `www`, then `www` to the apex. No loop. |
| `https://www.franlou.co/about?utm=pa013` | 308, then 200 | `https://franlou.co/about?utm=pa013` | Passed. Path and query kept. |
| `http://franlou.co/about?utm=pa013` | 308, then 200 | `https://franlou.co/about?utm=pa013` | Passed. |
| `http://www.franlou.co/work/how-we-raised-715k-ido?ref=pa013` | 308, 308, then 200 | `https://franlou.co/work/how-we-raised-715k-ido?ref=pa013` | Passed. |

The homepage `link rel="canonical"` and `og:url` are `https://franlou.co`, without a trailing slash. The sitemap uses the same form. Both the slashed and unslashed homepage requests return 200 and declare that canonical. Person `@id` in the homepage JSON-LD is `https://franlou.co/#person`. `worksFor` is absent. A LinkedIn post from 6 February 2026 still links to `https://www.franlou.co`; that URL now 308s to the apex.

## Pages checked

| URL | Status | Indexing signal | Notes |
| --- | --- | --- | --- |
| `/` | 200 on the apex | `index, follow` | Canonical and `og:url` are `https://franlou.co`. JSON-LD Person + WebSite. No `worksFor`. |
| `/about` | 200 | `index, follow` | Canonical and `og:url` are `https://franlou.co/about`. `ProfilePage` `@id` `https://franlou.co/about#profile`. Twitter image `https://franlou.co/opengraph-image2.png`. |
| Every sitemap URL | 200 | `index, follow` | 14 URLs. Each canonical and `og:url` uses `https://franlou.co`. Open Graph images that are present also use that host. |
| `/work/useless-ads` | 308 to the long slug, then 200 | Redirect | Query `src=legacy` was preserved. Not in the sitemap. `www` adds one 308 before this hop. |
| `/articles/how-we-raised-715k-ido` | 308 to `/articles/treat-the-raise-like-a-product-launch`, then 200 | Redirect | Query `src=legacy` was preserved. Not in the sitemap. |
| `/work/building-web3-marketing-strategies` | 200 | `noindex, follow` | Not in the sitemap. |
| `/work/strategic-partnerships-web3-digital-marketing` | 200 | `noindex, follow` | Not in the sitemap. Confirmed on this pass. |
| `/robots.txt` | 200 | n/a | Allow `/`. Disallow `/api/` only. Sitemap `https://franlou.co/sitemap.xml`. |
| `/sitemap.xml` | 200 | n/a | 14 apex URLs. No `www`, no redirected URLs, no `noindex` URLs. |

`/_next/` is not disallowed. A homepage document was returned as rendered HTML, which is what a crawler that does not execute JavaScript still receives from this Next.js setup. No `X-Robots-Tag` header was present on the responses inspected. HSTS is set. There was no `google-site-verification` meta.

GA4 `G-VSBRK1TQDG` is one measurement id. On the homepage it appears in the script preload, the Next.js script descriptor, and a single `gtag('config', ...)` call. The same pattern is on `/about` and on each sitemap URL. There is no second measurement id.

The only chain longer than one hop is a request that is both `http` and `www`, or a legacy path on top of that. Each hop is permanent, the path and query survive, and none loop. `http://www` goes to `https://www` before the apex. That order is the platform redirect, not an application redirect.

Mobile layout was not re-checked in a phone viewport during this pass.

## Readiness

PA-013 is complete. All 15 live checks passed, and `https://franlou.co` is the canonical serving host.

Owner-confirmed the same day: Google Search Console processed `https://franlou.co/sitemap.xml` and reported 14 URLs found, with submission and last read on 1 December 2026. Bing, imported from Search Console, processed the same sitemap and reported 14 URLs found, 0 errors, and 0 warnings, with last crawl on 1 December 2026. Bing Backlinks displayed "No data available". That is Not available, not zero backlinks.

URL inspection the same day covered three priority URLs in each product. The property-wide indexed total was not reported.

| URL | Google | Bing |
| --- | --- | --- |
| `https://franlou.co/` | Indexed. HTTPS confirmed. | Indexed. URL Inspection found no SEO or GEO issues and detected JSON-LD. That finding is for this URL only. |
| `https://franlou.co/about` | Not indexed. Indexing requested. | Known, not yet crawled. First recorded 1 December 2026. Indexing requested. |
| `https://franlou.co/work/i-built-an-advertising-platform-that-promises-nothing` | Not indexed. Indexing requested. | Known, not yet crawled. First recorded 1 December 2026. Indexing requested. |

A request is not indexing. Bing "not yet crawled" is not a confirmed technical defect. The other 11 sitemap URLs were not inspected, so they are unverified rather than non-indexed. Confirmed indexed URLs are at least one per engine. Next indexing review: 8 December 2026. Technical deployment and search activation are complete. PA-015 stays in progress, so Phase 3 stays in progress.

No deploy was triggered by this check.
