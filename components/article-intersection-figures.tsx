import { FigureFrame } from "./article-editorial";

function EditorialTable({
  caption,
  columns,
  rows,
  fixed,
}: {
  caption: string;
  columns: string[];
  rows: string[][];
  fixed?: boolean;
}) {
  return (
    <div className="my-8 overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
      <table className={`w-full border-collapse text-left text-sm ${fixed ? "table-fixed" : "min-w-[640px]"}`}>
        <caption className="border-b border-zinc-200 px-4 py-3 text-left text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
          {caption}
        </caption>
        <thead className="bg-zinc-50 dark:bg-zinc-900/60">
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className="px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-50">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-zinc-200 dark:border-zinc-800">
              <th scope="row" className="px-4 py-3 align-top font-medium text-zinc-800 break-words dark:text-zinc-200">
                {row[0]}
              </th>
              {row.slice(1).map((cell, index) => (
                <td key={`${row[0]}-${index}`} className="px-4 py-3 align-top text-zinc-600 break-words dark:text-zinc-400">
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

export function PromiseResponsesTable() {
  return (
    <EditorialTable
      fixed
      caption="The gap can be narrowed from the commercial side, the delivery side, or both."
      columns={["Marketing response", "Operational response"]}
      rows={[
        ["Clarify positioning", "Improve delivery quality"],
        ["Refine customer segmentation", "Develop implementation capacity"],
        ["Communicate realistic expectations", "Improve product readiness"],
        ["Adjust commercial commitments", "Simplify customer workflows"],
      ]}
    />
  );
}

export function PromiseGapFigure() {
  return (
    <FigureFrame
      number="01"
      title="Promise-Delivery Gap"
      description="A conceptual chart with no numerical scale. Customer expectations, in green, rise faster than delivery capability, in steel blue. An orange area marks one possible gap between them. The curves are not a forecast and do not always diverge."
      caption="The promise becomes a liability when the organisation cannot consistently support it."
      note="Conceptual illustration of one possible operating condition. Curves do not represent measured customer expectations or historical company performance."
    >
      <svg viewBox="0 0 640 240" className="h-auto w-full" role="img" aria-labelledby="promise-gap-title">
        <title id="promise-gap-title">Customer expectations rising ahead of delivery capability</title>
        <line x1="48" y1="20" x2="48" y2="200" stroke="currentColor" className="text-zinc-300 dark:text-zinc-700" />
        <line x1="48" y1="200" x2="610" y2="200" stroke="currentColor" className="text-zinc-300 dark:text-zinc-700" />
        <path d="M48 190 C 180 180, 280 120, 400 70 C 500 36, 560 28, 600 22 L 600 150 C 520 120, 400 145, 280 165 C 180 180, 100 186, 48 196 Z" className="fill-orange-300/40" />
        <path d="M48 190 C 180 180, 280 120, 400 70 C 500 36, 560 28, 600 22" fill="none" stroke="#4ade80" strokeWidth="2.5" />
        <path d="M48 196 C 180 186, 300 170, 420 145 C 500 128, 560 118, 600 108" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
      </svg>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-zinc-700 dark:text-zinc-300">
        <li>Green: customer expectations</li>
        <li>Blue: delivery capability</li>
        <li>Orange: a possible gap</li>
      </ul>
      <p className="mt-2 text-xs text-zinc-500">Horizontal: commercial development over time. Vertical: a relative level, without a numerical scale.</p>
    </FigureFrame>
  );
}

export function AbsorptionTable() {
  return (
    <EditorialTable
      fixed
      caption="Five capacities. They are not added into a score, and they may use different units."
      columns={["Capacity", "Principal question"]}
      rows={[
        ["Commercial capacity", "Can the business evaluate and convert relevant opportunities?"],
        ["Onboarding capacity", "Can customers begin using the product effectively?"],
        ["Product capacity", "Can the product support the expected usage and requirements?"],
        ["Service capacity", "Can the organisation maintain the necessary customer experience?"],
        ["Economic capacity", "Can the resulting relationships be supported within acceptable commercial conditions?"],
      ]}
    />
  );
}

const capacities = [
  ["Commercial", "Can we evaluate and convert opportunities?"],
  ["Onboarding", "Can customers begin obtaining value?"],
  ["Product", "Can the product support their requirements?"],
  ["Service", "Can we maintain the customer experience?"],
  ["Economic", "Can we support the commercial relationship?"],
];

export function GrowthAbsorptionFigure() {
  return (
    <FigureFrame
      number="02"
      title="Growth Absorption Model"
      description="Additional customer demand connects to five operating capacities: commercial, onboarding, product, service and economic. Those capacities support delivered customer value. They are not a strict sequence."
      caption="Additional demand becomes valuable when the organisation can absorb and support it."
      note="Proposed qualitative operating capacity model. The capacities are interconnected and may require different measurement units. There is no composite score."
    >
      <p className={card}>Additional customer demand</p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {capacities.map(([name, question]) => (
          <li key={name} className={card}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{name} capacity</p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{question}</p>
          </li>
        ))}
      </ul>
      <p className={`${card} mt-3 border-sky-400`}>Delivered customer value</p>
    </FigureFrame>
  );
}

const quadrants = [
  ["Commercial activation", "Limited demand evidence. Stronger delivery capacity.", "Validate demand for available capabilities."],
  ["Evaluate controlled expansion", "Stronger demand evidence. Stronger delivery capacity.", "Assess the commercial and operational case for additional investment."],
  ["Focused validation", "Limited demand evidence. Limited delivery capacity.", "Investigate customer requirements and delivery assumptions."],
  ["Capacity development", "Stronger demand evidence. Limited delivery capacity.", "Address delivery constraints."],
];

export function DemandCapacityFigure() {
  return (
    <FigureFrame
      number="03"
      title="Demand-Capacity Matrix"
      description="A qualitative two-by-two matrix. Horizontal axis: demand evidence, from limited on the left to stronger on the right. Vertical axis: delivery capacity, from limited at the bottom to stronger at the top. Top left is commercial activation. Top right is evaluate controlled expansion. Bottom left is focused validation. Bottom right is capacity development."
      caption="Should the next investment create more demand or improve the ability to deliver?"
      note="Original proposed qualitative decision framework for this editorial. Stronger demand and delivery capacity do not automatically establish financial sustainability or approval to scale."
    >
      <p className="text-sm text-zinc-600 dark:text-zinc-400">Horizontal axis: strength of demand evidence, from limited to stronger. Vertical axis: operational delivery capacity, from limited to stronger.</p>
      <ol className="mt-3 grid gap-3 sm:grid-cols-2">
        {quadrants.map(([name, position, action]) => (
          <li key={name} className={card}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{name}</p>
            <p className="mt-1 text-xs font-medium text-zinc-500">{position}</p>
            <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">{action}</p>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

export function AlignmentFigure() {
  return (
    <FigureFrame
      number="04"
      title="The Commercial-Operational Alignment Framework"
      description="Six dimensions in two areas of emphasis. Commercial emphasis: market promise, demand profile and commercial economics. Operational emphasis: product readiness, delivery capacity, and feedback and adaptation. The shared outcome is sustainable customer value. Feedback returns to later commercial and operating decisions. The groupings are emphasis, not ownership."
      caption="The organisation should be able to fulfil the expectations its commercial activities create."
      note="Original proposed management framework for this editorial. Commercial and operational groupings indicate areas of emphasis rather than exclusive functional ownership."
    >
      <div className="grid gap-3 lg:grid-cols-2">
        <section className={`${card} border-green-400`}>
          <h4 className="text-sm font-semibold text-green-700 dark:text-green-400">Commercial emphasis</h4>
          <ul className="mt-2 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            <li>1. Market promise. What expectations are we creating?</li>
            <li>2. Demand profile. Who arrives, and what do they require?</li>
            <li>5. Commercial economics. Does delivery make commercial sense?</li>
          </ul>
        </section>
        <section className={`${card} border-sky-400`}>
          <h4 className="text-sm font-semibold text-sky-700 dark:text-sky-300">Operational emphasis</h4>
          <ul className="mt-2 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            <li>3. Product readiness. Can the product deliver the outcome?</li>
            <li>4. Delivery capacity. Can we support the expected activity?</li>
            <li>6. Feedback and adaptation. What does experience change next?</li>
          </ul>
        </section>
      </div>
      <p className={`${card} mt-3`}>Shared outcome: sustainable customer value. Relevant demand, delivered value and continuing commercial contribution have to agree. Customer experience feeds the next promise, the next segment and the next operating decision.</p>
    </FigureFrame>
  );
}

export function DependencyTable() {
  return (
    <EditorialTable
      caption="Hypothetical subscription-plan launch. These are not records from an employer."
      columns={["Dependency", "Required operating condition"]}
      rows={[
        ["Positioning", "The intended customer understands the plan's value"],
        ["Product", "The promised capabilities are available"],
        ["Engineering", "Access permissions and technical requirements function correctly"],
        ["Billing", "Pricing, payment and subscription behaviour are consistent"],
        ["Sales", "Commercial terms and customer qualification are understood"],
        ["Onboarding", "Customers can begin using the plan appropriately"],
        ["Support", "The organisation can assist customers with relevant requirements"],
        ["Measurement", "Acquisition, activation and commercial outcomes can be evaluated"],
      ]}
    />
  );
}

const dependencies = [
  ["Positioning", "The intended customer understands the value."],
  ["Product", "The promised capabilities are available."],
  ["Engineering", "Permissions and technical requirements work."],
  ["Billing", "Price, payment and subscription behaviour agree."],
  ["Sales", "Terms and qualification are understood."],
  ["Onboarding", "Customers can begin using the plan."],
  ["Support", "The organisation can help with real requirements."],
  ["Measurement", "Acquisition, activation and outcomes can be evaluated."],
];

const dependencyTemplate = `Dependency | Owner | Evidence | Current condition | Consequence if unresolved
--- | --- | --- | --- | ---
Positioning | | | Established / Requires verification / Unresolved / Not applicable |
Product | | | | |
Engineering | | | | |
Billing | | | | |
Sales | | | | |
Onboarding | | | | |
Support | | | | |
Measurement | | | | |`;

export function DependencyMapFigure() {
  return (
    <FigureFrame
      number="05"
      title="Commercial Dependency Map"
      description="A hypothetical launch of a new subscription plan, connected to eight dependencies: positioning, product, engineering, billing, sales, onboarding, support and measurement. A blank template is included for recording owner, evidence, condition and consequence."
      caption="The campaign can be ready while the organisation is not."
      note="Hypothetical example. Actual dependencies vary according to the product, commercial model and customer requirements."
    >
      <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Launch a new subscription plan</p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {dependencies.map(([name, detail]) => (
          <li key={name} className={card}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{name}</p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{detail}</p>
          </li>
        ))}
      </ul>
      <label htmlFor="dependency-template" className="mt-4 block text-sm font-medium text-zinc-800 dark:text-zinc-200">
        Blank dependency template. Select and copy it. Nothing typed here is stored.
      </label>
      <textarea id="dependency-template" readOnly value={dependencyTemplate} rows={8} className="mt-2 w-full rounded-md border border-zinc-300 bg-white p-3 font-mono text-xs text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200" />
    </FigureFrame>
  );
}

export function ValueChainTable() {
  return (
    <EditorialTable
      fixed
      caption="A commercial relationship has stages after acquisition. They are not a strict funnel."
      columns={["Stage", "Principal question"]}
      rows={[
        ["Acquisition", "Are relevant customers entering the commercial process?"],
        ["Activation", "Can those customers begin obtaining value?"],
        ["Delivery", "Can the business consistently provide the intended experience?"],
        ["Retention", "Does the customer continue receiving sufficient value?"],
        ["Contribution", "Does the relationship support the commercial model?"],
      ]}
    />
  );
}

const chain = [
  ["Acquisition", "Are we attracting suitable customers?", "Marketing and sales: acquisition and commercial understanding."],
  ["Activation", "Can customers begin obtaining value?", "Product and onboarding."],
  ["Delivery", "Can we fulfil the commercial promise?", "Product and operations."],
  ["Retention", "Does the customer continue receiving value?", "Customer experience and product."],
  ["Contribution", "Does the relationship support the business?", "Commercial leadership and finance."],
];

export function ValueChainFigure() {
  return (
    <FigureFrame
      number="06"
      title="Commercial Value Chain"
      description="Five questions: acquisition, activation, delivery, retention and contribution. Several functions contribute, and the stages can overlap. No conversion rates are shown."
      caption="Acquisition is the beginning of a commercial relationship, not its complete economic outcome."
      note="Conceptual commercial value chain. Actual customer behaviour may not follow a strictly linear sequence. Responsibilities overlap."
    >
      <ol className="space-y-2">
        {chain.map(([stage, question, owner], index) => (
          <li key={stage} className={card}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{index + 1}. {stage}</p>
            <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{question}</p>
            <p className="mt-1 text-sm text-zinc-500">{owner}</p>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

export function SegmentEconomicsTable() {
  return (
    <EditorialTable
      caption="Hypothetical customer economics. Not results from any employer. Constant monthly revenue and direct costs. Excludes churn, one-time costs, financing, tax and fixed overhead."
      columns={["Measurement", "Segment A", "Segment B"]}
      rows={[
        ["Monthly revenue per customer", "€500", "€200"],
        ["Direct monthly delivery and support costs", "€300", "€50"],
        ["Monthly contribution before acquisition and fixed overhead", "€200", "€150"],
        ["Contribution margin", "40%", "75%"],
        ["Illustrative acquisition cost per customer", "€1,200", "€300"],
        ["Simplified acquisition cost payback", "6 months", "2 months"],
      ]}
    />
  );
}

export function CommitmentTable() {
  return (
    <EditorialTable
      fixed
      caption="The operating requirement should match the commitment being made."
      columns={["Commercial activity", "Typical commitment"]}
      rows={[
        ["Exploratory customer conversation", "Limited"],
        ["Proposition experiment", "Limited, depending on claims"],
        ["Controlled pilot", "Defined customer obligations"],
        ["Public acquisition campaign", "Potentially broader obligations"],
        ["Signed commercial agreement", "Contractual commitments"],
      ]}
    />
  );
}

export function ReviewTable() {
  return (
    <EditorialTable
      caption="Illustrative assessment of an invented company. Expressed interest is not confirmed demand."
      columns={["Dimension", "Illustrative assessment"]}
      rows={[
        ["Market promise", "The product is positioned around straightforward implementation and reduced administrative work."],
        ["Demand profile", "Several qualified businesses have expressed interest."],
        ["Product readiness", "Core functionality is available, but some configurations require assistance."],
        ["Delivery capacity", "Manual implementation limits how many customers can be supported at once."],
        ["Commercial economics", "Acquisition looks promising, but implementation and support costs need further assessment."],
        ["Feedback and adaptation", "Early requirements suggest ways to simplify onboarding."],
      ]}
    />
  );
}

export function MeasureTable() {
  return (
    <EditorialTable
      fixed
      caption="Example indicators. There is no universal benchmark."
      columns={["Measurement area", "Example indicators"]}
      rows={[
        ["Demand quality", "Qualified opportunities, segment fit and stated requirements."],
        ["Commercial conversion", "Opportunity progression, purchasing decisions and reasons for losses."],
        ["Customer activation", "Time to first meaningful value, onboarding completion and implementation effort."],
        ["Delivery quality", "Reliability, support requirements, service performance and customer feedback."],
        ["Capacity", "Available implementation resources, outstanding work and operating constraints."],
        ["Commercial contribution", "Revenue, direct delivery costs, acquisition costs and retention."],
      ]}
    />
  );
}
