# PA-018.2 Contextual editorial research

Recorded 4 December 2026. Local only. Not committed and not deployed.

This is a child of PA-018. It lets a reader research one published article with the same Ask AI menu used for the professional profile. It does not change the profile prompt, the homepage, About, or the Media Kit. Case study research is a separate phase, PA-018.3, and is live as of commit `1f7cb16`.

## Inventory

The article registry has 19 entries. All 19 are published and eligible. There is no draft or excluded article in the registry. The sidebar featured list has 18. `imagining-ai-powered-fundraising-nonprofits` is published and eligible, and it is not in that featured list.

The extra research fields live in `lib/ask-ai-editorial.ts`. Titles, descriptions, authors and canonical URLs stay in the article registry. A future published article with no extra record still gets the generic editorial prompt.

| Article | Primary pillar | Interactive tool headings included |
| --- | --- | --- |
| what-a-startup-actually-needs-from-a-cmo | Marketing & CMO Leadership | None |
| why-most-startup-growth-strategies-fail-at-execution | Growth Strategy | None |
| go-to-market-is-an-operating-system-not-a-presentation | Go-to-Market Strategy | None. Named model: From Slides to Systems. |
| the-intersection-of-marketing-and-operations-in-early-stage-startups | Business Operations & COO Leadership | Three calculators and assessments, using their on-page headings. |
| from-cmo-to-coo-connecting-strategy-with-business-execution | Business Operations & COO Leadership | Commitment review. |
| building-community-before-the-token | Web3 & Blockchain | None |
| ai-made-building-easier-distribution-is-still-hard | Entrepreneurship & Product Development | Investment assessment. |
| what-traditional-technology-companies-can-learn-from-web3-marketing | Web3 & Blockchain | Transfer assessment. |
| from-founder-to-operator-what-changes-when-you-become-responsible-for-execution | Entrepreneurship & Product Development | Decision review and operating-responsibility assessment. |
| what-building-and-monetising-a-solo-product-taught-me | Entrepreneurship & Product Development | Sustainability, attention and viability tools. |
| why-partnerships-should-be-a-product-strategy | Go-to-Market Strategy | Partnership assessment and contribution calculator. |
| your-startup-probably-doesnt-need-more-marketing | Growth Strategy | Marketing-need review and marginal-investment calculator. |
| building-a-growth-function-from-zero | Growth Strategy | Capability and cost tools. |
| how-ai-is-changing-the-operating-model-of-growth-teams | Growth Strategy | Capability assessment and capacity calculator. |
| the-hidden-cost-of-building-features-nobody-needs | Entrepreneurship & Product Development | Feature assessment. |
| why-founders-need-operators-not-just-strategists | Business Operations & COO Leadership | Opportunity assessment. |
| what-i-look-for-when-auditing-an-early-stage-technology-business | Business Operations & COO Leadership | Business assessment. |
| product-led-growth-for-web3-teams | Web3 & Blockchain | None |
| imagining-ai-powered-fundraising-nonprofits | Entrepreneurship & Product Development | None |

From Slides to Systems is the only model marked as developed by the author, and only on the go-to-market article and the CMO article, where the text says he developed that method. Other named models are marked as proposed in the article. That includes the operations article's Promise-Delivery Gap, Growth Absorption Model, Demand-Capacity Matrix, Commercial-Operational Alignment Framework and Commercial Dependency Map. The calculators keep the headings on the page. They are not the same thing as those models. No established industry framework was added. Articles without a named model keep an empty list. Reader entries are not sent.

## Placements

`article_toolbar` is the compact Ask AI control beside Share. `article_footer` is the expanded section after the article and the methodology reference, before the contact close. Both use the same prompt. Opening one closes the other. Profile placements are unchanged. `article` remains an inactive alias. `case_study` remains inactive.

## Prompts

`editorial_analysis` v1.1 is the full prompt. The v1.1 change adds the classified model lines. The approved structure is otherwise the same. `editorial_analysis_compact` v1.0 is used only when an encoded prefill would pass 7,000 characters. That figure is an internal safeguard, not a measured provider limit. Across the 19 articles the encoded full prompts ran from 2,409 to 4,717 characters, with a median of 3,840. The longest checked ChatGPT URL was 4,740 characters. Every article stayed on the full prompt. None needed the compact prompt or a clipboard fallback for length. `editorial_search` v1.0 is the short query for Google AI Mode. The executive profile prompts are unchanged.

## Measurement

Events stay on `G-VSBRK1TQDG`. Article events add `article_id`, `article_slug` and, when known, `primary_pillar`. Toolbar and footer impressions are separate. They are not a unique reader count and not a completed research session. The production baseline is Not available.

## Checks

81 tests passed. TypeScript passed. ESLint passed on the files changed for this work. The production build generated 38 static pages. A local production server on port 3001 returned HTTP 200 for the homepage, About, Media Kit, the executive PDF, and all 19 articles. Its HTML did not include the Google tag. The server was stopped after that check.

On 4 December 2026 the operations article was checked in the browser after the tag was removed. No request went to googletagmanager.com or region1.google-analytics.com. The subtitle did not overlap itself at rest. At 320 by 800 the subtitle extended about 20 pixels past the hero, and at 1024 by 900 it extended about 13 pixels. At 375, 390, 768, 1440 and 1920 it stayed inside the hero, with no horizontal overflow. That clipping comes from the existing fixed-height hero, not from the Ask AI control. The Next.js development indicator showed one hydration warning. The differing attribute was `data-cursor-ref`, which this browser inserts. It is not in the production build.

The Google tag loads only when `VERCEL_ENV` is `production`. Vercel sets that value during a production build. It was observed on https://franlou.co after deployment `8287201789`: one tag, measurement id `G-VSBRK1TQDG`, and one `gtag('config')` call. A local production build does not include it.

## Production release

Commit `5145f6dfc66da4c3186a44a453acca8ad9010e8b` was already on `main`. Vercel production deployment `8287201789` completed at 2026-12-04T13:44:48Z. All 19 article routes, the homepage, About, Media Kit, and the executive PDF returned HTTP 200. The PDF checksum is unchanged. Case study pages do not include article research.

On the live operations article, the toolbar and footer were present. The menu groups were unchanged. The preview showed `editorial_analysis` v1.1, the article title, the canonical URL, and the Growth Absorption Model as proposed in the article. Google AI Mode kept `udm=50` and the article query. Those links were not opened.

A release check sent three production collection requests before the local stub took over: `page_view`, `scroll`, and `ask_ai_impression` for `article_toolbar`. Those are QA, not readers. Later menu, preview, copy, click, and copy-error events were captured only in the stub. Real clipboard access was not observed.

## Separate finding

Article Hero Responsive Height. Priority P2. The existing fixed-height hero clipped the subtitle by about 20 pixels at 320 by 800 and about 13 pixels at 1024 by 900. The suspected overlap after scrolling and switching theme was not reproduced. The hero was not changed in this release. The development hydration warning remains the browser-injected `data-cursor-ref` attribute.
