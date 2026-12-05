# PA-018.3 Contextual case study research

Recorded 4 December 2026. Live in production after commit `1f7cb16`. Vercel production deployment `8288488184` completed at 2026-12-04T14:38:49Z. Production URL: https://franlou.co.

This is a child of PA-018. It lets a visitor research one published case study with the same Ask AI menu used for the professional profile and for articles. It does not rewrite the case studies, change indexing, or update the PA-006 benchmark. The 8 December 2026 review for PA-015 and PA-017 is unchanged.

## Inventory

The work registry has six entries. All six are public, featured in the sidebar, and included by the sitemap because none has `noindex`. All six are eligible.

| Work | Featured | Indexable | Research |
| --- | --- | --- | --- |
| how-we-raised-715k-ido | Yes | Yes | Eligible |
| how-we-achieved-166-mom-ngo-growth | Yes | Yes | Eligible |
| scaling-sales-partnerships-blockchain | Yes | Yes | Eligible |
| super-muscles-card-collection | Yes | Yes | Eligible |
| driving-growth-web3-blockchain | Yes | Yes | Eligible |
| i-built-an-advertising-platform-that-promises-nothing | Yes | Yes | Eligible |

`building-web3-marketing-strategies` and `strategic-partnerships-web3-digital-marketing` are not in the current registry. They were removed in `109e63a`. This implementation does not restore them, does not generate prompts for them, and does not change `robots.txt` or the sitemap rule that omits `noindex` work. `/work/useless-ads` remains a redirect to the Useless Ads case study and is not a separate research subject.

## Placements

`case_study_toolbar` is the compact Ask AI control beside Share. `case_study_footer` is the expanded section after the case study body and before related work. The heading is "Analyse this case study with AI". Opening one closes the other. Profile and article placements are unchanged. `case_study` remains an inactive alias.

## Prompts

`professional_case_study` v1.0, `professional_case_study_compact` v1.0, and `professional_case_study_search` v1.0. Editorial prompts stay at v1.1. The profile prompts are unchanged.

All six eligible case studies use the full prompt for direct handoff. None needs the compact prompt for length, and none falls back to the clipboard because of length. Encoded full prompts: minimum 4234, median 4653.5, maximum 5592. The 7000-character safeguard is unchanged. Compact encoded lengths are about 1028 to 1060. Search queries are 203 to 235 characters.

## Safeguards

The Polkamarkets prompt uses the published title and does not add the disputed open-interest figure. It tells the assistant not to treat funds raised, allocation requests, pledged interest, open interest, trading volume, market capitalisation and token-price changes as the same measure.

The Coompass prompt uses the published title. It asks for the growth definition and baseline, and it does not treat the published role line as the current title. EA-003 stays open.

IBC Group research distinguishes employment from client and partner work. Useless Ads research treats published commercial figures as a dated self-reported snapshot. Super Muscles is a personal creative experiment, not a commercial result. BEPRO research does not treat the later TAIKAI relationship as an individual outcome.

Public references are the GAINS interview and the Astronaut Capital investor note for Polkamarkets, the IPAM and English GRACE pages for one Coompass jury event, and the TAIKAI announcement already linked from the BEPRO page. Internal reference identifiers are not sent. AMPLEAR, Polkastarter chronology and Lympid chronology are not edited.

## Analytics

Events reuse `ask_ai_impression`, `ask_ai_menu_open`, `ask_ai_prompt_preview`, `ask_ai_click`, `ask_ai_prompt_copy` and `ask_ai_copy_error`. Case study events add `content_type: case_study`, `work_id`, `work_slug`, and `primary_pillar` as the stable pillar id. The production tag still loads only when `VERCEL_ENV` is `production`. Local checks are not a production baseline.

## Production

The release check on 4 December 2026 found HTTP 200 for the homepage, About, Media Kit, the executive PDF, all six case studies, and all 19 articles. Canonical URLs matched. Each case study page contains Ask AI and "Analyse this case study with AI". Article pages do not. The homepage does not contain the case study heading. The two removed work routes returned 404. `/work/useless-ads` returned 308 to the Useless Ads case study. The sitemap lists six work URLs and 19 articles. `robots.txt` still allows `/` and disallows `/api/`. The live PDF checksum is `d9867ced57365c4f46f814a727a827e53701d4eaa63bb9b09e89096f213d2733`.

Production HTML contains one `gtag('config', 'G-VSBRK1TQDG')` call. The measurement identifier appears in the preload and the script payload as well. That is one tag. A live browser check of the Polkamarkets page dispatched `ask_ai_impression` and `ask_ai_menu_open` for `case_study_toolbar`, with `content_type: case_study`, `work_id` and `work_slug` `how-we-raised-715k-ido`, `primary_pillar: go_to_market`, and prompt `professional_case_study` v1.0. No request to a Google Analytics collection host appeared in the resource timeline. Confirmed GA4 reporting was not inspected. Those events are release QA, not visitors. Real clipboard access was not observed.

## Checks

85 automated tests passed. TypeScript passed. ESLint passed on the release files. The production build generated 38 static pages. PA-018.1, PA-018.2, and PA-018.3 are live. Framework and tool research stays deferred. Assisted-research performance is measurement only and was not started as a new build.
