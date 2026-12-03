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

export type ArticleThemeImages = { light: string; dark: string };

/** Same drawing, with the light wash and the dark wash. The fundraising article stays on its product image. */
const ARTICLE_THEME_IMAGES: Record<string, ArticleThemeImages> = {
  "product-led-growth-for-web3-teams": {
    light: "/grid/grid-plg-web3-light.jpg",
    dark: "/grid/grid-plg-web3-dark.jpg",
  },
  "building-community-before-the-token": {
    light: "/grid/grid-community-before-token-light.jpg",
    dark: "/grid/grid-community-before-token-dark.jpg",
  },
  "what-a-startup-actually-needs-from-a-cmo": {
    light: "/grid/grid-startup-cmo-light.jpg",
    dark: "/grid/grid-startup-cmo-dark.jpg",
  },
  "why-most-startup-growth-strategies-fail-at-execution": {
    light: "/grid/grid-growth-execution-light.jpg",
    dark: "/grid/grid-growth-execution-dark.jpg",
  },
  "go-to-market-is-an-operating-system-not-a-presentation": {
    light: "/grid/grid-gtm-os-light.jpg",
    dark: "/grid/grid-gtm-os-dark.jpg",
  },
  "what-i-look-for-when-auditing-an-early-stage-technology-business": {
    light: "/grid/grid-business-audit-light.jpg",
    dark: "/grid/grid-business-audit-dark.jpg",
  },
  "why-founders-need-operators-not-just-strategists": {
    light: "/grid/grid-founder-operator-light.jpg",
    dark: "/grid/grid-founder-operator-dark.jpg",
  },
  "the-hidden-cost-of-building-features-nobody-needs": {
    light: "/grid/grid-feature-cost-light.jpg",
    dark: "/grid/grid-feature-cost-dark.jpg",
  },
  "ai-made-building-easier-distribution-is-still-hard": {
    light: "/grid/grid-distribution-light.jpg",
    dark: "/grid/grid-distribution-dark.jpg",
  },
  "how-ai-is-changing-the-operating-model-of-growth-teams": {
    light: "/grid/grid-ai-growth-light.jpg",
    dark: "/grid/grid-ai-growth-dark.jpg",
  },
  "the-intersection-of-marketing-and-operations-in-early-stage-startups": {
    light: "/grid/grid-marketing-operations-light.jpg",
    dark: "/grid/grid-marketing-operations-dark.jpg",
  },
  "from-cmo-to-coo-connecting-strategy-with-business-execution": {
    light: "/grid/grid-cmo-coo-light.jpg",
    dark: "/grid/grid-cmo-coo-dark.jpg",
  },
  "building-a-growth-function-from-zero": {
    light: "/grid/grid-growth-function-light.jpg",
    dark: "/grid/grid-growth-function-dark.jpg",
  },
  "your-startup-probably-doesnt-need-more-marketing": {
    light: "/grid/grid-marketing-investment-light.jpg",
    dark: "/grid/grid-marketing-investment-dark.jpg",
  },
  "why-partnerships-should-be-a-product-strategy": {
    light: "/grid/grid-partnerships-light.jpg",
    dark: "/grid/grid-partnerships-dark.jpg",
  },
  "what-building-and-monetising-a-solo-product-taught-me": {
    light: "/grid/grid-solo-product-light.jpg",
    dark: "/grid/grid-solo-product-dark.jpg",
  },
  "from-founder-to-operator-what-changes-when-you-become-responsible-for-execution": {
    light: "/grid/grid-founder-transition-light.jpg",
    dark: "/grid/grid-founder-transition-dark.jpg",
  },
  "what-traditional-technology-companies-can-learn-from-web3-marketing": {
    light: "/grid/grid-web3-transfer-light.jpg",
    dark: "/grid/grid-web3-transfer-dark.jpg",
  },
};

function themePair(name: string): ArticleThemeImages {
  return {
    light: `/grid/${name}-editorial-light.jpg`,
    dark: `/grid/${name}-editorial-dark.jpg`,
  };
}

/** Single image for shares. Dark wash matches the site default. Fundraising keeps its product image. */
const ARTICLE_GRID_IMAGES: Record<string, string> = {
  "imagining-ai-powered-fundraising-nonprofits": "/grid/grid-redcross.png",
  ...Object.fromEntries(
    Object.entries(ARTICLE_THEME_IMAGES).map(([id, images]) => [id, images.dark])
  ),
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

/** Light and dark colourings of the same article image. Null when the article has one image. */
export function getArticleThemeImages(articleId: string): ArticleThemeImages | null {
  return ARTICLE_THEME_IMAGES[articleId] ?? null;
}
