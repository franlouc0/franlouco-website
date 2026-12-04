# PA-018 AI-assisted professional research

Recorded 4 December 2026. Implementation status: local, not committed and not deployed.

The v1.0 implementation prompt placed the control in the global sidebar and listed five providers. That prompt was superseded by v1.1 before this implementation. v1.0 was not previously filed in this folder. This record is the v1.1 implementation.

This feature lets a visitor research Francisco Lourenço with an assistant they already use. It does not generate queries on its own, and it does not change the PA-006 benchmark. The 8 December 2026 review for PA-015 and PA-017 is unchanged.

## Placement

The homepage control is in the content grid navbar, in the group labelled "Organise the grid", before the theme control. The visible label is Ask AI. It is not in the global sidebar, the primary header, the mobile menu, the root layout, or a floating button.

About uses the heading "Research my professional background", after the introduction and before Selected work.

Media Kit uses the heading "Explore my executive profile with AI", after Media Resources and before Official biographies. The Executive One-Pager URL, view action, and download action are unchanged: `/media/francisco-lourenco-executive-one-pager.pdf`.

Article and case-study placements exist in `lib/ask-ai.ts` and are inactive. There is no sidebar placement.

## Providers

Enabled assistants, in order: ChatGPT, Gemini, Claude, Grok, Perplexity, Microsoft Copilot, Mistral Le Chat, DeepSeek.

Google AI Mode is a separate search option, not an assistant. It sits after the assistants under the label Search.

Inactive candidates, not shown: Meta AI, Qwen, Kimi, Poe, Brave Search, Duck.ai.

Microsoft Copilot uses `https://copilot.microsoft.com/`. It is not GitHub Copilot.

Icons are local SVGs in `public/ask-ai/`. ChatGPT, Gemini, Claude, Perplexity, Mistral, and DeepSeek are from Simple Icons (CC0 1.0). Grok is the SVG Logos mark (CC0 1.0). Microsoft Copilot uses the same ribbon, redrawn in black so it inverts with the other marks. The source shape is from theSVG (MIT). Google AI Mode still uses a neutral initial. They are not loaded from the providers. No new dependency was installed.

## Handoff

ChatGPT, Claude, Perplexity and Mistral Le Chat open from a link that includes the master prompt. On 4 December 2026 a short test word, not the research prompt, was used. ChatGPT placed it in the composer and did not send it. Claude kept it in the sign-in return address. Perplexity started a search immediately. Le Chat placed it in the composer. Gemini, Grok, Microsoft Copilot and DeepSeek did not show that word in a chat, so they still copy the prompt.

If the clipboard write fails, the prompt is shown in a text area and the Open link remains available. This browser's clipboard write failed, and that fallback appeared. A successful clipboard write was not observed here.

Google AI Mode uses the short query `executive_profile_search` v1.0, not the master prompt. Selecting it does not open the tab. The visitor then uses Open Google AI Mode. The destination is `https://www.google.com/search?udm=50&q=` plus that short query. On 4 December 2026, `udm=50&q=lisbon` opened Google AI Mode in Portuguese Google ("Modo IA", "Conversa do Modo IA", "Resposta do Modo IA para lisbon"). A cookie dialog was also present. The professional query was not submitted. Mobile was not checked. Status: partially verified. It submits on open, which is why the second click is required.

## Prompts

One source: `lib/ask-ai.ts`.

| ID | Version | Use |
| --- | --- | --- |
| `executive_profile` | v1.1 | Default for the homepage, About, and Media Kit. |
| `executive_profile_compact` | v1.0 | Used only if a URL prefill would exceed 1,800 encoded characters. The master text is not sliced. Current assistant handoff does not use it. |
| `executive_profile_search` | v1.0 | Google AI Mode only. |
| `editorial_analysis` | v1.0 | Prepared for a published article. No widget. |
| `professional_case_study` | v1.0 | Prepared for a published case study. No widget. |

The master prompt names `https://franlou.co/`, `/about`, and `/media`, LinkedIn, and GitHub `franlouc0`, and the six pillars. It is the approved v1.1 text.

## Analytics

Events use the existing `G-VSBRK1TQDG` tag: `ask_ai_impression`, `ask_ai_menu_open`, `ask_ai_prompt_preview`, `ask_ai_click`, `ask_ai_prompt_copy`, `ask_ai_copy_error`. Parameters are the provider, category, prompt id and version, placement, content type, path, handoff method, and variant. The prompt text is not sent. The production baseline is Not available.

Local QA on 4 December 2026 queued `ask_ai_impression` through the real tag on the homepage and on `/about` before the test stub replaced `gtag`. `/media` and a later homepage reload may have done the same. No `collect` request was visible in resource timing on the first homepage load. `gtag.js` was requested. These are local checks, not visitor engagement.

## Verification matrix, 4 December 2026

URL generation was checked in tests. Provider-side behaviour was not checked except for the Google row.

| Provider | Destination | Handoff in use | Prompt seen | Submitted on open | Status |
| --- | --- | --- | --- | --- | --- |
| ChatGPT | `https://chatgpt.com/?q=` | Link prefill | The word "ping" sat in the composer. The research prompt was not sent. | No, while signed out | Partially verified |
| Gemini | `https://gemini.google.com/app` | Clipboard. `?q=ping` left the composer empty. | No | No | Unverified for prefill |
| Claude | `https://claude.ai/new?q=` | Link prefill | Signed out, the word "ping" survived in the sign-in return address. The composer was not reached. | Not observed | Partially verified |
| Grok | `https://grok.com/` | Clipboard. `?q=ping` left the composer empty. | No | No | Unverified for prefill |
| Perplexity | `https://www.perplexity.ai/search?q=` | Link prefill | The word "ping" started a search. | Yes | Partially verified |
| Microsoft Copilot | `https://copilot.microsoft.com/` | Clipboard. The test link reached a sign-in page with no composer. | No | No | Unverified for prefill |
| Mistral Le Chat | `https://chat.mistral.ai/chat?q=` | Link prefill. The site redirected to `/work` and kept the parameter. | The word "ping" sat in the composer. | No, while signed out | Partially verified |
| DeepSeek | `https://chat.deepseek.com/` | Clipboard. The test link dropped the parameter and opened sign-in. | No | No | Unverified for prefill |
| Google AI Mode | `https://www.google.com/search?udm=50` | Second click, short query | The word "lisbon" appeared as the AI Mode query. The professional query was not sent. | Yes, for the test word | Partially verified |

Authentication walls were not tested for the assistants. Desktop and mobile provider apps were not tested. The site menu was checked at 1,410px, 375px, and 320px, in light and dark. At 375px the menu stays inside the viewport and scrolls internally.

## Local QA

TypeScript passed. ESLint passed on the files changed for this feature. `npm test` passed 76 tests, including the six new research tests. The previous baseline in this repository was 70, not 42. Production build passed and generated 38 static pages. `next start` on port 3001 returned the homepage with one Ask AI label, About and Media Kit with their research headings, and the one-pager link still on `/media`.

Featured article sorting still changed the first grid card. Opening the menu did not change the URL order state. Escape closed the menu and returned focus to Ask AI. The sidebar source does not contain the control.

## Phase 2

Article and case-study prompt builders exist and reject unpublished ids, other hosts, and query strings. The widgets are not rendered.
