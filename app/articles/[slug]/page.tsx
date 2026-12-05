"use client";

import { use, useState, useEffect, useRef } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Share2, Check } from "lucide-react";
import { ThemeCoverImage, ThemeHeaderImage } from "@/components/theme-header-image";
import { ContactModal } from "@/components/contact-modal";
import { SiteSidebar } from "@/components/site-sidebar";
import { ArticleView } from "@/components/article-view";
import { AskAi } from "@/components/ask-ai";
import { StoryToolbar } from "@/components/story-toolbar";
import { researchContextForArticle } from "@/lib/ask-ai-editorial";
import { MethodologyArticleReference } from "@/components/methodology-article-reference";
import { getArticleById } from "@/lib/articles";
import { calculateReadingTime } from "@/lib/article-utils";
import { getArticleGridPath, getArticleThemeImages } from "@/lib/og-images";
import type { Article } from "@/lib/articles";

const ARTICLE_CONTACT_COPY: Record<string, string> = {
  "why-partnerships-should-be-a-product-strategy":
    "Deciding whether an external relationship should change the product, or only help distribute it? Let's work together.",
  "your-startup-probably-doesnt-need-more-marketing":
    "Deciding whether the next investment should be more marketing, or something the business needs more? Let's work together.",
  "building-a-growth-function-from-zero":
    "Building a growth function and trying to decide which capabilities the business actually needs? Let's work together.",
  "product-led-growth-for-web3-teams":
    "Building a product, developing an ecosystem or looking to establish a more effective growth strategy? Let's work together.",
  "building-community-before-the-token":
    "Building a Web3 product, preparing for market or developing a community-led growth strategy? Let's work together.",
  "what-traditional-technology-companies-can-learn-from-web3-marketing":
    "Deciding which participation or ecosystem practice belongs in a technology business that is not built on blockchain? Let's work together.",
  "what-a-startup-actually-needs-from-a-cmo":
    "Building a technology business that needs stronger alignment between product, growth and execution? Let's work together.",
  "why-most-startup-growth-strategies-fail-at-execution":
    "Trying to turn a growth strategy into work the organisation can actually carry out? Let's work together.",
  "go-to-market-is-an-operating-system-not-a-presentation":
    "Building a go-to-market approach that has to keep working after the presentation? Let's work together.",
  "what-i-look-for-when-auditing-an-early-stage-technology-business":
    "Assessing a technology business and trying to decide what deserves attention first? Let's work together.",
  "why-founders-need-operators-not-just-strategists":
    "Building a company that has a direction but needs someone who will own what happens next? Let's work together.",
  "the-hidden-cost-of-building-features-nobody-needs":
    "Deciding whether a feature deserves to be owned, or only looks easy to build? Let's work together.",
  "ai-made-building-easier-distribution-is-still-hard":
    "Deciding whether the next investment should go into the product or into reaching customers? Let's work together.",
  "how-ai-is-changing-the-operating-model-of-growth-teams":
    "Looking at how AI should change the way a growth team decides and works, rather than only how much it produces? Let's work together.",
  "the-intersection-of-marketing-and-operations-in-early-stage-startups":
    "Trying to connect customer acquisition with the organisation's ability to deliver? Let's work together.",
  "from-founder-to-operator-what-changes-when-you-become-responsible-for-execution":
    "Deciding which commitments a company can actually own, and which still depend on one person? Let's work together.",
  "from-cmo-to-coo-connecting-strategy-with-business-execution":
    "Connecting commercial strategy with the responsibilities of running more of the business? Let's work together.",
};

const DEFAULT_CONTACT_COPY =
  "If you'd like to explore how design, technology, and purpose can work together - or turn ideas like these into reality - I'd be happy to connect.";

interface ArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

