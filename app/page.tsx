"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { IconArrowsShuffle, IconBrandGithub, IconBrandLinkedin, IconBrandX, IconBriefcase, IconFolder, IconHierarchy2, IconNews } from "@tabler/icons-react";
import { ThemeCoverImage } from "@/components/theme-header-image";
import { ThemeToggle } from "@/components/theme-toggle";
import { getArticleThemeImages } from "@/lib/og-images";
import { METHODOLOGY_ENTRIES, OPERATING_DOMAINS } from "@/lib/methodology";
import { SiteSidebar } from "@/components/site-sidebar";
import { ContactModal } from "@/components/contact-modal";
import { AskAi } from "@/components/ask-ai";

// Sample projects data - replace with your actual projects
const projects = [
  { 
    id: 1, 
    title: "How we raised $715K in an IDO without relying on hype", 
    description: "Building a prediction market protocol from zero to $80M+ open interest in 48 hours", 
    image: "/grid/grid-polkamarkets3.png", 
    span: "row-span-2",
    href: "/work/how-we-raised-715k-ido"
  },
  {
    id: 29,
    title: "What Traditional Technology Companies Can Learn From Web3 Marketing",
    description: "The most valuable lessons from Web3 marketing have surprisingly little to do with blockchain. They concern participation, relationships, distribution and the value customers can create together.",
    image: "/grid/grid-web3-transfer-light.jpg",
    span: "row-span-1",
    href: "/articles/what-traditional-technology-companies-can-learn-from-web3-marketing"
  },
  { 
    id: 2, 
    title: "Imagining AI-powered fundraising products for nonprofits", 
    description: "Exploring how everyday objects can become a sustainable fundraising engine for humanitarian causes", 
    image: "/grid/grid-redcross.png", 
    span: "row-span-1",
    href: "/articles/imagining-ai-powered-fundraising-nonprofits"
  },
  {
    id: 28,
    title: "From Founder to Operator: What Changes When You Become Responsible for Execution",
    description: "Entrepreneurship begins with the freedom to decide what could exist. Operating leadership means accepting responsibility for what those decisions require.",
    image: "/grid/grid-founder-transition.jpg",
    span: "row-span-1",
    href: "/articles/from-founder-to-operator-what-changes-when-you-become-responsible-for-execution"
  },
  {
    id: 26,
    title: "What Building and Monetising a Solo Product Taught Me",
    description: "Building independently demonstrates what one person can create. Operating a product sustainably reveals the commercial and personal commitments behind it.",
    image: "/grid/grid-solo-product-editorial.png",
    span: "row-span-1",
    href: "/articles/what-building-and-monetising-a-solo-product-taught-me"
  },
  {
    id: 25,
    title: "Why Partnerships Should Be a Product Strategy",
    description: "The strongest technology partnerships do more than generate visibility. They change what products enable customers to achieve.",
    image: "/grid/grid-partnerships-editorial.png",
    span: "row-span-1",
    href: "/articles/why-partnerships-should-be-a-product-strategy"
  },
  {
    id: 24,
    title: "Your Startup Probably Doesn't Need More Marketing",
    description: "More marketing is not always the answer. A practical executive approach to identifying growth constraints and deciding where the next commercial investment belongs.",
    image: "/grid/grid-marketing-investment-editorial.png",
    span: "row-span-1",
    href: "/articles/your-startup-probably-doesnt-need-more-marketing"
  },
  {
    id: 23,
    title: "Building a Growth Function From Zero",
    description: "How founders can build a growth function around the capabilities their business needs, rather than hiring according to a generic team structure.",
    image: "/grid/grid-growth-function-editorial.png",
    span: "row-span-1",
    href: "/articles/building-a-growth-function-from-zero"
  },
  {
    id: 22,
    title: "From CMO to COO: Connecting Strategy With Business Execution",
    description: "What changes when marketing leadership expands into operational responsibility, and how broader executive judgement connects strategy with business execution.",
    image: "/grid/grid-cmo-coo-editorial.png",
    span: "row-span-1",
    href: "/articles/from-cmo-to-coo-connecting-strategy-with-business-execution"
  },
  {
    id: 21,
    title: "The Intersection of Marketing and Operations in Early-Stage Startups",
    description: "Why creating demand is only part of growth, and how startups can connect commercial opportunities with their ability to deliver.",
    image: "/grid/grid-marketing-operations-editorial.png",
    span: "row-span-1",
    href: "/articles/the-intersection-of-marketing-and-operations-in-early-stage-startups"
  },
  {
    id: 20,
    title: "How AI Is Changing the Operating Model of Growth Teams",
    description: "How AI is changing the way growth teams organise information, make decisions, coordinate execution and develop organisational capabilities.",
    image: "/grid/grid-ai-growth-editorial.png",
    span: "row-span-1",
    href: "/articles/how-ai-is-changing-the-operating-model-of-growth-teams"
  },
  {
    id: 19,
    title: "AI Made Building Easier. Distribution Is Still Hard.",
    description: "Why AI-assisted development changes what founders can build, but not the commercial challenge of finding customers.",
    image: "/grid/grid-distribution-editorial.png",
    span: "row-span-1",
    href: "/articles/ai-made-building-easier-distribution-is-still-hard"
  },
  {
    id: 18,
    title: "The Hidden Cost of Building Features Nobody Needs",
    description: "Why building a feature is only the beginning of its cost, and how product leaders can make better development decisions.",
    image: "/grid/grid-feature-cost-editorial.png",
    span: "row-span-1",
    href: "/articles/the-hidden-cost-of-building-features-nobody-needs"
  },
  {
    id: 17,
    title: "Why Founders Need Operators, Not Just Strategists",
    description: "Why founders need leaders who connect strategic thinking with executive ownership, commercial judgement and organisational capability.",
    image: "/grid/grid-founder-operator-editorial.png",
    span: "row-span-1",
    href: "/articles/why-founders-need-operators-not-just-strategists"
  },
  {
    id: 16,
    title: "What I Look for When Auditing an Early-Stage Technology Business",
    description: "An executive's approach to assessing technology businesses, identifying their principal constraints and deciding what deserves attention first.",
    image: "/grid/grid-business-audit-editorial.png",
    span: "row-span-1",
    href: "/articles/what-i-look-for-when-auditing-an-early-stage-technology-business"
  },
  {
    id: 15,
    title: "Go-to-Market Is an Operating System, Not a Presentation",
    description: "How technology businesses can turn market strategy into a continuous system of decisions, execution and learning.",
    image: "/grid/grid-gtm-os-editorial.png",
    span: "row-span-1",
    href: "/articles/go-to-market-is-an-operating-system-not-a-presentation"
  },
  {
    id: 14,
    title: "Why Most Startup Growth Strategies Fail at Execution",
    description: "Why ownership, prioritisation and operational discipline matter more than another growth plan.",
    image: "/grid/grid-growth-execution-editorial.png",
    span: "row-span-1",
    href: "/articles/why-most-startup-growth-strategies-fail-at-execution"
  },
  {
    id: 13,
    title: "What a Startup Actually Needs From a CMO",
    description: "What founders should expect from a marketing executive, when to hire one and why growth requires more than marketing.",
    image: "/grid/grid-startup-cmo-editorial.png",
    span: "row-span-1",
    href: "/articles/what-a-startup-actually-needs-from-a-cmo"
  },
  { 
    id: 10, 
    title: "Product-led growth for Web3 teams", 
    description: "Why sustainable Web3 growth starts with product utility, and how founders can turn market attention into lasting adoption.", 
    image: "/grid/grid-plg-web3-editorial.png", 
    span: "row-span-1",
    href: "/articles/product-led-growth-for-web3-teams"
  },
  {
    id: 11,
    title: "Building community before the token",
    description: "Why genuine Web3 communities are built around shared purpose and product utility before financial incentives.",
    image: "/grid/grid-community-before-token-editorial.png",
    span: "row-span-1",
    href: "/articles/building-community-before-the-token"
  },
  { 
    id: 4, 
    title: "How we achieved 166% MoM NGO growth in an ESG marketplace", 
    description: "Connecting corporations with impact organizations in 6 months", 
    image: "/grid/grid-coompass.png", 
    span: "row-span-2",
    href: "/work/how-we-achieved-166-mom-ngo-growth" 
  },
  { 
    id: 7, 
    title: "Scaling protocol adoption through partnerships, not hype", 
    description: "Growing clients and ecosystem usage by shifting from gambling tooling to a developer-first Web3 protocol", 
    image: "/grid/grid-bepronetwork.png", 
    span: "row-span-2",
    href: "/work/scaling-sales-partnerships-blockchain"
  },
  {
    id: 12,
    title: "From strategy to systems: driving growth at IBC Group",
    description: "Managing growth across technology and Web3 projects while developing AI-assisted systems for strategy and execution.",
    image: "/images/work/ibc/header.jpg",
    span: "row-span-2",
    href: "/work/driving-growth-web3-blockchain"
  },
  { 
    id: 3, 
    title: "Apex Legends Manager Simulator", 
    description: "Experience the thrill of Apex Legends esports from the coach's seat", 
    image: "/grid/grid-apex-legends.png", 
    span: "row-span-1" 
  },
  { 
    id: 5, 
    title: "I built an advertising platform that promises nothing",
    description: "From idea to €140 in six weeks. A solo experiment in AI-assisted development, micro-subscriptions and organic distribution.",
    image: "/grid/grid-useless.png",
    span: "row-span-2",
    href: "/work/i-built-an-advertising-platform-that-promises-nothing"
  },
  { 
    id: 6, 
    title: "Super Muscles: Cards From a Kid's Imagination", 
    description:
      "A father-son card experiment turning imagination into collectible play, powered by AI",
    image: "/grid/grid-super-muscles.png",
    span: "row-span-1",
    href: "/work/super-muscles-card-collection"
  },
  { 
    id: 8, 
    title: "Grumpy Frogz", 
    description: "A personal NFT collection built in 2022 as a Midjourney prompt experiment", 
    image: "/grid/grid-grumpy-frogz.png", 
    span: "row-span-1" 
  },
];

