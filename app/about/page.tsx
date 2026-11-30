"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Check, Info, Share2, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { ExperienceSection } from "@/components/experience-section";
import { FeaturedArticlesSection } from "@/components/featured-articles-section";
import { FeaturedWorkSection } from "@/components/featured-work-section";
import { ContactModal } from "@/components/contact-modal";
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
  const [isInfoOpen, setIsInfoOpen] = useState(false);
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
      <article className="order-1 min-w-0 flex-1 overflow-y-auto px-6 py-8 lg:order-2 lg:px-12 lg:py-10">
        <div className="flex items-center gap-2">
          <Link href="/" className={chromeButton}>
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

        <header className="mt-8 lg:mt-10">
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(220px,0.82fr)_minmax(0,1.18fr)] lg:gap-10">
            <div className="relative order-2 aspect-[3/4] w-full max-w-sm overflow-hidden lg:order-1 lg:max-w-none">
              <Image
                src="/francisco-lourenco.jpg"
                alt="Francisco Lourenço"
                fill
                priority
                sizes="(min-width: 1024px) 420px, 100vw"
                className="object-cover object-[center_18%]"
              />
            </div>

            <div className="order-1 flex min-w-0 flex-col items-end text-right lg:order-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
                Marketing, Growth &amp; Operations Executive
              </p>
              <h1 className="mt-3 text-[clamp(3rem,4.8vw,6rem)] font-extrabold leading-[0.86] tracking-tight text-zinc-950 dark:text-zinc-50">
                Francisco
                <br />
                Lourenço
              </h1>
              <p className="mt-5 flex items-center justify-end gap-3 text-sm text-zinc-500 dark:text-zinc-400">
                A crossover of product, growth, and tech.
                <span className="h-px w-8 shrink-0 bg-green-400" aria-hidden="true" />
              </p>

              <nav className="mt-6" aria-label="Companies">
                <ul className="flex flex-wrap justify-end pl-2">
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
              <div className="mt-6 self-stretch space-y-4 text-left text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                <p>
                  I work across marketing leadership, growth, go-to-market and operations. It started in digital marketing in Portugal and moved into sales, partnerships and the commercial side of technology companies. Some of that has been in Web3. Much of it has been in ordinary digital products. In both, the job is to decide what is being sold, to whom, and how the organisation actually does it.
                </p>
                <p>
                  I am based in Portugal. From 2012 the roles were here: content at ZON Optimus, performance media at Havas, then digital marketing and e-business at Würth Portugal. Since 2020 the companies have been technology businesses, including partnerships at BEPRO Network, co-founding Polkamarkets as CMO, and growth across a portfolio at IBC Group. Alongside that I advise and partner with other teams. I am currently COO and CMO at Amplear.
                </p>
              </div>
            </div>
          </div>
        </header>

        <section className="mt-10 max-w-2xl" aria-labelledby="selected-work">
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
              <Link href="/articles/when-web3-makes-sense-and-when-it-does-not" className={linkClass}>
                When Web3 makes sense, and when it does not
              </Link>
            </li>
            <li>
              <Link href="/articles/treat-the-raise-like-a-product-launch" className={linkClass}>
                Treat the raise like a product launch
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

        <nav
          className="mt-10 flex items-center gap-2 border-t border-zinc-200 pt-6 dark:border-zinc-800 lg:hidden"
          aria-label="Social links and navigation"
        >
          <Link
            href="https://github.com/franlouc0"
            className="text-xs text-zinc-600 underline-offset-2 hover:underline dark:text-zinc-400"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </Link>
          <span className="text-[8px] text-zinc-300 dark:text-zinc-800" aria-hidden="true">
            |
          </span>
          <Link
            href="https://www.linkedin.com/in/franlouco/"
            className="text-xs text-zinc-600 underline-offset-2 hover:underline dark:text-zinc-400"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </Link>
          <span className="text-[8px] text-zinc-300 dark:text-zinc-800" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            onClick={() => setIsContactOpen(true)}
            className="text-xs text-zinc-600 underline-offset-2 hover:underline dark:text-zinc-400"
          >
            Contact
          </button>
        </nav>
      </article>

      <aside
        className="order-2 flex w-full flex-col p-6 pb-0 dark:border-zinc-800 lg:order-1 lg:w-80 lg:min-h-0 lg:border-r lg:p-8 lg:pb-8"
        aria-label="Profile and experience"
      >
        <div className="sidebar-scroll min-h-0 flex-1 overflow-x-hidden overflow-y-auto lg:pr-3 lg:-mr-5">
          <header className="mb-8">
            <div className="mb-8 flex items-center justify-between gap-4">
              <div className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl">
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
              </div>
              <button
                type="button"
                onClick={() => setIsContactOpen(true)}
                className="pointer-events-auto flex h-10 shrink-0 items-center gap-2 rounded-md border border-green-400 bg-green-400 px-4 text-xs font-semibold text-zinc-900 transition-all hover:border-green-500 hover:bg-green-500 dark:border-green-400 dark:bg-green-400 dark:text-zinc-900 dark:hover:border-green-500 dark:hover:bg-green-500 lg:hidden"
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

            <section className="relative z-30 mt-8" aria-labelledby="about-heading">
              <h2 id="about-heading" className="sr-only">
                About Francisco Lourenço
              </h2>
              <div className="relative text-[15px] font-medium leading-relaxed text-zinc-600 dark:text-zinc-400">
                A crossover of{" "}
                <span className="underline decoration-green-400 decoration-2">product</span>
                ,{" "}
                <span className="underline decoration-green-400 decoration-2">growth</span>
                , and{" "}
                <span className="underline decoration-green-400 decoration-2">tech</span>
                . Building and shipping ideas{" "}
                <span className="group inline-block">
                  <button
                    type="button"
                    onClick={() => setIsInfoOpen(!isInfoOpen)}
                    className="lg:cursor-help"
                    aria-label="More about Francisco Lourenço's experience"
                  >
                    <Info
                      className="inline h-3 w-3 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    className="pointer-events-none absolute left-0 right-0 top-full z-50 mt-2 hidden rounded-lg border border-zinc-200 bg-white p-3 text-[12px] leading-relaxed text-zinc-600 opacity-0 shadow-lg transition-opacity group-hover:pointer-events-auto group-hover:opacity-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 lg:block"
                    role="tooltip"
                  >
                    The professional profile covers marketing leadership, go-to-market, operations and technology ventures, across Web2 and Web3.
                  </div>
                  {isInfoOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                        onClick={() => setIsInfoOpen(false)}
                        aria-hidden="true"
                      />
                      <div
                        className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-lg border border-zinc-200 bg-white p-4 text-[12px] leading-relaxed text-zinc-600 shadow-lg dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 lg:hidden"
                        role="dialog"
                        aria-modal="true"
                        aria-label="More about Francisco Lourenço's experience"
                      >
                        <button
                          type="button"
                          onClick={() => setIsInfoOpen(false)}
                          className="absolute right-2 top-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
                          aria-label="Close"
                        >
                          <X className="h-4 w-4" />
                        </button>
                        The professional profile covers marketing leadership, go-to-market, operations and technology ventures, across Web2 and Web3.
                      </div>
                    </>
                  )}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Portugal-based executive and entrepreneur, working across marketing leadership, go-to-market, operations and technology ventures, from Web2 to Web3.
              </p>
              <p className="mt-2">
                <Link
                  href="/about"
                  className="text-sm font-medium text-green-700 underline decoration-green-400 underline-offset-2 hover:text-green-800 dark:text-green-400"
                >
                  Professional profile
                </Link>
              </p>
            </section>

            <FeaturedWorkSection />
            <FeaturedArticlesSection />
            <ExperienceSection />
          </header>
        </div>

        <nav
          className="mt-auto mt-6 hidden items-center gap-2 border-t border-zinc-200 pt-8 dark:border-zinc-800 lg:flex"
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
            <span className="absolute -top-0.5 left-[calc(100%-1px)] text-[8px] font-bold leading-none text-green-400">
              28
            </span>
          </Link>
          <span className="text-[8px] text-zinc-300 dark:text-zinc-800" aria-hidden="true">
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
          <span className="text-[8px] text-zinc-300 dark:text-zinc-800" aria-hidden="true">
            |
          </span>
          <Link
            href="/about"
            className="text-xs text-zinc-600 transition-colors hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-zinc-200"
          >
            Profile
          </Link>
          <span className="text-[8px] text-zinc-300 dark:text-zinc-800" aria-hidden="true">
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

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </main>
  );
}
