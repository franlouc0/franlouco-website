"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronUp, ChevronDown } from "lucide-react";

const ITEMS_PER_PAGE = 5;

const pagerButton =
  "flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-zinc-300 bg-zinc-100 transition-colors hover:bg-zinc-200 disabled:opacity-40 disabled:cursor-not-allowed dark:border-zinc-700/50 dark:bg-zinc-800/50 dark:hover:bg-zinc-700/50";

export function SidebarList({
  title,
  items,
  previousLabel,
  nextLabel,
  mobileHref,
}: {
  title: string;
  items: { key: string; href: string; title: string }[];
  previousLabel: string;
  nextLabel: string;
  mobileHref: (href: string) => string;
}) {
  const [startIndex, setStartIndex] = React.useState(0);
  const visible = items.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  const canGoUp = startIndex > 0;
  const canGoDown = startIndex + ITEMS_PER_PAGE < items.length;

  const handleClick = React.useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (typeof window === "undefined" || window.innerWidth >= 1024) return;
      event.preventDefault();
      window.location.href = mobileHref(href);
    },
    [mobileHref]
  );

  return (
    <div className="mt-10 lg:mt-6">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            {title}
          </h2>
          <span className="inline-flex h-4 items-center rounded-md border border-zinc-300 bg-zinc-100 px-1.5 text-[10px] text-zinc-600 dark:border-zinc-700/50 dark:bg-zinc-800/50 dark:text-zinc-400">
            {items.length}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => canGoUp && setStartIndex((prev) => Math.max(0, prev - 1))}
            disabled={!canGoUp}
            className={pagerButton}
            aria-label={previousLabel}
          >
            <ChevronUp className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() =>
              canGoDown &&
              setStartIndex((prev) => Math.min(items.length - ITEMS_PER_PAGE, prev + 1))
            }
            disabled={!canGoDown}
            className={pagerButton}
            aria-label={nextLabel}
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      <div className="space-y-2">
        {visible.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            onClick={(event) => handleClick(event, item.href)}
            className="flex items-center gap-1 text-xs text-zinc-600 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-zinc-200 w-full text-left"
          >
            <span className="truncate">{item.title}</span>
            <span className="shrink-0">→</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