type Project = (typeof projects)[number];
type ProjectKind = "article" | "work" | "soon";
type SortMode = "default" | "work" | "article";

const FEATURED_ARTICLE_IDS = new Set([10, 11, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29]);

const ORIGINAL_INDEX = new Map(projects.map((project, index) => [project.id, index]));

function projectKind(project: Project): ProjectKind {
  if (FEATURED_ARTICLE_IDS.has(project.id)) return "article";
  if (project.href) return "work";
  return "soon";
}

function orderProjects(mode: "work" | "article") {
  const rank: Record<ProjectKind, number> =
    mode === "work"
      ? { work: 0, article: 1, soon: 2 }
      : { article: 0, work: 1, soon: 2 };
  return [...projects].sort((a, b) => {
    const byKind = rank[projectKind(a)] - rank[projectKind(b)];
    if (byKind !== 0) return byKind;
    return (ORIGINAL_INDEX.get(a.id) ?? 0) - (ORIGINAL_INDEX.get(b.id) ?? 0);
  });
}

function shuffleProjects() {
  const next = [...projects];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const current = next[i];
    next[i] = next[j];
    next[j] = current;
  }
  return next;
}

const PROJECT_BADGES: Record<number, { src: string; label: string }> = {
  1: { src: "/polkamarkets.jpg", label: "Polkamarkets" },
  4: { src: "/coompass.jpg", label: "Coompass" },
  5: { src: "/uselessads.png", label: "Useless Ads" },
  6: { src: "/supermuscles.png", label: "Super Muscles" },
  7: { src: "/bepronetwork.jpg", label: "BEPRO Network" },
  12: { src: "/ibcgroup.png", label: "IBC Group" },
};

