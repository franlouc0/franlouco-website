"use client";

import { getWorkById } from "@/lib/work";
import { SidebarList } from "@/components/sidebar-list";

function workItem(id: string) {
  const work = getWorkById(id);
  return {
    key: id,
    href: `/work/${id}`,
    title: work?.navTitle ?? work?.title ?? id,
  };
}

const FEATURED_WORK = [
  workItem("how-we-raised-715k-ido"),
  workItem("how-we-achieved-166-mom-ngo-growth"),
  {
    key: "imagining-ai-powered-fundraising-nonprofits",
    href: "/articles/imagining-ai-powered-fundraising-nonprofits",
    title: "Imagining AI-powered fundraising products for nonprofits",
  },
  workItem("scaling-sales-partnerships-blockchain"),
  workItem("super-muscles-card-collection"),
  workItem("driving-growth-web3-blockchain"),
  workItem("i-built-an-advertising-platform-that-promises-nothing"),
];

export function FeaturedWorkSection() {
  return (
    <SidebarList
      title="Featured Work"
      items={FEATURED_WORK}
      previousLabel="Previous work"
      nextLabel="Next work"
      mobileHref={(href) => `${href}?scroll=1`}
    />
  );
}
