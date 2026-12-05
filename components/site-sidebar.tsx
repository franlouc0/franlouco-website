"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ExperienceSection } from "@/components/experience-section";
import { FeaturedArticlesSection } from "@/components/featured-articles-section";
import { FeaturedWorkSection } from "@/components/featured-work-section";
import { AskAi } from "@/components/ask-ai";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";
import { ThemeToggle } from "@/components/theme-toggle";

type SortMode = "default" | "work" | "article";

export function SiteSidebar({
  onContact,
  nameAs = "div",
  sortMode,
  onFeaturedWork,
  onFeaturedArticle,
  onRandomize,
}: {
  onContact: () => void;
  nameAs?: "h1" | "div";
  sortMode?: SortMode;
  onFeaturedWork?: () => void;
  onFeaturedArticle?: () => void;
  onRandomize?: () => void;
}) {
  const NameTag = nameAs;
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const controlBar = (
    <div
      className="fixed inset-x-0 top-0 z-40 border-b border-zinc-200/80 bg-zinc-50/90 pt-[env(safe-area-inset-top)] backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/90 lg:hidden"
      role="toolbar"
      aria-label="Site controls"
    >
      <div className="flex h-14 items-center justify-end gap-2 px-6">
        <AskAi placement="homepage_grid_navbar" surface="icon" />
        <ThemeToggle size="lg" />
      </div>
    </div>
  );

  return (
    <aside
      className="flex w-full flex-col px-6 pb-0 pt-[calc(4.25rem+env(safe-area-inset-top))] dark:border-zinc-800 lg:w-80 lg:min-h-0 lg:border-r lg:p-8 lg:pb-8"
      aria-label="Profile and experience"
    >
      {mounted
        ? createPortal(
            <>
              {controlBar}
              <MobileBottomNav
                sortMode={sortMode}
                onFeaturedWork={onFeaturedWork}
                onFeaturedArticle={onFeaturedArticle}
                onRandomize={onRandomize}
                onContact={onContact}
              />
            </>,
            document.body,
          )
        : null}
      <div className="sidebar-scroll min-h-0 flex-1 overflow-x-hidden overflow-y-auto lg:pr-3 lg:-mr-5">
        <header className="mb-8">
          <NameTag className="mb-8 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl">
              <div>FRANCISCO</div>
              <div className="relative flex items-center gap-0 pl-12 sm:pl-16">
                <span>LOURENÇ</span>
                <div className="pointer-events-none relative z-10 ml-0 inline-flex h-[1em] w-[1em] items-center justify-center">
                  <span
                    className="pointer-events-none absolute inset-0 bg-green-400"
                    style={{
                      animation: "border-morph 6s ease-in-out infinite",
                      willChange: "border-radius, transform",
                    }}
                    aria-hidden="true"
                  />
                </div>
              </div>
          </NameTag>

          <p className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Marketing, Growth &amp; Operations Executive
          </p>

          <section className="relative z-30 mt-8" aria-labelledby="about-heading">
            <h2 id="about-heading" className="sr-only">
              About Francisco Lourenço
            </h2>
            <p className="text-[13px] font-medium leading-relaxed text-zinc-600 dark:text-zinc-400">
              Portugal-based executive and entrepreneur, working across marketing leadership, go-to-market, operations and technology ventures, from Web2 to Web3.
            </p>
          </section>

          <ExperienceSection />
          <FeaturedWorkSection />
          <FeaturedArticlesSection />
        </header>
      </div>
    </aside>
  );
}
