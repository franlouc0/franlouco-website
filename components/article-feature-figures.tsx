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

const card = "rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950";

export function FeatureCostTable() {
  return (
    <EditorialTable
      caption="Seven parts of feature ownership. They are not a formula, and they should not be added together without a consistent unit of measurement."
      columns={["Cost dimension", "What the business takes responsibility for"]}
      rows={[
        ["Implementation", "Research, design, development, integration and testing"],
        ["Maintenance", "Fixes, dependency updates, reliability and future compatibility"],
        ["Product complexity", "Additional interfaces, workflows, settings and customer decisions"],
        ["Operational support", "Documentation, onboarding, training and customer assistance"],
        ["Coordination", "Dependencies across engineering, product, commercial and operational teams"],
        ["Opportunity cost", "Work and commercial experiments displaced by the feature"],
        ["Removal or replacement", "Migration, communication and technical change if the feature is retired"],
      ]}
    />
  );
}

export function FeatureCommitmentFigure() {
  const continuing = ["Maintenance", "Product complexity", "Operational support", "Coordination", "Opportunity cost", "Removal or replacement"];
  return (
    <FigureFrame
      number="01"
      title="The Total Feature Commitment"
      description="Implementation is shown as one layer. Six continuing responsibilities sit with it: maintenance, product complexity, operational support, coordination, opportunity cost, and removal or replacement. The blocks are not drawn to scale."
      caption="Implementation is only one part of feature ownership."
      note="Proposed conceptual model by Francisco Lourenço. The dimensions are not proportional financial estimates and should not be added together without a consistent measurement basis."
    >
      <div className={`${card} border-green-400`}>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-green-700 dark:text-green-400">Initial implementation</p>
        <p className="mt-1 text-sm text-zinc-800 dark:text-zinc-200">Research, design, development, integration and testing.</p>
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {continuing.map((item) => (
          <p key={item} className={`${card} text-sm text-zinc-800 dark:text-zinc-200`}>{item}</p>
        ))}
      </div>
    </FigureFrame>
  );
}

export function FeatureSnapshotTable() {
  return (
    <EditorialTable
      caption="Founder-reported snapshot. Revenue and monthly recurring revenue are approximate euro figures from late November 2026, about six weeks into the public experiment. Occupied spots are the board on 26 November 2026, not recurring subscriptions."
      columns={["Metric", "Historical snapshot"]}
      rows={[
        ["Approximate total revenue", "€140"],
        ["Approximate monthly recurring revenue", "€15"],
        ["Occupied advertising spots", "15 of 50"],
        ["Public experiment period", "Approximately six weeks"],
      ]}
    />
  );
}

export function FeatureUselessFigure() {
  const nodes = ["Authentication", "Payments", "Subscriptions", "Inventory", "Analytics", "Customer access"];
  return (
    <FigureFrame
      number="02"
      title="A simple offer, several responsibilities"
      description="A weekly advertising placement is connected to authentication, payments, subscriptions, inventory, analytics and customer access. The diagram shows relationships between responsibilities, not a technical architecture."
      caption="A simple commercial proposition can require several interconnected product responsibilities."
      note="Based on the public Useless Ads product. It is not a specification of databases or infrastructure."
    >
      <p className={`${card} border-orange-400 text-sm font-semibold text-zinc-900 dark:text-zinc-50`}>
        Advertising placements from $0.99 a week
      </p>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {nodes.map((item) => (
          <p key={item} className={`${card} text-sm text-zinc-800 dark:text-zinc-200`}>{item}</p>
        ))}
      </div>
    </FigureFrame>
  );
}

