import Image from "next/image";
import Link from "next/link";
import { Search, Table2, Waypoints } from "lucide-react";
import { ExecutiveDecisionFinder } from "@/components/executive-decision-finder";
import { MethodologyContact } from "@/components/methodology-contact";
import { ExecutiveDecisionReviewCopy } from "@/components/executive-decision-review";
import { MethodologyLibrary } from "@/components/methodology-library";
import { OperatingModelFigure } from "@/components/operating-model-figure";
import {
  FIVE_QUESTION_TEMPLATE,
  METHODOLOGY_DEFINITION,
  METHODOLOGY_ENTRIES,
  METHODOLOGY_SUBTITLE,
  METHODOLOGY_TITLE,
  OPERATING_DOMAINS,
  getMethodologyDomain,
} from "@/lib/methodology";

const INDEX = [
  ["executive-philosophy", "Executive philosophy"],
  ["operating-model", "Operating Model"],
  ["framework-library", "Framework Library"],
  ["decision-finder", "Decision Finder"],
  ["professional-evidence", "Professional evidence"],
  ["practical-application", "Practical application"],
  ["executive-decision-review", "Decision Review"],
  ["methodological-boundaries", "Methodological boundaries"],
];

const EVIDENCE = [
  {
    name: "Würth Portugal",
    logo: "/wuerth.jpg",
    experience: "Traditional B2B commerce and digital transformation.",
    lesson: "My experience at Würth Portugal exposed me to the relationship between digital capabilities, established commercial practices, product knowledge, sales teams and customer adoption.",
    domains: ["D01", "D04"] as const,
    href: "/about",
    link: "Professional profile",
  },
  {
    name: "Polkamarkets",
    logo: "/polkamarkets.jpg",
    experience: "Founder-level responsibilities at Polkamarkets.",
    lesson: "That experience contributed to my understanding of how entrepreneurial decisions can create responsibilities extending beyond the immediate work being performed.",
    domains: ["D02", "D05"] as const,
    href: "/work/how-we-raised-715k-ido",
    link: "Polkamarkets case study",
  },
  {
    name: "BEPRO Network",
    logo: "/bepronetwork.jpg",
    experience: "Technical commercial development and partnerships.",
    lesson: "It contributed to the way I examine partnerships and ecosystem distribution as potential sources of product and customer value.",
    domains: ["D02"] as const,
    href: "/work/scaling-sales-partnerships-blockchain",
    link: "BEPRO Network case study",
  },
  {
    name: "Coompass",
    logo: "/coompass.jpg",
    experience: "My professional experience with Coompass, including marketplace development.",
    lesson: "Marketplace development requires consideration of why participants become involved, what they contribute and the value they receive.",
    domains: ["D01", "D02"] as const,
    href: "/work/how-we-achieved-166-mom-ngo-growth",
    link: "Coompass case study",
  },
  {
    name: "IBC Group",
    logo: "/ibcgroup.png",
    experience: "Technology growth, commercial research and go-to-market strategy.",
    lesson: "That experience reinforced the need to connect strategic recommendations with practical execution resources, product readiness and operating dependencies.",
    domains: ["D01", "D02", "D04", "D05"] as const,
    href: "/work/driving-growth-web3-blockchain",
    link: "IBC Group case study",
  },
  {
    name: "Amplear",
    logo: "/amplear.jpg",
    experience: "My professional experience at Amplear, in executive marketing and operating responsibility.",
    lesson: "These responsibilities demonstrate the importance of considering whether the organisation can support the commitments created by its commercial and product decisions.",
    domains: ["D03", "D04", "D05"] as const,
    href: null,
    link: null,
  },
  {
    name: "Useless Ads",
    logo: "/uselessads.png",
    experience: "Independent product experimentation and monetisation experience.",
    lesson: "The experience provides a direct perspective on the distinction between building a product, obtaining evidence of payment and establishing a sustainable operating arrangement.",
    domains: ["D02", "D03"] as const,
    href: "/work/i-built-an-advertising-platform-that-promises-nothing",
    link: "Useless Ads case study",
  },
];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-14 scroll-mt-24">
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">{title}</h2>
      <div className="mt-4 space-y-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{children}</div>
    </section>
  );
}

