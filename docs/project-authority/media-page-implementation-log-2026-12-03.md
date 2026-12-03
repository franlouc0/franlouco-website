# Media page implementation log

3 December 2026. Local only. Not committed and not deployed.

## What was built

`/media` uses the existing sidebar, contact modal, Inter, zinc surfaces, and `green-400`. Public copy comes from `lib/media-kit.ts`. The five approved biographies are in the HTML. Medium is selected by default through a radio control that works without JavaScript. Copy runs in the browser and says "Copied" only after the clipboard call succeeds.

The page includes the six pillars, five experience entries, six proposed speaking topics, ten interview questions, four articles, two further-reading links, four case studies, and four reference URLs grouped as three evidence items. IPAM and GRACE are one 2025 event. There is no PDF link, no archive link, and no press-download button. The portrait is the existing About photograph, displayed on the page only.

## Technical result

- Rendered title: Media Kit & Speaker Profile | Francisco Lourenço.
- Canonical: https://franlou.co/media.
- Structured data: WebPage `https://franlou.co/media#webpage` with `about` `https://franlou.co/#person`. No second Person.
- Sitemap: 28 URLs before, 29 after. `/media` appears once.
- GA4 remains the single tag `G-VSBRK1TQDG`. Events implemented in code: `media_kit_view`, `bio_copy`, `media_reference_click`, `media_contact_click`. Download events are not fired.
- `npm run build` compiled, then failed type-checking in the pre-existing `components/not-found-experience.tsx` canvas error. That file was not edited.
- ESLint passed on the new media files.
- Biography word counts: 21, 49, 113, 268, 57.
- Local article body does not contain the held $715K, $80M, 166%, or €140 figures. The shared sidebar still lists existing work titles that contain some of those figures.

## Still open

PDF production, downloadable photography, production deployment, production validation, and external distribution. PA-015 and PA-017 stay on 8 December 2026. The benchmark file was not edited.
