import { FigureFrame } from "./article-editorial";

const card = "rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950";

function Modules({ items }: { items: { kicker: string; title: string; body: string }[] }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {items.map((item) => (
        <div key={item.title} className={card}>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">{item.kicker}</p>
          <p className="mt-2 text-sm font-semibold text-zinc-900 dark:text-zinc-50">{item.title}</p>
          <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{item.body}</p>
        </div>
      ))}
    </div>
  );
}

export function FreedomObligationFigure() {
  return (
    <FigureFrame
      number="01"
      title="The Freedom-Obligation Model"
      description="Four conditions through which a decision can remain exploratory, become an internal commitment, create an external obligation, or become a continuing organisational responsibility. The conditions can coexist."
      caption="The cost of changing your mind is not necessarily the cost of changing the business."
      note="These conditions may coexist within the same organisation. The framework describes commitment exposure rather than legal authority, company size or a compulsory maturity progression."
    >
      <Modules
        items={[
          { kicker: "01", title: "Exploratory freedom", body: "A hypothesis that has not created a meaningful external commitment. Learn efficiently, and respect the safeguards that already exist." },
          { kicker: "02", title: "Directed commitment", body: "Resources have been allocated and other people may organise work around the decision. Name what was authorised, within which boundaries, and for what purpose." },
          { kicker: "03", title: "External obligation", body: "Customers, partners or suppliers now have a relevant expectation. Understand the obligation that exists and manage it." },
          { kicker: "04", title: "Continuing organisational responsibility", body: "The decision is part of an operating arrangement that has to be maintained, reviewed or responsibly changed. Ownership, knowledge and review have to be explicit." },
        ]}
      />
    </FigureFrame>
  );
}

export function FreedomObligationCurves() {
  return (
    <FigureFrame
      number="02"
      title="Conceptual freedom and obligation"
      description="A conceptual illustration. A dashed steel-blue line shows freedom to change a decision without first addressing existing obligations, higher when exposure is low. A solid green line shows continuing responsibilities, higher when exposure is substantial. Neither line is measured data."
      caption="As organisational commitments develop, changing a decision increasingly requires consideration of responsibilities that already exist."
      note="Conceptual illustration, not measured historical data. Existing obligations may increase, decrease or be responsibly concluded."
    >
      <svg viewBox="0 0 640 280" className="h-auto w-full" role="img" aria-label="Conceptual curves of decision freedom and continuing responsibility across four commitment conditions.">
        <line x1="56" y1="24" x2="56" y2="220" stroke="currentColor" className="text-zinc-300 dark:text-zinc-700" />
        <line x1="56" y1="220" x2="620" y2="220" stroke="currentColor" className="text-zinc-300 dark:text-zinc-700" />
        <path d="M72 48C180 60 280 120 600 190" fill="none" stroke="#7dd3fc" strokeWidth="2" strokeDasharray="6 5" />
        <path d="M72 190C200 176 320 90 600 52" fill="none" stroke="#4ade80" strokeWidth="2" />
        {["Exploratory freedom", "Directed commitment", "External obligation", "Continuing responsibility"].map((label, index) => (
          <text key={label} x={90 + index * 130} y="246" fill="currentColor" fontSize="11" className="fill-zinc-500">
            {label}
          </text>
        ))}
        <text x="8" y="120" fill="currentColor" fontSize="11" transform="rotate(-90 8 120)" className="fill-zinc-500">
          Conceptual extent
        </text>
      </svg>
      <div className="mt-3 flex flex-wrap gap-4 text-xs text-zinc-600 dark:text-zinc-400">
        <span>Dashed: freedom to change a decision without first addressing existing obligations.</span>
        <span>Solid: continuing responsibilities created through decisions.</span>
      </div>
    </FigureFrame>
  );
}

export function CommitmentMapFigure() {
  return (
    <FigureFrame
      number="03"
      title="The Organisational Commitment Map"
      description="A proposed or existing business decision connected to six possible consequence areas: customers, teams, resources, partners, governance and continuing operations. Not every decision creates all six."
      caption="An executive decision should be examined not only for its intended benefit, but also for the responsibilities it creates."
      note="Selective review. The hypothetical product-tier example below is illustrative, not a record of an employer decision."
    >
      <div className={`${card} mb-3 border-green-400`}>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-green-700 dark:text-green-400">Business decision</p>
        <p className="mt-1 text-sm text-zinc-800 dark:text-zinc-200">Proposed or existing commitment.</p>
      </div>
      <Modules
        items={[
          { kicker: "Customers", title: "What will people expect?", body: "Functionality, terms, availability, communication and support." },
          { kicker: "Teams", title: "What will people have to do?", body: "Responsibilities, capacity, expertise and work that may have to wait." },
          { kicker: "Resources", title: "What has to be allocated?", body: "Development, operating cost, infrastructure and continuing maintenance." },
          { kicker: "Partners", title: "Who outside the company is involved?", body: "Suppliers, integrations, commercial agreements and shared work." },
          { kicker: "Governance", title: "What authority applies?", body: "Decision boundaries, contracts, privacy, security and relevant approvals. Not legal advice." },
          { kicker: "Continuing operations", title: "What remains after launch?", body: "Ownership, knowledge, monitoring, support and a way to adapt or stop." },
        ]}
      />
      <p className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
        Hypothetical application, a new commercial product tier: customers gain an expectation of extra functionality; engineering, design and support take on work; development and operating cost continue; billing or an external service may be required; pricing and permissions need an owner; maintenance and later tier changes remain.
      </p>
    </FigureFrame>
  );
}

