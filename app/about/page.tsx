"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Check, ChevronDown, ChevronUp, Share2 } from "lucide-react";
import { ContactModal } from "@/components/contact-modal";
import { AskAi } from "@/components/ask-ai";
import { PhoneToolbar } from "@/components/story-toolbar";
import { SiteSidebar } from "@/components/site-sidebar";
import { experiences } from "@/components/experience-section";

const caseStudyByCompany: Record<string, string> = {
  Coompass: "/work/how-we-achieved-166-mom-ngo-growth",
  "IBC Group": "/work/driving-growth-web3-blockchain",
  Polkamarkets: "/work/how-we-raised-715k-ido",
  "BEPRO Network": "/work/scaling-sales-partnerships-blockchain",
};

const linkClass =
  "font-medium text-green-700 underline decoration-green-400 underline-offset-2 dark:text-green-400";

const chromeButton =
  "inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/90 px-3 py-2 text-xs text-zinc-900 shadow-lg backdrop-blur-sm transition-all hover:bg-white dark:border-zinc-700/50 dark:bg-zinc-900/90 dark:text-zinc-50 dark:hover:bg-zinc-900";

const writing = [
  ["/articles/why-partnerships-should-be-a-product-strategy", "Why Partnerships Should Be a Product Strategy"],
  ["/articles/your-startup-probably-doesnt-need-more-marketing", "Your Startup Probably Doesn't Need More Marketing"],
  ["/articles/building-a-growth-function-from-zero", "Building a Growth Function From Zero"],
  ["/articles/from-cmo-to-coo-connecting-strategy-with-business-execution", "From CMO to COO: Connecting Strategy With Business Execution"],
  ["/articles/the-intersection-of-marketing-and-operations-in-early-stage-startups", "The Intersection of Marketing and Operations in Early-Stage Startups"],
  ["/articles/how-ai-is-changing-the-operating-model-of-growth-teams", "How AI Is Changing the Operating Model of Growth Teams"],
  ["/articles/ai-made-building-easier-distribution-is-still-hard", "AI Made Building Easier. Distribution Is Still Hard."],
  ["/articles/the-hidden-cost-of-building-features-nobody-needs", "The Hidden Cost of Building Features Nobody Needs"],
  ["/articles/why-founders-need-operators-not-just-strategists", "Why Founders Need Operators, Not Just Strategists"],
  ["/articles/what-i-look-for-when-auditing-an-early-stage-technology-business", "What I Look for When Auditing an Early-Stage Technology Business"],
  ["/articles/go-to-market-is-an-operating-system-not-a-presentation", "Go-to-Market Is an Operating System, Not a Presentation"],
  ["/articles/why-most-startup-growth-strategies-fail-at-execution", "Why Most Startup Growth Strategies Fail at Execution"],
  ["/articles/what-a-startup-actually-needs-from-a-cmo", "What a Startup Actually Needs From a CMO"],
  ["/articles/product-led-growth-for-web3-teams", "Product-led growth for Web3 teams"],
  ["/articles/building-community-before-the-token", "Building community before the token"],
  ["/articles/what-traditional-technology-companies-can-learn-from-web3-marketing", "What Traditional Technology Companies Can Learn From Web3 Marketing"],
] as const;

const writingPageSize = 5;

const selectedWork = [
  {
    href: "/work/how-we-raised-715k-ido",
    name: "Polkamarkets",
    logo: "/polkamarkets.jpg",
    text: "I was CMO and co-founder from 2021 to 2023. The case study is about marketing leadership around a product launch, not a campaign that sat beside the product.",
  },
  {
    href: "/work/scaling-sales-partnerships-blockchain",
    name: "BEPRO Network",
    logo: "/bepronetwork.jpg",
    text: "I was Head of Sales and Partnerships from 2020 to 2021, through a shift from gambling tooling toward a developer protocol.",
  },
  {
    href: "/work/how-we-achieved-166-mom-ngo-growth",
    name: "Coompass",
    logo: "/coompass.jpg",
    text: "The case study covers go-to-market and adoption for an ESG marketplace connecting companies and nonprofits. My current role there, on the experience list, is Advisor.",
  },
  {
    href: "/work/driving-growth-web3-blockchain",
    name: "IBC Group",
    logo: "/ibcgroup.png",
    text: "I was Web3 Marketing and Growth Manager from August 2025 to July 2026. The page covers growth across a portfolio of technology projects, and the internal method for turning a plan into work a team can execute.",
  },
  {
    href: "/work/i-built-an-advertising-platform-that-promises-nothing",
    name: "Useless Ads",
    logo: "/uselessads.png",
    text: "A product I have built and sold myself since October 2026. It is a small experiment in product development, distribution and what a modest commercial result actually means.",
  },
  {
    href: "/work/super-muscles-card-collection",
    name: "Super Muscles",
    logo: "/supermuscles.png",
    text: "A father-and-son card project. It belongs with the product work, not with a company role.",
  },
] as const;

