# Media kit asset inventory

Inspected 3 December 2026 from the repository. A file is listed only if it is present. Missing proposed assets are missing. They were not created.

Ownership below means first-party site artwork already used on franlou.co, unless a row says otherwise. Public suitability means the file is already served from `public/`. It is not a separate rights clearance.

## Existing assets

| Asset | Path | Dimensions | Use now | Limit |
| --- | --- | --- | --- | --- |
| Profile photograph | `public/francisco-lourenco.jpg` | 777×1024 | About page portrait. The only personal photograph found. | Not a separate square, vertical set, or horizontal editorial portrait. No event context is stored with the file. |
| Default social image | `public/opengraph-image2.png` | 1200×800 | Site default Open Graph image. Person `image` in `lib/entity.ts`. | Not a headshot. |
| Site icons | `public/icon.png`, `public/icon-192.png` | 512×512 and 192×192, from the layout metadata | Browser icons. | Not portraits. |
| CMO to COO artwork | `public/grid/grid-cmo-coo.png`, `public/articles/cmo-coo-hero.svg` | 1600×900 | Article card and hero. | Original article artwork. |
| Growth execution artwork | `public/grid/grid-growth-execution.png`, `public/articles/growth-execution-hero.svg` | 1600×900 | Article card and hero. | Original article artwork. |
| Startup CMO artwork | `public/grid/grid-startup-cmo.png`, `public/articles/startup-cmo-hero.svg` | 1600×900 | Article card and hero. | Original article artwork. |
| Go-to-market artwork | `public/grid/grid-gtm-os.png`, `public/articles/gtm-operating-system-hero.svg` | 1600×900 | Article card and hero. | Original article artwork. |
| Polkamarkets card | `public/grid/grid-polkamarkets3.png` | 1800×1000 | Case-study card. | Do not crop a metric into a media headline. |
| Coompass card | `public/grid/grid-coompass.png` | 1193×1000 | Case-study card. | Same limit. |
| IBC Group card | `public/grid/grid-ibc.png` | 1600×900 | Case-study card. Additional files exist under `public/images/work/ibc/`. | Portfolio client images are not personal portraits. |
| Useless Ads card | `public/grid/grid-useless.png` | 2344×1000 | Case-study card. | Not evidence of commercial success. |
| Executive one-pager | `public/media/francisco-lourenco-executive-one-pager.pdf` | 1 page, A4 landscape, 841.89 × 595.28 pt, 1,326,988 bytes | Linked from `/media`. Stable URL `/media/francisco-lourenco-executive-one-pager.pdf`. | Owner-approved landscape v2 on 3 December 2026. Source filename `francisco-lourenco-executive-one-pager-landscape-v2.pdf`. SHA-256 `d9867ced57365c4f46f814a727a827e53701d4eaa63bb9b09e89096f213d2733`. The embedded portrait is not a separate press download. |

Two supporting articles, "How I decide if an idea is worth building" and "When Web3 makes sense, and when it does not", have no dedicated artwork. Their Open Graph image falls back to `public/opengraph-image2.png`.

Typography in `app/layout.tsx` is Inter. The lime accent already used on the site is Tailwind `green-400`. No new typeface or colour is proposed.

## Missing proposed assets

| Proposed asset | Status |
| --- | --- |
| Square headshot | Not in the repository. |
| Vertical executive portrait, as a distinct crop from the About photograph | Not prepared. The About file is vertical, but it has not been approved as a media-kit master. |
| Horizontal editorial portrait | Not in the repository. |
| Media-kit social sharing artwork | Not in the repository. |
| Downloadable media asset archive | Not produced. The public page does not link to it. |

The public page displays `public/francisco-lourenco.jpg` in the hero. That use is on-page display, not a press download. `public/opengraph-image2.png` is the Open Graph fallback for `/media`. No dedicated media-kit social artwork was created.

No event photograph was added. No download link should point at these missing files.

## Contact assets

No new contact card, vCard, or email signature file exists. The public enquiry method remains the existing contact form.
