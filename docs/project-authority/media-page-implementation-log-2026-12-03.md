# Media page implementation log

3 December 2026. Local QA after the page was built. This QA pass is not committed and the page is not deployed.

## What was built

`/media` uses the existing sidebar, contact modal, Inter, zinc surfaces, and `green-400`. Public copy comes from `lib/media-kit.ts`. The five approved biographies are in the HTML. Medium is selected by default through a radio control that works without JavaScript. Copy runs in the browser. The button says "Copied" only after `navigator.clipboard.writeText` resolves, and the status text is in an `aria-live="polite"` region.

The page includes the six pillars, five experience entries, six proposed speaking topics, ten interview questions, four articles, two further-reading links, four case studies, and four reference URLs grouped as three evidence items. IPAM and GRACE are one 2025 event. There is no PDF link, no archive link, and no press-download button. The portrait is the existing About photograph, displayed on the page only.

## Production build blocker

`npm run build` (`next build`, Next.js 16.2.2) compiled, then failed type-checking:

`components/not-found-experience.tsx:74:7` — Type error: `'canvas' is possibly 'null'`.

The working tree had replaced the committed canvas binding with `const canvas = canvasRef.current`. TypeScript does not keep that null check inside the nested `resize` function. `canvas` is `HTMLCanvasElement | null` and `context` is `CanvasRenderingContext2D | null`. The committed code already assigned those values to explicitly typed constants after the null checks. That assignment was restored. It is not a type assertion. The hardcoded latest-article link and the rest of the uncommitted 404 copy were left as they were.

A second `npm run build` completed, including TypeScript and 40 static pages. A later rebuild, after the copy announcement and contrast edits below, also completed. `npx next start -p 3010` then returned HTTP 200 for `/media`. That is a production build, not the development server.

## QA corrections

- Copy success now writes "Copied." into the existing polite live region. Failure text is unchanged.
- The copy button has a visible green focus outline.
- The media-kit eyebrow, article dates, and reference types use `text-zinc-600 dark:text-zinc-400`. In dark mode the previous `text-zinc-500` measured 4.12:1 at 11–12px. Sidebar dates were not changed.

## Clipboard

The approved texts match `executive-media-kit-v1.md`. Word counts are 21, 49, 113, 268, and 57. Paragraph counts are 1, 1, 4, 8, and 3. Each copy button passed that exact text to `writeText`, and the text matched the rendered paragraphs.

The browser refused the real clipboard write: `NotAllowedError: Document is not focused`. Permission grant was not available. The button stayed "Copy biography", the live region said "Copying was not available. Select the text below instead.", and no `bio_copy` event was sent. The OS clipboard contents were not read back.

A local stub that made `writeText` resolve changed the biography button to "Copied" and sent one `bio_copy` for `medium`. The interview-question control copied 10 numbered lines and did not send `bio_copy`. That stub is not a confirmed operating-system clipboard write.

## Responsive

Horizontal overflow was 0 at 320, 375, 390, 430, 768, 1024, 1280, 1440, and 1920. Below 1024 the sidebar stacks and the menu button is shown. At 1024 and above the sidebar is a 320px column and the menu button's container is hidden. Biography labels wrap at narrow widths. Article and case-study cards go to two columns from 768. Light mode is supported by the existing theme control and was checked at 1440: overflow 0, light background, dark heading text. No new theme control was added.

## Accessibility

One visible H1, "Media Kit". The sidebar name is not a heading on this page. Sidebar H2 and H3 elements come before that H1 in the document; that order belongs to the shared sidebar and was not changed. Biography controls are native radios. Topic disclosures are native `details`. Failure copy is announced. Success copy is announced after the correction above. Reference links expose "opens in a new tab".

The shared contact modal opens and closes from its Cancel button. Escape does not close it. Focus is not moved back to "Get in touch", and the page behind the modal stays in the tab order. Those are existing modal behaviours and were not redesigned. No formal WCAG audit was run and no conformance claim is made. Contrast was calculated from computed colours, not from an external auditor.

## Analytics

One GA4 script is installed, `G-VSBRK1TQDG`. The first production page load sent the existing `page_view` and one `media_kit_view` with `page_path: /media` and `content_version: v1` before the local mock replaced `gtag`. No further production events were sent deliberately. Later calls were recorded locally:

- `bio_copy` only after a resolved write, with `bio_type` and `page_path`.
- `media_reference_click` for IPAM with `reference_type` and `publisher_slug`.
- `media_contact_click` for `contact_form` and `linkedin`.

Parameters contained no name, email, or biography text. Interview copy did not send `bio_copy`. Download events are not fired. There is no consent banner; the existing tag still loads and configures immediately. A second full page load was not run, so a second visit was not measured. The module flag `mediaViewSent` allows one view per document load.

