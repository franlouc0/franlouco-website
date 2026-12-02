"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { IconArrowsShuffle, IconBriefcase, IconNews } from "@tabler/icons-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { ExperienceSection } from "@/components/experience-section";
import { FeaturedArticlesSection } from "@/components/featured-articles-section";
import { FeaturedWorkSection } from "@/components/featured-work-section";
import { ContactModal } from "@/components/contact-modal";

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
    id: 2, 
    title: "Imagining AI-powered fundraising products for nonprofits", 
    description: "Exploring how everyday objects can become a sustainable fundraising engine for humanitarian causes", 
    image: "/grid/grid-redcross.png", 
    span: "row-span-1",
    href: "/articles/imagining-ai-powered-fundraising-nonprofits"
  },
  {
    id: 17,
    title: "Why Founders Need Operators, Not Just Strategists",
    description: "Why founders need leaders who connect strategic thinking with executive ownership, commercial judgement and organisational capability.",
    image: "/grid/grid-founder-operator.png",
    span: "row-span-1",
    href: "/articles/why-founders-need-operators-not-just-strategists"
  },
  {
    id: 16,
    title: "What I Look for When Auditing an Early-Stage Technology Business",
    description: "An executive's approach to assessing technology businesses, identifying their principal constraints and deciding what deserves attention first.",
    image: "/grid/grid-business-audit.png",
    span: "row-span-1",
    href: "/articles/what-i-look-for-when-auditing-an-early-stage-technology-business"
  },
  {
    id: 15,
    title: "Go-to-Market Is an Operating System, Not a Presentation",
    description: "How technology businesses can turn market strategy into a continuous system of decisions, execution and learning.",
    image: "/grid/grid-gtm-os.png",
    span: "row-span-1",
    href: "/articles/go-to-market-is-an-operating-system-not-a-presentation"
  },
  {
    id: 14,
    title: "Why Most Startup Growth Strategies Fail at Execution",
    description: "Why ownership, prioritisation and operational discipline matter more than another growth plan.",
    image: "/grid/grid-growth-execution.png",
    span: "row-span-1",
    href: "/articles/why-most-startup-growth-strategies-fail-at-execution"
  },
  {
    id: 13,
    title: "What a Startup Actually Needs From a CMO",
    description: "What founders should expect from a marketing executive, when to hire one and why growth requires more than marketing.",
    image: "/grid/grid-startup-cmo.png",
    span: "row-span-1",
    href: "/articles/what-a-startup-actually-needs-from-a-cmo"
  },
  { 
    id: 10, 
    title: "Product-led growth for Web3 teams", 
    description: "Why sustainable Web3 growth starts with product utility, and how founders can turn market attention into lasting adoption.", 
    image: "/grid/grid-plg-web3.png", 
    span: "row-span-1",
    href: "/articles/product-led-growth-for-web3-teams"
  },
  {
    id: 11,
    title: "Building community before the token",
    description: "Why genuine Web3 communities are built around shared purpose and product utility before financial incentives.",
    image: "/grid/grid-community-before-token.png",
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

const FEATURED_ARTICLE_IDS = new Set([2, 10, 11, 13, 14, 15, 16, 17]);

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
      <span
        role="tooltip"
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-full z-50 mt-2 hidden whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2 py-1 text-[11px] font-semibold text-zinc-700 opacity-0 shadow-lg transition-opacity group-hover:opacity-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 lg:block"
      >
        {label}
      </span>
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

  return (
    <main className="flex flex-col h-auto min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 lg:flex-row lg:h-screen lg:overflow-hidden">
      {/* Sidebar */}
      <aside
        className="flex w-full flex-col p-6 pb-0 dark:border-zinc-800 lg:w-80 lg:min-h-0 lg:border-r lg:p-8 lg:pb-8"
        aria-label="Profile and experience"
      >
        {/* Scrollable content */}
        <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden sidebar-scroll lg:pr-3 lg:-mr-5">
        {/* Profile section */}
        <header className="mb-8">
          <div className="flex items-center justify-between gap-4 mb-8">
            <h1 className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl">
              <div>FRANCISCO</div>
              <div className="flex items-center gap-0 pl-12 sm:pl-16 relative">
                <span>LOURENÇ</span>
                <div className="relative z-10 inline-flex items-center justify-center h-[1em] w-[1em] ml-0 pointer-events-none">
                  {/* Animated morphing shape - filled with neon green */}
                  <span
                    className="absolute inset-0 pointer-events-none bg-green-400"
                    style={{
                      animation: "border-morph 6s ease-in-out infinite",
                      willChange: "border-radius, transform",
                    }}
                    aria-hidden="true"
                  />
                </div>
              </div>
            </h1>
            
            {/* Mobile button - top right, aligned with title */}
            <button
              type="button"
              onClick={() => setIsContactOpen(true)}
              className="pointer-events-auto flex h-10 items-center gap-2 rounded-md border border-green-400 bg-green-400 px-4 text-xs font-semibold text-zinc-900 transition-all hover:border-green-500 hover:bg-green-500 dark:border-green-400 dark:bg-green-400 dark:text-zinc-900 dark:hover:border-green-500 dark:hover:bg-green-500 lg:hidden shrink-0"
              aria-label="Open contact form to work together"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-zinc-900 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-zinc-900"></span>
              </span>
              Let&apos;s work together
            </button>
          </div>

          <p className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Marketing, Growth &amp; Operations Executive
          </p>

          {/* About me */}
          <section className="relative z-30 mt-8" aria-labelledby="about-heading">
            <h2 id="about-heading" className="sr-only">
              About Francisco Lourenço
            </h2>
            <p className="text-[13px] font-medium leading-relaxed text-zinc-600 dark:text-zinc-400">
              Portugal-based executive and entrepreneur, working across marketing leadership, go-to-market, operations and technology ventures, from Web2 to Web3.{" "}
              <Link
                href="/about"
                className="whitespace-nowrap text-green-700 underline decoration-green-400 underline-offset-2 hover:text-green-800 dark:text-green-400"
              >
                Professional profile →
              </Link>
            </p>
          </section>

          {/* Featured Work */}
          <FeaturedWorkSection />

          {/* Featured Articles */}
          <FeaturedArticlesSection />

          {/* Experience & Achievements */}
          <ExperienceSection />
        </header>
        </div>

        {/* Navigation Links - Desktop only */}
        <nav
          className="hidden mt-auto items-center gap-2 border-t border-zinc-200 pt-8 mt-6 dark:border-zinc-800 lg:flex"
          aria-label="Social links and navigation"
        >
          <Link
            href="https://github.com/franlouc0"
            className="relative inline-block text-xs text-zinc-600 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-zinc-200"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Francisco Lourenço on GitHub"
          >
            GitHub
            <span className="absolute -top-0.5 left-[calc(100%-1px)] text-[8px] font-bold text-green-400 leading-none">
              28
            </span>
          </Link>
          <span
            className="text-[8px] text-zinc-300 dark:text-zinc-800"
            aria-hidden="true"
          >
            |
          </span>
          <Link
            href="https://www.linkedin.com/in/franlouco/"
            className="text-xs text-zinc-600 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-zinc-200"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Francisco Lourenço on LinkedIn"
          >
            LinkedIn
          </Link>
          <span
            className="text-[8px] text-zinc-300 dark:text-zinc-800"
            aria-hidden="true"
          >
            |
          </span>
          <Link
            href="/about"
            className="text-xs text-zinc-600 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-zinc-200"
          >
            Profile
          </Link>
          <span
            className="text-[8px] text-zinc-300 dark:text-zinc-800"
            aria-hidden="true"
          >
            |
          </span>
          <button
            type="button"
            onClick={() => setIsContactOpen(true)}
            className="text-xs text-zinc-600 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-zinc-200"
            aria-label="Open contact form"
          >
            Contact
          </button>
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </nav>
      </aside>

      {/* Mobile Scroll Indicator - between experience and grid (scroll target for Featured Work links) */}
      <div id="scroll-to-view-work" className="flex justify-center mt-2 mb-0 lg:hidden">
        <div className="flex flex-col items-center gap-2">
          <ChevronDown 
            className="h-6 w-6 text-green-400 animate-bounce" 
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
            <div className="sticky top-0 z-20 bg-zinc-50/85 px-6 pb-4 pt-6 backdrop-blur-md dark:bg-zinc-950/85 lg:px-8 lg:pt-8">
              <div
                className="flex flex-wrap items-center justify-end gap-2"
                role="group"
                aria-label="Organise the grid"
              >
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
                <button
                  type="button"
                  onClick={() => setIsContactOpen(true)}
                  className="flex h-8 items-center gap-2 rounded-md border border-green-400 bg-green-400 px-3 text-[11px] font-semibold text-zinc-900 transition-colors hover:border-green-500 hover:bg-green-500 dark:border-green-400 dark:bg-green-400 dark:text-zinc-900 dark:hover:border-green-500 dark:hover:bg-green-500"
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
            {/* Projects Gallery - Masonry Grid */}
            <div className="grid auto-rows-[200px] grid-cols-1 gap-4 px-6 pb-8 sm:grid-cols-2 lg:grid-cols-3 lg:px-8 lg:pb-8">
              {orderedProjects.map((project) => (
                project.href ? (
                  <Link 
                  key={project.id}
                    href={project.href}
                    className={`block ${project.span}`}
                    style={{ viewTransitionName: `project-${project.id}` }}
                  >
                    <article className="group relative h-full w-full overflow-hidden rounded-lg border border-zinc-200 bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-800">
                      <Image
                        src={project.image}
                        alt={`${project.title} - ${project.description}`}
                        fill
                        className={`object-cover transition-transform duration-300 group-hover:scale-105${project.id === 12 ? " object-[72%_center]" : ""}`}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        loading="lazy"
                      />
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
                  <Image
                    src={project.image}
                    alt={`${project.title} - ${project.description}`}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    loading="lazy"
                  />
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
                )
              ))}
            </div>
          </section>

      </div>

      {/* Mobile Footer - visible only on mobile, after grid */}
      <nav
        className="flex items-center gap-2 border-t border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-950 lg:hidden"
        aria-label="Social links and navigation"
      >
        <Link
          href="https://github.com/franlouc0"
          className="relative inline-block text-xs text-zinc-600 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-zinc-200"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Francisco Lourenço on GitHub"
        >
          GitHub
          <span className="absolute -top-0.5 left-[calc(100%-1px)] text-[8px] font-bold text-green-400 leading-none">
            28
          </span>
        </Link>
        <span
          className="text-[8px] text-zinc-300 dark:text-zinc-800"
          aria-hidden="true"
        >
          |
        </span>
        <Link
          href="https://www.linkedin.com/in/franlouco/"
          className="text-xs text-zinc-600 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-zinc-200"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Francisco Lourenço on LinkedIn"
        >
          LinkedIn
        </Link>
        <span
          className="text-[8px] text-zinc-300 dark:text-zinc-800"
          aria-hidden="true"
        >
          |
        </span>
        <Link
          href="/about"
          className="text-xs text-zinc-600 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-zinc-200"
        >
          Profile
        </Link>
        <span
          className="text-[8px] text-zinc-300 dark:text-zinc-800"
          aria-hidden="true"
        >
          |
        </span>
        <button
          type="button"
          onClick={() => setIsContactOpen(true)}
          className="text-xs text-zinc-600 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-zinc-200"
          aria-label="Open contact form"
        >
          Contact
        </button>
        <div className="ml-auto">
          <ThemeToggle />
        </div>
      </nav>

      {/* Contact Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </main>
  );
}
