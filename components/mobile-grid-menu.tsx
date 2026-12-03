"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { IconArrowsShuffle, IconBrandGithub, IconBrandLinkedin, IconBrandX, IconBriefcase, IconNews } from "@tabler/icons-react";

type SortMode = "default" | "work" | "article";

const itemClass =
  "flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm font-medium text-zinc-800 hover:bg-zinc-100 dark:text-zinc-100 dark:hover:bg-zinc-800";

export function MobileGridMenu({
  onContact,
  sortMode,
  onFeaturedWork,
  onFeaturedArticle,
  onRandomize,
}: {
  onContact: () => void;
  sortMode?: SortMode;
  onFeaturedWork?: () => void;
  onFeaturedArticle?: () => void;
  onRandomize?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [panel, setPanel] = useState({ top: 0, right: 0 });
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  function placePanel() {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPanel({ top: rect.bottom + 8, right: Math.max(16, window.innerWidth - rect.right) });
  }

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    function onPointer(event: PointerEvent) {
      const target = event.target as Node;
      if (rootRef.current?.contains(target)) return;
      if (document.getElementById(menuId)?.contains(target)) return;
      setOpen(false);
    }
    function onScroll() {
      setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onScroll);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
    };
  }, [open, menuId]);

  function closeAnd(action?: () => void) {
    setOpen(false);
    action?.();
  }

  return (
    <div ref={rootRef} className="relative shrink-0 lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        className="flex h-10 w-10 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => {
          if (open) {
            setOpen(false);
            return;
          }
          placePanel();
          setOpen(true);
        }}
      >
        <span className="flex w-4 flex-col gap-1" aria-hidden="true">
          <span className="h-0.5 w-full bg-current" />
          <span className="h-0.5 w-full bg-current" />
          <span className="h-0.5 w-full bg-current" />
        </span>
      </button>
      {open ? (
        <nav
          id={menuId}
          aria-label="Site menu"
          style={{ top: panel.top, right: panel.right }}
          className="fixed z-50 w-64 max-h-[calc(100vh-5rem)] overflow-y-auto rounded-lg border border-zinc-200 bg-white p-2 shadow-lg dark:border-zinc-700 dark:bg-zinc-950"
        >
          <Link href="https://github.com/franlouc0" target="_blank" rel="noopener noreferrer" className={itemClass} onClick={() => setOpen(false)}>
            <IconBrandGithub size={18} stroke={1.75} aria-hidden="true" />
            GitHub
            <span className="ml-auto rounded-full bg-green-400 px-1.5 text-[10px] font-bold text-zinc-900">28</span>
          </Link>
          <Link href="https://www.linkedin.com/in/franlouco/" target="_blank" rel="noopener noreferrer" className={itemClass} onClick={() => setOpen(false)}>
            <IconBrandLinkedin size={18} stroke={1.75} aria-hidden="true" />
            LinkedIn
          </Link>
          <Link href="https://x.com/franagl" target="_blank" rel="noopener noreferrer" className={itemClass} onClick={() => setOpen(false)}>
            <IconBrandX size={18} stroke={1.75} aria-hidden="true" />
            X
          </Link>
          <Link href="/about" className={itemClass} onClick={() => setOpen(false)}>
            About me
          </Link>
          <Link href="/media" className={itemClass} onClick={() => setOpen(false)}>
            Media kit
          </Link>
          <Link href="/methodology" className={itemClass} onClick={() => setOpen(false)}>
            Methodology
          </Link>
          {onFeaturedWork ? (
            <button type="button" className={itemClass} aria-pressed={sortMode === "work"} onClick={() => closeAnd(onFeaturedWork)}>
              <IconBriefcase size={18} stroke={1.75} aria-hidden="true" />
              Featured work first
            </button>
          ) : (
            <Link href="/?order=work" className={itemClass} onClick={() => setOpen(false)}>
              <IconBriefcase size={18} stroke={1.75} aria-hidden="true" />
              Featured work first
            </Link>
          )}
          {onFeaturedArticle ? (
            <button type="button" className={itemClass} aria-pressed={sortMode === "article"} onClick={() => closeAnd(onFeaturedArticle)}>
              <IconNews size={18} stroke={1.75} aria-hidden="true" />
              Featured article first
            </button>
          ) : (
            <Link href="/?order=article" className={itemClass} onClick={() => setOpen(false)}>
              <IconNews size={18} stroke={1.75} aria-hidden="true" />
              Featured article first
            </Link>
          )}
          {onRandomize ? (
            <button type="button" className={itemClass} onClick={() => closeAnd(onRandomize)}>
              <IconArrowsShuffle size={18} stroke={1.75} aria-hidden="true" />
              Randomizer
            </button>
          ) : (
            <Link href="/?order=random" className={itemClass} onClick={() => setOpen(false)}>
              <IconArrowsShuffle size={18} stroke={1.75} aria-hidden="true" />
              Randomizer
            </Link>
          )}
          <button
            type="button"
            className="mt-1 flex w-full items-center gap-2 rounded-md bg-green-400 px-3 py-2.5 text-left text-sm font-semibold text-zinc-900 hover:bg-green-500"
            onClick={() => closeAnd(onContact)}
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-zinc-900 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-zinc-900" />
            </span>
            Let&apos;s work together
          </button>
        </nav>
      ) : null}
    </div>
  );
}
