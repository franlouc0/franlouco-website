import { FigureFrame } from "./article-editorial";

const diagnostics = [
  {
    area: "Market",
    problem: "Demand is unclear or poorly understood.",
    response: "Customer research and proposition testing.",
  },
  {
    area: "Product",
    problem: "Activation, usability or value is weak.",
    response: "Product improvement and customer learning.",
  },
  {
    area: "Distribution",
    problem: "Qualified reach is insufficient.",
    response: "Acquisition and channel work.",
  },
  {
    area: "Commercial",
    problem: "Conversion or the sales process is weak.",
    response: "Positioning, pricing or sales enablement.",
  },
  {
    area: "Operations",
    problem: "Agreed priorities are not being carried out.",
    response: "Ownership, coordination and operating rhythm.",
  },
];

const stages = [
  ["Validation", "Customer understanding and proposition testing.", "Founder or experienced generalist."],
  ["Early traction", "Positioning and acquisition experiments.", "Marketing or growth lead."],
  ["Emerging repeatable growth", "Commercial coordination.", "Head of Marketing, VP Growth or fractional CMO."],
  ["Scaling", "Resources, team development and accountability.", "Dedicated CMO."],
  ["Established growth", "Market expansion, brand and specialist teams.", "Strategic CMO."],
];

const functions = [
  ["CEO", "Business direction"],
  ["CMO", "Market and demand"],
  ["Product", "Customer utility"],
  ["Commercial", "Revenue conversion"],
  ["Finance", "Capital and economics"],
  ["COO", "Operational execution"],
];

const quadrants = [
  {
    title: "Executive mismatch",
    text: "High accountability, low decision authority. Expectations exceed the ability to influence outcomes.",
    aligned: false,
  },
  {
    title: "Aligned mandate",
    text: "High accountability, high decision authority. Clear outcomes and appropriate decision rights.",
    aligned: true,
  },
  {
    title: "Limited mandate",
    text: "Low accountability, low decision authority. Narrow responsibilities and restricted scope.",
    aligned: false,
  },
  {
    title: "Unclear governance",
    text: "Low accountability, high decision authority. Decision rights without sufficiently defined outcomes.",
    aligned: false,
  },
];

const phases = [
  {
    when: "Days 1-30",
    name: "Understand",
    activities: ["Customer and market assessment", "Product and commercial review", "Analytics baseline", "Growth constraint diagnosis"],
    output: "Business diagnosis",
  },
  {
    when: "Days 31-60",
    name: "Prioritise and test",
    activities: ["Positioning and acquisition experiments", "Cross-functional alignment", "Resource allocation", "Defined ownership and measurement"],
    output: "Evidence and priorities",
  },
  {
    when: "Days 61-90",
    name: "Consolidate",
    activities: ["Review outcomes", "Refine budget and team requirements", "Establish recurring reviews", "Define the next operating priorities"],
    output: "Executable growth strategy",
  },
];

const measures = [
  ["Market and brand", "Qualified reach, relevant search demand, customer research", "Are we reaching and being understood by the right people?"],
  ["Acquisition", "Qualified leads, acquisition costs, channel contribution", "Can we attract relevant potential customers?"],
  ["Activation", "First meaningful product action, onboarding completion", "Are customers experiencing the product's value?"],
  ["Commercial conversion", "Sales conversion, revenue, qualified pipeline", "Is market interest becoming business activity?"],
  ["Retention", "Customer churn, repeat usage, expansion revenue", "Are customers continuing to receive value?"],
  ["Economics", "Contribution margin, CAC payback, acquisition efficiency", "Does growth make economic sense?"],
  ["Execution", "Initiative ownership, experiment completion, learning", "Can the organisation deliver and improve its strategy?"],
];