function SelectedWorkSection() {
  return (
    <section className="mt-10" aria-labelledby="selected-work">
      <div className="flex items-center gap-2">
        <h2 id="selected-work" className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Selected work
        </h2>
        <span className="inline-flex h-6 items-center rounded-md border border-zinc-300 bg-zinc-100 px-2 text-xs font-semibold text-zinc-600 dark:border-zinc-700/50 dark:bg-zinc-800/50 dark:text-zinc-400 md:hidden">
          {selectedWork.length}
        </span>
      </div>
      <div className="mt-4 space-y-2 md:hidden">
        {selectedWork.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex min-h-11 items-start gap-3 rounded-lg border border-zinc-200 bg-white p-3 text-left dark:border-zinc-800 dark:bg-zinc-900/90"
          >
            <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md bg-white ring-1 ring-zinc-200 dark:ring-zinc-700">
              <Image src={item.logo} alt="" fill sizes="40px" className="object-cover" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-zinc-950 dark:text-zinc-50">{item.name}</span>
              <span className="mt-1 block text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{item.text}</span>
            </span>
          </Link>
        ))}
      </div>
      <div className="mt-4 hidden space-y-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 md:block">
        <p>
          At{" "}
          <Link href="/work/how-we-raised-715k-ido" className={linkClass}>
            Polkamarkets
          </Link>{" "}
          I was CMO and co-founder from 2021 to 2023. The case study is about marketing leadership around a product launch, not a campaign that sat beside the product.
        </p>
        <p>
          At{" "}
          <Link href="/work/scaling-sales-partnerships-blockchain" className={linkClass}>
            BEPRO Network
          </Link>{" "}
          I was Head of Sales and Partnerships from 2020 to 2021, through a shift from gambling tooling toward a developer protocol.
        </p>
        <p>
          The{" "}
          <Link href="/work/how-we-achieved-166-mom-ngo-growth" className={linkClass}>
            Coompass
          </Link>{" "}
          case study covers go-to-market and adoption for an ESG marketplace connecting companies and nonprofits. My current role there, on the experience list, is Advisor.
        </p>
        <p>
          At{" "}
          <Link href="/work/driving-growth-web3-blockchain" className={linkClass}>
            IBC Group
          </Link>{" "}
          I was Web3 Marketing and Growth Manager from August 2025 to July 2026. The page covers growth across a portfolio of technology projects, and the internal method for turning a plan into work a team can execute.
        </p>
        <p>
          <Link href="/work/i-built-an-advertising-platform-that-promises-nothing" className={linkClass}>
            Useless Ads
          </Link>{" "}
          is a product I have built and sold myself since October 2026. It is a small experiment in product development, distribution and what a modest commercial result actually means.
        </p>
        <p>
          <Link href="/work/super-muscles-card-collection" className={linkClass}>
            Super Muscles
          </Link>{" "}
          is a father-and-son card project. It belongs with the product work, not with a company role.
        </p>
      </div>
    </section>
  );
}

