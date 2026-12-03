import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { UselessRevenueCalculator } from "@/components/useless-revenue-calculator";

function Quote({ children }: { children: ReactNode }) {
  return (
    <blockquote className="border-l-2 border-orange-400 pl-4 text-base font-medium text-zinc-900 dark:text-zinc-50">
      {children}
    </blockquote>
  );
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-green-700 underline decoration-green-400 underline-offset-2 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300"
    >
      {children}
      <span aria-hidden="true"> ↗</span>
    </a>
  );
}

const clicks = [
  ["Dragon Ball OS", "90"],
  ["AI Consulting at its finest!", "43"],
  ["Francisco X account", "40"],
  ["noticed", "36"],
  ["AMPLEAR", "34"],
];

const validation = [
  ["Technical execution", "Validated", "A production application with payments, authentication, inventory and customer management."],
  ["Willingness to pay", "Initial validation", "About €140 in reported total revenue."],
  ["Recurring monetisation", "Early validation", "About €15 in monthly recurring revenue and three active recurring subscriptions."],
  ["Advertising interaction", "Recorded", "15,288 advertisement views and 541 clicks on the 30 November snapshot."],
  ["Brand positioning", "Initial evidence", "People took part. The satire's separate effect on conversion was not measured."],
  ["Repeatable acquisition", "Not established", "No consistent way yet of producing paying customers outside an existing network."],
  ["Product-market fit", "Not established", "Early revenue is not sustainable demand."],
  ["Profitability", "Not established", "Fees, infrastructure and time have not been set against revenue."],
  ["Commercial scalability", "Further evidence required", "Acquisition efficiency, retention and unit economics are still open."],
];