## SEO

Production HTML title: Media Kit & Speaker Profile | Francisco Lourenço. One canonical: `https://franlou.co/media`. WebPage `@id` `https://franlou.co/media#webpage`, about `https://franlou.co/#person`, part of `https://franlou.co/#website`. One Person object, in the root graph. Five biography texts are in the server HTML. Four reference URLs, four primary article links, and four case-study links are present. Sitemap has 29 URLs and `/media` once. `building-web3-marketing-strategies` and `strategic-partnerships-web3-digital-marketing` stay out through `noindex`. `robots.txt` still allows `/` and disallows `/api/`. Sitemap inclusion is not indexing.

## Visual QA

Screenshots are outside the repository, in the browser screenshot folder:

- `media-kit-desktop-1440.png`
- `media-kit-biographies-1440.png`
- `media-kit-experience-1440.png`
- `media-kit-writing-1440.png`
- `media-kit-case-studies-1440.png`
- `media-kit-references-1440.png`
- `media-kit-contact-modal-1440.png`
- `media-kit-mobile-390.png`
- `media-kit-mobile-hero-390.png`
- `media-kit-mobile-menu-open-390.png`
- `media-kit-light-1440.png`

The full-page capture returned the visible viewport rather than the whole scroll height. Section captures cover the hero, biographies, experience and topics, articles, case studies, references, contact, and the modal. No task-specific layout break was found. Held `$715K` and `166%` strings remain in the shared sidebar only.

## Commands

- `npm run build` failed once on the canvas error, then passed twice.
- `npx eslint` on the media-kit files and `not-found-experience.tsx` exited 0.
- There is no `test` script. No automated test suite was run.
- `npx next start -p 3010` served the rebuilt site. `/media` returned 200.

## Still open

Downloadable photography, the portrait edition, and the media asset archive. The owner decided not to add the PDF to LinkedIn Featured, and LinkedIn was not changed. The real clipboard write was not confirmed in this browser. The shared contact modal does not close on Escape or restore focus. PA-015 and PA-017 stay on 8 December 2026. The benchmark file was not edited.

## PDF integration, 3 December 2026

The owner approved `francisco-lourenco-executive-one-pager-landscape-v2.pdf`. The unchanged file is `public/media/francisco-lourenco-executive-one-pager.pdf`, SHA-256 `d9867ced57365c4f46f814a727a827e53701d4eaa63bb9b09e89096f213d2733`, 1,326,988 bytes, one A4 landscape page. `/media` shows one Media Resources card with View PDF and Download PDF. View sends `media_pdf_view_click`. Download sends `media_pdf_download`. A click is not confirmed delivery. The PDF is not in the sitemap. The production check is recorded below. The embedded portrait is not a separate press download.

Local production QA on 3 December 2026 used `npx next start -p 3010`. `/media` returned 200 as HTML. The PDF returned 200 as `application/pdf` with `Content-Length: 1326988`. The browser PDF viewer showed page 1 of 1. Horizontal overflow was 0 at 320, 390, 768, 1024, and 1440. Light and dark were both checked. The download attribute is `francisco-lourenco-executive-one-pager.pdf`. An operating-system save was not completed: the test click was cancelled so the page stayed open. Both custom events appeared in `dataLayer`. A localhost page view and `media_kit_view` did reach GA4 because the regional collect host was outside the block list. The PDF events were not confirmed as a separate network delivery.

## Production release, 3 December 2026

Commit `ddcc6bf153aebbbc82806d7c1a1f104b098e67a7` was preserved. Vercel reported deployment success at 2026-12-03T18:10:00Z. `https://franlou.co/media` and `https://franlou.co/media/francisco-lourenco-executive-one-pager.pdf` both returned HTTP 200. The PDF content type was `application/pdf`, the length was 1,326,988 bytes, and the SHA-256 matched `d9867ced57365c4f46f814a727a827e53701d4eaa63bb9b09e89096f213d2733`. The production file still has one A4 landscape page and 11 URI links. Media Resources is present before Official biographies. View PDF opened that file in the browser viewer on page 1 of 1. Download PDF points at the same file with `download="francisco-lourenco-executive-one-pager.pdf"`. The click recorded `media_pdf_download` in the page. No new file appeared in the local Downloads folder, so a saved browser download was not verified. File retrieval by HTTP was verified. The sitemap contains `/media` and does not contain the PDF. `robots.txt` still allows `/` and disallows `/api/`. The page still uses the existing GA4 tag. The initial production page load reached the regional collector before the in-page block took effect. Later view and download clicks were captured locally and were not seen as new collect requests. This is not a formal accessibility certification.
