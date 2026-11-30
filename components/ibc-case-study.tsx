import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    id: "litvm",
    name: "LitVM",
    category: "Blockchain infrastructure",
    text: "Ecosystem development and a GTM plan tied to product and token readiness.",
    image: "/images/work/ibc/litvm.webp",
    alt: "LitVM GTM Plan 3.0 execution dashboard",
  },
  {
    id: "sixr",
    name: "SIXR Cricket",
    category: "Web3 gaming",
    text: "Product engagement and a phased plan for market expansion.",
    image: "/images/work/ibc/sixr.webp",
    alt: "SIXR Cricket live engagement GTM plan",
  },
  {
    id: "realloys",
    name: "REalloys",
    category: "Industrial technology",
    text: "Competitive intelligence, digital positioning and channel strategy.",
    image: "/images/work/ibc/realloys.webp",
    alt: "REalloys competitive platform analysis",
  },
  {
    id: "sendfeedback",
    name: "SendFeedback.ai",
    category: "B2B SaaS",
    text: "Product readiness and early-stage growth for an HR product.",
    image: "/images/work/ibc/sendfeedback.webp",
    alt: "SendFeedback.ai public product page",
  },
  {
    id: "framework",
    name: "IBC Growth System Framework",
    category: "Internal system",
    text: "AI-assisted workflows and execution pages for the growth team.",
    image: "/images/work/ibc/framework.webp",
    alt: "From Slides to Systems internal showcase",
  },
];

function Figure({
  number,
  title,
  caption,
  children,
}: {
  number: string;
  title: string;
  caption: string;
  children: ReactNode;
}) {
  return (
    <figure className="my-8 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/40 sm:p-5">
      <figcaption>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Figure {number}</p>
        <p className="mt-1 text-base font-semibold text-zinc-900 dark:text-zinc-50">{title}</p>
      </figcaption>
      <div className="mt-4">{children}</div>
      <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{caption}</p>
    </figure>
  );
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 font-medium text-green-700 underline decoration-green-400 underline-offset-2 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300"
    >
      {children}
      <span aria-hidden="true">↗</span>
    </a>
  );
}