export function UselessAdsCaseStudy() {
  return (
    <article className="space-y-14 text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300">
      <section aria-labelledby="opening">
        <h2 id="opening" className="sr-only">The experiment</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Case study by <Link className="font-medium text-green-700 underline decoration-green-400 underline-offset-2 dark:text-green-400" href="/about">Francisco Lourenço</Link>, founder of Useless Ads. The public experiment began on <time dateTime="2026-10-17">17 October 2026</time>. The figures below are a snapshot from <time dateTime="2026-11-30">30 November 2026</time>, not live performance.
        </p>
        <dl className="mt-6 grid gap-x-6 gap-y-3 border-y border-zinc-200 py-4 text-sm dark:border-zinc-800 sm:grid-cols-2">
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Product</dt>
            <dd className="mt-1 text-zinc-900 dark:text-zinc-50">Useless Ads</dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Role</dt>
            <dd className="mt-1 text-zinc-900 dark:text-zinc-50">Founder, Solo Builder and Growth Lead</dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Period</dt>
            <dd className="mt-1 text-zinc-900 dark:text-zinc-50"><time dateTime="2026-10">October 2026 onwards</time></dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Website</dt>
            <dd className="mt-1"><ExternalLink href="https://uselessads.site/">uselessads.site</ExternalLink></dd>
          </div>
        </dl>
        <div className="mt-6 space-y-4">
          <p>
            Most advertising platforms sell the promise of something. More impressions. More clicks. More customers. A better conversion rate. A return on the money.
          </p>
          <p>
            I built one that promised absolutely nothing. Useless Ads lets founders, independent developers and anyone with something to promote rent a spot for $0.99 a week. Pay cents. Get a pixel. Expect nothing.
          </p>
          <p>
            About six weeks after the first public post, the platform had taken in roughly €140, with about €15 in monthly recurring revenue. The public statistics recorded 15,288 advertisement views and 541 clicks. Fifteen of the 50 spots were occupied.
          </p>
          <p>
            Those are not impressive startup numbers. They are interesting numbers for a product whose entire pitch is that it will not save your business. Behind the joke was a practical question: how far can one person take a commercial product with AI-assisted development, existing payment infrastructure, an odd brand and organic distribution.
          </p>
        </div>

        <div className="mt-8 rounded-lg border border-zinc-200 bg-zinc-950 p-4 text-zinc-100 sm:p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-orange-300">The first six weeks</p>
          <p className="mt-1 text-xs text-zinc-400">Experiment snapshot, November 2026. Not a live feed.</p>
          <dl className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <dt className="text-xs text-zinc-400">Approximate total revenue</dt>
              <dd className="mt-1 text-3xl font-semibold text-white">€140</dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-400">Approximate monthly recurring revenue</dt>
              <dd className="mt-1 text-3xl font-semibold text-white">€15</dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-400">Occupied advertising spots</dt>
              <dd className="mt-1 text-3xl font-semibold text-white">15/50</dd>
            </div>
          </dl>
          <ul className="mt-4 grid gap-2 text-sm text-zinc-300 sm:grid-cols-2">
            <li>3 active recurring subscriptions</li>
            <li>15,288 recorded ad views</li>
            <li>541 recorded ad clicks</li>
            <li>3.54% aggregate click-through rate</li>
          </ul>
          <div className="mt-4 grid grid-cols-10 gap-1" aria-hidden="true">
            {Array.from({ length: 50 }, (_, index) => (
              <span key={index} className={`h-2 rounded-sm ${index < 15 ? "bg-orange-400" : "bg-zinc-700"}`} />
            ))}
          </div>
          <p className="mt-2 text-xs text-zinc-500">15 of 50 available spots occupied by 26 November 2026. Occupied does not mean 15 subscriptions.</p>
        </div>
      </section>

      <section aria-labelledby="honest">
        <h2 id="honest" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          The internet&apos;s most honest advertising platform
        </h2>
        <div className="mt-4 space-y-4">
          <p>
            Conventional advertising sells visibility and, quietly, an outcome. Useless Ads says the quiet part in the product name. Paying for a spot does not guarantee a sale, a customer or a return. The line on the site is &quot;The internet&apos;s most honest ad board.&quot;
          </p>
          <p>
            The joke is in the product, not pasted on afterwards. It shows up in the price, in labels such as Total Wasted, in rarity badges that get more ridiculous the longer an ad stays up, and in the Useless Podium: three premium placements for &quot;the 3 biggest wastes&quot;, ranked by extra spend and reset each week. When I wrote this, those three podium spots were still open.
          </p>
          <Quote>A useless proposition does not require a useless product.</Quote>
          <p>
            Under the copy there is a real board. Fifty spots. Up to 35 ads on screen, with ordinary spots rotating every three seconds. Search. A placement. Recorded views and clicks. A way to manage the subscription. Advertisers are promoting actual projects: side products, studios, personal accounts, things they already had. The platform does not promise what those clicks will do. It does provide the placement people pay for.
          </p>
        </div>
        <figure className="mt-6">
          <Image
            src="/images/work/useless-ads/directory.webp"
            alt="The Useless Ads directory, with 15 of 50 spots occupied and the Useless Podium still open."
            width={1600}
            height={900}
            className="h-auto w-full rounded-lg border border-zinc-200 dark:border-zinc-800"
          />
          <figcaption className="mt-2 text-xs text-zinc-500">
            The public directory on 30 November 2026. Occupancy was 15 of 50. Individual counters keep moving, so the rankings later in this page use the dashboard snapshot from the same day, not whatever the board shows a few hours later.
          </figcaption>
        </figure>
        <p className="mt-4">
          The product is public at <ExternalLink href="https://uselessads.site/">uselessads.site</ExternalLink>.
        </p>
      </section>

      <section aria-labelledby="why">
        <h2 id="why" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Why build something like this?</h2>
        <p className="mt-4">
          The revenue was never the only interesting part. Software is cheaper to assemble than it was. Finding people who will pay for it is not. I wanted a small product where I could watch that gap myself, rather than talk about it from the side of someone else&apos;s company.
        </p>
        <figure className="my-6 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800 sm:p-5">
          <figcaption>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-orange-500">Figure 01</p>
            <p className="mt-1 font-semibold text-zinc-900 dark:text-zinc-50">The four questions behind the experiment</p>
          </figcaption>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              ["Can one person build it?", "A real commercial application, using AI-assisted development and existing infrastructure."],
              ["Will someone pay for it?", "Advertising that promises no return, at less than a dollar a week."],
              ["Can an unusual brand attract interest?", "Humour as the main difference, not a feature list."],
              ["Can organic distribution reach customers?", "X, founder communities, listings and direct outreach, without paid acquisition."],
            ].map(([title, detail]) => (
              <li key={title} className="rounded-md border border-zinc-200 p-3 dark:border-zinc-800">
                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{title}</p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{detail}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">Four questions, one functioning commercial product. These were working questions, not a controlled study.</p>
        </figure>
      </section>

      <section aria-labelledby="model">
        <h2 id="model" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Designing a deliberately simple business model</h2>
        <div className="mt-4 space-y-4">
          <p>
            The commercial shape stayed small on purpose. Fifty spots. A weekly price of $0.99, cancel any time, processed by Stripe. Prepaid placements for people who did not want a subscription. Optional one-time upgrades, described on the public TrustMRR listing as a logo and a bold stroke at $0.49 each. The Podium sits on top of that as a weekly ranking, not as a second company.
          </p>
          <p>
            A limited inventory is also an operating choice. One person can understand fifty spots. One person cannot honestly operate a marketplace that pretends to be infinite.
          </p>
          <p>
            If all fifty spots were occupied by people paying $0.99 every week, without a break, the base subscription alone would be $49.50 a week, about $214.50 in an average month, and $2,574 in a year. That is an illustration of the base price at full occupancy. It leaves out card fees, tax, cancellations, free placements, prepaid purchases, upgrades, podium spend and the cost of running the thing. It is not a forecast, and it is not annual recurring revenue.
          </p>
          <p>
            A completed checkout is still a different decision from a like. Even when the amount is less than a dollar.
          </p>
        </div>
        <UselessRevenueCalculator />
      </section>

      <section aria-labelledby="building">
        <h2 id="building" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Building the product with AI</h2>
        <div className="mt-4 space-y-4">
          <p>
            Useless Ads is an independent product I developed with AI-assisted workflows. Cursor was the main environment: structured prompts, technical reading, implementation, then testing the thing myself. The application uses Next.js, React and TypeScript, with Tailwind for the interface. Supabase holds the data and the authentication. Stripe takes the money and the subscriptions. Resend sends the transactional email. Vercel hosts the site. Google Analytics 4 records acquisition and product events, alongside the advertisement counters built into the product.
          </p>
          <p>
            None of that stack is unusual. I did not train a model, and the product is not an AI product. AI was how one person could assemble and operate software that already existed. The decisions stayed human: what the product was, which states mattered, what a failed payment should do, and whether a screen was telling the truth.
          </p>
          <Quote>AI does not eliminate product management. It increases the number of product and technical decisions that an individual can act upon.</Quote>
        </div>
        <figure className="my-6 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800 sm:p-5">
          <figcaption>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-orange-500">Figure 02</p>
            <p className="mt-1 font-semibold text-zinc-900 dark:text-zinc-50">Technical stack and product infrastructure</p>
          </figcaption>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              ["Cursor", "The development environment. Prompting, implementation and debugging."],
              ["Next.js, React, TypeScript, Tailwind", "The application itself."],
              ["Supabase", "PostgreSQL, authentication and the data the ads depend on."],
              ["Stripe", "Checkout, subscriptions and the record of who has paid."],
              ["Resend", "Transactional email, once the sending domain was actually verified."],
              ["Google Analytics 4", "Visits and product events. Separate from the ad view and click counters."],
              ["Vercel", "Where the application is hosted. Not a step that processes every payment."],
            ].map(([name, role]) => (
              <div key={name} className="rounded-md border border-zinc-200 p-3 dark:border-zinc-800">
                <dt className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{name}</dt>
                <dd className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{role}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">An independently developed application connected to existing commercial infrastructure.</p>
        </figure>
        <p>
          The same habit of using AI to turn a brief into a working page shows up in a different setting in <Link className="font-medium text-green-700 underline decoration-green-400 underline-offset-2 dark:text-green-400" href="/work/driving-growth-web3-blockchain">From strategy to systems: driving growth at IBC Group</Link>. <Link className="font-medium text-green-700 underline decoration-green-400 underline-offset-2 dark:text-green-400" href="/work/super-muscles-card-collection">Super Muscles</Link> is the other end of that range: a small creative product, built with the same tools, for a different reason.
        </p>
      </section>

      <section aria-labelledby="states">
        <h2 id="states" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Building beyond the happy path</h2>
        <div className="mt-4 space-y-4">
          <p>
            A demo that only works when the card payment succeeds is not a product. I had to decide what happens when checkout fails, when a subscription expires, when someone pauses an ad, when a prepaid term ends, and when Stripe says paid but the spot should not go live until that is checked. Identity, payment, subscription status, advertisement status, inventory and analytics are related, and they are not the same record.
          </p>
          <p>
            Some of the work was ordinary infrastructure that still breaks a launch. The apex domain and www had to agree. Supabase authentication redirects had to land on the right host. The email domain had to be verified before Resend would send as the product. Checkout had to reject a placement that should not be sold.
          </p>
          <p>
            The accounting distinction mattered more than the joke. An occupied spot is not automatically a paying customer. A one-time payment is not recurring revenue. A complimentary placement kept for the board should not be counted as a subscription. For a product priced under a dollar, those distinctions are easy to skip. They were part of the point. I wanted something that behaved like a product, not a picture of one.
          </p>
        </div>
        <figure className="my-6 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800 sm:p-5">
          <figcaption>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-orange-500">Figure 03</p>
            <p className="mt-1 font-semibold text-zinc-900 dark:text-zinc-50">Advertisement lifecycle</p>
          </figcaption>
          <p className="mt-3 text-sm text-zinc-800 dark:text-zinc-200">Create, preview, checkout, verify the payment, activate, then manage.</p>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">From there an ad can be paused, resumed, left to expire, or cancelled. This is a product lifecycle, not a database diagram.</p>
          <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">Building a real commercial product means accounting for the states beyond purchase.</p>
        </figure>
      </section>

      <section aria-labelledby="measurement">
        <h2 id="measurement" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Measuring the experiment from the beginning</h2>
        <div className="mt-4 space-y-4">
          <p>
            The measurement was in place before there was much to distribute. The events cover the behaviours that matter: starting an advertisement, previewing it, beginning checkout, purchasing, activating, logging in to manage it, voting on the roadmap, pausing, resuming, and starting a cancellation. I am not going to pretend those event names are a story. The story is the sequence.
          </p>
          <p>
            Someone hears about it. They visit. They start an ad. They preview it. They reach checkout. They pay. The spot goes live. Later they come back to manage it. Each of those is a different kind of evidence. I do not have a clean conversion rate between them, and I am not going to invent one.
          </p>
          <p>
            Google Analytics watches the site. The product counts views and clicks on the ads themselves. Stripe knows who paid. <ExternalLink href="https://trustmrr.com/startup/useless-ads">TrustMRR</ExternalLink> publishes a separate, Stripe-backed revenue view. Those systems do not share a measurement ID with any other company I have worked on, and they do not automatically agree with each other.
          </p>
        </div>
        <figure className="my-6 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800 sm:p-5">
          <figcaption>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-orange-500">Figure 04</p>
            <p className="mt-1 font-semibold text-zinc-900 dark:text-zinc-50">Product measurement framework</p>
          </figcaption>
          <ol className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-zinc-800 dark:text-zinc-200">
            {["Awareness", "Visit", "Create", "Preview", "Checkout", "Purchase", "Activation", "Manage"].map((step) => (
              <li key={step} className="rounded-full border border-orange-400/50 px-3 py-1">{step}</li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">Different behaviours provide different forms of commercial evidence. This is not the same thing as an advertisement&apos;s view or click count.</p>
        </figure>
      </section>

      <section aria-labelledby="numbers">
        <h2 id="numbers" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">The first six weeks in numbers</h2>
        <div className="mt-4 space-y-4">
          <p>
            By late November 2026, about a month and a half after the first public teaser, Useless Ads had generated around €140 in total and about €15 in monthly recurring revenue. Those euro figures are mine, rounded. They are the ones I use when I talk about the experiment.
          </p>
          <p>
            TrustMRR, checked on 30 November, showed a different currency and a different cut of the same business: $143 all-time, $13 in monthly recurring revenue, three active recurring subscriptions, and $118 in the previous 30 days. It also showed a 356% increase against the previous period. I am not converting one set into the other, and I am not calling 356% a growth rate worth planning around. Percentages look large when the previous number is tiny. The absolute amounts are the useful context.
          </p>
          <p>
            The same dashboard showed revenue arriving in bursts rather than as a steady daily trickle. People were willing to pay. A predictable recurring machine had not appeared. The product&apos;s own statistics page, on the same date, reported $2.97 in weekly recurring revenue next to 15 live ads. That weekly figure is not the €15, and it is not the TrustMRR monthly number. Total revenue, weekly run-rate and monthly recurring revenue are three sentences, not one.
          </p>
          <p>
            Fifteen of fifty spots were occupied on 26 November, and the directory still showed 15 of 50 on 30 November. I am not calling that 15 customers or 15 subscriptions. Some money was prepaid. Some of it was upgrades. Three active recurring subscriptions is the recurring count I am willing to state.
          </p>
          <p>
            Across those 15 ads, the 30 November statistics snapshot recorded 15,288 views and 541 clicks, an aggregate click-through rate of 3.54%. Views are not unique visitors. Clicks are not customers for the advertisers. I am not claiming anyone&apos;s return on the spend, and I am not comparing 3.54% with an industry benchmark. The interactions show that the board was actually being seen and used.
          </p>
        </div>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[280px] text-left text-sm">
            <caption className="mb-2 text-left text-xs text-zinc-500">Top advertisements by recorded clicks, 30 November 2026. Interaction counts only.</caption>
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-800">
                <th scope="col" className="py-2 pr-4 font-semibold text-zinc-900 dark:text-zinc-50">Advertisement</th>
                <th scope="col" className="py-2 font-semibold text-zinc-900 dark:text-zinc-50">Clicks</th>
              </tr>
            </thead>
            <tbody>
              {clicks.map(([name, value]) => (
                <tr key={name} className="border-b border-zinc-100 dark:border-zinc-900">
                  <td className="py-2 pr-4">{name}</td>
                  <td className="py-2 tabular-nums">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm">
          On views, the same snapshot put Lifemap, Coompass, Broadpath, my own X account and noticed in a tight band around 1,545 to 1,552. On the product&apos;s &quot;wasted&quot; spend label, TaterCam and Orkosi sat far above the rest, at $42.17 and $40.48. That label is part of the joke. It is not a second set of accounts. The page also showed Total Wasted of $166.03 and a Platform Value of $169.00. Neither is collected revenue, and neither is a valuation.
        </p>
        <p className="mt-4 text-sm">
          Rarity, on that snapshot, was 2 common, 4 rare and 9 super rare. Nothing had reached epic or above. Fifteen live ads in total.
        </p>
      </section>

      <section aria-labelledby="distribution">
        <h2 id="distribution" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Choosing X as the main distribution channel</h2>
        <div className="mt-4 space-y-4">
          <p>
            Public distribution started on 17 October 2026, from my own account, <ExternalLink href="https://x.com/franagl">@franagl</ExternalLink>. I wanted to see whether founders, developers and people building in public would bother with something this small if they met it organically.
          </p>
          <p>
            The first posts withheld the name, the interface, the URL and the price. The <ExternalLink href="https://x.com/franagl/status/2111394043653742831">Day 0 teaser</ExternalLink> only said that something deliberately useless was coming. The <ExternalLink href="https://x.com/franagl/status/2111809181019767237">next day</ExternalLink> described a system that ran from payment to subscription to an ad, then rotation, then analytics, then nothing. A reveal I had in mind for later in October slipped. I am not going to treat a planned date as a launch.
          </p>
          <p>
            X stayed the ongoing public social channel. LinkedIn was tried early and not kept up. By the end of November the TrustMRR listing showed 818 followers on that X account. That is the audience at the end of the window, not the audience on 17 October.
          </p>
        </div>
        <ol className="mt-6 space-y-4 border-l border-orange-400/60 pl-4">
          {[
            ["17 October 2026", "Day 0. First public teaser."],
            ["18 October 2026", "Second teaser. Payment, subscription, ad, rotation, analytics, nothing."],
            ["Late October 2026", "Product work, early outreach and launch preparation. No single public milestone date."],
            ["4 November 2026", "DiscoveryLoop listing, and the post that pointed at it."],
            ["November 2026", "More posts, founder outreach, product changes, listings."],
            ["26 November 2026", "15 occupied spots."],
            ["30 November 2026", "The six-week reading: about €140 total, about €15 MRR, three active subscriptions, 15,288 views, 541 clicks."],
          ].map(([when, what]) => (
            <li key={when}>
              <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{when}</p>
              <p className="text-sm">{what}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="public">
        <h2 id="public" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Building in public is also a distribution experiment</h2>
        <div className="mt-4 space-y-4">
          <p>
            The posts covered the features, the price, the stack, the rotation, the limited inventory, the roadmap, the numbers, and the occasional comparison with advertising that takes itself seriously. Different readers wanted different things: how it was built, why the model was strange, the joke, or a cheap place to put their own project.
          </p>
          <Quote>Building in public creates material for distribution. It does not guarantee distribution itself.</Quote>
          <p>
            A daily update can reach other builders and still produce no visits. A feature post can please people who already know the product and introduce it to nobody. The writing is the raw material. Getting it in front of someone who might pay is a separate job.
          </p>
        </div>
      </section>

      <section aria-labelledby="channels">
        <h2 id="channels" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Beyond X: founder communities and product listings</h2>
        <div className="mt-4 space-y-4">
          <p>
            X was not the whole effort. I wrote to founders, developers and people I already knew. I listed the product where other independent builders look. I tried Reddit. At least one promotional post was removed. The useful lesson was ordinary: a community will not carry a launch that ignores its rules. I am not going to name the moderators or invent a traffic number from a post that did not stay up.
          </p>
          <p>
            <ExternalLink href="https://www.discoveryloop.live/p/useless-ads-b7c9ed68">DiscoveryLoop</ExternalLink> carried a listing from 4 November, announced in <ExternalLink href="https://x.com/franagl/status/2118110162229883185">this post</ExternalLink>. The <ExternalLink href="https://www.discoveryloop.live/makers/franlouco">DiscoveryLoop maker profile</ExternalLink> sits alongside it. I cannot attribute a single payment to that listing, so I will not.
          </p>
          <p>
            TrustMRR was the public revenue window: the dollar figures above, the three subscriptions, the chart of money arriving in clumps. Warm introductions from people I already work with were part of the early occupancy. That is a real channel. It is not the same as a stranger finding the site, understanding the offer and paying.
          </p>
        </div>
        <figure className="my-6 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800 sm:p-5">
          <figcaption>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-orange-500">Figure 05</p>
            <p className="mt-1 font-semibold text-zinc-900 dark:text-zinc-50">Distribution channels</p>
          </figcaption>
          <p className="mt-3 text-sm font-semibold text-zinc-900 dark:text-zinc-50">Primary public social channel: X.</p>
          <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            {["Founder network", "Direct outreach", "DiscoveryLoop", "TrustMRR", "Reddit experiments", "Other product listings"].map((channel) => (
              <li key={channel} className="rounded-md border border-zinc-200 px-3 py-2 dark:border-zinc-800">{channel}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">One primary social channel, supported by founder relationships, listings and community participation. No channel is given a share of revenue. I do not have that attribution.</p>
        </figure>
      </section>

      <section aria-labelledby="cold">
        <h2 id="cold" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">The challenge of cold-start distribution</h2>
        <div className="mt-4 space-y-4">
          <p>
            A working checkout does not create an audience. The interface can be clear, the positioning can be memorable, and the product can still be invisible to everyone who does not already know the person who built it.
          </p>
          <p>
            Early customers reached through an existing network are a legitimate start. They are not, by themselves, evidence that unfamiliar people will keep finding the product and paying. I do not know the split, so I will not invent a percentage. The open question is whether there is a repeatable way for a stranger to meet Useless Ads, understand it and finish checkout.
          </p>
          <p>
            I have written about the same distinction in a different market: attention is not adoption, and a crowd is not a community that does anything. That argument is in <Link className="font-medium text-green-700 underline decoration-green-400 underline-offset-2 dark:text-green-400" href="/articles/building-community-before-the-token">Building community before the token</Link> and, on the question of what happens after the first visit, in <Link className="font-medium text-green-700 underline decoration-green-400 underline-offset-2 dark:text-green-400" href="/articles/product-led-growth-for-web3-teams">Product-led growth for Web3 teams</Link>.
          </p>
        </div>
      </section>

      <section aria-labelledby="price">
        <h2 id="price" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Low prices do not eliminate acquisition friction</h2>
        <div className="mt-4 space-y-4">
          <p>
            $0.99 lowers the amount of money at risk. It does not remove the other reasons to say no. Someone still has to see the product, understand it, trust it, have something to advertise, decide the spot is worth the trouble, and get through checkout.
          </p>
          <Quote>A low price reduces the cost of saying yes. It does not create a reason to say yes.</Quote>
          <p>
            Cheap subscriptions also have a structural problem. Processing fees take a larger share of a dollar than of fifty. Retention, support and the work of managing the subscription do not shrink just because the price did. Prepaid purchases and small upgrades matter more when the base price cannot carry much. I am not declaring the product profitable or unprofitable. I have not done the full cost account, and I am not going to invent Stripe&apos;s fee for this page.
          </p>
        </div>
      </section>

      <section aria-labelledby="joke">
        <h2 id="joke" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">When the joke becomes the positioning problem</h2>
        <div className="mt-4 space-y-4">
          <p>
            The satire is the thing people remember. It is also a reason not to pay. A founder can enjoy the honesty and still ask why this spot is better than posting the same link somewhere their customers already are.
          </p>
          <p>
            The 541 clicks show that placements were used. They do not show that an advertiser made the money back. Novelty, trust, a genuine bit of visibility and the pleasure of backing a ridiculous idea can all sit in the same purchase, and I cannot yet say which one did the work. Being memorable is useful. Being memorable and commercially understandable is more useful.
          </p>
        </div>
      </section>

      <section aria-labelledby="ai-limit">
        <h2 id="ai-limit" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">What AI changed, and what it did not</h2>
        <div className="mt-4 space-y-4">
          <p>
            AI-assisted development made the build faster: the interface, the integrations, the debugging, the first draft of a page, the notes I would otherwise have written by hand. It did not find the customers. It did not decide the positioning, create trust, or make anyone stay.
          </p>
          <Quote>AI reduced the cost of building the product. It did not automatically reduce the difficulty of finding a market for it.</Quote>
          <p>
            Once more people can ship, a functioning product is a weaker signal. The questions that remain are commercial. Who needs it? Why should they care? How will they meet it? What brings them back? Can they be reached again at a cost the price can support? Those questions are the same ones I work on with other people&apos;s products. This time the product, the bill and the silence were mine.
          </p>
        </div>
      </section>

      <section aria-labelledby="validated">
        <h2 id="validated" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">What the experiment actually validated</h2>
        <figure className="mt-4">
          <figcaption className="sr-only">Experiment validation assessment</figcaption>
          <ul className="divide-y divide-zinc-200 overflow-hidden rounded-lg border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
            {validation.map(([area, status, detail]) => (
              <li key={area} className="grid gap-1 p-3 sm:grid-cols-[minmax(0,14rem)_minmax(0,11rem)_1fr] sm:items-baseline sm:gap-4">
                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{area}</p>
                <p className="text-sm text-orange-700 dark:text-orange-300">{status}</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{detail}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">Building a product, generating revenue and establishing sustainable demand are different milestones.</p>
        </figure>
        <p className="mt-4">
          A product can work technically and stay commercially small. A positioning experiment can teach something without becoming a company. Willingness to pay is not product-market fit. The useful part is being willing to keep those outcomes apart.
        </p>
      </section>

      <section aria-labelledby="differently">
        <h2 id="differently" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Would I build it differently today?</h2>
        <div className="mt-4 space-y-4">
          <p>
            I would put the offer in front of people who do not know me earlier, while the product was still movable. I would test which part of the pitch actually produces a payment: the price, the joke, the novelty, the wish to support a solo build, the rarity, or the podium. I do not know that yet, and I am not going to guess their motives.
          </p>
          <p>
            I would also separate recurring subscriptions from prepaid purchases in the way I read the numbers, and I would tie specific posts and listings to visits and checkouts before claiming a channel worked. Another feature will not introduce the product to someone who has never seen it.
          </p>
        </div>
      </section>

      <section aria-labelledby="lessons">
        <h2 id="lessons" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">The useful lessons from a useless product</h2>
        <div className="mt-4 space-y-4">
          <p>
            Useless Ads was a small experiment that still asked for the work I actually do. Positioning. Implementation. Pricing. Payments. Analytics. Acquisition. A public account of what happened, including the parts that did not scale.
          </p>
          <p>
            In about six weeks it produced real revenue, a few recurring subscriptions, thousands of recorded views and hundreds of clicks. The numbers are modest. They are also real. I could take a strange idea, turn it into a product that charges money, and put it in front of people.
          </p>
          <p>
            Building and distributing remained different skills. Cheaper software does not make demand easier. Not every project has to become a company, and not every useful experiment has to produce a chart someone would frame.
          </p>
          <p>
            Useless Ads sold advertising while promising nothing. For me, it delivered something more useful: another chance to test what I think I know about product, growth and technology against a market that does not have to be polite. The operating questions that follow from that, founder attention, monetisation evidence and whether a small product can be sustained, are in <Link className="font-medium text-green-700 underline decoration-green-400 underline-offset-2 dark:text-green-400" href="/articles/what-building-and-monetising-a-solo-product-taught-me">What Building and Monetising a Solo Product Taught Me</Link>.
          </p>
          <p>And that was worth considerably more than $0.99.</p>
        </div>
      </section>
    </article>
  );
}