function ProjectBadge({ src, label }: { src: string; label: string }) {
  return (
    <div className="absolute top-3 left-3 z-10">
      <span className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/90 backdrop-blur-sm px-2 py-1 text-[10px] font-semibold text-zinc-900 shadow-lg dark:border-zinc-700/50 dark:bg-zinc-900/90 dark:text-zinc-50">
        <Image
          src={src}
          alt={label}
          width={17}
          height={17}
          className="rounded object-cover shrink-0"
          style={{ width: "17px", height: "17px" }}
        />
        {label}
      </span>
    </div>
  );
}

const iconButtonClass =
  "flex h-8 w-8 items-center justify-center rounded-md border transition-colors border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100";

function IconTooltip({ label, align }: { label: string; align: "left" | "right" }) {
  return (
    <span
      role="tooltip"
      aria-hidden="true"
      className={`pointer-events-none absolute top-full z-50 mt-2 hidden whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2 py-1 text-[11px] font-semibold text-zinc-700 opacity-0 shadow-lg transition-opacity group-hover:opacity-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 lg:block ${
        align === "left" ? "left-0" : "right-0"
      }`}
    >
      {label}
    </span>
  );
}

function OrganiserButton({
  label,
  pressed,
  onClick,
  icon: Icon,
}: {
  label: string;
  pressed?: boolean;
  onClick: () => void;
  icon: typeof IconBriefcase;
}) {
  return (
    <div className="group relative">
      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        aria-pressed={pressed}
        className={`flex h-8 w-8 items-center justify-center rounded-md border transition-colors ${
          pressed
            ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-900"
            : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
        }`}
      >
        <Icon size={16} stroke={1.75} aria-hidden="true" />
      </button>
      <IconTooltip label={label} align="right" />
    </div>
  );
}

