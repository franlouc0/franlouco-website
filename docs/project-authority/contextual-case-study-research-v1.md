# PA-018.3 Contextual case study research

Recorded 4 December 2026. Local implementation only. Not committed, not pushed, and not deployed.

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

## Checks

85 automated tests passed, including the previous 81 and four case study tests. TypeScript and the scoped ESLint check passed. The production build generated 38 static pages, including the six work routes. A local production server on port 3001 returned HTTP 200 for the six case studies and did not include `G-VSBRK1TQDG`. The two removed work routes returned 404. `/work/useless-ads` still redirects. The executive PDF checksum is unchanged. This phase is not deployed.
