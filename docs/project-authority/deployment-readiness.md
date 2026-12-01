# Deployment readiness

Inspected 1 December 2026. Local `main` and `origin/main` were both `59831c4` (`Align the profile page with the article layout and widen selected work.`). The working tree was clean. Remote: `https://github.com/franlouc0/franlouco-website.git`.

Production is Vercel (`Server: Vercel`, `X-Vercel-Cache: PRERENDER` on HTML). There is no deployment config file in the repo. Environment example covers Resend only. No Search Console token is in the repo.

The public HTML included the Phase 2 headline, the Portugal sentence, `Professional profile`, Person `@id` `https://franlou.co/#person`, and `rounded-md` on the portrait markup. That last class shipped in `59831c4`, so this commit is on the public site. A Vercel deployment id is not a git SHA. This check is "the distinctive markup is present", not a platform release log.

## Host

| Request | Result |
| --- | --- |
| `http://franlou.co/` | 308 to `https://franlou.co/` |
| `https://franlou.co/` | 307 to `https://www.franlou.co/` |
| `https://www.franlou.co/` | 200 |
| Canonical on the www homepage | `https://franlou.co` |
| Sitemap | `https://franlou.co/sitemap.xml`, locations on the apex host |
| Person `@id` | `https://franlou.co/#person` |

Classification: production differs from the canonical host. The 307 is temporary, so it is reversible, but crawlers are being sent to `www` while every on-site signal names the apex. A LinkedIn post from 6 February 2026 links to `https://www.franlou.co`.

Recommended owner action: in Vercel, serve `https://franlou.co` and permanently redirect `www` to it. Do not rewrite `SITE_URL` to `www` unless the owner chooses `www` as the canonical host. This was not changed in code.

## Pages checked

| URL | Status | Indexing signal | Notes |
| --- | --- | --- | --- |
| `/` | 200 on www after 307 | `index, follow` | Title and description match the executive positioning. JSON-LD Person + WebSite. No `worksFor`. |
| `/about` | 200 | `index, follow` | `ProfilePage` with `mainEntity` `@id` of the Person. Canonical `https://franlou.co/about`. |
| `/work/how-we-raised-715k-ido` | 200 | `index, follow` | In the sitemap. No Article JSON-LD in the response. That matches the rule that visual case studies are not given Article schema. |
| `/work/i-built-an-advertising-platform-that-promises-nothing` | 200 | `index, follow` | Article JSON-LD present. Header image is `dark-mode-header-image`. |
| `/work/useless-ads` | 307 to www, then 308 to the long slug | Redirect | Not in the sitemap. |
| `/articles/how-we-raised-715k-ido` | 307 to www | Redirect | App redirect target is `/articles/treat-the-raise-like-a-product-launch`. The second hop was not re-fetched after the www hop failed to resolve a relative Location in the checker. The redirect exists in `next.config.js`. |
| `/articles/product-led-growth-for-web3-teams` | 200 | `index, follow` | `BlogPosting`, author `@id` `https://franlou.co/#person`. |
| `/work/building-web3-marketing-strategies` | 200 | `noindex, follow` | Not in the sitemap. |
| `/robots.txt` | 200 | n/a | Allow `/`. Disallow `/api/` only. Sitemap declared. |
| `/sitemap.xml` | 200 | n/a | 14 URLs: home, about, 6 work, 6 articles. No placeholder work URLs. No redirected URLs. |

Broadpath HTML was not re-fetched. The sitemap omits it, and the repository marks it `noindex`. Treat the live `noindex` meta as not re-confirmed this pass.

`/_next/` is not disallowed. A homepage document was returned as rendered HTML, which is what a crawler that does not execute JavaScript still receives from this Next.js setup. No `X-Robots-Tag` header was present on the responses inspected. HSTS is set. There was no `google-site-verification` meta.

GA4 `G-VSBRK1TQDG` appears once in the about document. No second tag was found.

Mobile layout was not re-checked in a phone viewport during this pass. Earlier UI work had been checked in a browser. This audit does not repeat that as a new mobile pass.

## Readiness

The site can be submitted to search engines after the host decision. Submitting the current sitemap while the apex 307s to `www` will send Google a list of URLs that immediately redirect. Fix the host first, then submit.

No deploy was triggered by this audit.
