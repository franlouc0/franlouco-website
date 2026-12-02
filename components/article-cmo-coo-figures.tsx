import { FigureFrame } from "./article-editorial";

function EditorialTable({
  caption,
  columns,
  rows,
  fixed = true,
}: {
  caption: string;
  columns: string[];
  rows: string[][];
  fixed?: boolean;
}) {
  return (
    <div className="my-8 overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
      <table className={`w-full border-collapse text-left text-sm ${fixed ? "table-fixed" : "min-w-[720px]"}`}>
        <caption className="border-b border-zinc-200 px-4 py-3 text-left text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
          {caption}
        </caption>
        <thead className="bg-zinc-50 dark:bg-zinc-900/60">
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className="px-3 py-3 font-semibold text-zinc-900 break-words dark:text-zinc-50">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-zinc-200 dark:border-zinc-800">
              <th scope="row" className="px-3 py-3 align-top font-medium text-zinc-800 break-words dark:text-zinc-200">
                {row[0]}
              </th>
              {row.slice(1).map((cell, index) => (
                <td key={`${row[0]}-${index}`} className="px-3 py-3 align-top text-zinc-600 break-words dark:text-zinc-400">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const card = "rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950";

const expansion = [
  ["1. Functional judgement", "How should this discipline perform?"],
  ["2. Cross-functional judgement", "How does this decision affect other functions?"],
  ["3. Resource judgement", "What is the most appropriate use of limited resources?"],
  ["4. Organisational judgement", "What capabilities must the business develop?"],
  ["5. Enterprise judgement", "What does this decision mean for the wider business?"],
];

export function ResponsibilityExpansionFigure() {
  return (
    <FigureFrame
      number="02"
      title="The Executive Responsibility Expansion Framework"
      description="Five nested areas of judgement, with functional judgement remaining at the centre. The rings show breadth of consideration. They are not ranks, seniority or a required career sequence."
      caption="Executive development involves expanding the scope of judgement without losing professional depth."
      note="Proposed framework for this essay. The five dimensions may develop concurrently and do not represent professional ranks or a mandatory career progression."
    >
      <div className="grid gap-6 lg:grid-cols-[220px_1fr] lg:items-center">
        <svg viewBox="0 0 220 220" className="mx-auto h-auto w-full max-w-[220px]" role="img" aria-hidden="true">
          <circle cx="110" cy="110" r="100" fill="none" stroke="#38bdf8" strokeWidth="8" />
          <circle cx="110" cy="110" r="78" fill="none" stroke="#38bdf8" strokeWidth="8" opacity="0.75" />
          <circle cx="110" cy="110" r="56" fill="none" stroke="#fb923c" strokeWidth="8" />
          <circle cx="110" cy="110" r="34" fill="none" stroke="#4ade80" strokeWidth="8" />
          <circle cx="110" cy="110" r="14" fill="#4ade80" />
        </svg>
        <ol className="space-y-2">
          {expansion.map(([title, question]) => (
            <li key={title} className={card}>
              <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{title}</p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{question}</p>
            </li>
          ))}
        </ol>
      </div>
    </FigureFrame>
  );
}

const radius = [
  ["Functional", "Campaign performance, positioning and customer acquisition."],
  ["Cross-functional", "Product requirements, sales and delivery dependencies."],
  ["Resource allocation", "Budget, specialist time and competing commitments."],
  ["Enterprise", "Financial exposure, strategic flexibility and continuing obligations."],
];

export function DecisionRadiusFigure() {
  return (
    <FigureFrame
      number="03"
      title="The Executive Decision Radius"
      description="One business decision at the centre, with four scopes of consequence around it: functional, cross-functional, resource allocation and enterprise. The areas are not measured risk."
      caption="The significance of the decision should determine the breadth of its assessment."
      note="Conceptual model. A wider decision radius does not automatically imply greater executive authority or additional approval requirements."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className={`${card} sm:col-span-2`}>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">A specific business decision</p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">The centre is the decision, not a permanent executive mandate.</p>
        </div>
        {radius.map(([title, text]) => (
          <div key={title} className={card}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{title}</p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{text}</p>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

const chain = [
  ["01. Strategic intent", "What do we want to accomplish?", "Enter a new customer segment."],
  ["02. Executive decision", "What course of action has been approved?", "Introduce a controlled commercial pilot."],
  ["03. Organisational commitment", "What becomes our responsibility?", "Establish implementation and service requirements."],
  ["04. Resource commitment", "What needs to be allocated?", "Budget, engineering time and commercial resources."],
  ["05. Continuing responsibility", "What remains after initial implementation?", "Customer support and product maintenance."],
  ["06. Business consequences", "What changes for the organisation?", "Commercial outcomes, obligations and future flexibility."],
];

export function CommitmentChainFigure() {
  return (
    <FigureFrame
      number="04"
      title="The Business Commitment Chain"
      description="Six connected elements from strategic intent to business consequences, with a reminder that consequences can send the organisation back to the original decision. The sequence is not a project timeline."
      caption="A strategic decision is also a decision about what the business will become responsible for."
      note="Proposed executive decision framework. Illustrative example, not a historical company initiative. Commitments and consequences may overlap or require reconsideration. Resource and continuing-responsibility requirements should be examined before approval."
    >
      <ol className="space-y-2">
        {chain.map(([title, question, example]) => (
          <li key={title} className={card}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{title}</p>
            <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{question}</p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Example: {example}</p>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">Business consequences can require the original decision to be reconsidered. The chain is a relationship, not a calendar.</p>
    </FigureFrame>
  );
}

const tradeoff = [
  ["Strategic contribution", "Does it support the company's direction?"],
  ["Evidence and uncertainty", "What supports the decision, and what remains unknown?"],
  ["Resource displacement", "What other priorities become harder to support?"],
  ["Continuing organisational responsibility", "What will the organisation need to maintain?"],
  ["Enterprise consequences", "How does it affect the wider business?"],
];

export function TradeoffFigure() {
  return (
    <FigureFrame
      number="05"
      title="The Enterprise Trade-off Framework"
      description="A proposed commitment is reviewed across five qualitative dimensions, then a person records one response: commit, investigate, resequence or decline. Mandatory requirements sit outside the five dimensions and cannot be offset."
      caption="An attractive opportunity still needs to justify the organisational commitments it creates."
      note="Qualitative executive decision support. The framework does not produce an automatic recommendation or permit mandatory requirements to be offset by commercial attractiveness."
    >
      <div className={card}>
        <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Proposed business commitment</p>
      </div>
      <ol className="mt-2 space-y-2">
        {tradeoff.map(([title, question]) => (
          <li key={title} className={card}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{title}</p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{question}</p>
          </li>
        ))}
      </ol>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        <div className={card}>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Possible responses</p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Commit. Investigate. Resequence. Decline. A person records the response. The framework does not select it.</p>
        </div>
        <div className={card}>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Mandatory requirements</p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Legal, contractual, security, financial, technical and governance conditions remain independent. They are not a sixth weighted score.</p>
        </div>
      </div>
    </FigureFrame>
  );
}

const perspectives: string[][] = [
  ["Which opportunities can we generate?", "Which opportunities should the business commit to supporting?"],
  ["How can this function improve performance?", "How does improving this function affect the wider business?"],
  ["What resources does this initiative require?", "What other commitments will those resources no longer support?"],
  ["What should the product communicate?", "What capabilities and obligations support that communication?"],
  ["Can we implement this initiative?", "Can we continue supporting it after implementation?"],
  ["How quickly can we achieve the objective?", "What are the consequences of achieving it through the proposed approach?"],
  ["Did the initiative meet its target?", "Did it improve the wider business condition?"],
  ["Who is responsible for completing the work?", "Who remains accountable for the resulting business consequences?"],
];

export function PerspectiveFigure() {
  return (
    <FigureFrame
      number="07"
      title="The Executive Perspective Shift"
      description="Eight pairs of questions. The left question stays relevant. The right question widens the context. Neither column is a rank, and the right column is not a claim that functional leaders lack enterprise judgement."
      caption="The original questions remain relevant. The responsibility surrounding their answers expands."
      note="Illustrative shift in executive perspective. CMOs and other functional leaders may already exercise enterprise-level judgement."
    >
      <EditorialTable
        caption="The left column is a functional or commercial perspective. The right column is an expanded enterprise perspective. Neither is labelled junior or senior."
        columns={["Functional or commercial perspective", "Expanded enterprise perspective"]}
        rows={perspectives}
      />
    </FigureFrame>
  );
}

const horizons = [
  ["Immediate", "Business continuity. What requires attention now?"],
  ["Near-term", "Existing commitments. What needs to happen during the current operating period?"],
  ["Medium-term", "Capability development. What must the organisation become capable of doing?"],
  ["Long-term", "Business direction. What kind of business are today's decisions creating?"],
];

export function TimeHorizonsFigure() {
  return (
    <FigureFrame
      number="09"
      title="Executive time horizons"
      description="Four planning horizons without fixed calendar lengths: immediate continuity, near-term commitments, medium-term capability and long-term direction."
      caption="An executive decision can solve an immediate problem while creating a longer-term obligation."
      note="Conceptual planning horizons. Appropriate timeframes depend on the business and its operating conditions. The modules are not measured durations."
    >
      <ol className="grid gap-2 sm:grid-cols-2">
        {horizons.map(([title, text]) => (
          <li key={title} className={card}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{title}</p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{text}</p>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

const contribution = [
  ["Strategic coherence", "Do the organisation's activities support a consistent business direction?"],
  ["Quality of commitments", "Does the business understand the obligations it accepts?"],
  ["Resource effectiveness", "Are scarce resources supporting appropriate priorities?"],
  ["Organisational capability", "Can the business perform important activities consistently?"],
  ["Business performance", "Are the combined activities supporting the intended outcomes?"],
];

export function ContributionFigure() {
  return (
    <FigureFrame
      number="10"
      title="Executive contribution dimensions"
      description="Five qualitative questions for evaluating broader executive contribution. There is no score and no chart of invented performance."
      caption="Broader executive contribution should be evaluated against the actual mandate and business outcomes."
      note="Qualitative evaluation dimensions. Appropriate indicators depend on decision authority, business conditions and shared organisational responsibilities."
    >
      <ol className="space-y-2">
        {contribution.map(([title, question]) => (
          <li key={title} className={card}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{title}</p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{question}</p>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

const career = [
  ["Würth Portugal", "Digital Marketing & E-Business Manager", "Commercial adoption", "Understanding how technology becomes part of an established commercial organisation."],
  ["Polkamarkets", "Co-founder & CMO", "Founder-level judgement", "Understanding competing priorities, uncertainty and resource commitments."],
  ["Coompass", "Marketplace development", "System behaviour", "Understanding how decisions affect interconnected participants and business conditions."],
  ["IBC Group", "Web3 Marketing & Growth Manager", "Implementation understanding", "Connecting strategic recommendations with functional execution requirements."],
  ["Amplear", "COO & CMO", "Expanded executive responsibility", "Considering marketing, product, commercial planning and operations within the same mandate."],
];

export function ProfessionalDevelopmentFigure() {
  return (
    <FigureFrame
      number="01"
      title="Developing a broader executive perspective"
      description="Five selected professional experiences and the distinct contribution each made to executive perspective: commercial adoption, founder-level judgement, system behaviour, implementation understanding and expanded executive responsibility. This is not a complete employment history or a career ladder."
      caption="Broader executive responsibility develops through exposure to different business conditions and the consequences of decisions."
      note="Selected professional experiences and their contribution to executive perspective. This is not a complete employment history, and the sequence is not the only way the perspective developed."
    >
      <ol className="space-y-2">
        {career.map(([company, role, contributionLabel, text]) => (
          <li key={company} className={card}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{company}</p>
            <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{role}. {contributionLabel}.</p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">Commercial adoption, founder-level judgement, system behaviour, implementation understanding, enterprise responsibility.</p>
    </FigureFrame>
  );
}

const segments = [
  { label: "Enterprise integration", hours: 70, className: "bg-green-400" },
  { label: "Onboarding improvement", hours: 50, className: "bg-sky-400" },
  { label: "Acquisition implementation", hours: 30, className: "bg-orange-400" },
];

export function DisplacementFigure() {
  return (
    <FigureFrame
      number="06"
      title="Resource displacement"
      description="A hypothetical stacked requirement of 150 specialist hours: 70 for enterprise integration, 50 for onboarding improvement and 30 for acquisition implementation. Available capacity is 120 hours, so the combined requirement is 30 hours, or 25 percent, beyond that capacity. The hours are assumed to be interchangeable. They are not a company record."
      caption="Individually attractive initiatives can create an unsupported combined commitment."
      note="Hypothetical resource allocation example. Actual capacity planning must account for skills, sequencing, dependencies and continuing obligations. The shortfall does not decide which initiative to decline."
    >
      <div className="relative mt-6 h-10 overflow-hidden rounded-md bg-zinc-200 dark:bg-zinc-800" aria-hidden="true">
        <div className="flex h-full w-full">
          {segments.map((segment) => (
            <div key={segment.label} className={segment.className} style={{ width: `${(segment.hours / 150) * 100}%` }} />
          ))}
        </div>
        <div className="absolute bottom-0 top-0 w-0.5 bg-zinc-900 dark:bg-zinc-50" style={{ left: `${(120 / 150) * 100}%` }} />
      </div>
      <p className="mt-2 text-xs text-zinc-500">The marker is 120 hours of available capacity. The bar is the 150-hour combined requirement. The same hour is the same width in every segment.</p>
      <ul className="mt-3 space-y-1 text-sm text-zinc-700 dark:text-zinc-300">
        <li>Enterprise integration: 70 hours.</li>
        <li>Onboarding improvement: 50 hours.</li>
        <li>Acquisition implementation: 30 hours.</li>
        <li>Combined requirement: 150 hours. Available capacity: 120 hours. Shortfall: 30 hours. Required workload: 125 percent of capacity.</li>
      </ul>
    </FigureFrame>
  );
}

export function InvolvementFigure() {
  return (
    <FigureFrame
      number="08"
      title="Forms of executive involvement"
      description="Three ways an executive can be involved: direct contribution, directed responsibility and an established organisational capability. They are not successive ranks, and direct contribution is not treated as a failure."
      caption="Personal contribution and organisational capability are different things."
      note="A small company may use all three at once. This is not a maturity ladder."
    >
      <ol className="grid gap-2 lg:grid-cols-3">
        <li className={card}>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Direct contribution</p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">The executive contributes personally, where judgement or scarce expertise makes that appropriate.</p>
        </li>
        <li className={card}>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Directed responsibility</p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Another person owns the work within a mandate, with context, outcomes, authority and oversight.</p>
        </li>
        <li className={card}>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Established organisational capability</p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">The organisation can perform a recurring responsibility without unnecessary executive involvement.</p>
        </li>
      </ol>
    </FigureFrame>
  );
}

export function PrioritisationTable() {
  return (
    <EditorialTable
      fixed={false}
      caption="A hypothetical early-stage software company. None of the three initiatives is recommended by the table."
      columns={["Decision dimension", "Enterprise integration", "Onboarding improvement", "Acquisition expansion"]}
      rows={[
        ["Strategic contribution", "Potential access to a new segment", "Improved existing customer experience", "Increased commercial opportunities"],
        ["Evidence and uncertainty", "Customer interest requires further validation", "Existing workflow requirements can be investigated", "Conversion and acquisition economics require evidence"],
        ["Resource displacement", "Engineering and specialist time", "Product and operational resources", "Budget and commercial capacity"],
        ["Continuing responsibility", "Integration maintenance and customer obligations", "Process maintenance and product support", "Continuing lead handling and delivery requirements"],
        ["Enterprise consequences", "Potential expansion with additional dependencies", "Potential improvements to activation and delivery", "Potential growth with additional operating demands"],
      ]}
    />
  );
}
