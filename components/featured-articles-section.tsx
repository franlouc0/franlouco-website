"use client";

import { getArticleById } from "@/lib/articles";
import { SidebarList } from "@/components/sidebar-list";

const FEATURED_ARTICLE_IDS = [
  "from-founder-to-operator-what-changes-when-you-become-responsible-for-execution",
  "what-building-and-monetising-a-solo-product-taught-me",
  "why-partnerships-should-be-a-product-strategy",
  "your-startup-probably-doesnt-need-more-marketing",
  "building-a-growth-function-from-zero",
  "from-cmo-to-coo-connecting-strategy-with-business-execution",
  "the-intersection-of-marketing-and-operations-in-early-stage-startups",
  "how-ai-is-changing-the-operating-model-of-growth-teams",
  "ai-made-building-easier-distribution-is-still-hard",
  "the-hidden-cost-of-building-features-nobody-needs",
  "why-founders-need-operators-not-just-strategists",
  "what-i-look-for-when-auditing-an-early-stage-technology-business",
  "go-to-market-is-an-operating-system-not-a-presentation",
  "why-most-startup-growth-strategies-fail-at-execution",
  "what-a-startup-actually-needs-from-a-cmo",
  "product-led-growth-for-web3-teams",
  "building-community-before-the-token",
  "what-traditional-technology-companies-can-learn-from-web3-marketing",
] as const;

const ITEMS = FEATURED_ARTICLE_IDS.map((slug) => {
  const article = getArticleById(slug);
  return {
    key: slug,
    href: `/articles/${slug}`,
    title: article?.title ?? slug,
  };
});

export function FeaturedArticlesSection() {
  return (
    <SidebarList
      title="Featured Articles"
      items={ITEMS}
      previousLabel="Previous article"
      nextLabel="Next article"
      mobileHref={(href) => href}
    />
  );
}
