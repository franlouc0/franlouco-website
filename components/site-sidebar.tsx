"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { ExperienceSection } from "@/components/experience-section";
import { FeaturedArticlesSection } from "@/components/featured-articles-section";
import { FeaturedWorkSection } from "@/components/featured-work-section";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";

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
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <aside
      className={
        isHome
          ? "flex w-full flex-col px-6 pb-0 pt-[calc(4.25rem+env(safe-area-inset-top))] dark:border-zinc-800 lg:w-80 lg:min-h-0 lg:border-r lg:p-8 lg:pb-8"
          : "hidden w-full flex-col px-6 pb-0 dark:border-zinc-800 md:flex md:pt-[calc(4.25rem+env(safe-area-inset-top))] lg:w-80 lg:min-h-0 lg:border-r lg:p-8 lg:pb-8"
      }
      aria-label="Profile and experience"
    >
      {mounted
        ? createPortal(
            <MobileBottomNav
              sortMode={sortMode}
              onFeaturedWork={onFeaturedWork}
              onFeaturedArticle={onFeaturedArticle}
              onRandomize={onRandomize}
              onContact={onContact}
            />,
            document.body,
          )
        : null}
      <div className="sidebar-scroll min-h-0 flex-1 overflow-x-hidden overflow-y-auto lg:pr-3 lg:-mr-5">
        <header className="mb-8">
          <NameTag className="text-2xl font-extrabold tracking-tight text-zinc-900 max-md:sr-only dark:text-zinc-50 sm:text-3xl md:mb-8">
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

          <section
            className="relative z-30 max-md:rounded-lg max-md:border max-md:border-zinc-200 max-md:bg-white max-md:p-4 max-md:text-center max-md:shadow-sm dark:max-md:border-zinc-800 dark:max-md:bg-zinc-900/90"
            aria-labelledby="about-heading"
          >
            <h2 id="about-heading" className="sr-only">
              About Francisco Lourenço
            </h2>
            <p className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Marketing, Growth &amp; Operations Executive
            </p>
            <p className="mt-2 text-[13px] font-medium leading-relaxed text-zinc-600 dark:text-zinc-400 md:mt-8">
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