export function MethodologyContent({ query = "", domain = "all" }: { query?: string; domain?: string }) {
  return (
    <div>
      <header className="scroll-mt-24">
        <p className="text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400 md:text-left">Executive methodology</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">{METHODOLOGY_TITLE}</h1>
        <p className="mt-3 text-lg text-zinc-700 dark:text-zinc-300">{METHODOLOGY_SUBTITLE}</p>
        <p className="mt-2 text-sm text-zinc-500">By Francisco Lourenço</p>
        <p className="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{METHODOLOGY_DEFINITION}</p>
        <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-md border border-zinc-200 p-3 dark:border-zinc-800">
            <dt className="text-xs text-zinc-500">Operating domains</dt>
            <dd className="mt-1 text-lg font-semibold">{OPERATING_DOMAINS.length}</dd>
          </div>
          <div className="rounded-md border border-zinc-200 p-3 dark:border-zinc-800">
            <dt className="text-xs text-zinc-500">Supporting editorials</dt>
            <dd className="mt-1 text-lg font-semibold">{METHODOLOGY_ENTRIES.length}</dd>
          </div>
          <div className="rounded-md border border-zinc-200 p-3 dark:border-zinc-800">
            <dt className="text-xs text-zinc-500">Connected approach</dt>
            <dd className="mt-1 text-lg font-semibold">1</dd>
          </div>
        </dl>
        <div className="mt-6 grid grid-cols-3 gap-2">
          <a href="#decision-finder" className="flex h-full min-h-11 flex-col items-center justify-center gap-1 rounded-md bg-green-400 px-2 py-2 text-center text-xs font-semibold leading-tight text-zinc-900"><Search className="h-4 w-4" aria-hidden="true" />Find a relevant methodology</a>
          <a href="#operating-model" className="flex h-full min-h-11 flex-col items-center justify-center gap-1 rounded-md border border-zinc-300 px-2 py-2 text-center text-xs font-semibold leading-tight dark:border-zinc-700"><Waypoints className="h-4 w-4" aria-hidden="true" />View the Operating Model</a>
          <a href="#framework-library" className="flex h-full min-h-11 flex-col items-center justify-center gap-1 rounded-md border border-zinc-300 px-2 py-2 text-center text-xs font-semibold leading-tight text-zinc-950 dark:border-zinc-700 dark:text-zinc-50"><Table2 className="h-4 w-4" aria-hidden="true" />Browse frameworks</a>
        </div>
      </header>

      <nav aria-label="Methodology sections" className="mt-8 flex flex-col gap-2 text-sm">
        {INDEX.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            className="flex min-h-11 w-full items-center justify-between rounded-lg border border-zinc-200 bg-white px-3 font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-100"
          >
            <span>{label}</span>
            <span aria-hidden="true">→</span>
          </a>
        ))}
      </nav>

      <Section id="introduction" title="A connected approach to operating a technology business">
        <p>Throughout my career, I have worked across traditional B2B commerce, digital transformation, blockchain products, technology marketplaces, commercial development, marketing leadership and business operations.</p>
        <p>The industries, products and professional responsibilities have changed considerably.</p>
        <p>What has remained consistent is the relationship between understanding a business, deciding where it can create value and developing the capability to deliver that value.</p>
        <p>Marketing cannot be understood independently of the product. Growth cannot be separated from commercial economics. Strategic decisions cannot be separated from the commitments they create. And executive responsibility cannot be reduced to the development of a strategy.</p>
        <p>These relationships have become increasingly important as my professional responsibilities have expanded.</p>
        <p>Working in marketing taught me to understand markets, customers and commercial opportunities. Working closer to product development taught me that the value communicated by a business must be supported by capabilities that actually exist. Entrepreneurship taught me that creating a product introduces responsibilities extending far beyond its initial development. Working across business operations reinforced the importance of connecting commercial ambition with organisational capacity, decision authority and continuing accountability.</p>
        <p>The Executive Operating Methodology brings these perspectives together. It is a collection of experience-informed principles, proposed frameworks and practical resources organised around five connected responsibilities:</p>
        <ol className="list-decimal space-y-1 pl-5">
          <li>Understand the business.</li>
          <li>Determine the opportunity.</li>
          <li>Evaluate the commitment.</li>
          <li>Develop operating capability.</li>
          <li>Establish execution and accountability.</li>
        </ol>
        <p>These responsibilities do not form a compulsory sequence. A business may need to reconsider its market understanding while developing its operating capability. It may need to revise a commercial opportunity after examining its economic implications. It may need to change its execution arrangements when the evidence no longer supports an existing commitment.</p>
        <p>The purpose of the methodology is to make those relationships easier to examine. It is not a universal formula for building a successful business. It is a structured approach to asking better questions, understanding the consequences of decisions and connecting strategic intent with practical execution.</p>
      </Section>

      <Section id="executive-philosophy" title="My executive philosophy">
        <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Understand the business before prescribing the intervention</h3>
        <p>One of the most important professional lessons I have learned is that an observable business problem does not necessarily reveal its underlying cause. A company experiencing weak growth may assume it needs more marketing. The actual constraint could concern product relevance, customer understanding, commercial conversion, implementation requirements or insufficient operating capacity.</p>
        <p>A business struggling to execute may assume it needs more people. The underlying problem could concern unclear priorities, unresolved decisions or responsibilities that have never been properly established. A founder may conclude that the organisation needs greater operational discipline when the more immediate requirement is deciding which commitments deserve to exist.</p>
        <p>An executive&apos;s contribution begins with understanding the distinction between the condition being observed and the intervention being proposed. The appropriate response should follow from the business problem, not from the professional discipline of the person examining it.</p>
        <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Connect commercial ambition with delivery capability</h3>
        <p>A business can communicate a compelling proposition without being capable of delivering it consistently. It can acquire customers faster than it can serve them. It can introduce product capabilities that create operating requirements it has not considered. It can develop partnerships without establishing the resources required to make those relationships useful.</p>
        <p>This is why I do not consider marketing, product development and operations to be independent sources of business value. They contribute to different parts of the same commercial relationship. A promise made to a customer creates a requirement for the organisation. A product decision creates a continuing commitment. A growth initiative changes the demands placed on people, systems and available resources.</p>
        <p>The executive responsibility is understanding those consequences before treating an opportunity as an established business commitment.</p>
        <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Treat evidence according to what it actually establishes</h3>
        <p>Not all forms of commercial evidence establish the same thing. Attention is not adoption. Adoption is not necessarily retention. Initial payment does not independently establish sustainable demand. Attributable revenue does not automatically establish causal impact. Time recovered through automation does not necessarily represent cash savings. A strategic recommendation is not evidence that the recommendation was implemented successfully.</p>
        <p>Throughout the methodology, I attempt to distinguish what is known, what is assumed, what remains unresolved and what requires further investigation. This does not mean every business decision requires complete information. Early-stage businesses frequently need to make decisions under uncertainty. The important distinction is recognising uncertainty rather than disguising it through apparent precision. A limited experiment may be entirely appropriate when evidence is incomplete. A substantial continuing commitment may require a different level of confidence.</p>
        <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Develop capability rather than concentrating responsibility indefinitely</h3>
        <p>There are circumstances in which a founder or executive needs to remain closely involved in operational decisions. There are also circumstances in which that involvement becomes an unnecessary limitation on the organisation. The objective is not delegation for its own sake. It is establishing the arrangements through which the business can deliver its commitments appropriately.</p>
        <p>That may require people with additional expertise, clearer decision authority, better access to information, more effective systems or simply more explicit operating boundaries. A business should not depend on repeated personal intervention where it could reasonably develop a continuing organisational capability. At the same time, distributing responsibility without providing the conditions required to exercise it can create additional problems. Ownership needs to be supported by authority, resources, information and appropriate review.</p>
        <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Remain accountable for the consequences of decisions</h3>
        <p>A strategy describes an intended direction. A decision begins to determine what the business will actually do. An operating commitment creates consequences for customers, teams, commercial partners and the wider organisation. The distinction matters.</p>
        <p>An executive is not only responsible for identifying attractive opportunities. Executive responsibility also includes understanding what those opportunities require, which existing commitments they affect and how the organisation will respond when circumstances change. This is one of the most important differences between contributing strategic ideas and assuming responsibility for business execution.</p>
      </Section>

      <Section id="operating-model" title="The five-domain Executive Operating Model">
        <p>The Executive Operating Model organises the methodology around five connected areas of responsibility. Each domain addresses a different business question. Together, they provide a way to examine the relationship between understanding, opportunity, commitment, capability and accountability.</p>
        <p>The domains can be applied independently or in combination. They are analytical perspectives, not stages of organisational maturity.</p>
        <OperatingModelFigure />
        <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Cross-domain principles</h3>
        <ul className="list-disc space-y-2 pl-5">
          <li><span className="font-semibold">Evidence.</span> Distinguish observed conditions, assumptions, interpretations and unresolved questions.</li>
          <li><span className="font-semibold">Value.</span> Connect business decisions with an identifiable customer or organisational benefit.</li>
          <li><span className="font-semibold">Commitment.</span> Understand the resources, dependencies and continuing obligations created by decisions.</li>
          <li><span className="font-semibold">Capability.</span> Establish the people, knowledge, systems and authority required to deliver.</li>
          <li><span className="font-semibold">Accountability.</span> Connect ownership with observable outcomes, review conditions and appropriate responsibility.</li>
        </ul>
      </Section>

      <Domain
        id="understand-the-business"
        title="Understand the business"
        question="What problem are we actually solving?"
        output="Business condition and evidence brief"
      >
        <p>Before deciding what a business should do, it is useful to establish what is currently happening and why. That requires an understanding of the market, customer behaviour, product proposition, commercial arrangements, financial conditions and operating constraints. It also requires recognising which information is missing.</p>
        <p>A technology business can have several problems simultaneously. The executive challenge is identifying the conditions that materially influence the decision being considered. The intention is not to produce an exhaustive description of the company. It is to establish a sufficiently useful understanding of the business to support the next decision.</p>
        <Considerations items={["Customer requirements and market relevance.", "Product usefulness and commercial positioning.", "Customer access and conversion.", "Commercial economics.", "Existing operating capability.", "Leadership requirements.", "Evidence quality and unresolved assumptions.", "The principal constraint affecting the desired outcome."]} />
        <p>Selected methodologies: Eight-Dimension Business Audit, Marketing Investment Diagnostic and Growth Constraint Hierarchy.</p>
        <p>Supporting editorials: What a Startup Actually Needs From a CMO, What I Look for When Auditing an Early-Stage Technology Business, and Your Startup Probably Doesn&apos;t Need More Marketing.</p>
        <p>Consider a hypothetical B2B software business that has experienced declining customer acquisition. The immediate proposal may be increasing advertising expenditure. Before approving that proposal, the business should establish whether the decline concerns the number of relevant prospects reached, the proportion of prospects becoming customers, implementation difficulties, customer retention or another commercial condition. Each explanation implies a different potential intervention.</p>
        <p>The principal output of this domain is a clearer description of the business problem, the evidence supporting that interpretation and the questions that remain unresolved.</p>
      </Domain>

      <Domain
        id="determine-the-opportunity"
        title="Determine the opportunity"
        question="Where and how can the business create meaningful value?"
        output="Defined commercial or product opportunity"
      >
        <p>Understanding a business problem does not automatically determine the appropriate commercial opportunity. There may be several ways to respond. A business could improve its product proposition, develop a different distribution relationship, change its target customer group, introduce a complementary capability or reconsider the way customers encounter and adopt the product.</p>
        <p>The opportunity needs to be understood in relation to the customer, the business model and the organisation&apos;s ability to establish a meaningful commercial relationship. I consider go-to-market strategy particularly important here. It is not simply a plan for promoting a product. It connects market understanding, strategic choices, product readiness, commercial relationships and the ways through which the business intends to reach and serve customers.</p>
        <Considerations items={["The customer problem being addressed.", "The relevance of the proposed value.", "Product and commercial readiness.", "Access to appropriate customers.", "Distribution mechanisms.", "Product understanding and adoption.", "Community and ecosystem participation.", "Complementary product capabilities.", "Strategic partnerships."]} />
        <p>Selected methodologies: GTM Operating System Framework, Distribution Readiness Framework, Web3-to-Traditional Marketing Transfer Framework and Partnership Value Integration Framework.</p>
        <p>Consider a hypothetical developer platform with a technically useful product but limited adoption. The business could increase direct marketing expenditure. It could also improve implementation documentation, work with complementary technology providers, support developer contributions or establish a more specific commercial proposition for a particular customer group. The appropriate opportunity depends on the underlying adoption constraint.</p>
        <p>The principal output of this domain is a defined opportunity, an explanation of the value it may create and an initial understanding of the mechanisms through which that value could become commercially relevant.</p>
      </Domain>

      <Domain
        id="evaluate-the-commitment"
        title="Evaluate the commitment"
        question="What will this decision require from the business?"
        output="Investment, capacity and obligation review"
      >
        <p>An attractive opportunity is not yet a complete business decision. Its implications need to be understood. Developing a product feature may require initial development expenditure and continuing maintenance. Acquiring additional customers may increase implementation and support requirements. A partnership may introduce integration costs, external dependencies and commercial obligations. An independent software product may generate positive cash contribution while requiring more founder time than the operator can reasonably continue providing.</p>
        <p>These considerations do not necessarily make the opportunity inappropriate. They make the commitment visible. The purpose of this domain is to examine what a proposed decision requires from the organisation, both initially and over time.</p>
        <Considerations items={["Initial investment.", "Continuing operating expenditure.", "Available human and technical capacity.", "Customer delivery requirements.", "Expected commercial contribution.", "Opportunity cost.", "Technical and commercial dependencies.", "Continuing service obligations.", "Reversibility and the consequences of changing direction."]} />
        <p>Selected methodologies: Commercial-Operational Alignment Framework, Growth Absorption Model, Feature Commitment Framework and Solo Product Sustainability Model.</p>
        <p>Consider a hypothetical technology company evaluating an additional product capability requested by several potential customers. The development estimate may appear commercially attractive. However, the feature may also require new documentation, technical support, additional infrastructure, compatibility work and continuing maintenance. Those requirements could affect the organisation&apos;s ability to deliver other commitments.</p>
        <p>The relevant decision is therefore not simply whether the feature can be built. It is whether the complete commitment is appropriate in relation to the customer value and commercial opportunity being investigated. The principal output of this domain is an explicit understanding of the investment, resource requirements, dependencies, uncertainties and continuing obligations associated with the proposed decision.</p>
      </Domain>

      <Domain
        id="develop-operating-capability"
        title="Develop operating capability"
        question="What must the organisation become capable of doing?"
        output="Capability and ownership arrangement"
      >
        <p>Once a business understands the opportunity and the commitment it is considering, it needs to establish the conditions required to deliver. This may involve developing a new organisational capability. It may require improving an existing process, providing additional technical expertise, changing decision arrangements, increasing available capacity or developing knowledge that currently exists only with particular individuals.</p>
        <p>Hiring can be an appropriate response. It is not the only response. A business should first understand the capability it requires before deciding how that capability should be established. The same principle applies to AI-assisted working practices. Automation can reduce certain forms of execution effort. It may also introduce review, coordination, maintenance and supervision requirements. The relevant question is not simply how much work technology can perform. It is how the organisation can use that technology while preserving appropriate human judgement and business accountability.</p>
        <Considerations items={["Required organisational capabilities.", "Existing skills and available resources.", "Decision authority.", "Access to relevant information.", "Operating responsibilities.", "Knowledge transfer.", "Human and technology coordination.", "Appropriate internal and external expertise.", "Continuing ability to deliver without unnecessary personal dependency."]} />
        <p>Selected methodologies: Builder, Coordinator and Multiplier, Executive Responsibility Expansion Framework, AI-Assisted Growth Operating Model and Growth Function Development Framework.</p>
        <p>Consider a hypothetical startup that wants to establish a dedicated growth function. The founder may initially propose hiring several marketing specialists. However, the principal requirement may be developing customer research, positioning, commercial measurement and product adoption capabilities. Those capabilities might initially be established through a combination of existing employees, external expertise, improved working arrangements and selective automation.</p>
        <p>The appropriate structure depends on the work the business needs to perform. The principal output of this domain is a clear description of the capabilities required, how they will be established, who will exercise the relevant responsibilities and which operating conditions need to exist.</p>
      </Domain>

      <Domain
        id="execution-and-accountability"
        title="Establish execution and accountability"
        question="How will the business deliver, review and maintain its commitments?"
        output="Execution and review plan"
      >
        <p>A business can possess an appropriate strategy, a commercially relevant opportunity and the resources required to pursue it, yet still struggle to establish effective execution. The problem may concern the relationship between decisions, ownership, information and continuing review.</p>
        <p>A commitment needs a sufficiently clear outcome. Someone must understand the responsibility involved. The necessary resources and authority need to exist. Relevant evidence needs to become visible. And the organisation needs to know when a decision should continue, change or conclude.</p>
        <p>Execution is not simply activity. It is the process through which an organisation attempts to deliver an intended outcome and learns from what actually happens. Accountability does not mean assuming that every outcome can be controlled. It means establishing responsibility for the decisions, activities and review arrangements that the organisation can reasonably influence.</p>
        <Considerations items={["Defined business outcomes.", "Accountable ownership.", "Decision authority.", "Available resources.", "Operating dependencies.", "Relevant measurements.", "Review conditions.", "Responsibility transfer.", "Continuing customer and organisational commitments.", "Adaptation when the evidence changes."]} />
        <p>Selected methodologies: Execution Readiness Framework, Founder-to-Operator Transition Framework, Responsibility Transfer Framework and Operating Accountability Model.</p>
        <p>Consider a hypothetical founder who has personally managed an important customer implementation process since the company was established. As the company develops, the founder may want another person to assume responsibility for that process. Transferring the activity alone may not be sufficient. The receiving person may need appropriate customer information, access to internal systems, authority to resolve routine decisions, defined escalation arrangements and a shared understanding of existing commitments.</p>
        <p>The appropriate outcome is not simply fewer tasks for the founder. It is an organisation capable of delivering the responsibility under an appropriate operating arrangement. The principal output of this domain is a defined commitment supported by ownership, authority, resources, observable evidence and continuing review.</p>
      </Domain>

      <Section id="integrated-business-scenario" title="How the five domains work together">
        <p>The value of the Executive Operating Model lies in the relationships between its domains. A change in one area can create consequences elsewhere. A new commercial opportunity may reveal a previously unidentified customer requirement. A product investment may create operating commitments the business had not anticipated. A capability limitation may require the organisation to reconsider its commercial ambition. Execution evidence may challenge assumptions established during the original business diagnosis.</p>
        <p>The domains therefore remain connected throughout the life of a decision.</p>
        <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">An illustrative business scenario</h3>
        <p>Imagine an early-stage B2B software company that wants to increase customer acquisition. The initial commercial proposal is to increase marketing investment. This example is hypothetical and does not describe the historical performance of any company. It does not imply that additional advertising should be rejected, and it does not claim that any particular expenditure increase would produce a commercial outcome. The sequence describes this example only.</p>
        <figure className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
          <figcaption className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">Hypothetical proposal: increase advertising expenditure by 50 percent.</figcaption>
          <ol className="mt-3 space-y-3">
            <li><span className="font-semibold">Understand the business. </span>Is customer access actually the constraint? Implementation difficulties emerge as a possible explanation requiring further investigation. Relevant methodology: Marketing Investment Diagnostic.</li>
            <li><span className="font-semibold">Determine the opportunity. </span>What could improve the customer experience? Potential responses include implementation resources, specialist partners or a clearer product proposition. Relevant methodology: Partnership Value Integration Framework.</li>
            <li><span className="font-semibold">Evaluate the commitment. </span>What would the proposed alternative require? Consider development expenditure, support capacity, external costs and continuing obligations. Relevant methodology: Commercial-Operational Alignment Framework.</li>
            <li><span className="font-semibold">Develop operating capability. </span>Can the organisation support the initiative? Consider technical, customer education and implementation responsibilities. Relevant methodology: Growth Function Development Framework.</li>
            <li><span className="font-semibold">Establish execution and accountability. </span>What will the business do, and how will it review the decision? Consider a limited initiative, an accountable owner, a resource boundary, relevant evidence and review conditions. Relevant methodology: Execution Readiness Framework.</li>
          </ol>
          <p className="mt-3">The implementation hypothesis may prove correct, partially correct or unsupported. The business should revise its interpretation accordingly.</p>
        </figure>
      </Section>

      <Section id="professional-evidence" title="Professional experience behind the methodology">
        <p>The Executive Operating Methodology has been informed by different professional environments rather than developed from a single business model. These experiences have contributed different perspectives. They do not establish that the proposed frameworks were formally implemented or empirically validated at the organisations discussed.</p>
        <div className="grid gap-3">
          {EVIDENCE.map((item) => (
            <article key={item.name} className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
              <div className="flex items-center gap-3">
                <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-md bg-white ring-1 ring-zinc-200 dark:ring-zinc-700">
                  <Image src={item.logo} alt="" fill sizes="36px" className="object-cover" />
                </span>
                <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">{item.name}</h3>
              </div>
              <p className="mt-1">{item.experience}</p>
              <p className="mt-2">{item.lesson}</p>
              <p className="mt-2 text-xs text-zinc-500">{item.domains.map((id) => getMethodologyDomain(id).name).join(" · ")}</p>
              {item.href && item.link ? (
                <p className="mt-2"><Link href={item.href} className="underline decoration-zinc-300 underline-offset-2">{item.link}</Link></p>
              ) : null}
            </article>
          ))}
        </div>
      </Section>

      <Section id="framework-library" title="The methodology library">
        <p>The Executive Operating Methodology is supported by a collection of executive editorials, named frameworks, conceptual models and practical decision resources. Each methodology addresses a particular business question. The purpose of bringing them together is not to require their complete application. A business should use the resources relevant to the decision it is considering.</p>
        <p>The original editorials contain the full explanations, professional context, examples and methodological limitations. Where an interactive resource is available, it can help structure a business discussion or make particular assumptions visible. The resources are not automated business decisions. They do not replace relevant professional judgement, accounting analysis, legal review or appropriate organisational approval.</p>
        <MethodologyLibrary query={query} domain={domain} />
      </Section>

      <Section id="decision-finder" title="Find a relevant starting point">
        <p>Different business challenges require different approaches. The Executive Decision Finder identifies a relevant starting point within the Executive Operating Methodology. It does not establish a diagnosis, validate a proposed decision or predict commercial results.</p>
        <ExecutiveDecisionFinder />
        <noscript>
          <div className="mt-6 space-y-3">
            {METHODOLOGY_ENTRIES.map((entry) => (
              <p key={entry.editorialId}>
                {entry.challenge} Starting framework: {entry.name}. Domain: {getMethodologyDomain(entry.domainId).name}.{" "}
                <a href={`/articles/${entry.articleSlug}`}>{entry.articleTitle}</a>
              </p>
            ))}
          </div>
        </noscript>
      </Section>

      <Section id="practical-application" title="Applying the methodology in practice">
        <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Before approving a significant business decision</h3>
        <p>Examine the business problem, opportunity, required commitment, organisational capability and intended review arrangements. Identify which assumptions remain unresolved. Establish whether the proposed decision is proportionate to the available evidence.</p>
        <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">During a business or operating review</h3>
        <p>Examine whether existing commitments remain commercially relevant. Review what the organisation has delivered, which constraints remain and whether new information changes the underlying interpretation.</p>
        <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">When developing a new organisational capability</h3>
        <p>Establish the capability the business requires, the conditions under which it can operate and the responsibilities associated with it. Consider the available alternatives before committing to a particular organisational structure.</p>
        <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">When evaluating an existing initiative</h3>
        <p>Distinguish between activity, evidence of customer behaviour, commercial contribution and continuing operating requirements. Determine whether the initiative should continue, change or conclude.</p>
        <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">When transferring executive or operating responsibility</h3>
        <p>Examine the commitment being transferred, the capabilities required, available decision authority, necessary information and continuing accountability. Do not assume that assigning a responsibility establishes the conditions required to exercise it.</p>
      </Section>

      <Section id="executive-decision-review" title="A practical executive decision review">
        <p>For a significant commercial, product or operating decision, I would begin with five questions. Not every question requires an extensive analytical exercise. A small, reversible experiment may need a relatively simple review. A decision creating substantial financial, customer or organisational commitments deserves a more detailed examination. The principle is proportionality.</p>
        <ol className="list-decimal space-y-3 pl-5">
          <li><span className="font-semibold">Understanding. </span>What do we know about the business problem, and what remains uncertain? Discuss the current condition, relevant evidence and unresolved assumptions.</li>
          <li><span className="font-semibold">Opportunity. </span>What value could the proposed decision create, and for whom? Discuss the defined opportunity and the intended customer or organisational benefit.</li>
          <li><span className="font-semibold">Commitment. </span>What resources, costs, dependencies and obligations would the decision create? Discuss resource requirements, economic assumptions and continuing commitments.</li>
          <li><span className="font-semibold">Capability. </span>What must the organisation be capable of doing to deliver appropriately? Discuss required expertise, operating arrangements, information and decision authority.</li>
          <li><span className="font-semibold">Accountability. </span>Who will own the commitment, and how will its outcome be reviewed? Discuss the accountable owner, observable evidence, review conditions and next decision.</li>
        </ol>
        <p>The numbers identify questions in a working discussion. They are not maturity levels. This review is separate from the Executive Decision Review in the CMO to COO editorial and from the Founder-to-Operator Responsibility materials.</p>
        <pre className="overflow-x-auto whitespace-pre-wrap rounded-md border border-zinc-200 bg-white p-4 text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">{FIVE_QUESTION_TEMPLATE}</pre>
        <ExecutiveDecisionReviewCopy />
      </Section>

      <Section id="methodological-boundaries" title="Methodological boundaries">
        <p>The Executive Operating Methodology is an original organisation of professional observations, proposed frameworks and established business concepts. It has been informed by practical professional experience across several technology and commercial environments. It is not a scientifically validated management system.</p>
        <p>The models do not provide universal performance benchmarks, guaranteed outcomes or automatic decision approval. The financial resources use simplified assumptions and should not be interpreted as complete accounting or investment analyses. The qualitative assessments support structured consideration rather than measuring executive competence or predicting commercial success.</p>
        <p>The examples should be understood according to their stated conditions. Different businesses may require different approaches. The responsibility for interpreting the evidence and making the decision remains with the organisation and the people authorised to act.</p>
      </Section>

      <Section id="closing" title="Connecting strategy with business execution">
        <p>The most useful executive contribution is not necessarily producing a more extensive strategy, identifying more opportunities or developing more organisational processes. It is understanding which business conditions matter, which decisions are appropriate and what the organisation must become capable of delivering.</p>
        <p>That requires the ability to move between commercial, product and operating perspectives without losing sight of the business outcome. It requires recognising that a decision can create consequences extending beyond the function in which it was originally made. And it requires accepting that the evidence obtained through execution may challenge the assumptions on which the original decision was based.</p>
        <p>The Executive Operating Methodology represents my approach to those responsibilities. Not as a universal set of answers, but as a connected way of examining the questions that influence business execution.</p>
        <p>Because the value of an executive decision ultimately depends on what the organisation becomes capable of delivering.</p>
      </Section>

      <div className="mt-14 border-t border-zinc-200 pt-8 dark:border-zinc-800">
        <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          If a commercial, product or operating decision needs a clearer relationship between the opportunity and the organisation&apos;s ability to deliver it, the contact form is available.
        </p>
        <MethodologyContact />
      </div>
    </div>
  );
}

function Domain({
  id,
  title,
  question,
  output,
  children,
}: {
  id: string;
  title: string;
  question: string;
  output: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mt-14 scroll-mt-24">
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">{title}</h2>
      <p className="mt-2 text-base text-zinc-800 dark:text-zinc-200">{question}</p>
      <p className="mt-1 text-xs text-zinc-500">Practical output: {output}</p>
      <div className="mt-4 space-y-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{children}</div>
    </section>
  );
}

function Considerations({ items }: { items: string[] }) {
  return (
    <div>
      <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Principal considerations</h3>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}
