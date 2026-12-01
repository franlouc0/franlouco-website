# Search Console and Bing checklist

Nothing in the repository proves that Search Console or Bing Webmaster Tools is verified. GA4 `G-VSBRK1TQDG` is not ownership. No verification meta tag was on the public homepage on 1 December 2026. Do not paste a guessed token into the site.

Do this after the host decision in [deployment-readiness.md](deployment-readiness.md). If `www` is still the serving host, a Domain property is safer than a URL-prefix property because it includes both hosts. Official reference: [Add a property](https://support.google.com/webmasters/answer/34592).

## Google Search Console

1. Open Search Console with the Google account that should own franlou.co.
2. Add a Domain property: `franlou.co`. Do not type `www` or `https`.
3. Verify by the DNS TXT record Google shows. Copy that record from the screen. Do not invent one.
4. After verification, open Sitemaps and submit `https://franlou.co/sitemap.xml`.
5. Use URL inspection on these URLs, after they return 200 without a host redirect:
   - `https://franlou.co/`
   - `https://franlou.co/about`
   - `https://franlou.co/work/how-we-raised-715k-ido`
   - `https://franlou.co/work/i-built-an-advertising-platform-that-promises-nothing`
   - `https://franlou.co/articles/product-led-growth-for-web3-teams`
6. Record the inspection verdict. Do not write "indexed" in the project tracker until the tool says so.
7. In Pages, confirm the two placeholder work URLs are not treated as errors merely because they are `noindex`. They should stay out of the sitemap.
8. Open crawl stats only if the report has data. A new property often has none.
9. Open Core Web Vitals only if the report has data. Do not copy a lab score into the monthly review and call it field data.
10. Set the performance baseline from the first month that has impressions. The first month is the baseline, not a growth rate.

## Bing Webmaster Tools

Official add-and-verify guide: [Add and verify a site](https://www2.bing.com/webmasters/help/add-and-verify-site-12184f8b).

1. Prefer Import from Google Search Console after step 3 above. Bing can import verified sites and sitemaps.
2. If importing is unavailable, add `https://franlou.co` and verify by DNS.
3. Submit `https://franlou.co/sitemap.xml` if the import did not.
4. Inspect the same five URLs.
5. Use Bing's citation or AI report only if the account shows that report. Do not assume the report exists.

## IndexNow

IndexNow tells participating engines that a URL changed. It does not make them index it. Documentation: [Get started](https://www2.bing.com/indexnow/getstarted).

This site publishes occasionally and already exposes a sitemap. IndexNow is not worth a new key file, dependency, or deploy hook until Bing is verified and pages are changing often. It was not implemented.

## Crawler policy, left unchanged

Checked against vendor docs on 1 December 2026:

- [OpenAI crawlers](https://developers.openai.com/api/docs/bots): `OAI-SearchBot` is search. `GPTBot` is training. They are separate.
- [Anthropic crawlers](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler): `Claude-SearchBot` is search, `Claude-User` is user-initiated fetch, `ClaudeBot` is training.
- [Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers): `PerplexityBot` is search, not training. `Perplexity-User` is user fetch.

`robots.txt` allows `User-agent: *` and disallows `/api/` only. Search crawlers are not blocked. Training crawlers are not named, so they follow the `*` rule. That policy was not changed. Vercel's firewall rules were not visible from these HTTP checks. If a bot challenge exists, it has to be confirmed in the Vercel dashboard.
