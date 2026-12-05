# PA-018 AI-assisted professional research

Recorded 4 December 2026. The first v1.1 implementation was pushed as `caebd47`. The handoff refinement in this record is committed with it. Production verification of the refinement is still outstanding.

The v1.0 implementation prompt placed the control in the global sidebar and listed five providers. That prompt was superseded by v1.1 before this implementation. v1.0 was not previously filed in this folder. This record is the v1.1 implementation.

This feature lets a visitor research Francisco Lourenço with an assistant they already use. It does not generate queries on its own, and it does not change the PA-006 benchmark. The 8 December 2026 review for PA-015 and PA-017 is unchanged.

## Placement

The homepage control is in the content grid navbar, in the group labelled "Organise the grid", before the theme control. The visible label is Ask AI. It is not in the global sidebar, the primary header, the mobile menu, the root layout, or a floating button.

About uses the heading "Research my professional background", after the introduction and before Selected work.

Media Kit uses the heading "Explore my executive profile with AI", after Media Resources and before Official biographies. The Executive One-Pager URL, view action, and download action are unchanged: `/media/francisco-lourenco-executive-one-pager.pdf`.

Article toolbar and footer placements are live under PA-018.2, commit `5145f6d`, deployment `8287201789`. The full article prompt is editorial_analysis v1.1. Case study toolbar and footer placements are live under PA-018.3, commit `1f7cb16`, deployment `8288488184`. The case study prompt is professional_case_study v1.0. There is no sidebar placement. The production site includes one Google tag, `G-VSBRK1TQDG`.

## Providers

Enabled assistants, in order: ChatGPT, Gemini, Claude, Grok, Perplexity, Microsoft Copilot, Mistral Le Chat, DeepSeek.

Google AI Mode is a separate search option, not an assistant. It sits with Perplexity under Starts a search.

Inactive candidates, not shown: Meta AI, Qwen, Kimi, Poe, Brave Search, Duck.ai.

Microsoft Copilot uses `https://copilot.microsoft.com/`. It is not GitHub Copilot.

Icons are local SVGs in `public/ask-ai/`. ChatGPT, Gemini, Claude, Perplexity, Mistral, and DeepSeek are from Simple Icons (CC0 1.0). Grok is the SVG Logos mark (CC0 1.0). Microsoft Copilot uses the same ribbon, redrawn in black so it inverts with the other marks. The source shape is from theSVG (MIT). Google AI Mode uses the Simple Icons Google mark (CC0 1.0), in the same black treatment as the other icons. They are not loaded from the providers. No new dependency was installed.

## Handoff

Active methods after the 4 December refinement:

- ChatGPT and Mistral Le Chat use `url_prefill`. The link opens with the master prompt. A second click is not required.
- Perplexity uses `url_submit`. It sits under Starts a search, and the click opens the search.
- Google AI Mode uses `url_submit`. It sits under Starts a search, and the click opens the short search query.
- Gemini, Claude, Grok, Microsoft Copilot and DeepSeek use clipboard, then Open.

The master prompt is 2,401 characters, 2,403 UTF-8 bytes, and 3,125 characters once encoded. The compact prompt is 827 characters, 828 UTF-8 bytes, and 1,080 encoded. The search query is 172 characters, 173 UTF-8 bytes, and 211 encoded. Generated master URLs are about 3,145 to 3,160 characters. The compact URLs are about 1,100 to 1,115. The Google search URL is 250 characters. The 7,000 encoded-character threshold is a local limit, not a provider contract. The master prompt is under it, so URL handoff uses `executive_profile` v1.1. The compact text is not sent. The prompt preview shows the variant for the selected provider, including the Google search query after Google is selected.

Clipboard success is reported only after `writeText` resolves. In this browser the real write failed and the selectable prompt appeared. A stub that made `writeText` resolve is recorded separately below and is not a real clipboard write.

Google AI Mode keeps `executive_profile_search` v1.0. On 4 December 2026, `udm=50&q=lisbon` opened Portuguese Google AI Mode and started an answer, with a cookie dialog present. The professional query was not submitted. Mobile was not checked. That check was not repeated.

## Prompts

