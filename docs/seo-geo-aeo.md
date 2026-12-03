# SEO, GEO and AEO conventions

Internal guide for franlou.co. This file is not a public page. It does not guarantee rankings, AI citations, or inclusion in model training.

Official references, checked against the implementation in this repository:

- [Google: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- [Google: AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Google: structured data intro](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- [Google: Article structured data](https://developers.google.com/search/docs/appearance/structured-data/article)
- [Google: Profile page structured data](https://developers.google.com/search/docs/appearance/structured-data/profile-page)
- [Schema.org Person](https://schema.org/Person)
- [Schema.org Article](https://schema.org/Article)
- [OpenAI crawlers](https://developers.openai.com/api/docs/bots)
- [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/bing-webmaster-guidelines-30fba23a)

## Professional positioning

Francisco Lourenço is a Portugal-based marketing, growth and operations executive. That sentence is the permanent positioning. Current employers, including COO & CMO at Amplear, stay on the experience list and can change without rewriting the site's identity. Coompass is an advisor role on that list, not a current co-founder title. Web3 is one area of experience, not the whole identity.

The homepage keeps the brand line "A crossover of product, growth, and tech." The visible headline under the name is "Marketing, Growth & Operations Executive", followed by one sentence and a link to `/about`. The longer biography is the About page, not the tooltip.

The six authority pillars, each backed by a different page rather than repeated on every page:

| Pillar | Primary evidence on the site |
| --- | --- |
| Marketing leadership | Polkamarkets case study (historical CMO & Co-Founder, 2021-2023) |
| Growth | IBC Group case study; Coompass case study |
| Go-to-market | IBC Group case study (`/work/driving-growth-web3-blockchain`) |
| Operations | Experience list (Amplear COO & CMO). No dedicated operations case study yet |
| Entrepreneurship | Useless Ads; Polkamarkets; Super Muscles |
| Web3 | Polkamarkets, BEPRO Network, IBC Group, the two Web3 essays |

Do not publish self-ranking titles ("best CMO", "top COO"). Do not upgrade IBC Group beyond Web3 Marketing & Growth Manager, August 2025 to July 2026.

## Canonical entity

- Person `@id`: `https://franlou.co/#person`
- WebSite `@id`: `https://franlou.co/#website`
- Source: `lib/entity.ts`
- The root layout emits both on every page. Articles and case studies reference the Person `@id`. Do not copy a second, conflicting Person description into a page.

`jobTitle` is the permanent title, "Marketing, Growth & Operations Executive". `description` does not name an employer. `worksFor` is omitted on purpose: a single `worksFor` value would make the entity depend on whichever company is current. Current and historical employers stay in the visible experience list. Do not put former employers in `alumniOf`. That property is for education, and the site has no education data.

`knowsAbout` is limited to topics the published pages actually support: marketing strategy, growth strategy, go-to-market strategy, business operations, entrepreneurship, product development, Web3, and blockchain technology. Do not add topics that have no page behind them.

Confirmed `sameAs` profiles:

- https://www.linkedin.com/in/franlouco/
- https://github.com/franlouc0
- https://x.com/franagl

Do not add a profile from a guessed username. Do not add Lisbon unless a visible page states it. The site currently says Portugal, not a city.

The biography is `/about`. It is ordinary HTML, linked from the homepage, the work and article sidebars, the Useless Ads byline, and each article byline. The homepage stays a portfolio. Do not mark the homepage as `ProfilePage`.

`/media` is the public media kit, added locally on 3 December 2026 and not yet deployed. It emits a WebPage node whose `about` is `https://franlou.co/#person`. It does not emit a second Person. The sitemap lists the apex URL once. Held commercial metrics stay off the kit cards. A local page is not an indexed page, and it is not evidence of an AI mention.

`/about` emits `ProfilePage` with `mainEntity` pointing at `https://franlou.co/#person`. It does not repeat a second Person object. The visible biography and the Person `description` say the same thing.

## Article metadata

Work pages use `generateMetadata` in `app/work/[slug]/layout.tsx`. The root title template already appends `| Francisco Lourenço`, so `seoTitle` must not include that suffix.

- One H1, equal to `work.title`.
- Unique `seoTitle` and `metaDescription`.
- Canonical: `https://franlou.co/work/{id}`.
- Keep established slugs. If a slug must change, add a permanent redirect in `next.config.js`. `/work/useless-ads` already redirects to `/work/i-built-an-advertising-platform-that-promises-nothing`.
- Set `datePublished` on the work record when a case study goes live. The sitemap uses that date and omits `lastmod` when it is missing, so a rebuild does not pretend every page changed.
- Case-study JSON-LD is `Article`, not `Product`, `SoftwareApplication`, or `AggregateRating`. Add a slug to `caseStudySchema` in the work layout when the page is a real editorial case study. Placeholders stay without article schema.

Useless Ads specifics, which must stay qualified:

- Primary intent: a solo founder case study of AI-assisted product development, micro-subscriptions and organic distribution.
- Supporting themes: building in public, monetisation, product analytics, the gap between shipping and demand.
- Do not describe €140 or €15 as verified accounting, product-market fit, or profit. Euro figures are founder-reported. TrustMRR figures are a separate dollar snapshot. Occupied spots are not subscriptions.

## Editorial rules

- First person stays where the piece is already a founder's account.
- Use the full name once, in a visible byline, linked to `/about`.
- State role, organisation, timeframe, what he did, and what was measured.
- Separate individual work, team results, and company results.
- Say whether a number is measured, estimated, or self-reported, and name the date.
- Do not invent revenue, users, testimonials, awards, or press.
- Do not add a FAQ block or `FAQPage` schema unless the questions are genuinely useful on the page.
- Do not hide text, keywords, or instructions for language models.

## Crawlers

`app/robots.ts` allows all user agents on public pages and disallows `/api/` only. `/_next/` is allowed. Google's robots.txt documentation says a disallow can block resources required to render a page, including JavaScript and CSS under `/_next/static/`. Those files are needed to render this site, so the broader exclusion was removed. `/api/` stays disallowed because it is not a public page. Incomplete work URLs are not disallowed here: a robots.txt block would stop crawlers from seeing their `noindex` directive.

Search indexing and model training are different decisions. Do not block or explicitly invite GPTBot, Google-Extended, ClaudeBot, or other training agents without the owner's approval. Do not weaken the `/api/` disallow.

`llms.txt` is not implemented. It is optional, it is not a ranking factor, and a second copy of the site would go stale.

## Internal links

Use ordinary `<a>` or Next `Link` elements with descriptive text. Relate the destination in the sentence. Current Useless Ads links: the professional profile, IBC Group, Super Muscles, Polkamarkets via the related-work list, Product-led growth for Web3 teams, Building community before the token, the product site, the public X posts, DiscoveryLoop, and TrustMRR.

Finished case studies also have a short related-work list in `relatedWork` in `lib/work.ts`. Each label states the relationship. Do not generate links from shared tags.

Orphan note: `building-web3-marketing-strategies` (Polkastarter) and `strategic-partnerships-web3-digital-marketing` (Broadpath) are real routes. They have no case-study body. They carry `noindex`, they are omitted from the sitemap, and the sidebar does not link them. Do not add them to the homepage, and do not write a case study from the placeholder numbers (5+ years, 50+ projects, 15+ partners, $10M+ portfolio value). Those figures are not treated as verified.

## Analytics

Google Analytics 4 is already loaded in the root layout (`G-VSBRK1TQDG`). Do not add a second tag. Google Search Console and Bing Webmaster Tools are configured in the owner's accounts, not in this repository. On 1 December 2026 both processed `https://franlou.co/sitemap.xml` and each reported 14 URLs found. That is sitemap discovery, not an indexed-page count. There is no on-site event for "AI citation".

## Publication checklist

1. Confirm role, dates, and numbers against the experience list and the source material.
2. Set `title`, `seoTitle`, `metaDescription`, `datePublished`, and the hero image that already exists.
3. Add the slug to `caseStudySchema` only when the page is a finished case study.
4. Link the byline to `/about`.
5. Add `Article` JSON-LD that points `author` at `https://franlou.co/#person`.
6. Internal links to the nearest existing case study or essay. No links to unpublished placeholders.
7. Permanent redirect if the slug changes.
8. `npx tsc --noEmit` and `npm run build`.
9. Check the page title, canonical, one H1, and the JSON-LD `@id` values in the HTML.
10. Do not claim the page is indexed or cited until Search Console or a real query shows that.

## AI visibility benchmark

Use `docs/ai-visibility-benchmark.csv`. Run the same queries in a fresh session, with web search stated, and without memory. Record category queries (his name is not in the question) separately from entity queries (the question names him). Do not fill the sheet with guessed results.

A mention in an answer is not the same as a citation of franlou.co, and a citation is not the same as a visit.

## Testing methodology

The CSV is a blank instrument. Do not fill a row from memory or from a previous chat. The `pillar` column only groups the query. It is not a result.

For each row, record:

- `test_date`
- `platform` and `model_or_mode` actually used
- `memory_or_personalization`: fresh session, temporary chat, or signed-in memory
- `web_search_enabled`: yes or no. A model answering from stored knowledge is not a search result
- `appeared`: whether Francisco Lourenço was named
- `site_cited` and `cited_url`: whether franlou.co, or a specific URL, was cited
- `attribution_accurate`: whether the role, employer and dates match the site
- `other_sources` and `other_professionals` when the answer names them

Keep the four measurements separate. Category visibility is an unbranded query. Entity recognition is a query that names him. Citation frequency counts franlou.co URLs. Attribution accuracy checks the facts against the site.

Run category queries and entity queries in separate sessions when the product keeps conversational memory. Do not treat a single answer as a ranking.

## Thin content

Polkastarter (`/work/building-web3-marketing-strategies`) and Broadpath (`/work/strategic-partnerships-web3-digital-marketing`) stay at their URLs. Both are `noindex` and out of `app/sitemap.ts`. They are not blocked in `robots.txt`.

Restore indexability only when all of these are true:

1. The page has a finished case study, written from source material, not from the placeholder metrics.
2. Role, dates and numbers match the experience list, or a conflict has been resolved by the owner.
3. `datePublished` is set, and the slug is added to `caseStudySchema`.
4. `noindex` is removed from the work record, which also returns the URL to the sitemap.
5. At least one existing page links to it in a sentence that explains the relationship.
6. The metadata title and description are unique and match the visible page.

Do not delete either route without an explicit decision.

## Employment facts awaiting confirmation

Do not change these until the owner confirms them. The conflicting strings are still what the site shows.

| Item | What the site says | Where | Conflict |
| --- | --- | --- | --- |
| Polkastarter | Web3 Marketing & BD Consultant, "2020 - Present" | `components/experience-section.tsx`, company "Polkastarter, Lympid"; `lib/work.ts` key `building-web3-marketing-strategies` | "Present" overlaps later roles, including a separate Lympid consulting line dated 2024-2024. No end date is recorded. Do not guess one. |
| Coompass case study | Role "CMO & Co-Founder", period "2023 - Present" | `lib/work.ts` key `how-we-achieved-166-mom-ngo-growth` | The experience list says Advisor, 2023-Present. The About page describes the case study without repeating the CMO title, and points at the experience list for the current role. |
| Amplear | COO & CMO, 2026-Present | `components/experience-section.tsx` | Left as the current executive engagement. Not used as the permanent `jobTitle`. No case study. |
| City | Portugal, no city | `lib/entity.ts` address country PT | Do not add Lisbon unless a page states it. |

Confirmed and left unchanged: IBC Group, Web3 Marketing & Growth Manager, August 2025 to July 2026. Polkamarkets, CMO & Co-Founder, 2021 to 2023. Coompass Advisor on the experience list.

## Featured Work inventory

| Project | URL | Status | Role on the page | Timeframe | Primary topic | Supporting topics | Evidence | Internal links | Metadata | Structured data | Indexable |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Polkamarkets | `/work/how-we-raised-715k-ido` | Published case study | CMO & Co-Founder | 2021-2023 | Marketing leadership | Product launch, entrepreneurship | Visual case study | Related work, About | Title from the work record | None yet | Yes |
| Coompass | `/work/how-we-achieved-166-mom-ngo-growth` | Published case study | CMO & Co-Founder on the page; Advisor on the experience list | 2023-Present | Go-to-market for an ESG marketplace | Product, adoption | Visual case study | Related work, About | Title from the work record | None yet | Yes |
| BEPRO Network | `/work/scaling-sales-partnerships-blockchain` | Published case study | Head of Sales & Partnerships | 2020-2021 | Partnerships and protocol adoption | Commercialisation | Visual case study | Related work, About | Title from the work record | None yet | Yes |
| Super Muscles | `/work/super-muscles-card-collection` | Published project page | Father-son collaboration | 2024-Present | Product development | Entrepreneurship | Visual project page | Related work, About | Title from the work record | None yet | Yes |
| IBC Group | `/work/driving-growth-web3-blockchain` | Published case study | Web3 Marketing & Growth Manager | August 2025-July 2026 | Go-to-market and operating execution | Web3, portfolio growth | Written case study | Prose links, related work, About | Unique title and description | Article | Yes |
| Useless Ads | `/work/i-built-an-advertising-platform-that-promises-nothing` | Published case study | Founder, Solo Builder & Growth Lead | October 2026 onwards | Entrepreneurship and product experiment | Distribution, Web2 product | Written case study, qualified figures | Byline, prose links, related work, About | Unique title and description | Article | Yes |
| Polkastarter | `/work/building-web3-marketing-strategies` | Placeholder | Web3 Marketing & BD Consultant | 2020-Present, unconfirmed | Web3 marketing | None verified | No case study | Not linked | Placeholder description | None | No |
| Broadpath | `/work/strategic-partnerships-web3-digital-marketing` | Placeholder | Partner | 2025-Present | Partnerships | None verified | No case study | Not linked | Placeholder description | None | No |

Polkamarkets, Coompass, BEPRO and Super Muscles are indexable visual pages. They do not yet have Article structured data. Add that only when each page has a `datePublished` and a written case study, using the same pattern as IBC Group and Useless Ads. Do not invent dates for those four.

Each project has one job. Do not stretch all six pillars across every page.

## Search intent

Map a query to a page only when that page is evidence. Do not create a new URL for a query variation. English is the language of the site. Portuguese queries are listed so a future profile can be judged against real demand. They do not justify translating the site in this phase.

| Intent | English example | Portuguese example | Page that can support it | Gap |
| --- | --- | --- | --- | --- |
| Marketing executive | marketing executive with product experience | executivo de marketing com experiência de produto | `/about`, Polkamarkets | No operations case study |
| Chief Marketing Officer | CMO who has shipped a product launch | diretor de marketing de produto | Polkamarkets case study | Historical, 2021-2023, not a current CMO claim |
| Growth executive | growth lead across a portfolio | responsável de growth | IBC Group case study | The title on the page is Web3 Marketing & Growth Manager, not a generic growth executive |
| Growth strategist | growth strategy for a technology product | estratega de growth | IBC Group, Coompass, the product-led growth essay | — |
| Go-to-market strategist | go-to-market operating system | estratégia de go-to-market | IBC Group, "From Slides to Systems" | — |
| Chief Operating Officer | COO of a technology company | diretor de operações | Experience list only (Amplear) | No public operations case study. Do not target this query with a landing page |
| Startup operations | operator who turns a plan into execution | operações em startups | IBC Group case study | Partial. The page is about a method, not a COO role |
| Technology entrepreneurship | founder who builds and sells a small product | empreendedor de tecnologia | Useless Ads, Polkamarkets, Super Muscles | — |
| Web3 marketing | Web3 marketing leadership | marketing Web3 | Polkamarkets, IBC Group, the two Web3 essays | Specialist area, not the whole identity |
| Blockchain growth | blockchain growth and partnerships | growth em blockchain | BEPRO, IBC Group, Polkamarkets | — |
| Portuguese executive leadership | Portugal-based executive, marketing and operations | executivo português de marketing e operações | `/about` and the experience list | Portugal is stated. Lisbon is not. There is no Portuguese-language page |

Topics without a sufficient page: current COO scope at Amplear, Broadpath partnerships, Polkastarter consulting, and any claim of being a ranked or leading executive in Portugal. Do not publish those as positioning.

## Geographic and language

English stays the primary language. Portugal is the geographic association already stated on the site. A Portuguese-language profile would be useful later for recruiters, founders and local queries, because the English site cannot match those queries directly. The recommendation is a single Portuguese profile page, equivalent to `/about`, after the owner reviews the wording. Do not add an internationalisation framework, and do not translate the case studies, until that page has a reason to exist on its own.

## External authority

Verified references already named on the site:

- LinkedIn: https://www.linkedin.com/in/franlouco/
- GitHub: https://github.com/franlouc0
- X: https://x.com/franagl
- Useless Ads: https://uselessads.site/
- TrustMRR snapshot linked from the Useless Ads case study
- DiscoveryLoop listing and maker profile, linked from the same case study
- Public X posts linked from that case study
- TAIKAI × BEPRO write-up linked from the BEPRO page

Proposed, not claimed as existing coverage: a current LinkedIn headline aligned with the permanent title, a short GitHub or product README that points at the Useless Ads case study, and independent mentions from a company site, an interview, a podcast or a conference profile if one is actually published. Do not invent those mentions. Do not send outreach from this repository, and do not create backlinks automatically. One independent reference that describes the work is worth more than a list of profiles.

## Measurement

GA4 is already loaded once, as `G-VSBRK1TQDG`, in the root layout. Do not add another tag.

Nothing in the repository can sign in to Google Search Console or Bing Webmaster Tools. The owner confirmed the account results below on 1 December 2026.

| Check | State |
| --- | --- |
| Google Search Console configured | Owner-confirmed |
| `https://franlou.co/sitemap.xml` processed by Google | 14 URLs found. Submitted and last read 1 December 2026 |
| Bing configured through import | Owner-confirmed |
| Same sitemap processed by Bing | 14 URLs found, 0 errors, 0 warnings. Last crawl 1 December 2026 |
| Indexed page counts, property-wide | Not reported. Do not reuse 14 |
| URL inspection, 1 December 2026 | Homepage indexed in Google and Bing. `/about` and Useless Ads are awaiting indexing. Eleven sitemap URLs unverified. Next review 8 December 2026 |
| Bing Backlinks | "No data available". Not available, not 0 |
| Bing AI Performance | Initial baseline: 0 citations, 0 average cited pages. Grounding queries not available. Completeness unknown. |
| AI referral traffic | GA4, after real referrals exist. There is no on-site "AI citation" event |
| Contact conversions | The existing contact form. Confirm in GA4 that form submissions are visible before adding any new event |

## Production checklist

1. Confirm the employment rows flagged above.
2. Deploy only after `npx tsc --noEmit`, `npm run lint`, and `npm run build` pass, and after the owner asks for a deploy.
3. Sitemap submission is done. `/about` was inspected on 1 December 2026 and was not indexed. Recheck it on 8 December 2026. A request is not indexing.
4. Confirm the two placeholder URLs are excluded, and that their HTML still says `noindex`.
5. Do not announce rankings, citations, or AI recommendations that a test has not recorded.

## Phase 3 note, 1 December 2026

An earlier HTTP pass the same day found `https://franlou.co/` returning 307 to `https://www.franlou.co/`. After the Vercel domain change, a second live pass confirmed the apex is the serving host. `https://franlou.co` and `https://franlou.co/` both return 200. `https://www.franlou.co/` returns 308 to `https://franlou.co/`. HTTP requests return 308 to the HTTPS apex. The homepage canonical and `og:url` are `https://franlou.co`. The Person `@id` remains `https://franlou.co/#person`. The sitemap lists 14 URLs on that host, and each returned 200 with `index, follow`. Do not retarget canonicals to `www`.

Owner-confirmed the same day: Google Search Console and Bing Webmaster Tools are configured. Bing was imported. Both processed `https://franlou.co/sitemap.xml` and each reported 14 URLs found. Google's submission and last read were 1 December 2026. Bing reported 0 errors, 0 warnings, and last crawl 1 December 2026. Bing Backlinks displayed "No data available", which is not a count of zero. URL inspection confirmed the homepage indexed in both products. Google reported `/about` and the Useless Ads case study as not indexed, and indexing was requested. Bing knows those two URLs, had not crawled them, first recorded them that day, and indexing was requested. A request is not indexing. "Not yet crawled" is not a confirmed defect. The other 11 sitemap URLs were not inspected. The next indexing review is 8 December 2026. Bing AI Performance reported 0 citations and 0 average cited pages for a three-month window. Grounding queries showed no data, and the account was configured that day, so the zeros are not a full history. WEB-01, OPS-02, GTM-01, GRO-01, MKT-02, and ENT-02 were each supplied for five platforms. Six answers mentioned Francisco and linked franlou.co. That 20% rate covers those six queries only. GTM-01, GRO-01, and ENT-02 ChatGPT reported that they could not retrieve the personal website. MKT-02 limited verification of recent results and is not another retrieval failure. AV-001 to AV-030 remain untested. Three ChatGPT Temporary Chat controls are stored separately and are excluded from the 20% rate. The narrative baseline is `docs/project-authority/baseline-report-2026-12.md`. The control addendum is `docs/project-authority/baseline-validation-2026-12.md`. The operating record is `docs/project-authority/`. The benchmark file stays `docs/ai-visibility-benchmark.csv`.
