"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Check, Share2 } from "lucide-react";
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

        <section className="mt-10" aria-labelledby="selected-work">
          <h2 id="selected-work" className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Selected work
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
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
              <Link
                href="/work/i-built-an-advertising-platform-that-promises-nothing"
                className={linkClass}
              >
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

        <section className="mt-10 max-w-2xl" aria-labelledby="writing">
          <h2 id="writing" className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Writing
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/articles/why-partnerships-should-be-a-product-strategy" className={linkClass}>
                Why Partnerships Should Be a Product Strategy
              </Link>
            </li>
            <li>
              <Link href="/articles/your-startup-probably-doesnt-need-more-marketing" className={linkClass}>
                Your Startup Probably Doesn&apos;t Need More Marketing
              </Link>
            </li>
            <li>
              <Link href="/articles/building-a-growth-function-from-zero" className={linkClass}>
                Building a Growth Function From Zero
              </Link>
            </li>
            <li>
              <Link href="/articles/from-cmo-to-coo-connecting-strategy-with-business-execution" className={linkClass}>
                From CMO to COO: Connecting Strategy With Business Execution
              </Link>
            </li>
            <li>
              <Link href="/articles/the-intersection-of-marketing-and-operations-in-early-stage-startups" className={linkClass}>
                The Intersection of Marketing and Operations in Early-Stage Startups
              </Link>
            </li>
            <li>
              <Link href="/articles/how-ai-is-changing-the-operating-model-of-growth-teams" className={linkClass}>
                How AI Is Changing the Operating Model of Growth Teams
              </Link>
            </li>
            <li>
              <Link href="/articles/ai-made-building-easier-distribution-is-still-hard" className={linkClass}>
                AI Made Building Easier. Distribution Is Still Hard.
              </Link>
            </li>
            <li>
              <Link href="/articles/the-hidden-cost-of-building-features-nobody-needs" className={linkClass}>
                The Hidden Cost of Building Features Nobody Needs
              </Link>
            </li>
            <li>
              <Link href="/articles/why-founders-need-operators-not-just-strategists" className={linkClass}>
                Why Founders Need Operators, Not Just Strategists
              </Link>
            </li>
            <li>
              <Link href="/articles/what-i-look-for-when-auditing-an-early-stage-technology-business" className={linkClass}>
                What I Look for When Auditing an Early-Stage Technology Business
              </Link>
            </li>
            <li>
              <Link href="/articles/go-to-market-is-an-operating-system-not-a-presentation" className={linkClass}>
                Go-to-Market Is an Operating System, Not a Presentation
              </Link>
            </li>
            <li>
              <Link href="/articles/why-most-startup-growth-strategies-fail-at-execution" className={linkClass}>
                Why Most Startup Growth Strategies Fail at Execution
              </Link>
            </li>
            <li>
              <Link href="/articles/what-a-startup-actually-needs-from-a-cmo" className={linkClass}>
                What a Startup Actually Needs From a CMO
              </Link>
            </li>
            <li>
              <Link href="/articles/product-led-growth-for-web3-teams" className={linkClass}>
                Product-led growth for Web3 teams
              </Link>
            </li>
            <li>
              <Link href="/articles/building-community-before-the-token" className={linkClass}>
                Building community before the token
              </Link>
            </li>
            <li>
              <Link href="/articles/what-traditional-technology-companies-can-learn-from-web3-marketing" className={linkClass}>
                What Traditional Technology Companies Can Learn From Web3 Marketing
              </Link>
            </li>
          </ul>
        </section>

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
