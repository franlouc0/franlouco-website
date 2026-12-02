import { FigureFrame } from "./article-editorial";

function EditorialTable({
  caption,
  columns,
  rows,
}: {
  caption: string;
  columns: string[];
  rows: string[][];
}) {
  return (
    <div className="my-8 overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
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
              <th scope="row" className="px-4 py-3 align-top font-medium text-zinc-800 dark:text-zinc-200">
                {row[0]}
              </th>
              {row.slice(1).map((cell) => (
                <td key={cell} className="px-4 py-3 align-top text-zinc-600 dark:text-zinc-400">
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

const card =
  "rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950";

export function AuditSymptomsFigure() {
  const stages = [
    ["Observe", "What is happening?", "Collect product, commercial and operational evidence."],
    ["Interpret", "What might explain it?", "Distinguish observations from assumptions."],
    ["Connect", "Which functions influence the problem?", "Identify relationships and dependencies."],
    ["Diagnose", "What appears to be constraining progress?", "Evaluate the most plausible explanations."],
    ["Prioritise", "What should happen next?", "Recommend an investigation or an intervention."],
  ];
  return (
    <FigureFrame
      number="01"
      title="From symptoms to business decisions"
      description="Five stages: observe the evidence, interpret it, connect the functions involved, diagnose the likely constraint, and prioritise the next step."
      caption="A business audit should progress from evidence to decisions, not from assumptions to predetermined solutions."
    >
      <ol className="grid gap-3 md:grid-cols-5">
        {stages.map(([name, question, detail], index) => (
          <li key={name} className={card}>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
              {index + 1}. {name}
            </p>
            <p className="mt-2 text-sm font-semibold text-zinc-900 dark:text-zinc-50">{question}</p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{detail}</p>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

export function AuditConditionsFigure() {
  const stages = [
    ["Concept validation", "Evidence that the problem is real"],
    ["Initial product adoption", "Evidence that users can receive value"],
    ["Commercial validation", "Evidence of willingness to pay"],
    ["Emerging repeatability", "Evidence of repeated acquisition and retention"],
    ["Expansion", "Evidence that greater activity still holds"],
  ];
  return (
    <FigureFrame
      number="02"
      title="Business operating conditions"
      description="Five overlapping operating conditions: concept validation, initial product adoption, commercial validation, emerging repeatability and expansion. They are not tied to funding rounds and do not have to occur in a fixed order."
      caption="Assess the business according to its operating condition, not its funding round."
      note="Conditions can overlap. A new product inside an older company may need to return to customer validation."
    >
      <ol className="grid gap-3 sm:grid-cols-5">
        {stages.map(([name, evidence], index) => (
          <li key={name} className={card}>
            <p className="text-[11px] font-semibold text-green-700 dark:text-green-400">{index + 1}</p>
            <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">{name}</p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{evidence}</p>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

export function AuditConditionsTable() {
  return (
    <EditorialTable
      caption="Illustrative operating conditions. They describe the question the business is actually facing, not its age or its last funding round."
      columns={["Operating condition", "Principal question"]}
      rows={[
        ["Concept validation", "Does the proposed solution address a meaningful problem?"],
        ["Initial product adoption", "Can the product deliver value to its intended users?"],
        ["Commercial validation", "Are customers willing to pay under realistic conditions?"],
        ["Emerging repeatability", "Can the business repeatedly acquire and retain suitable customers?"],
        ["Expansion", "Can greater commercial activity be supported without weakening economics or experience?"],
      ]}
    />
  );
}

const dimensions = [
  ["Market and customer", "Customer and demand", "sm:col-start-1 sm:row-start-1"],
  ["Product value", "Value and readiness", "sm:col-start-2 sm:row-start-1"],
  ["Positioning", "Competitive relevance", "sm:col-start-3 sm:row-start-1"],
  ["Distribution", "Customer access", "sm:col-start-1 sm:row-start-2"],
  ["Commercial model", "Business economics", "sm:col-start-3 sm:row-start-2"],
  ["Activation and retention", "Continued value", "sm:col-start-1 sm:row-start-3"],
  ["Operations", "Delivery and capability", "sm:col-start-2 sm:row-start-3"],
  ["Measurement", "Evidence and learning", "sm:col-start-3 sm:row-start-3"],
];

export function AuditFrameworkFigure() {
  return (
    <FigureFrame
      number="03"
      title="The Eight-Dimension Business Audit Framework"
      description="Eight connected dimensions around the business operating condition: market and customer, product value, positioning, commercial model, distribution, activation and retention, operations, and measurement. They are not isolated departmental scores."
      caption="Eight dimensions. One connected business assessment."
      note="Original proposed methodology by Francisco Lourenço. The dimensions influence one another and should not be interpreted as isolated departmental scores."
    >
      <div className="grid gap-3 sm:grid-cols-3 sm:grid-rows-3">
        <div className={`${card} order-first border-green-400 bg-green-400/10 sm:col-start-2 sm:row-start-2`}>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-green-700 dark:text-green-400">
            Centre
          </p>
          <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            Business operating condition
          </p>
          <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
            The circumstance the next decision has to fit.
          </p>
        </div>
        {dimensions.map(([label, detail, position]) => (
          <div key={label} className={`${card} ${position}`}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{label}</p>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{detail}</p>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

export function AuditEvidenceTable() {
  return (
    <EditorialTable
      caption="Each source answers a different question. None of them, on its own, establishes the cause of a business problem."
      columns={["Evidence source", "What it helps establish"]}
      rows={[
        ["Founder and leadership conversations", "Strategic intent, assumptions, priorities and known constraints"],
        ["Product walkthroughs", "Actual customer experience and product readiness"],
        ["Customer interviews and feedback", "Problems, expectations, objections and perceived value"],
        ["Commercial records", "Revenue, pipeline, conversion and customer relationships"],
        ["Product analytics", "Activation, usage patterns and retention"],
        ["Competitive research", "Market alternatives and positioning"],
        ["Operational records", "Current commitments, ownership and execution dependencies"],
        ["Financial information", "Resource constraints and commercial economics"],
      ]}
    />
  );
}

export function AuditTriangulationFigure() {
  const sources = [
    ["People", "Founders, employees, customers and commercial stakeholders."],
    ["Data", "Analytics, financial records, commercial reporting and recorded behaviour."],
    ["Observation", "Product experience, operational processes and direct assessment."],
  ];
  return (
    <FigureFrame
      number="04"
      title="Evidence triangulation"
      description="Three evidence categories, people, data and observation, used together to support an interpretation. Agreement improves confidence. It does not by itself prove a cause."
      caption="Evaluate important business questions through multiple relevant sources."
      note="Conceptual evidence model. The appropriate verification requirements depend on the importance of the decision."
    >
      <div className="grid gap-3 md:grid-cols-3">
        {sources.map(([label, detail]) => (
          <div key={label} className={card}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{label}</p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{detail}</p>
          </div>
        ))}
      </div>
      <p className={`${card} mt-3 border-green-400 text-sm font-semibold text-zinc-900 dark:text-zinc-50`}>
        Supported interpretation: a reasoned explanation that more than one relevant source can carry. It is not a proof of cause.
      </p>
    </FigureFrame>
  );
}

export function AuditConstraintTable() {
  return (
    <EditorialTable
      caption="Diagnostic possibilities, not automatic conclusions. Several causes can sit behind the same symptom."
      columns={["Visible symptom", "Potential underlying constraint", "Evidence to examine"]}
      rows={[
        ["Weak acquisition", "Poor channel access, unclear positioning or limited demand", "Audience quality, customer research and channel performance"],
        ["Weak sales conversion", "Pricing, trust, product fit or the commercial process", "Sales objections, product evaluations and lost opportunities"],
        ["Weak activation", "Onboarding friction or insufficient product value", "Product events, walkthroughs and customer feedback"],
        ["Weak retention", "Limited recurring utility or the wrong customers acquired", "Cohort behaviour, cancellations and customer interviews"],
        ["Slow product delivery", "Capacity limits, dependencies or unclear priorities", "Delivery records, backlog and decision history"],
        ["Delayed commercial progress", "Product readiness or decision bottlenecks", "Active commitments, ownership and commercial requirements"],
      ]}
    />
  );
}

export function AuditConstraintFigure() {
  return (
    <FigureFrame
      number="05"
      title="The Business Constraint Map"
      description="A hypothetical B2B software example. The visible symptom is insufficient growth, which leadership attributes to acquisition. Observations include traffic, weak activation, implementation confusion and a feature-led roadmap. The working hypothesis is product adoption and onboarding. The next step is to investigate that hypothesis before expanding acquisition."
      caption="Identify the underlying constraint before committing resources to the visible symptom."
      note="Hypothetical example. The relationship between observations and proposed causes requires further investigation."
    >
      <ol className="space-y-3">
        <li className={card}>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Visible symptom</p>
          <p className="mt-1 text-sm text-zinc-800 dark:text-zinc-200">
            Insufficient commercial growth. Leadership believes the company needs more acquisition.
          </p>
        </li>
        <li className={card}>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Observations</p>
          <ul className="mt-2 space-y-1 text-sm text-zinc-700 dark:text-zinc-300">
            <li>Encouraging traffic.</li>
            <li>Weak activation.</li>
            <li>Customer confusion about implementation.</li>
            <li>Development focused on additional features.</li>
          </ul>
        </li>
        <li className={`${card} border-orange-400`}>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-orange-700 dark:text-orange-300">
            Working hypothesis, not a conclusion
          </p>
          <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            Product adoption and onboarding.
          </p>
        </li>
        <li className={card}>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Proposed next investigation</p>
          <ul className="mt-2 space-y-1 text-sm text-zinc-700 dark:text-zinc-300">
            <li>Examine onboarding behaviour.</li>
            <li>Review customer feedback.</li>
            <li>Validate implementation requirements.</li>
            <li>Confirm tracking quality.</li>
          </ul>
        </li>
        <li className={card}>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Proposed intervention</p>
          <p className="mt-1 text-sm text-zinc-800 dark:text-zinc-200">
            Improve the adoption experience and evaluate customer behaviour before substantially expanding acquisition.
          </p>
        </li>
      </ol>
    </FigureFrame>
  );
}

export function AuditPriorityFigure() {
  const cells = [
    ["Higher impact, lower effort", "Act first. Potential immediate improvements."],
    ["Higher impact, higher effort", "Plan carefully. Strategic commitments that need the right resources."],
    ["Lower impact, lower effort", "Consider selectively. Supporting improvements."],
    ["Lower impact, higher effort", "Defer or decline. A weak immediate case for investment."],
  ];
  return (
    <FigureFrame
      number="06"
      title="Intervention priority matrix"
      description="A qualitative impact and effort matrix. Higher impact and lower effort comes first. Higher impact and higher effort needs a plan. Lower impact and lower effort is selective. Lower impact and higher effort is deferred. Evidence, urgency, risk, dependencies and mandatory obligations can override the matrix."
      caption="Impact and effort provide an initial view of intervention priorities."
      note="This is a conventional impact-effort view, not an invention of the author. Evidence quality, urgency, risk exposure, dependencies and sequencing still apply. Security, legal, contractual and operational obligations can override the matrix."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {cells.map(([title, detail]) => (
          <div key={title} className={card}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{title}</p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{detail}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-zinc-500">
        Horizontal axis: implementation effort, lower to higher. Vertical axis: business impact, lower to higher. The labels above carry the meaning. Colour is not required to read the matrix.
      </p>
    </FigureFrame>
  );
}

export function AuditTimelineFigure() {
  const days = [
    ["Days 1-2", "Context and scope", "Defined assessment scope"],
    ["Days 3-4", "Market and product", "Market-product assessment"],
    ["Days 5-6", "Commercial performance", "Commercial assessment"],
    ["Days 7-8", "Operating capabilities", "Business Constraint Map"],
    ["Days 9-10", "Findings and priorities", "Initial implementation plan"],
  ];
  return (
    <FigureFrame
      number="07"
      title="The ten-day initial audit"
      description="An illustrative ten working day sequence: context and scope, market and product, commercial performance, operating capabilities, then findings and priorities."
      caption="From business context to an initial evidence-informed assessment."
      note="Illustrative schedule, subject to company complexity and information availability."
    >
      <ol className="space-y-3">
        {days.map(([when, work, output]) => (
          <li key={when} className="grid gap-1 border-l-2 border-green-400 pl-4 sm:grid-cols-[7rem_1fr_1fr] sm:items-baseline sm:gap-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">{when}</p>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{work}</p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Output: {output}</p>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

export function AuditSaasTable() {
  return (
    <EditorialTable
      caption="Hypothetical early-stage B2B software company. These findings are illustrative. They are not an assessment of SendFeedback.ai, Amplear or an IBC Group client."
      columns={["Audit dimension", "Illustrative finding"]}
      rows={[
        ["Market and customer", "The intended market is broader than the observed customer segment"],
        ["Product", "New users encounter implementation friction"],
        ["Positioning", "The proposition does not sufficiently explain practical adoption"],
        ["Commercial model", "Early revenue exists, but long-term economics remain uncertain"],
        ["Distribution", "Acquisition activity is generating initial product interest"],
        ["Activation and retention", "The first meaningful product outcome is not consistently reached"],
        ["Operations", "Product and marketing priorities are insufficiently connected"],
        ["Measurement", "Existing data does not fully establish acquisition efficiency or retention"],
      ]}
    />
  );
}