One source: `lib/ask-ai.ts`.

| ID | Version | Use |
| --- | --- | --- |
| `executive_profile` | v1.1 | Default for the homepage, About, and Media Kit. |
| `executive_profile_compact` | v1.0 | Used only if an encoded URL prompt exceeds 7,000 characters. The master text is not sliced. Current handoff does not use it. |
| `executive_profile_search` | v1.0 | Google AI Mode only. |
| `editorial_analysis` | v1.0 | Prepared for a published article. No widget. |
| `professional_case_study` | v1.0 | Prepared for a published case study. No widget. |

The master prompt names `https://franlou.co/`, `/about`, and `/media`, LinkedIn, and GitHub `franlouc0`, and the six pillars. It is the approved v1.1 text.

## Analytics

Events use the existing `G-VSBRK1TQDG` tag: `ask_ai_impression`, `ask_ai_menu_open`, `ask_ai_prompt_preview`, `ask_ai_click`, `ask_ai_prompt_copy`, `ask_ai_copy_error`. Parameters are the provider, category, prompt id and version, placement, content type, path, handoff method, and variant. The prompt text is not sent. The production baseline is Not available.

Local QA on 4 December 2026 queued `ask_ai_impression` through the real tag on the homepage and on `/about` before the test stub replaced `gtag`. `/media` and a later homepage reload may have done the same. No `collect` request was visible in resource timing on the first homepage load. `gtag.js` was requested. These are local checks, not visitor engagement.

## Verification matrix, 4 December 2026

The sentence "Explain what go-to-market strategy means in one sentence." was used once per candidate on 4 December 2026. The professional prompt was not sent. Copilot and DeepSeek were not opened again. Their rows use the earlier check from the same day with the word "ping".

| Provider | Destination | Observed behaviour | Active handoff | Status |
| --- | --- | --- | --- | --- |
| ChatGPT | `https://chatgpt.com/?q=` | The sentence sat in the composer. Send was disabled. Signed out. | `url_prefill` | Partially verified |
| Gemini | `https://gemini.google.com/app?q=` | The composer stayed empty. Query parameter ignored. | `clipboard` | Unverified for prefill |
| Claude | `https://claude.ai/new?q=` | Sign-in page. The sentence remained in the return address. The composer was not reached. | `clipboard` | Unverified for prefill |
| Grok | `https://grok.com/?q=` | The composer did not contain the sentence. Query parameter ignored. | `clipboard` | Unverified for prefill |
| Perplexity | `https://www.perplexity.ai/search?q=` | The sentence started a search. | `url_submit` | Partially verified |
| Microsoft Copilot | `https://copilot.microsoft.com/` | Earlier check reached a sign-in page with no composer. | `clipboard` | Unverified for prefill |
| Mistral Le Chat | `https://chat.mistral.ai/chat?q=` | Redirected to `/work` and kept the sentence in the composer. Send was disabled. | `url_prefill` | Partially verified |
| DeepSeek | `https://chat.deepseek.com/` | Earlier check dropped the parameter and opened sign-in. | `clipboard` | Unverified for prefill |
| Google AI Mode | `https://www.google.com/search?udm=50` | `q=lisbon` started an answer in Portuguese Google. The professional query was not sent. The menu now opens it on the first click, as Perplexity does. | `url_submit` | Partially verified |

Authentication walls were not tested for the assistants. Desktop and mobile provider apps were not tested. The site menu was checked at 1,410px, 375px, and 320px, in light and dark. At 375px the menu stays inside the viewport and scrolls internally.

## Local QA

TypeScript passed. ESLint passed on the files changed for this feature. `npm test` passed 76 tests, including the six new research tests. The previous baseline in this repository was 70, not 42. Production build passed and generated 38 static pages. `next start` on port 3001 returned the homepage with one Ask AI label, About and Media Kit with their research headings, and the one-pager link still on `/media`.

Featured article sorting still changed the first grid card. Opening the menu did not change the URL order state. Escape closed the menu and returned focus to Ask AI. The sidebar source does not contain the control.

## Phase 2

Article and case-study prompt builders exist and reject unpublished ids, other hosts, and query strings. The widgets are not rendered.
