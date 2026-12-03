"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExperienceSection } from "@/components/experience-section";
import { FeaturedArticlesSection } from "@/components/featured-articles-section";
import { FeaturedWorkSection } from "@/components/featured-work-section";
import { MobileGridMenu } from "@/components/mobile-grid-menu";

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
  const methodologyActive = pathname === "/methodology";

  return (
    <aside
      className="flex w-full flex-col p-6 pb-0 dark:border-zinc-800 lg:w-80 lg:min-h-0 lg:border-r lg:p-8 lg:pb-8"
      aria-label="Profile and experience"
    >
      <div className="sidebar-scroll min-h-0 flex-1 overflow-x-hidden overflow-y-auto lg:pr-3 lg:-mr-5">
        <header className="mb-8">
          <div className="mb-8 flex items-center justify-between gap-4">
            <NameTag className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl">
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
            <MobileGridMenu
              sortMode={sortMode}
              onFeaturedWork={onFeaturedWork}
              onFeaturedArticle={onFeaturedArticle}
              onRandomize={onRandomize}
              onContact={onContact}
            />
          </div>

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

          <p className="mt-4">
            <Link
              href="/methodology"
              aria-current={methodologyActive ? "page" : undefined}
              className={`text-[13px] font-semibold underline decoration-zinc-300 underline-offset-4 ${methodologyActive ? "text-zinc-950 decoration-green-400 dark:text-zinc-50" : "text-zinc-700 dark:text-zinc-300"}`}
            >
              Methodology
            </Link>
          </p>

          <ExperienceSection />
          <FeaturedWorkSection />
          <FeaturedArticlesSection />
        </header>
      </div>
    </aside>
  );
}