function WritingSection() {
  const [start, setStart] = useState(0);
  const visible = writing.slice(start, start + writingPageSize);
  const canGoUp = start > 0;
  const canGoDown = start + writingPageSize < writing.length;
  const pager =
    "flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-zinc-300 bg-zinc-100 transition-colors hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700/50 dark:bg-zinc-800/50 dark:hover:bg-zinc-700/50";

  return (
    <section className="mt-10 max-w-2xl" aria-labelledby="writing">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 id="writing" className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Writing
          </h2>
          <span className="inline-flex h-6 items-center rounded-md border border-zinc-300 bg-zinc-100 px-2 text-xs font-semibold text-zinc-600 dark:border-zinc-700/50 dark:bg-zinc-800/50 dark:text-zinc-400 md:hidden">
            {writing.length}
          </span>
        </div>
        <div className="flex items-center gap-1 md:hidden">
          <button type="button" className={pager} aria-label="Previous article" disabled={!canGoUp} onClick={() => canGoUp && setStart((value) => Math.max(0, value - 1))}>
            <ChevronUp className="h-3.5 w-3.5" />
          </button>
          <button type="button" className={pager} aria-label="Next article" disabled={!canGoDown} onClick={() => canGoDown && setStart((value) => Math.min(writing.length - writingPageSize, value + 1))}>
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      <ul className="mt-4 space-y-2 md:hidden">
        {visible.map(([href, title]) => (
          <li key={href}>
            <Link
              href={href}
              className="flex min-h-11 w-full items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-left text-sm text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-100"
            >
              <span className="line-clamp-2 min-w-0 flex-1">{title}</span>
              <span className="shrink-0" aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
      <ul className="mt-4 hidden space-y-2 text-sm md:block">
        {writing.map(([href, title]) => (
          <li key={href}>
            <Link href={href} className={linkClass}>
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function AboutPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isShareCopied, setIsShareCopied] = useState(false);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: "Francisco Lourenço", url });
        return;
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setIsShareCopied(true);
      setTimeout(() => setIsShareCopied(false), 2000);
    } catch {
      setIsShareCopied(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col bg-zinc-50 text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50 lg:h-screen lg:flex-row lg:overflow-hidden">
      <SiteSidebar onContact={() => setIsContactOpen(true)} />
      <article className="min-w-0 flex-1 max-md:pt-[calc(4.25rem+env(safe-area-inset-top))] lg:overflow-y-auto">
        <PhoneToolbar>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex h-9 w-9 items-center justify-center gap-2 rounded-md border border-white/20 bg-white/90 px-0 py-2 text-xs text-zinc-900 shadow-lg backdrop-blur-sm transition-all hover:bg-white dark:border-zinc-700/50 dark:bg-zinc-900/90 dark:text-zinc-50 dark:hover:bg-zinc-900"
            aria-label={isShareCopied ? "Link copied" : "Copy link to share"}
          >
            {isShareCopied ? (
              <>
                <Check className="h-3 w-3" />
                <span className="sr-only">Copied</span>
              </>
            ) : (
              <>
                <Share2 className="h-3 w-3" />
                <span className="sr-only">Share</span>
              </>
            )}
          </button>
          <AskAi placement="about" surface="hero" />
        </PhoneToolbar>
        <div className="sticky top-[calc(3.5rem+env(safe-area-inset-top))] z-20 hidden items-center gap-2 bg-zinc-50/85 px-6 pb-4 pt-4 backdrop-blur-md dark:bg-zinc-950/85 md:top-0 md:flex md:pt-6 lg:px-8 lg:pt-8">
          <Link href="/" className={`${chromeButton} max-md:hidden`}>
            <ArrowLeft className="h-3 w-3" />
            Back
          </Link>
          <button
            type="button"
            onClick={handleShare}
            className={chromeButton}
            aria-label="Copy link to share"
          >
            {isShareCopied ? (
              <>
                <Check className="h-3 w-3" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Share2 className="h-3 w-3" />
                <span>Share</span>
              </>
            )}
          </button>
        </div>

        <div className="px-6 pb-6 lg:px-8 lg:pb-8">
        <header className="mt-2 md:mt-8 lg:mt-10">
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(220px,0.82fr)_minmax(0,1.18fr)] lg:gap-10">
            <div className="relative order-2 aspect-[3/4] w-full max-w-sm justify-self-center overflow-hidden rounded-md md:order-2 lg:order-1 lg:max-w-none lg:justify-self-stretch">
              <Image
                src="/francisco-lourenco.jpg"
                alt="Francisco Lourenço"
                fill
                priority
                sizes="(min-width: 1024px) 420px, 100vw"
                className="object-cover object-[center_18%]"
              />
            </div>

            <div className="contents md:order-1 md:flex md:min-w-0 md:flex-col md:items-end md:text-right lg:order-2">
            <div className="order-1 flex w-full min-w-0 flex-col items-center text-center lg:items-end lg:text-right">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
                Marketing, Growth &amp; Operations Executive
              </p>
              <h1 className="mt-3 text-[clamp(3rem,4.8vw,6rem)] font-extrabold leading-[0.86] tracking-tight text-zinc-950 max-md:sr-only dark:text-zinc-50">
                Francisco
                <br />
                Lourenço
              </h1>
              <p className="mt-3 flex w-full items-center justify-center gap-3 text-sm text-zinc-500 dark:text-zinc-400 md:mt-5 lg:justify-end">
                A crossover of product, growth, and tech.
                <span className="h-px w-8 shrink-0 bg-green-400 max-lg:hidden" aria-hidden="true" />
              </p>

              <nav className="mt-6 w-full" aria-label="Companies">
                <ul className="flex flex-wrap justify-center pl-2 lg:justify-end">
                  {experiences.filter((item) => item.logo).map((item) => {
                    const href = caseStudyByCompany[item.company];
                    const icon = (
                      <span className="relative block h-8 w-8 overflow-hidden rounded-full bg-white ring-2 ring-zinc-50 dark:ring-zinc-950">
                        <Image
                          src={item.logo!}
                          alt=""
                          fill
                          sizes="32px"
                          className="object-cover"
                        />
                      </span>
                    );
                    const itemClass = "group relative -ml-2 block transition-transform duration-200 hover:z-10 hover:scale-110";
                    return (
                      <li key={`${item.company}-${item.years}`}>
                        {href ? (
                          <Link
                            href={href}
                            className={itemClass}
                            aria-label={`${item.company}, ${item.role}, ${item.years}`}
                          >
                            <span className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-zinc-950/90 px-2 py-1 text-[10px] font-medium text-white opacity-0 group-hover:opacity-100">
                              {item.company}
                            </span>
                            {icon}
                          </Link>
                        ) : (
                          <span className={itemClass} title={item.company}>
                            <span className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-zinc-950/90 px-2 py-1 text-[10px] font-medium text-white opacity-0 group-hover:opacity-100">
                              {item.company}
                            </span>
                            {icon}
                            <span className="sr-only">{item.company}, {item.role}, {item.years}</span>
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>
              <div className="order-3 self-stretch space-y-4 text-left text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 md:mt-6">
                <p>
                  I work across marketing leadership, growth, go-to-market and operations. It started in digital marketing in Portugal and moved into sales, partnerships and the commercial side of technology companies. Some of that has been in Web3. Much of it has been in ordinary digital products. In both, the job is to decide what is being sold, to whom, and how the organisation actually does it.
                </p>
                <p>
                  I am based in Portugal. From 2012 the roles were here: content at ZON Optimus, performance media at Havas, then digital marketing and e-business at Würth Portugal. Since 2020 the companies have been technology businesses, including partnerships at BEPRO Network, co-founding Polkamarkets as CMO, and growth across a portfolio at IBC Group. Alongside that I advise and partner with other teams. I am currently COO and CMO at Amplear.
                </p>
                <p>
                  Approved biographies, speaking topics and public references are in the{" "}
                  <Link href="/media" className={linkClass}>
                    media kit
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </header>

        <AskAi placement="about" />

        <SelectedWorkSection />

        <WritingSection />

        <section className="mt-10 max-w-2xl" aria-labelledby="current-engagements">
          <h2 id="current-engagements" className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Current engagements
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            Current employers and advisory roles live on the experience list, so they can change without rewriting this page. They currently include COO and CMO at Amplear, advisor roles at Coompass and Superstables, and a partnership at Broadpath. Those are engagements. They are not the professional description.
          </p>
        </section>
        </div>

      </article>

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </main>
  );
}
