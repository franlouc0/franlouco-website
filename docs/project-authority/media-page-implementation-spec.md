# Media page implementation specification

Implemented locally on 3 December 2026. Not deployed. The page follows this specification. See [media-page-implementation-log-2026-12-03.md](media-page-implementation-log-2026-12-03.md).

Proposed route: https://franlou.co/media

## Page

Suggested metadata, using the existing title template in `app/layout.tsx`. That template appends `| Francisco Lourenço`, so the metadata title must not repeat the suffix.

| Field | Value |
| --- | --- |
| Metadata title | Media Kit & Speaker Profile |
| Rendered title | Media Kit & Speaker Profile \| Francisco Lourenço |
| H1 | Media Kit |
| Description | Official biographies, speaking topics and media resources for Francisco Lourenço, a Portugal-based Marketing, Growth & Operations Executive. |
| Canonical | https://franlou.co/media |

## Layout

Reuse the current site. Do not add a dependency.

- Root layout, Inter, zinc surfaces, and `green-400` accents.
- The shared sidebar in `components/site-sidebar.tsx`, which About, work, and article pages already use.
- The existing `ContactModal` for professional enquiries. Do not add a new address or a mailto link.
- Article and work cards should use the existing image paths in [media-kit-asset-inventory.md](media-kit-asset-inventory.md). Kit card titles for Polkamarkets and Coompass stay the neutral titles in the media kit. The IBC card uses the on-site title.

Public sections, in order:

1. Media kit introduction.
2. Executive positioning.
3. Official biographies, with a copy control for each approved length.
4. Areas of expertise, the six pillars.
5. Selected credentials, without held metrics.
6. Speaking and interview topics, labelled as proposed topics.
7. Selected articles.
8. Selected case studies.
9. Selected Public References, with the introduction already written in the media kit.
10. Approved photography and downloadable resources. Omit any control whose file does not exist.
11. Professional enquiries.

Copy comes from [executive-media-kit-v1.md](executive-media-kit-v1.md) after owner approval. Do not publish a biography marked pending. The landscape one-pager was visually approved on 3 December 2026 and is the only download. Do not add a second edition or a photography download until that file exists and has been checked.

## Structured data

Use the existing Person `@id`, `https://franlou.co/#person`, from `lib/entity.ts`. Do not emit a second Person.

Proposed page node:

```json
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://franlou.co/media#webpage",
  "url": "https://franlou.co/media",
  "name": "Media Kit",
  "description": "Official biographies, speaking topics and media resources for Francisco Lourenço, a Portugal-based Marketing, Growth & Operations Executive.",
  "isPartOf": { "@id": "https://franlou.co/#website" },
  "about": { "@id": "https://franlou.co/#person" },
  "inLanguage": "en"
}
```

`about` is preferred to `mainEntity` so the page is about the existing person and is not a second profile entity. `/about` already uses `mainEntity` for the profile page. Do not copy that pattern here.

`inLanguage` matches the existing WebSite node, which uses `en`. The kit copy is British English. `DEFAULT_LOCALE` in `lib/constants.ts` remains `en_US` and is not changed in this phase.

Do not add awards, a speaker history, alumniOf, worksFor, or endorsements. Education stays out of structured data while it is owner-reported only. Current employment stays out. `worksFor` is already absent and stays absent.

## Sitemap and robots

When the page is implemented, add `https://franlou.co/media` in `app/sitemap.ts` beside `/about`, with `changeFrequency: monthly` and a priority no higher than `/about` (0.8). Set `lastModified` only when the approved page is published.

Do not add a robots disallow. The current `app/robots.ts` allows `/` and disallows `/api/`. The new route should be indexable. Do not change robots or the sitemap during Phase A.

The 1 December Search Console count of 14 is a historical sitemap discovery figure. It is not a reason to omit the route later, and it is not an indexed-page count.

## Analytics

Reuse `G-VSBRK1TQDG` in `app/layout.tsx`. Do not add a tag, a container, or a package.

Proposed events, all without message text, email, or name:

| Event | When | Parameters |
| --- | --- | --- |
| `media_kit_view` | The approved page is viewed. | `page_path` = `/media`. |
| `bio_copy` | A biography copy control succeeds. | `bio_id` = `micro`, `short`, `medium`, `long`, or `speaker`. `method` = `clipboard` or `fallback`. |
| `media_pdf_view_click` | A click on View PDF. | `page_path` = `/media`. `resource_id` = `executive-one-pager`. `file_format` = `pdf`. `orientation` = `landscape`. `content_version` = `v2`. This is viewing intent, not a download and not confirmed reading. |
| `media_pdf_download` | A click on Download PDF. | Same parameters as the view event. This is download intent, not confirmed delivery. Do not fire it for View PDF. If the GA4 property has enhanced measurement for file downloads, that automatic `file_download` event can also fire because both actions use the PDF URL. The custom events stay separate so the two intents are not collapsed. |
| `media_asset_download` | A click on an approved file control. | `asset_id`. `interaction` = `click`. Not confirmed delivery. |
| `media_reference_click` | A click on a selected reference. | `ref_id`, for example `R-016`. Do not send the full URL if the identifier is enough. |
| `media_contact_click` | A click that opens the existing contact form. | `destination` = `contact_form`. This is not a qualified enquiry. The form submission remains outside GA4. |

No `gtag('event', ...)` call exists in the repository today. Adding these events is a later change, not part of Phase A.

## Acceptance checks before implementation

- Owner has approved the biography lengths that the page will show.
- Held metrics are absent from the rendered page.
- Every download control points at a file that exists.
- The reference introduction is present, and no logo strip is present.
- The page has one H1, "Media Kit".
- The Person `@id` is unchanged.
- Sitemap output includes the route only after the page exists.