export function FeatureRequestFigure() {
  const steps = [
    ["Request", "An automated weekly PDF report."],
    ["Problem", "Performance information is difficult to share."],
    ["Outcome", "Communicate results to internal stakeholders."],
    ["Intervention", "Export, shareable view, clearer dashboard, or scheduled reporting."],
  ];
  return (
    <FigureFrame
      number="03"
      title="From customer request to product decision"
      description="Four stages: the request, the underlying problem, the outcome the customer needs, and a choice among possible interventions. The last stage lists more than one possible solution."
      caption="A customer request identifies something worth understanding. It does not automatically define the solution."
      note="Hypothetical example of separating a requested feature from the underlying customer requirement."
    >
      <ol className="grid gap-3 sm:grid-cols-4">
        {steps.map(([name, detail], index) => (
          <li key={name} className={card}>
            <p className="text-[11px] font-semibold text-green-700 dark:text-green-400">{index + 1}. {name}</p>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{detail}</p>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

export function FeatureDebtTable() {
  return (
    <EditorialTable
      caption="Related ideas, kept distinct. A feature can be technically sound and still create feature debt."
      columns={["Type of debt", "Principal source"]}
      rows={[
        ["Technical debt", "Implementation choices that create additional future engineering work"],
        ["Operational debt", "Unresolved decisions, commitments and coordination problems"],
        ["Feature debt", "Functionality whose continuing obligations are no longer sufficiently justified"],
      ]}
    />
  );
}

export function FeatureDebtFigure() {
  return (
    <FigureFrame
      number="04"
      title="Accumulation of feature debt"
      description="Two conceptual patterns. One adds commitments without review, so the ownership burden grows. The other reviews and consolidates, so some obligations are removed or combined. Neither pattern is a measured cost curve."
      caption="Individual feature decisions can create collective product complexity."
      note="Conceptual illustration. The descriptions do not represent measured engineering costs or a guaranteed rate of complexity."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className={`${card} border-orange-400`}>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-orange-700 dark:text-orange-300">Without review</p>
          <p className="mt-2 text-sm text-zinc-800 dark:text-zinc-200">Each new capability stays. Interfaces, tests, support and dependencies accumulate. Labelled as a direction, not a result.</p>
        </div>
        <div className={`${card} border-green-400`}>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-green-700 dark:text-green-400">With review</p>
          <p className="mt-2 text-sm text-zinc-800 dark:text-zinc-200">Some capabilities are kept, some are merged, and some are retired when the reason for owning them has gone. Labelled as a direction, not a result.</p>
        </div>
      </div>
    </FigureFrame>
  );
}

const framework = [
  ["Problem", "What customer or business problem exists?"],
  ["Evidence", "What supports its existence and importance?"],
  ["Outcome", "What should improve?"],
  ["Alternatives", "Could a smaller intervention solve it?"],
  ["Total commitment", "What will we need to own and maintain?"],
  ["Strategic fit", "Does it support the current product direction?"],
  ["Review criteria", "How will we know whether it was justified?"],
];

export function FeatureFrameworkFigure() {
  return (
    <FigureFrame
      number="05"
      title="The Feature Commitment Framework"
      description="Seven qualitative considerations before a production commitment: problem, evidence, outcome, alternatives, total commitment, strategic fit and review criteria. The decision may be to build, test, defer or decline. There is no score."
      caption="Evaluate a feature as a continuing business commitment before introducing it into production."
      note="Proposed qualitative framework by Francisco Lourenço. Different product decisions require different levels of scrutiny."
    >
      <ol className="grid gap-2 sm:grid-cols-2">
        {framework.map(([name, question], index) => (
          <li key={name} className={card}>
            <p className="text-[11px] font-semibold text-green-700 dark:text-green-400">{index + 1}. {name}</p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{question}</p>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs text-zinc-500">Possible decisions, named rather than scored: build, test, defer, or decline.</p>
    </FigureFrame>
  );
}

export function FeatureEvidenceTable() {
  return (
    <EditorialTable
      caption="Types of evidence, not a ladder that every feature must climb. A security obligation does not need to be popular."
      columns={["Evidence", "What it may establish"]}
      rows={[
        ["Internal observation", "A potential problem or improvement worth investigating"],
        ["Customer request", "A stated requirement from a particular customer"],
        ["Recurring customer feedback", "A problem experienced across several relevant users"],
        ["Behavioural data", "A recorded pattern of product usage or friction"],
        ["Commercial evidence", "A relationship between the problem and purchasing decisions"],
        ["Validated intervention", "Evidence that a proposed solution improves the intended outcome"],
        ["Mandatory requirement", "A documented security, accessibility, contractual or regulatory obligation"],
      ]}
    />
  );
}

const quadrants = [
  ["Build selectively", "Stronger evidence, limited commitment", "Consider implementation, subject to wider priorities and material risks."],
  ["Evaluate strategic investment", "Stronger evidence, substantial commitment", "Assess trade-offs, dependencies and continuing ownership."],
  ["Experiment", "Limited evidence, limited commitment", "Test and learn before accepting a permanent commitment."],
  ["Validate first", "Limited evidence, substantial commitment", "Reduce uncertainty before accepting the commitment."],
];

export function FeatureMatrixFigure() {
  return (
    <FigureFrame
      number="06"
      title="The Feature Investment Matrix"
      description="A qualitative matrix. The vertical axis is the strength of evidence that the proposed intervention will work, from limited to stronger. The horizontal axis is the continuing feature commitment, from limited to substantial. The four conditions are experiment, build selectively, validate first, and evaluate strategic investment."
      caption="Match the scale of implementation to the strength of the available evidence."
      note="Proposed qualitative product prioritisation model. Mandatory security, legal, contractual and accessibility requirements may override the matrix."
    >
      <p className="mb-2 text-xs text-zinc-500">Vertical axis: evidence for the proposed intervention, limited at the bottom and stronger at the top. Horizontal axis: continuing commitment, limited on the left and substantial on the right.</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {quadrants.map(([title, place, action]) => (
          <div key={title} className={card}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{title}</p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">{place}</p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{action}</p>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

const categories = [
  ["Protect", "Preserve the product: reliability, security, accessibility and essential maintenance."],
  ["Improve", "Strengthen existing value: established problems, simpler workflows, better task completion."],
  ["Validate", "Reduce uncertainty: experiments, prototypes and technical or commercial tests."],
  ["Extend", "Develop new value: justified capabilities, integrations and commercial opportunities."],
];

export function FeatureRoadmapFigure() {
  return (
    <FigureFrame
      number="07"
      title="Protect, Improve, Validate, Extend"
      description="Four purposes for product work: protect the product, improve existing value, validate an uncertainty, and extend into justified new capability. They are not percentages and they are not a fixed order."
      caption="A product roadmap should describe why work deserves investment, not simply when it will be completed."
      note="Proposed roadmap classification. The categories describe the purpose of development work rather than a fixed priority order."
    >
      <div className="grid gap-2 sm:grid-cols-2">
        {categories.map(([name, detail]) => (
          <div key={name} className={card}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{name}</p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{detail}</p>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

export function FeatureEnvironmentFigure() {
  return (
    <FigureFrame
      number="08"
      title="Exploration and production"
      description="Exploration is for learning, through prototypes, experiments and feasibility tests. Production is for continuing ownership, including reliability, customer expectations, dependencies, maintenance and support. A decision sits between them: proceed, investigate further, change the solution, or stop."
      caption="Not everything developed during exploration needs to become permanent product functionality."
      note="Proposed distinction. An experiment does not have to become a feature."
    >
      <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
        <div className={card}>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Exploration</p>
          <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">Learn</p>
          <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">Prototypes, alternative interfaces, customer experiments, temporary workflows, technical feasibility.</p>
        </div>
        <p className="self-center text-center text-xs font-semibold text-zinc-500">Does the evidence justify owning it?</p>
        <div className={`${card} border-green-400`}>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-green-700 dark:text-green-400">Production</p>
          <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">Own</p>
          <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">Reliable implementation, customer expectations, dependencies, maintenance and operational support.</p>
        </div>
      </div>
    </FigureFrame>
  );
}

export function FeatureAnalyticsTable() {
  return (
    <EditorialTable
      caption="Questions usage data can help answer. None of them, alone, proves that a feature caused retention or revenue."
      columns={["Measurement", "Question it helps answer"]}
      rows={[
        ["Eligible adoption", "Are the customers who need the feature using it?"],
        ["Task completion", "Does the feature help customers accomplish its intended purpose?"],
        ["Continued usage", "Does its value persist beyond initial experimentation?"],
        ["Commercial contribution", "Does it influence conversion, retention or expansion where that is relevant?"],
        ["Support requirements", "Does it introduce recurring assistance or operational work?"],
        ["Reliability", "Can the business maintain the feature at an appropriate level of quality?"],
        ["Customer feedback", "Does it address the problem customers originally experienced?"],
      ]}
    />
  );
}

export function FeatureExampleTable() {
  return (
    <EditorialTable
      caption="Hypothetical early-stage B2B collaboration product. This is not an internal decision at Amplear, Coompass, Useless Ads or an IBC Group client."
      columns={["Consideration", "Illustrative assessment"]}
      rows={[
        ["Problem", "Customers need to communicate product activity to internal stakeholders"],
        ["Evidence", "Several customer conversations indicate reporting difficulties"],
        ["Outcome", "Customers can share useful performance information with decision-makers"],
        ["Alternatives", "Improve existing reports, enable a simple export, or create a shareable view"],
        ["Total commitment", "A full module would add permissions, scheduling, storage and support"],
        ["Strategic fit", "Reporting supports the intended B2B customer segment"],
        ["Review criteria", "Relevant customers can complete the reporting task with less effort"],
      ]}
    />
  );
}

export function FeatureRecordTable() {
  return (
    <EditorialTable
      caption="A working record for a substantial feature decision. A small interface correction does not need every field."
      columns={["Field", "Purpose"]}
      rows={[
        ["Proposed capability", "Describe the feature being considered"],
        ["Problem", "Explain the customer or business requirement"],
        ["Target users", "Identify who experiences the problem"],
        ["Supporting evidence", "Record the observations that justify investigation"],
        ["Intended outcome", "Establish what should improve"],
        ["Alternatives considered", "Explain why other interventions were accepted or rejected"],
        ["Total commitment", "Identify development, maintenance and operational implications"],
        ["Strategic fit", "Connect the decision with current business objectives"],
        ["Accountable owner", "Establish responsibility for the decision and the later review"],
        ["Evaluation criteria", "Define how the organisation will assess the feature"],
        ["Decision and reasoning", "Record whether to build, test, defer or decline"],
        ["Review point", "Establish when the decision should be reconsidered"],
      ]}
    />
  );
}
