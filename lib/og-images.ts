import { SITE_URL } from "@/lib/constants";

const DEFAULT_OG_IMAGE = `${SITE_URL}/opengraph-image2.png`;

/** Grid images used on homepage for featured work. Used as OG image for work pages. */
const WORK_GRID_IMAGES: Record<string, string> = {
  "how-we-raised-715k-ido": "/grid/grid-polkamarkets3.png",
  "how-we-achieved-166-mom-ngo-growth": "/grid/grid-coompass.png",
  "scaling-sales-partnerships-blockchain": "/grid/grid-bepronetwork.png",
  "super-muscles-card-collection": "/grid/grid-super-muscles.png",
  "driving-growth-web3-blockchain": "/grid/grid-ibc.png",
  "i-built-an-advertising-platform-that-promises-nothing": "/grid/grid-useless.png",
};

/** Grid images used on homepage for featured articles. Used as OG image for article pages. */
const ARTICLE_GRID_IMAGES: Record<string, string> = {
  "imagining-ai-powered-fundraising-nonprofits": "/grid/grid-redcross.png",
  "product-led-growth-for-web3-teams": "/grid/grid-plg-web3-editorial.png",
  "building-community-before-the-token": "/grid/grid-community-before-token-editorial.png",
  "treat-the-raise-like-a-product-launch": "/grid/grid-raise-launch-editorial.png",
  "what-a-startup-actually-needs-from-a-cmo": "/grid/grid-startup-cmo-editorial.png",
  "why-most-startup-growth-strategies-fail-at-execution": "/grid/grid-growth-execution-editorial.png",
  "go-to-market-is-an-operating-system-not-a-presentation": "/grid/grid-gtm-os-editorial.png",
  "what-i-look-for-when-auditing-an-early-stage-technology-business": "/grid/grid-business-audit-editorial.png",
  "why-founders-need-operators-not-just-strategists": "/grid/grid-founder-operator-editorial.png",
  "the-hidden-cost-of-building-features-nobody-needs": "/grid/grid-feature-cost-editorial.png",
  "ai-made-building-easier-distribution-is-still-hard": "/grid/grid-distribution-editorial.png",
  "how-ai-is-changing-the-operating-model-of-growth-teams": "/grid/grid-ai-growth-editorial.png",
  "the-intersection-of-marketing-and-operations-in-early-stage-startups": "/grid/grid-marketing-operations-editorial.png",
  "from-cmo-to-coo-connecting-strategy-with-business-execution": "/grid/grid-cmo-coo-editorial.png",
  "building-a-growth-function-from-zero": "/grid/grid-growth-function-editorial.png",
  "your-startup-probably-doesnt-need-more-marketing": "/grid/grid-marketing-investment-editorial.png",
  "why-partnerships-should-be-a-product-strategy": "/grid/grid-partnerships-editorial.png",
  "what-building-and-monetising-a-solo-product-taught-me": "/grid/grid-solo-product-editorial.png",
};

/** Base URL for dynamic OG image (grid + logo overlay). */
export const OG_WORK_IMAGE_URL = (slug: string) => `${SITE_URL}/og/work/${slug}`;
export const OG_ARTICLE_IMAGE_URL = (slug: string) =>
  `${SITE_URL}/og/articles/${slug}`;

export function getWorkOgImage(workId: string): string {
  return WORK_GRID_IMAGES[workId]
    ? OG_WORK_IMAGE_URL(workId)
    : DEFAULT_OG_IMAGE;
}

export function getArticleOgImage(articleId: string): string {
  return ARTICLE_GRID_IMAGES[articleId]
    ? OG_ARTICLE_IMAGE_URL(articleId)
    : DEFAULT_OG_IMAGE;
}

/** Server-only: get grid path for work (for dynamic OG generation). */
export function getWorkGridPath(workId: string): string | null {
  const path = WORK_GRID_IMAGES[workId];
  return path ?? null;
}

/** Server-only: get grid path for article (for dynamic OG generation). */
export function getArticleGridPath(articleId: string): string | null {
  const path = ARTICLE_GRID_IMAGES[articleId];
  return path ?? null;
}
