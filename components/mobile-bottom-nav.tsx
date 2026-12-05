"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconArrowsShuffle,
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandX,
  IconBriefcase,
  IconDots,
  IconFolder,
  IconHierarchy2,
  IconHome,
  IconNews,
  IconUser,
} from "@tabler/icons-react";

type SortMode = "default" | "work" | "article";

const itemClass =
  "flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm font-medium text-zinc-800 hover:bg-zinc-100 dark:text-zinc-100 dark:hover:bg-zinc-800";

const tabs = [
  { href: "/about", label: "About", icon: IconUser },
  { href: "/methodology", label: "Methodology", icon: IconHierarchy2 },
  { href: "/media", label: "Media", icon: IconFolder },
] as const;

export function MobileBottomNav({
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
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [panel, setPanel] = useState({ bottom: 0, right: 16 });
  const rootRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    function applyPadding() {
      document.body.style.paddingBottom = query.matches
        ? ""
        : "calc(3.5rem + env(safe-area-inset-bottom))";
    }
    applyPadding();
    query.addEventListener("change", applyPadding);
    return () => {
      query.removeEventListener("change", applyPadding);
      document.body.style.paddingBottom = "";
    };
  }, []);

  function placePanel() {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPanel({
      bottom: window.innerHeight - rect.top + 8,
      right: Math.max(16, window.innerWidth - rect.right),
    });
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

  const menu = open
    ? createPortal(
        <nav
          id={menuId}
          aria-label="More"
          style={{ bottom: panel.bottom, right: panel.right }}
          className="fixed z-50 max-h-[min(24rem,calc(100vh-8rem))] w-64 overflow-y-auto rounded-lg border border-zinc-200 bg-white p-2 shadow-lg dark:border-zinc-700 dark:bg-zinc-950"
        >
          <Link href="/" className={itemClass} onClick={() => setOpen(false)}>
            <IconHome size={18} stroke={1.75} aria-hidden="true" />
            Home
          </Link>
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
        </nav>,
        document.body,
      )
    : null;

  return (
    <nav
      ref={rootRef}
      aria-label="Mobile"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-200/80 bg-zinc-50/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/95 lg:hidden"
    >
      <div className="grid h-14 grid-cols-4">
        {tabs.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex flex-col items-center justify-center gap-1 text-[10px] font-semibold ${
                active
                  ? "text-zinc-950 dark:text-zinc-50"
                  : "text-zinc-500 dark:text-zinc-400"
              }`}
            >
              <Icon size={20} stroke={1.75} aria-hidden="true" className={active ? "text-green-500" : undefined} />
              {label}
            </Link>
          );
        })}
        <button
          ref={buttonRef}
          type="button"
          className={`flex flex-col items-center justify-center gap-1 text-[10px] font-semibold ${
            open ? "text-zinc-950 dark:text-zinc-50" : "text-zinc-500 dark:text-zinc-400"
          }`}
          aria-label={open ? "Close more" : "More"}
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
          <IconDots size={20} stroke={1.75} aria-hidden="true" className={open ? "text-green-500" : undefined} />
          More
        </button>
      </div>
      {menu}
    </nav>
  );
}