export function CmoDiagnosticFigure() {
  return (
    <FigureFrame
      number="01"
      title="Diagnose the business before hiring the executive"
      description="Five overlapping diagnostic areas: market, product, distribution, commercial and operations, each with a problem and a possible response."
      caption="Hire for the business problem, not the job title."
      note="Conceptual diagnostic framework. Several constraints may exist simultaneously and require cross-functional intervention."
    >
      <ol className="grid gap-3 sm:grid-cols-2">
        {diagnostics.map((item) => (
          <li key={item.area} className="rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{item.area}</p>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              <span className="font-medium text-zinc-800 dark:text-zinc-200">Problem. </span>
              {item.problem}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              <span className="font-medium text-zinc-800 dark:text-zinc-200">Possible response. </span>
              {item.response}
            </p>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

export function CmoMaturityFigure() {
  return (
    <FigureFrame
      number="02"
      title="Marketing leadership across company maturity"
      description="Five illustrative stages, from validation to established growth, each with a marketing challenge and a possible leadership requirement."
      caption="The leadership requirement changes as the business develops."
      note="Illustrative operating model, not a mandatory hiring sequence. Company maturity does not necessarily correspond to funding stage."
    >
      <ol className="grid gap-3 lg:grid-cols-5">
        {stages.map(([stage, challenge, leader], index) => (
          <li key={stage} className="rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-green-700 dark:text-green-400">
              {index + 1}. {stage}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{challenge}</p>
            <p className="mt-2 text-xs font-medium leading-relaxed text-zinc-900 dark:text-zinc-100">{leader}</p>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

export function CmoOperatingModelFigure() {
  return (
    <FigureFrame
      number="03"
      title="The startup executive operating model"
      description="Six functions surround a shared business outcome. The functions are CEO, CMO, product, commercial, finance and COO. None sits above the others."
      caption="Shared objectives. Distinct responsibilities. Clear accountability."
      note="Conceptual executive collaboration model. Actual roles and reporting relationships depend on the organisation."
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {functions.map(([name, duty]) => (
          <div key={name} className="rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{name}</p>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{duty}</p>
          </div>
        ))}
        <div className="rounded-md border border-green-500/70 bg-green-400/10 p-3 sm:col-span-2 lg:col-span-3">
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Business outcomes</p>
          <p className="mt-1 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
            The centre of the model. Marketing does not sit above the other functions, and operations does not absorb every decision.
          </p>
        </div>
      </div>
    </FigureFrame>
  );
}

export function CmoAccountabilityFigure() {
  return (
    <FigureFrame
      number="04"
      title="Accountability and decision authority"
      description="A conceptual matrix. The vertical idea is accountability, from low to high. The horizontal idea is decision authority, from low to high. The preferred cell is high accountability with high decision authority."
      caption="Responsibility without appropriate decision authority creates an executive mismatch."
      note="Original qualitative framework. The relationships are conceptual and are not based on measured organisational data."
    >
      <p className="mb-3 text-xs text-zinc-500">Accountability increases down the list of mismatches. Decision authority is stated in each cell. The axes are conceptual, not numerical.</p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {quadrants.map((item) => (
          <li
            key={item.title}
            className={
              item.aligned
                ? "rounded-md border border-green-500 bg-green-400/10 p-3"
                : "rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950"
            }
          >
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{item.title}</p>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{item.text}</p>
          </li>
        ))}
      </ul>
    </FigureFrame>
  );
}

export function CmoNinetyDayFigure() {
  return (
    <FigureFrame
      number="05"
      title="The first 90 days"
      description="Three phases: understand in days 1 to 30, prioritise and test in days 31 to 60, and consolidate in days 61 to 90. Each phase lists activities and a main output."
      caption="From business diagnosis to an executable growth strategy."
      note="Illustrative executive onboarding framework. Not a guarantee of growth within 90 days."
    >
      <ol className="grid gap-3 lg:grid-cols-3">
        {phases.map((phase) => (
          <li key={phase.when} className="rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-green-700 dark:text-green-400">{phase.when}</p>
            <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">{phase.name}</p>
            <ul className="mt-2 space-y-1">
              {phase.activities.map((activity) => (
                <li key={activity} className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {activity}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs font-medium text-zinc-900 dark:text-zinc-100">Output: {phase.output}</p>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

export function CmoMeasurementTable() {
  return (
    <div className="my-8 overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <caption className="border-b border-zinc-200 px-4 py-3 text-left text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
          What a startup CMO can usefully watch. The CMO does not necessarily own every indicator.
        </caption>
        <thead className="bg-zinc-50 dark:bg-zinc-900/60">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-50">Measurement area</th>
            <th scope="col" className="px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-50">Useful indicators</th>
            <th scope="col" className="px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-50">Business question</th>
          </tr>
        </thead>
        <tbody>
          {measures.map(([area, indicators, question]) => (
            <tr key={area} className="border-t border-zinc-200 dark:border-zinc-800">
              <th scope="row" className="px-4 py-3 font-medium text-zinc-800 dark:text-zinc-200">{area}</th>
              <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{indicators}</td>
              <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{question}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