function ArticleInfoCard({
  article,
  variant,
}: {
  article: Article;
  variant: "desktop" | "mobile";
}) {
  const readTime = calculateReadingTime(article.content);
  const dateStr = new Date(article.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  if (variant === "mobile") {
    return (
      <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90 w-full">
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-400">
          <time dateTime={article.date} className="font-medium">
            {dateStr}
          </time>
          <span className="text-zinc-400 dark:text-zinc-600">•</span>
          <span className="font-medium">{readTime} min read</span>
          {article.tags && article.tags.length > 0 && (
            <>
              <span className="text-zinc-400 dark:text-zinc-600">•</span>
              <span className="flex flex-wrap gap-1">
                {article.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="inline-flex rounded-md border border-zinc-300 bg-zinc-100 px-1.5 text-[10px] dark:border-zinc-700/50 dark:bg-zinc-800/50"
                  >
                    {tag}
                  </span>
                ))}
              </span>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="relative max-w-[220px] rounded-lg border border-zinc-200 bg-white/90 p-3 shadow-sm backdrop-blur-sm dark:border-zinc-700/50 dark:bg-zinc-900/90">
      <div className="mb-2 flex justify-end">
        <span className="text-[10px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-500">
          {article.category ?? "Article"}
        </span>
      </div>
      <div className="flex flex-col items-end gap-0.5 text-right">
        <time
          dateTime={article.date}
          className="text-xs font-medium text-zinc-700 dark:text-zinc-300"
        >
          {dateStr}
        </time>
        <p className="text-[10px] text-zinc-600 dark:text-zinc-400">
          {readTime} min read
        </p>
      </div>
      {article.tags && article.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap justify-end gap-1 border-t border-zinc-100 pt-3 dark:border-zinc-800">
          {article.tags.map((tag, i) => (
            <span
              key={i}
              className="inline-flex rounded border border-zinc-300 bg-zinc-100 px-1.5 text-[9px] text-zinc-600 dark:border-zinc-700/50 dark:bg-zinc-800/50 dark:text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = use(params);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isShareCopied, setIsShareCopied] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const scrollContainerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const article = getArticleById(slug);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    const header = headerRef.current;
    if (!scrollContainer || typeof window === "undefined") return;

    const handleScroll = () => {
      const scrollTop = scrollContainer.scrollTop;
      const isDesktop = window.innerWidth >= 1024;
      const initialHeaderHeight = isDesktop
        ? window.innerHeight * 0.5
        : window.innerHeight * 0.45;
      const progress = Math.min(scrollTop / initialHeaderHeight, 1);
      setScrollProgress(progress);
    };

    const handleWheel = (e: WheelEvent) => {
      if (header && scrollContainer) {
        e.preventDefault();
        scrollContainer.scrollBy({ top: e.deltaY, behavior: "auto" });
      }
    };

    scrollContainer.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    if (header) {
      header.addEventListener("wheel", handleWheel, { passive: false });
    }
    handleScroll();
    return () => {
      scrollContainer.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (header) {
        header.removeEventListener("wheel", handleWheel);
      }
    };
  }, []);

  const handleShare = async () => {
    if (!article) return;
    try {
      await navigator.clipboard.writeText(
        `${typeof window !== "undefined" ? window.location.origin : ""}/articles/${article.id}`
      );
      setIsShareCopied(true);
      setTimeout(() => setIsShareCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy URL:", err);
    }
  };

  const researchContext = article ? researchContextForArticle(article) : null;

  if (!article) {
    notFound();
  }

  const themeImages = article.sharedHeader ? null : getArticleThemeImages(article.id);
  const headerImage = article.sharedHeader ? null : (themeImages?.light ?? getArticleGridPath(article.id));

  return (
    <main className="flex flex-col h-auto min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 lg:flex-row lg:h-screen lg:overflow-hidden">
      <SiteSidebar onContact={() => setIsContactOpen(true)} />

      {/* Main Content Area - same structure as work page: hero + scrollable content */}
      <div id="work-main-content" className="relative flex flex-1 flex-col overflow-hidden w-full">
        {/* Hero - same header image as featured work page */}
        <div
          ref={headerRef}
          className="relative h-[45vh] min-h-[300px] w-full overflow-hidden transition-[height,min-height] duration-100 ease-out lg:h-[50vh]"
          style={
            scrollProgress > 0
              ? {
                  height:
                    window.innerWidth >= 1024
                      ? scrollProgress < 1
                        ? `${50 * (1 - scrollProgress * 0.5)}vh`
                        : "25vh"
                      : scrollProgress < 1
                        ? `${45 * (1 - scrollProgress * 0.5)}vh`
                        : "22.5vh",
                  minHeight:
                    scrollProgress < 1
                      ? `${300 * (1 - scrollProgress * 0.5)}px`
                      : "150px",
                }
              : undefined
          }
        >
          {themeImages ? (
            <ThemeCoverImage
              light={themeImages.light}
              dark={themeImages.dark}
              alt=""
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          ) : headerImage ? (
            <Image
              src={headerImage}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          ) : (
            <ThemeHeaderImage alt="" />
          )}
          <div
            className={
              headerImage
                ? "absolute inset-0 bg-gradient-to-r from-zinc-50/72 via-zinc-50/30 to-transparent dark:from-zinc-950/58 dark:via-zinc-950/16 dark:to-transparent"
                : "absolute inset-0 bg-gradient-to-b from-white/45 via-white/10 to-white/55 dark:from-black/80 dark:via-black/50 dark:to-black/80"
            }
          />

          <StoryToolbar>
            <Link
              href="/"
              aria-label="Back"
              className="inline-flex h-9 w-9 items-center justify-center gap-2 rounded-md border border-white/20 bg-white/90 px-0 py-2 text-xs text-zinc-900 shadow-lg backdrop-blur-sm transition-all hover:bg-white dark:border-zinc-700/50 dark:bg-zinc-900/90 dark:text-zinc-50 dark:hover:bg-zinc-900 md:h-auto md:w-auto md:px-3"
            >
              <ArrowLeft className="h-3 w-3" />
              <span className="max-md:sr-only">Back</span>
            </Link>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex h-9 w-9 items-center justify-center gap-2 rounded-md border border-white/20 bg-white/90 px-0 py-2 text-xs text-zinc-900 shadow-lg backdrop-blur-sm transition-all hover:bg-white dark:border-zinc-700/50 dark:bg-zinc-900/90 dark:text-zinc-50 dark:hover:bg-zinc-900 md:h-auto md:w-auto md:px-3"
              aria-label={isShareCopied ? "Link copied" : "Copy link to share"}
            >
              {isShareCopied ? (
                <>
                  <Check className="h-3 w-3" />
                  <span className="max-md:sr-only">Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3 w-3" />
                  <span className="max-md:sr-only">Share</span>
                </>
              )}
            </button>
            {researchContext ? <AskAi placement="article_toolbar" article={researchContext} surface="hero" /> : null}
          </StoryToolbar>

          {/* Title and subtitle - same transition as work page (font scales on scroll) */}
          <div
            className="absolute inset-0 flex z-20 px-6 lg:px-8"
            style={{
              alignItems: scrollProgress > 0.3 ? "flex-start" : "center",
              paddingTop:
                scrollProgress > 0.3
                  ? `${5 + scrollProgress * 1}rem`
                  : "7rem",
              transition:
                "align-items 0.1s ease-out, padding-top 0.1s ease-out",
            }}
          >
            <div className="w-full min-w-0 max-w-full lg:max-w-[calc(100%-16rem)]">
              <h1
                className="text-left text-3xl font-extrabold leading-tight tracking-tight text-zinc-950 transition-[font-size] duration-100 ease-out dark:text-white sm:text-4xl lg:text-5xl"
                style={
                  scrollProgress > 0
                    ? {
                        fontSize: `${
                          (window.innerWidth >= 1024
                            ? 3
                            : window.innerWidth >= 640
                              ? 2.25
                              : 1.875) *
                          (1 - scrollProgress * 0.4)
                        }rem`,
                      }
                    : undefined
                }
              >
                <span className="box-decoration-clone rounded-md bg-zinc-50/90 px-1.5 text-zinc-950 dark:bg-zinc-950/85 dark:text-white">
                  {article.title}
                </span>
              </h1>
              {article.subtitle ? (
                <p className="mt-3 max-w-2xl text-base font-medium leading-snug sm:text-lg">
                  <span className="box-decoration-clone rounded-md bg-zinc-50/90 px-1.5 text-zinc-800 dark:bg-zinc-950/85 dark:text-white/90">
                    {article.subtitle}
                  </span>
                </p>
              ) : null}
            </div>
          </div>

          {/* Info Card - Desktop only, top right */}
          <div className="absolute top-6 right-6 z-30 hidden lg:block lg:top-8 lg:right-8">
            <ArticleInfoCard article={article} variant="desktop" />
          </div>
        </div>

        {/* Content Section - scrollable (same as work page) */}
        <section
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto px-6 pb-6 lg:p-8"
          style={{
            paddingTop:
              scrollProgress > 0 ? `${2 + scrollProgress * 1}rem` : "2rem",
            transition: "padding-top 0.1s ease-out",
          }}
          aria-label="Article content"
        >
          {/* Info Card - Mobile only, below hero */}
          <div className="lg:hidden mb-6">
            <ArticleInfoCard article={article} variant="mobile" />
          </div>
          <ArticleView article={article} showHeader={false} />
          <MethodologyArticleReference articleSlug={article.id} />
          {researchContext ? <AskAi placement="article_footer" article={researchContext} /> : null}

          {/* Summary / CTA - same as featured work pages */}
          <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800 flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-8">
            <div className="min-w-0 lg:w-4/5">
              <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {ARTICLE_CONTACT_COPY[article.id] ?? DEFAULT_CONTACT_COPY}
              </p>
            </div>
            <div className="shrink-0 lg:w-1/5 flex justify-start lg:justify-end">
              <button
                type="button"
                onClick={() => setIsContactOpen(true)}
                className="inline-flex h-12 items-center gap-2 rounded-md border border-green-400 bg-green-400 px-6 text-sm font-semibold text-zinc-900 transition-all hover:border-green-500 hover:bg-green-500 dark:border-green-400 dark:bg-green-400 dark:text-zinc-900 dark:hover:border-green-500 dark:hover:bg-green-500"
                aria-label="Open contact form to work together"
              >
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-zinc-900 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-zinc-900" />
                </span>
                Let&apos;s work together
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Contact Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </main>
  );
}