export function ConsequenceMatrixFigure() {
  return (
    <FigureFrame
      number="04"
      title="The Founder Decision Consequence Matrix"
      description="A qualitative matrix. The horizontal axis is how hard a decision is to reverse, from highly reversible on the left to difficult on the right. The vertical axis is organisational commitment exposure, from limited at the bottom to substantial at the top."
      caption="The appropriate depth of consideration depends on what the organisation would be committing itself to."
      note="Qualitative decision reference. Reversibility does not eliminate external consequences, and commitment exposure does not independently establish commercial attractiveness or implementation approval."
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className={card}>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Coordinated change</p>
          <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">Highly reversible. Substantial exposure. Coordinate the people affected and decide how a reversal would work.</p>
        </div>
        <div className={`${card} border-green-400`}>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Executive commitment</p>
          <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">Difficult to reverse. Substantial exposure. Examine obligations, resources, governance, alternatives and ownership.</p>
        </div>
        <div className={card}>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Lightweight experimentation</p>
          <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">Highly reversible. Limited exposure. Define the learning and the limit.</p>
        </div>
        <div className={card}>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Contained commitment</p>
          <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">Difficult to reverse. Limited exposure. Examine alternatives, resources and the cost of reversing.</p>
        </div>
      </div>
      <p className="mt-3 text-xs text-zinc-500">Reading order: substantial exposure is the top row. Difficult reversal is the right column. If either dimension is unknown, leave the decision unclassified.</p>
    </FigureFrame>
  );
}

export function ResponsibilityTransferFigure() {
  return (
    <FigureFrame
      number="05"
      title="The Responsibility Transfer Framework"
      description="An original responsibility holder, six supporting conditions, and a receiving accountable owner. The conditions are requirements for a bounded mandate, not six approval gates, and oversight does not disappear."
      caption="Delegation assigns work. Responsibility transfer establishes the conditions through which ownership can be exercised."
      note="Responsibility may be transferred progressively. Missing conditions should remain visible."
    >
      <div className="grid gap-3 lg:grid-cols-[1fr_1.4fr_1fr]">
        <div className={card}>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Original holder</p>
          <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">Existing authority, knowledge and operating context.</p>
        </div>
        <Modules
          items={[
            { kicker: "01", title: "Outcome clarity", body: "The business outcome, not only the activity." },
            { kicker: "02", title: "Decision authority", body: "What can be decided, and what needs approval." },
            { kicker: "03", title: "Information and access", body: "The knowledge and authorised access the work requires." },
            { kicker: "04", title: "Resources and capability", body: "Time, expertise and support, against the work already owned." },
            { kicker: "05", title: "Interfaces and escalation", body: "Who else contributes, and how exceptions move." },
            { kicker: "06", title: "Review", body: "How the arrangement is watched and changed." },
          ]}
        />
        <div className={`${card} border-green-400`}>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Receiving owner</p>
          <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">A defined and supported operating mandate. Executive oversight and formal governance remain separate.</p>
        </div>
      </div>
    </FigureFrame>
  );
}

export function OwnershipConditionsFigure() {
  return (
    <FigureFrame
      number="06"
      title="Four operating ownership conditions"
      description="Four arrangements that can coexist: founder-dependent execution, activity delegation, bounded operating ownership, and distributed organisational capability. They are not a maturity ladder."
      caption="Participation and operating ownership are different conditions."
      note="Different ownership configurations may coexist. The appropriate arrangement depends on the responsibility, business model and available capability."
    >
      <Modules
        items={[
          { kicker: "Founder-dependent", title: "Direct involvement", body: "The founder remains in most relevant decisions and activities. Appropriate while exploration is active, the company is small, or the expertise is genuinely theirs." },
          { kicker: "Activity delegation", title: "Work moves, decisions stay", body: "Other people perform defined activities. Important decisions remain concentrated. Capacity increases. Ownership may not." },
          { kicker: "Bounded ownership", title: "A mandate with edges", body: "An owner has an outcome, authority, resources, knowledge and a way to escalate. The founder stays involved where the mandate says so." },
          { kicker: "Distributed capability", title: "The work can continue", body: "People, knowledge, systems and governance can maintain the responsibility without one person's continuous presence. Accountability stays identifiable." },
        ]}
      />
    </FigureFrame>
  );
}

