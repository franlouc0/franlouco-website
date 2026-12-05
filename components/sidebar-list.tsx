"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronUp, ChevronDown } from "lucide-react";

const ITEMS_PER_PAGE = 5;

const pagerButton =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-zinc-300 bg-zinc-100 transition-colors hover:bg-zinc-200 disabled:opacity-40 disabled:cursor-not-allowed dark:border-zinc-700/50 dark:bg-zinc-800/50 dark:hover:bg-zinc-700/50 md:h-7 md:w-7";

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
          <span className="inline-flex h-6 items-center rounded-md border border-zinc-300 bg-zinc-100 px-2 text-xs font-semibold text-zinc-600 dark:border-zinc-700/50 dark:bg-zinc-800/50 dark:text-zinc-400 md:h-4 md:px-1.5 md:text-[10px] md:font-normal">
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
            className="flex min-h-11 w-full items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-left text-sm text-zinc-800 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:text-zinc-50 md:min-h-0 md:gap-1 md:rounded-none md:border-0 md:bg-transparent md:px-0 md:py-0 md:text-xs md:text-zinc-600 md:hover:underline dark:md:bg-transparent dark:md:text-zinc-400 dark:md:hover:text-zinc-200"
          >
            <span className="line-clamp-2 min-w-0 flex-1 md:line-clamp-none md:truncate">{item.title}</span>
            <span className="shrink-0" aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