function GridIconLink({
  label,
  href,
  external,
  icon: Icon,
  badge,
}: {
  label: string;
  href: string;
  external?: boolean;
  icon: typeof IconBriefcase;
  badge?: string;
}) {
  return (
    <div className="group relative">
      <Link
        href={href}
        aria-label={badge ? `${label}, ${badge} projects` : label}
        className={`relative ${iconButtonClass}`}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        <Icon size={16} stroke={1.75} aria-hidden="true" />
        {badge ? (
          <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full border border-transparent bg-green-400 px-1 text-[8px] font-bold leading-none text-zinc-900 dark:border-zinc-950">
            {badge}
          </span>
        ) : null}
      </Link>
      <IconTooltip label={label} align="left" />
    </div>
  );
}

function sameOrder(current: Project[], next: Project[]) {
  return current.every((project, index) => project.id === next[index]?.id);
}

export default function Home() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [orderedProjects, setOrderedProjects] = useState(projects);
  const [sortMode, setSortMode] = useState<SortMode>("default");

  function applyOrder(next: Project[], mode: SortMode) {
    if (sameOrder(orderedProjects, next)) {
      setSortMode(mode);
      return;
    }
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const viewDocument = document as Document & {
      startViewTransition?: (callback: () => void) => void;
    };
    if (!reduced && typeof viewDocument.startViewTransition === "function") {
      viewDocument.startViewTransition(() => {
        flushSync(() => {
          setOrderedProjects(next);
          setSortMode(mode);
        });
      });
      return;
    }
    setOrderedProjects(next);
    setSortMode(mode);
  }

  const appliedUrlOrder = useRef(false);
  useEffect(() => {
    if (appliedUrlOrder.current) return;
    appliedUrlOrder.current = true;
    const params = new URLSearchParams(window.location.search);
    const order = params.get("order");
    if (order !== "work" && order !== "article" && order !== "random") return;
    if (order === "work") applyOrder(orderProjects("work"), "work");
    else if (order === "article") applyOrder(orderProjects("article"), "article");
    else applyOrder(shuffleProjects(), "default");
    params.delete("order");
    const query = params.toString();
    window.history.replaceState(null, "", query ? `/?${query}` : "/");
    // The order in the URL is read once, when the page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main className="flex flex-col h-auto min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 lg:flex-row lg:h-screen lg:overflow-hidden">
      <SiteSidebar
        nameAs="h1"
        sortMode={sortMode}
        onFeaturedWork={() => applyOrder(orderProjects("work"), "work")}
        onFeaturedArticle={() => applyOrder(orderProjects("article"), "article")}
        onRandomize={() => applyOrder(shuffleProjects(), "default")}
        onContact={() => setIsContactOpen(true)}
      />

      <div id="scroll-to-view-work" className="mt-2 lg:hidden">
        <h2 className="px-6 pb-3 text-sm font-semibold text-zinc-900 dark:text-zinc-50 md:hidden">
          Work
        </h2>
        <div className="hidden flex-col items-center gap-2 md:flex">
          <ChevronDown
            className="h-6 w-6 animate-bounce text-green-400"
            aria-hidden="true"
          />
          <span className="text-[10px] text-zinc-400 dark:text-zinc-600">
            Scroll to view work
          </span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative flex flex-1 flex-col overflow-hidden w-full">
          <section
            className="flex flex-1 flex-col overflow-y-auto"
            aria-label="Projects gallery"
          >
            <div className="sticky top-0 z-20 hidden bg-zinc-50/85 px-6 pb-4 pt-6 backdrop-blur-md dark:bg-zinc-950/85 lg:block lg:px-8 lg:pt-8">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <nav
                className="hidden items-center gap-2 lg:flex"
                aria-label="Social links and navigation"
              >
                <GridIconLink
                  label="GitHub"
                  href="https://github.com/franlouc0"
                  external
                  icon={IconBrandGithub}
                  badge="23"
                />
                <GridIconLink
                  label="LinkedIn"
                  href="https://www.linkedin.com/in/franlouco/"
                  external
                  icon={IconBrandLinkedin}
                />
                <GridIconLink
                  label="X"
                  href="https://x.com/franagl"
                  external
                  icon={IconBrandX}
                />
                <GridIconLink
                  label="Media kit"
                  href="/media"
                  icon={IconFolder}
                />
                <GridIconLink
                  label="Methodology"
                  href="/methodology"
                  icon={IconHierarchy2}
                />
                <Link
                  href="/about"
                  className="flex h-8 items-center rounded-md border border-zinc-200 bg-white px-3 text-[11px] font-semibold text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                >
                  About me
                </Link>
              </nav>
              <div
                className="ml-auto flex flex-wrap items-center justify-end gap-2"
                role="group"
                aria-label="Organise the grid"
              >
                <div className="hidden items-center gap-2 lg:flex">
                {(
                  [
                    ["work", "Featured work first", IconBriefcase],
                    ["article", "Featured article first", IconNews],
                  ] as const
                ).map(([mode, label, icon]) => (
                  <OrganiserButton
                    key={mode}
                    label={label}
                    icon={icon}
                    pressed={sortMode === mode}
                    onClick={() => applyOrder(orderProjects(mode), mode)}
                  />
                ))}
                <OrganiserButton
                  label="Randomizer"
                  icon={IconArrowsShuffle}
                  onClick={() => applyOrder(shuffleProjects(), "default")}
                />
                </div>
                <div className="hidden items-center gap-2 lg:flex">
                <AskAi placement="homepage_grid_navbar" />
                <ThemeToggle />
                </div>
                <button
                  type="button"
                  onClick={() => setIsContactOpen(true)}
                  className="hidden h-8 items-center gap-2 rounded-md border border-green-400 bg-green-400 px-3 text-[11px] font-semibold text-zinc-900 transition-colors hover:border-green-500 hover:bg-green-500 dark:border-green-400 dark:bg-green-400 dark:text-zinc-900 dark:hover:border-green-500 dark:hover:bg-green-500 lg:flex"
                  aria-label="Open contact form to work together"
                >
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-zinc-900 opacity-75"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-zinc-900"></span>
                  </span>
                  Let&apos;s work together
                </button>
              </div>
              </div>
            </div>
            <section className="mx-6 mb-4 hidden overflow-hidden rounded-lg border border-zinc-200 bg-zinc-950 text-zinc-50 dark:border-zinc-800 md:block lg:mx-8" aria-labelledby="homepage-methodology">
              <div className="grid gap-0 lg:grid-cols-[1.2fr_1fr]">
                <div className="p-5 sm:p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400">Executive Methodology</p>
                  <h2 id="homepage-methodology" className="mt-2 text-xl font-semibold tracking-tight">The Executive Operating Methodology</h2>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">My approach to connecting business understanding, commercial opportunity, product investment, operating capability and accountability.</p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{OPERATING_DOMAINS.length} connected operating domains, supported by {METHODOLOGY_ENTRIES.length} executive editorials, original frameworks and practical decision resources.</p>
                  <Link href="/methodology" className="mt-4 inline-flex h-10 items-center rounded-md bg-green-400 px-4 text-sm font-semibold text-zinc-900">Explore the methodology</Link>
                </div>
                <div className="relative min-h-48">
                  <Image src="/methodology/homepage.jpg" alt="Five connected operating domains surrounding a central executive decision system." fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
                </div>
              </div>
            </section>
            {/* Projects Gallery - Masonry Grid */}
            <div className="grid auto-rows-[200px] grid-cols-1 gap-4 px-6 pb-8 sm:grid-cols-2 lg:grid-cols-3 lg:px-8 lg:pb-8">
              {orderedProjects.map((project) => {
                const themeImages = project.href?.startsWith("/articles/")
                  ? getArticleThemeImages(project.href.slice("/articles/".length))
                  : null;
                const cover = (
                  <ThemeCoverImage
                    light={themeImages?.light ?? project.image}
                    dark={themeImages?.dark}
                    alt={`${project.title} - ${project.description}`}
                    className={`object-cover transition-transform duration-300 group-hover:scale-105${project.id === 12 ? " object-[72%_center]" : ""}`}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    loading="lazy"
                  />
                );
                return project.href ? (
                  <Link 
                  key={project.id}
                    href={project.href}
                    className={`block ${project.span}`}
                    style={{ viewTransitionName: `project-${project.id}` }}
                  >
                    <article className="group relative h-full w-full overflow-hidden rounded-lg border border-zinc-200 bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-800">
                      {cover}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
                        {PROJECT_BADGES[project.id] && (
                          <ProjectBadge src={PROJECT_BADGES[project.id].src} label={PROJECT_BADGES[project.id].label} />
                        )}
                        <div className="absolute top-3 right-3 z-10">
                          {FEATURED_ARTICLE_IDS.has(project.id) ? (
                            <span className="inline-flex items-center rounded-md border border-violet-400 bg-violet-400 px-2 py-1 text-[10px] font-semibold text-white dark:border-violet-400 dark:bg-violet-400 dark:text-white">
                              Featured Article
                            </span>
                          ) : (
                            <span className="inline-flex items-center rounded-md border border-green-400 bg-green-400 px-2 py-1 text-[10px] font-semibold text-zinc-900 dark:border-green-400 dark:bg-green-400 dark:text-zinc-900">
                              Featured Work
                            </span>
                          )}
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <h3 className="text-sm font-semibold text-white">
                            {project.title}
                          </h3>
                          <p className="mt-1 text-xs text-white/80">
                            {project.description}
                          </p>
                        </div>
                      </div>
                    </article>
                  </Link>
                ) : (
                  <div
                    key={project.id}
                    className={project.span}
                    style={{ viewTransitionName: `project-${project.id}` }}
                  >
                    <article className="group relative h-full w-full overflow-hidden rounded-lg border border-zinc-200 bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-800">
                  {cover}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
                        <div className="absolute top-3 right-3 z-10">
                          <span className="inline-flex items-center rounded-md border border-zinc-300 bg-zinc-100 px-2 py-1 text-[10px] font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400">
                            Soon
                          </span>
                        </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h3 className="text-sm font-semibold text-white">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs text-white/80">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </article>
                  </div>
                );
              })}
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