export function IbcCaseStudy() {
  return (
    <div className="space-y-14 text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300">
      <section aria-labelledby="beyond-campaigns">
        <h2 id="beyond-campaigns" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          Beyond campaign management
        </h2>
        <div className="mt-4 space-y-4">
          <p>
            At IBC Group I worked as Web3 Marketing &amp; Growth Manager from August 2025 to July 2026. The role covered growth strategy, marketing execution, client management and product-related work across five projects: LitVM, SIXR Cricket, REalloys, SendFeedback.ai, and an internal system I developed called From Slides to Systems.
          </p>
          <p>
            Growth is not simply a marketing responsibility. It is an operating responsibility that connects product, market opportunities, people and execution. Each of these businesses had a different maturity, audience and constraint. A blockchain infrastructure protocol needed a different growth model from a consumer game. An early-stage SaaS product needed different priorities from an industrial company working out its digital presence.
          </p>
          <p>
            My job was to understand those differences, turn them into priorities, and coordinate the work required to move each project forward. Over the year a second problem became just as important: how strategy itself was written down, shared and turned into daily work. That is what From Slides to Systems was built to address.
          </p>
        </div>
      </section>

      <section aria-labelledby="scope">
        <h2 id="scope" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          Scope of responsibility
        </h2>
        <p className="mt-4">
          The work sat in four connected areas. None of them was a separate service line. A client conversation about positioning usually changed the product story, the team&apos;s priorities and the way the next deliverable was built.
        </p>
        <Figure
          number="01"
          title="The scope of growth leadership"
          caption="Growth management as a multidisciplinary business responsibility."
        >
          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              ["Product and growth", "Positioning, validation, growth planning, acquisition, community and product feedback."],
              ["Client and commercial strategy", "Founder communication, competitive intelligence, go-to-market strategy and market positioning."],
              ["People and execution", "Coordination across content, design, community, influencers and performance reporting."],
              ["AI and operating systems", "Research synthesis, structured prompting, execution pages and internal knowledge sharing."],
            ].map(([name, detail]) => (
              <li key={name} className="rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{name}</p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{detail}</p>
              </li>
            ))}
          </ul>
        </Figure>
      </section>

      <section aria-labelledby="portfolio">
        <h2 id="portfolio" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          Different businesses. Different growth challenges.
        </h2>
        <p className="mt-4">
          These five projects are the portfolio this case study covers. I am not describing a larger unnamed book of clients. The products, markets and commercial objectives differed. The responsibility did not: understand the business, name the growth challenge, set priorities and connect those priorities to something a team can run.
        </p>
        <div className="mt-6 w-full overflow-hidden py-2 motion-reduce:overflow-x-auto">
          <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused] motion-reduce:animate-none">
            {[0, 1].map((copy) =>
              projects.map((project) => (
                <a
                  key={`${copy}-${project.id}`}
                  href={`#${project.id}`}
                  aria-hidden={copy === 1 ? true : undefined}
                  tabIndex={copy === 1 ? -1 : undefined}
                  className="group block w-64 shrink-0 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-950 dark:border-zinc-800"
                >
                  <Image
                    src={project.image}
                    alt={copy === 0 ? project.alt : ""}
                    width={640}
                    height={400}
                    className="h-36 w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-green-400">{project.category}</p>
                    <p className="mt-1 text-sm font-semibold text-zinc-50">{project.name}</p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">{project.text}</p>
                  </div>
                </a>
              ))
            )}
          </div>
        </div>
      </section>

      <section id="litvm" aria-labelledby="litvm-heading" className="scroll-mt-6">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Blockchain infrastructure / Web3 / Ecosystem development</p>
        <h2 id="litvm-heading" className="mt-1 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          LitVM: connecting ecosystem growth with product and token readiness
        </h2>
        <div className="mt-4 space-y-4">
          <p>
            LitVM is a blockchain infrastructure project. The market-facing plan had to move with the product, not ahead of it. I worked on the go-to-market strategy, the narrative, community and builder participation, influencer coordination, and the way those workstreams were written so a client could see priorities, ownership, dependencies and risk in one place.
          </p>
          <p>
            The deliverable is LitVM GTM Plan 3.0, an execution dashboard updated in April 2026. It covers what had changed in the strategy, the priorities, the workstreams, KOL status, a timeline, execution ownership, risks and dependencies, and success metrics by phase. The page is explicit that timelines and targets are illustrative, and that they move with partners and market conditions. I am not treating those figures as measured results.
          </p>
          <p>
            The useful decision in the plan is the sequence. Testnet momentum, builder participation and a coherent narrative sit before a token generation event. Scaling spend before there is a product signal is listed as a risk, not as a tactic. The page also splits ownership so the client can see it: growth strategy, messaging, influencer coordination and tracking on one side; product updates, partnerships, founder visibility and approvals on the other. I did not run the product or the exchange conversations. I made the growth side legible against them. That is the same judgement I wrote about in <Link className="font-medium text-green-700 underline decoration-green-400 underline-offset-2 dark:text-green-400" href="/articles/building-community-before-the-token">Building community before the token</Link>.
          </p>
          <p>
            The broader objectives of the engagement were, in my judgement, substantially met. What I can point to without inventing a scoreboard is the operating model: growth activity written against product and network readiness, with owners and dependencies visible.
          </p>
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Growth activity needs to follow product and network readiness, rather than operate independently of it.</p>
        </div>
      </section>

      <section id="sixr" aria-labelledby="sixr-heading" className="scroll-mt-6">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Web3 gaming / Consumer technology / Product-led growth</p>
        <h2 id="sixr-heading" className="mt-1 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          SIXR Cricket: validating engagement before scaling acquisition
        </h2>
        <div className="mt-4 space-y-4">
          <p>
            SIXR Cricket is a Telegram-native Web3 cricket game. Attracting players is only part of the problem. The harder question is whether people find the game worth returning to before the team spends more on distribution.
          </p>
          <p>
            I worked on product positioning, the growth sequence, engagement validation, audience and community strategy, distribution planning, success criteria and the risks of skipping a phase. The published deliverable is the SIXR GTM Plan. It is organised as a live engagement phase: the product is in market, and each stage is meant to earn the evidence required for the next. The page itself records the Powerplay launch and treats live engagement validation as underway. I am not adding player counts, retention rates or token results that the plan does not establish as measured outcomes.
          </p>
          <p>
            The plan says the primary risk is not a lack of reach. It is scaling attention before product signals, retention and the referral mechanics are proven. The phases cover why the sequence exists, the live engagement work, liquidity and distribution, the split between Web2 and Web3 audiences, timelines, dependencies, positioning and what happens if a phase is skipped. The planning logic is the one I argue for in <Link className="font-medium text-green-700 underline decoration-green-400 underline-offset-2 dark:text-green-400" href="/articles/product-led-growth-for-web3-teams">Product-led growth for Web3 teams</Link>. A larger audience does not repair a weak reason to come back. The broader objectives of this engagement were, as I understand them, substantially met. The evidence I am willing to publish is the plan and the sequence it enforces.
          </p>
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Scaling acquisition should follow evidence of product engagement, not substitute for it.</p>
        </div>
      </section>

      <section id="realloys" aria-labelledby="realloys-heading" className="scroll-mt-6">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Industrial technology / B2B strategy / Market intelligence</p>
        <h2 id="realloys-heading" className="mt-1 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          REalloys: turning competitive intelligence into distribution strategy
        </h2>
        <div className="mt-4 space-y-4">
          <p>
            Not every growth problem starts with user acquisition. REalloys is an industrial rare-earth business. The first useful piece of work was to see how its public digital presence compared with relevant peers, and which channels deserved attention.
          </p>
          <p>
            I built a client-facing Competitive Platform Analysis. It checks public websites and social channels across a peer set, and it ends in a decision rather than a pile of observations. The recommendation for the first phase is LinkedIn as the primary channel, X as a secondary channel for policy and narrative, monitoring for industry forums, and no activation of Instagram or Facebook yet. Follower counts in that document are a research snapshot of the market. They are not a growth result I am claiming.
          </p>
          <p>
            The analysis was the deliverable. I am not reporting later traffic, revenue or social growth from it. What it changed was the basis for the channel plan: start where the buyers and the peer set already are.
          </p>
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Effective distribution begins with understanding the market, the audience and the role of each channel.</p>
        </div>
      </section>

      <section id="sendfeedback" aria-labelledby="sendfeedback-heading" className="scroll-mt-6">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">B2B SaaS / HR technology / Product growth</p>
        <h2 id="sendfeedback-heading" className="mt-1 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          SendFeedback.ai: connecting product readiness with early-stage SaaS growth
        </h2>
        <div className="mt-4 space-y-4">
          <p>
            <ExternalLink href="https://sendfeedback.ai/">SendFeedback.ai</ExternalLink> is an anonymous employee feedback product for HR teams. People reply in a conversation rather than a form, and the product is meant to surface themes, sentiment and retention risk. It was an internal IBC product, and it asked for a different kind of growth work from the protocol and the game.
          </p>
          <p>
            Early demand only converts if the product is understandable and the experience holds up. I reviewed the product and the site, wrote down QA and launch-readiness issues, worked on positioning and the landing page, and put together a stage 1 growth plan covering outreach, a simple CRM track and the first acquisition experiments. The internal workspace held the handover checklist, the launch checklist and the product notes. I am not publishing prospect lists or claiming that every proposed experiment was run, or that a particular revenue number followed.
          </p>
          <p>
            The broader planning expectations for the project were, in my view, largely met. The point of the work was to stop treating product quality, messaging and acquisition as three unrelated tasks.
          </p>
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Product readiness is a growth responsibility when the product itself determines whether acquired demand converts.</p>
        </div>
      </section>

      <section id="framework" aria-labelledby="framework-heading" className="scroll-mt-6">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Internal innovation / AI workflows / Growth operations</p>
        <h2 id="framework-heading" className="mt-1 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          From Slides to Systems
        </h2>
        <p className="mt-1 text-base text-zinc-600 dark:text-zinc-300">Turning GTM Strategy Into Productized Execution Pages</p>
        <Image src="/images/work/ibc/framework.webp" alt="From Slides to Systems, the internal showcase for turning GTM strategy into execution pages." width={1400} height={880} className="mt-4 h-auto w-full rounded-lg border border-zinc-200 bg-white object-cover object-top dark:border-zinc-800" />
        <div className="mt-4 space-y-4">
          <p>
            This is the piece of work I most want a reader to see. I developed it and presented it inside IBC Group. The public showcase is <ExternalLink href="https://ibc-growth-system-framework.vercel.app/">From Slides to Systems</ExternalLink>, updated in May 2026. It is an internal method, not an IBC corporate product, and not a claim that I own the client companies whose plans it was used on.
          </p>
          <p>
            The line on the original page is the problem: &quot;Strategy lives in slides. Execution lives nowhere.&quot; A deck can explain a direction. The people who have to deliver it then rebuild that direction across notes, task lists and chat. Responsibilities blur, changes are hard to see, and the client report becomes a separate job.
          </p>
          <p>
            I am not saying every team at IBC worked this way. I am saying I kept meeting the same gap, and I built a workflow to close it. The showcase describes the result as one source of truth, a page per initiative with an owner and success criteria, and a format that can be updated as the strategy changes. A client can reopen the page instead of searching a deck.
          </p>
        </div>

        <h3 className="mt-8 text-lg font-semibold text-zinc-900 dark:text-zinc-50">The workflow</h3>
        <p className="mt-3">
          The showcase uses four stages. I have kept those labels. Gemini, ChatGPT and Claude are the models named on the original page. The model helps with synthesis. It does not decide the strategy.
        </p>
        <Figure number="02" title="From Slides to Systems workflow" caption="From client requirements to productized execution pages.">
          <ol className="grid gap-3 lg:grid-cols-4">
            {[
              ["01 Gather", "Client requirements, notes, product information, research, competitors, constraints and commercial objectives."],
              ["02 Synthesise", "Use an LLM to consolidate that material into one brief: the problem, the priorities and the constraints."],
              ["03 Prompt", "Turn the brief into an implementation specification: structure, workstreams, timelines, dependencies and the client experience."],
              ["04 Build", "Build the deliverable in Cursor as a page the team can update, not another static deck."],
            ].map(([name, detail]) => (
              <li key={name} className="rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
                <p className="text-sm font-semibold text-green-700 dark:text-green-400">{name}</p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{detail}</p>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-xs text-zinc-500">The last stage feeds the next round of information. The page is meant to be revised as the work changes.</p>
        </Figure>
        <p>
          AI supported the research and the first structuring pass. The prompt was the bridge between the strategic brief and the page. Cursor was how the deliverable became something a client could use. Without a clear problem and checked inputs, the page would only have restated the confusion in a cleaner layout.
        </p>

        <h3 className="mt-8 text-lg font-semibold text-zinc-900 dark:text-zinc-50">Two ways of holding the same strategy</h3>
        <Figure number="03" title="Traditional delivery versus living execution systems" caption="Connecting strategic intent with operational execution. Conceptual comparison, not a measured productivity study.">
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
              <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Before: strategy in separate documents</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">Decks, briefs, notes, task lists, reports and chat. The plan exists, but the team has to reconstruct it.</p>
            </div>
            <div className="rounded-md border border-green-400/40 bg-white p-3 dark:bg-zinc-950">
              <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">After: a productized execution page</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">Shared context, workstreams, ownership, dependencies, timelines, success criteria and a page the client can revisit.</p>
            </div>
          </div>
        </Figure>

        <h3 className="mt-8 text-lg font-semibold text-zinc-900 dark:text-zinc-50">Where the workflow was used</h3>
        <p className="mt-3">
          The original showcase documents three applications of the same method, not three copies of the same strategy. LitVM became a GTM execution dashboard. SIXR became a phased engagement plan. REalloys became a competitive analysis with a channel decision. SendFeedback used the same habit of writing the work down as a plan a team could run, even though it is not one of the three examples on that page.
        </p>
        <p className="mt-3">
          <ExternalLink href="https://ibc-growth-system-framework.vercel.app/">Explore the original framework</ExternalLink>
        </p>

        <h3 className="mt-8 text-lg font-semibold text-zinc-900 dark:text-zinc-50">Turning individual workflows into shared capabilities</h3>
        <p className="mt-3">
          Building the pages was only half of it. I presented the method internally under its full title: From Slides to Systems - Turning GTM Strategy Into Productized Execution Pages. The session was for other growth people at IBC. It showed how to gather a client brief, use an LLM to structure it, write an implementation prompt, and build the page in Cursor. I am not reporting attendance, a date, or an adoption rate. I did not run a second named programme beyond the product and AI workflow sessions that sat alongside this one.
        </p>
      </section>

      <section aria-labelledby="people">
        <h2 id="people" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          Connecting people, strategy and execution
        </h2>
        <div className="mt-4 space-y-4">
          <p>
            Managing several engagements meant working with founders, product people, content, design, community and commercial colleagues who did not all report to me. The job was to make the priority legible: why this initiative, how it connects to the strategy, and what outcome it is supposed to change.
          </p>
          <p>
            The framework was part of that management work. A page with owners and dependencies is easier to argue about than a deck that was agreed once and then left behind. When the product timeline moved, the growth plan had a place to move with it.
          </p>
        </div>
      </section>

      <section aria-labelledby="philosophy">
        <h2 id="philosophy" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          One operating philosophy across different businesses
        </h2>
        <p className="mt-4">
          The businesses were different. The sequence I used was not. Understand the product, research the market, name the growth challenge, set priorities, define what execution requires, coordinate the people, measure what you can, and revise. Sometimes the useful output was a growth plan. Sometimes it was a product fix, a competitive note, or a page that made the plan operable.
        </p>
        <Figure number="04" title="The growth operating model" caption="A shared operating philosophy across different business models.">
          <div className="mx-auto max-w-lg text-center">
            <p className="rounded-md border border-green-400/50 bg-white px-3 py-2 text-sm font-semibold text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">Growth leadership</p>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-left sm:grid-cols-3">
              {["Research", "Strategy", "Specification", "Execution", "Measurement", "Learning"].map((step) => (
                <li key={step} className="rounded-md border border-zinc-200 bg-white px-2 py-2 text-center text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                  {step}
                </li>
              ))}
            </ul>
          </div>
        </Figure>
        <p>The responsibility of growth leadership is recognising which of those contributions the business needs at that moment.</p>
      </section>

      <section aria-labelledby="outputs">
        <h2 id="outputs" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">What the work produced</h2>
        <div className="mt-4 overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <caption className="border-b border-zinc-200 px-4 py-3 text-left text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
              Featured deliverables. Targets inside the plans are not restated here as results.
            </caption>
            <thead>
              <tr className="bg-zinc-50 dark:bg-zinc-900/60">
                <th scope="col" className="px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-50">Project</th>
                <th scope="col" className="px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-50">Strategic focus</th>
                <th scope="col" className="px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-50">Featured deliverable</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["LitVM", "Ecosystem growth and GTM", "GTM Plan 3.0"],
                ["SIXR Cricket", "Product engagement and growth sequencing", "Live Engagement GTM Plan"],
                ["REalloys", "Competitive intelligence and distribution", "Competitive Platform Analysis"],
                ["SendFeedback.ai", "SaaS product readiness and acquisition", "Product and growth planning"],
                ["IBC Group", "AI-assisted operations and team enablement", "From Slides to Systems"],
              ].map(([project, focus, deliverable]) => (
                <tr key={project} className="border-t border-zinc-200 dark:border-zinc-800">
                  <th scope="row" className="px-4 py-3 font-medium text-zinc-800 dark:text-zinc-200">{project}</th>
                  <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{focus}</td>
                  <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{deliverable}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4">
          Across the five engagements, the broader objectives and planning expectations were largely met. The durable output is the set of plans, the competitive analysis, the product and launch notes, the execution pages, and the internal method for producing the next one. I am not publishing an aggregate growth percentage. Where a plan contains a target, I have left it as a target.
        </p>
      </section>

      <section aria-labelledby="reflection">
        <h2 id="reflection" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          Growth is an operating responsibility
        </h2>
        <div className="mt-4 space-y-4">
          <p>
            The year at IBC Group confirmed something I already suspected from earlier companies: growth cannot be treated as a campaign that sits beside the business. It depends on what the product actually does, what the market will respond to, which commercial priority is real, and whether the team can see the work clearly enough to do it.
          </p>
          <p>
            From Slides to Systems was the practical version of that idea. It asked how strategic work gets structured, shown to a client and revised, not only what the next campaign should say.
          </p>
          <p>
            The most useful contribution is not always another campaign. Sometimes it is a better system through which the business can grow.
          </p>
          <p>
            The same connection between marketing leadership and a product shows up earlier at <Link className="font-medium text-green-700 underline decoration-green-400 underline-offset-2 dark:text-green-400" href="/work/how-we-raised-715k-ido">Polkamarkets</Link>, where I was CMO and co-founder. <Link className="font-medium text-green-700 underline decoration-green-400 underline-offset-2 dark:text-green-400" href="/work/i-built-an-advertising-platform-that-promises-nothing">Useless Ads</Link> is the small, solo version: product, distribution and operations, without a team.
          </p>
        </div>
      </section>
    </div>
  );
}