export function InterventionFigure() {
  return (
    <FigureFrame
      number="07"
      title="Personal intervention and organisational capability"
      description="Two conceptual paths. One resolves an exception through the same executive and may return there if the operating condition is unchanged. The other resolves it through an accountable owner who has authority, knowledge and support, with escalation when required."
      caption="The objective is not becoming absent from the business. It is establishing appropriate operating capability while preserving intervention where it creates value."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className={card}>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Recurring personal intervention</p>
          <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">Exception, then executive intervention, then an immediate resolution. If the underlying condition is unchanged, a similar exception can return to the same person. Direct involvement can still be the right response.</p>
        </div>
        <div className={`${card} border-green-400`}>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Organisational capability</p>
          <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">Exception, then an accountable owner with authority, knowledge, resources and support, then resolution, learning and review. Escalation to an executive remains available.</p>
        </div>
      </div>
    </FigureFrame>
  );
}

export function AccountabilityModelFigure() {
  return (
    <FigureFrame
      number="08"
      title="The Operating Accountability Model"
      description="Six connected elements around a continuing business responsibility: the commitment, the owner, the capability, the evidence, the review, and adaptation or closure."
      caption="Accountability does not mean maintaining every previous decision indefinitely. It means ensuring that each commitment is appropriately managed while it exists."
      note="Continuing operating model. Not every responsibility requires numerical performance targets or the same review frequency."
    >
      <Modules
        items={[
          { kicker: "01", title: "Business commitment", body: "What the organisation agreed to deliver, maintain or investigate." },
          { kicker: "02", title: "Accountable ownership", body: "Who coordinates the outcome when several people contribute." },
          { kicker: "03", title: "Operating capability", body: "Authority, information, resources, expertise and a way to coordinate." },
          { kicker: "04", title: "Observable evidence", body: "What shows whether the commitment is being kept. It need not be a KPI." },
          { kicker: "05", title: "Review and intervention", body: "When the owner acts, when others join, and when an executive should step in." },
          { kicker: "06", title: "Adaptation and closure", body: "Maintain, improve, transfer, replace or responsibly conclude. Closure is an exit, not a loop back." },
        ]}
      />
    </FigureFrame>
  );
}

export function TransitionFrameworkFigure() {
  return (
    <FigureFrame
      number="09"
      title="The Founder-to-Operator Transition Framework"
      description="Six pairs. Each entrepreneurial question remains. An operating question is added. The result is integrated leadership, not a career ladder or a score."
      caption="The transition is not a departure from entrepreneurship. It is an expansion of the leadership responsibilities associated with it."
      note="Original proposed methodology by Francisco Lourenço. Six complementary changes in leadership perspective. Not a compulsory career sequence or a validated leadership maturity scale."
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-200 dark:border-zinc-700">
              <th scope="col" className="py-2 pr-3 font-semibold">Entrepreneurial perspective</th>
              <th scope="col" className="py-2 font-semibold">Additional operating perspective</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Possibility: what could exist?", "Commitment: what is the business prepared to commit to?"],
              ["Personal conviction", "Shared understanding of reasoning, boundaries and existing obligations"],
              ["Personal effort", "What the organisation should be able to resolve without the same person"],
              ["Authority: can I decide?", "Consequence awareness: who inherits it?"],
              ["Where should I intervene?", "Who can own the outcome, and on what conditions?"],
              ["How do we create momentum?", "What has to be maintained afterwards?"],
            ].map(([left, right]) => (
              <tr key={left} className="border-t border-zinc-200 dark:border-zinc-800">
                <th scope="row" className="py-2 pr-3 align-top font-medium text-zinc-800 dark:text-zinc-200">{left}</th>
                <td className="py-2 align-top text-zinc-600 dark:text-zinc-400">{right}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={`${card} mt-3 border-green-400 text-sm text-zinc-800 dark:text-zinc-200`}>
        Integrated leadership: entrepreneurial ambition supported by appropriate organisational responsibility.
      </p>
    </FigureFrame>
  );
}

export function SelectedExperiencesFigure() {
  return (
    <FigureFrame
      number="10"
      title="Selected professional perspectives"
      description="Five experiences used as perspectives in this article: Polkamarkets, Coompass, IBC Group, Amplear and Useless Ads. Not a career timeline."
      caption="Selected professional perspectives, not a complete career timeline."
      note="The proposed methodologies are informed by these experiences. They are not presented as frameworks that were formally implemented at those organisations."
    >
      <Modules
        items={[
          { kicker: "Polkamarkets", title: "Founder-level responsibility", body: "Ambition becoming a commitment other people organise around." },
          { kicker: "Coompass", title: "Marketplace development", body: "One product decision can land differently on each side of a market." },
          { kicker: "IBC Group", title: "Growth and execution planning", body: "A plan does not by itself give someone the conditions to carry it." },
          { kicker: "Amplear", title: "Broader executive responsibility", body: "Product, commercial and operating commitments have to be held together." },
          { kicker: "Useless Ads", title: "Independent product", body: "A commercial obligation can be real when the company is one person." },
        ]}
      />
    </FigureFrame>
  );
}
