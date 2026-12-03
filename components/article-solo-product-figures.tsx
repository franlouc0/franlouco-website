import { FigureFrame } from "./article-editorial";
import {
  DEFAULT_SOLO_PRODUCT_INPUTS,
  calculateFounderTimeSensitivity,
  calculateRevenueSensitivity,
  calculateSoloProductSustainability,
  formatEuro,
  formatHours,
  formatPercent,
  TIME_SENSITIVITY_HOURS,
  TIME_SENSITIVITY_RECEIPTS,
  REVENUE_SENSITIVITY_RECEIPTS,
} from "@/lib/solo-product-model";

function Card({ title, body, kicker }: { title: string; body: string; kicker?: string }) {
  return (
    <div className="rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950">
      {kicker ? <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">{kicker}</p> : null}
      <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{title}</p>
      <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{body}</p>
    </div>
  );
}

const operatingFunctions = [
  ["01", "Product and technical delivery", "Develop and maintain the functionality promised to customers."],
  ["02", "Market understanding and distribution", "Understand relevance and establish commercial access."],
  ["03", "Monetisation and financial management", "Turn customer value into receipts and understand the costs."],
  ["04", "Customer experience and service obligations", "Maintain the service and support that were promised."],
  ["05", "Risk and operating continuity", "See what could interrupt appropriate operation."],
  ["06", "Learning and strategic decisions", "Read the evidence and choose the next commitment."],
];

export function SoloProductOperatingModel() {
  return (
    <FigureFrame
      number="01"
      title="The Solo Product Operating Model"
      description="A central solo founder, holding attention, time, expertise and available resources, connected to six operating functions: product and technical delivery, market understanding and distribution, monetisation and financial management, customer experience and service obligations, risk and operating continuity, and learning and strategic decisions."
      caption="A solo business is not necessarily a simple business. It is a business in which organisational responsibility is highly concentrated."
      note="Conceptual operating model. The six functions describe responsibilities rather than mandatory departments or equal time requirements. Software and external services can support them. The founder still has to understand the arrangement."
    >
      <div className="grid gap-3 lg:grid-cols-3">
        <div className="order-2 grid gap-3 lg:order-1">
          {operatingFunctions.slice(0, 3).map(([index, title, body]) => (
            <Card key={index} kicker={index} title={title} body={body} />
          ))}
        </div>
        <div className="order-1 flex items-center justify-center lg:order-2">
          <div className="w-full rounded-md border border-green-400 bg-white p-4 text-center dark:bg-zinc-950">
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Solo founder</p>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Attention, time, expertise and available resources. Responsibility stays here even when work is supported.</p>
          </div>
        </div>
        <div className="order-3 grid gap-3">
          {operatingFunctions.slice(3).map(([index, title, body]) => (
            <Card key={index} kicker={index} title={title} body={body} />
          ))}
        </div>
      </div>
    </FigureFrame>
  );
}

const attentionCategories = [
  ["Protect", "What must keep working?", "Maintain existing commitments.", "A payment failure or a customer problem."],
  ["Learn", "What uncertainty matters now?", "Reduce a specific uncertainty.", "Why someone paid, or why they left."],
  ["Acquire", "Where can relevant demand come from?", "Create relevant commercial opportunities.", "A bounded distribution experiment."],
  ["Improve", "What would make the product easier to operate or more useful?", "Increase usefulness or remove unnecessary effort.", "A smaller onboarding step."],
  ["Decide", "What commitment comes next?", "Choose the direction.", "A review of whether to continue."],
];

export function FounderAttentionFramework() {
  return (
    <FigureFrame
      number="02"
      title="The Founder Attention Allocation Framework"
      description="Five equal categories of founder attention: Protect, Learn, Acquire, Improve and Decide. None is ranked above the others."
      caption="Attention should be allocated according to the actual operating condition of the business rather than exclusively according to the founder's preferred activities."
      note="The five categories describe competing uses of founder attention. There is no universal allocation formula."
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {attentionCategories.map(([title, question, description, example]) => (
          <div key={title} className="rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950">
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{title}</p>
            <p className="mt-2 text-sm text-zinc-800 dark:text-zinc-200">{question}</p>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{description}</p>
            <p className="mt-2 text-xs text-zinc-500">Example: {example}</p>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

const defaultAllocation = [
  { name: "Protect", hours: 2 },
  { name: "Learn", hours: 3 },
  { name: "Acquire", hours: 3 },
  { name: "Improve", hours: 1 },
  { name: "Decide", hours: 1 },
];

function AllocationBar({ available, parts, label }: { available: number; parts: { name: string; hours: number }[]; label: string }) {
  const allocated = parts.reduce((sum, part) => sum + part.hours, 0);
  const unallocated = Math.max(0, available - allocated);
  const scale = Math.max(available, allocated, 1);
  return (
    <div>
      <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{label}</p>
      <div className="mt-2 flex h-8 overflow-hidden rounded border border-zinc-300 dark:border-zinc-700" aria-hidden="true">
        {parts.map((part) => (
          <div key={part.name} className="flex items-center justify-center border-r border-white/40 bg-zinc-300 text-[10px] text-zinc-900 last:border-r-0 dark:bg-zinc-700 dark:text-zinc-100" style={{ width: `${(part.hours / scale) * 100}%` }}>
            {part.hours}
          </div>
        ))}
        {unallocated > 0 ? (
          <div className="flex items-center justify-center bg-transparent text-[10px] text-zinc-500" style={{ width: `${(unallocated / scale) * 100}%` }}>
            {unallocated}
          </div>
        ) : null}
      </div>
      <ul className="mt-2 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
        {parts.map((part) => (
          <li key={part.name}>
            {part.name}: {formatHours(part.hours)}, {formatPercent((part.hours / available) * 100)} of available capacity, {formatPercent((part.hours / allocated) * 100)} of allocated time.
          </li>
        ))}
        <li>Available: {formatHours(available)}. Allocated: {formatHours(allocated)}. Unallocated: {formatHours(unallocated)}.</li>
      </ul>
    </div>
  );
}

export function FounderAttentionAllocationFigure() {
  return (
    <FigureFrame
      number="03"
      title="Illustrative Founder Attention Allocation"
      description="A stacked bar for 10 available weekly hours: Protect 2, Learn 3, Acquire 3, Improve 1, Decide 1. Unallocated capacity is zero. A second example retains 2 hours unallocated. Neither example is a recommendation."
      caption="The example uses the entire available capacity. It is not an ideal allocation. Interruptions and unexpected work have nowhere to go unless something else is reduced."
      note="Hypothetical. Bar widths are calculated from the hours. The second example is not a recommendation to retain 20%."
    >
      <div className="space-y-6">
        <AllocationBar available={10} parts={defaultAllocation} label="Example A. All 10 hours allocated." />
        <AllocationBar
          available={10}
          parts={[
            { name: "Protect", hours: 2 },
            { name: "Learn", hours: 2 },
            { name: "Acquire", hours: 2 },
            { name: "Improve", hours: 1 },
            { name: "Decide", hours: 1 },
          ]}
          label="Example B. Eight hours allocated, two retained."
        />
      </div>
    </FigureFrame>
  );
}

const quadrants = [
  ["Top left", "Operationally demanding simplicity", "Low delivery complexity. High continuing founder commitment.", "Investigate recurring operating obligations.", "A manually supported subscription directory."],
  ["Top right", "Resource-intensive product", "High delivery complexity. High continuing founder commitment.", "Examine capacity and commercial justification.", "A complex multi-sided marketplace."],
  ["Bottom left", "Limited operating commitment", "Low delivery complexity. Low continuing founder commitment.", "Investigate commercial relevance.", "A downloadable digital resource."],
  ["Bottom right", "Technical investment, limited routine effort", "High delivery complexity. Low continuing founder commitment.", "Examine reliability and maintenance requirements.", "An automated specialist software utility."],
];

export function ProductSimplicityMatrix() {
  return (
    <FigureFrame
      number="04"
      title="The Product Simplicity-Commitment Matrix"
      description="A two-by-two matrix. Delivery and technical complexity increases to the right. Continuing founder commitment increases upwards. The four conditions are operationally demanding simplicity, resource-intensive product, limited operating commitment, and technical investment with limited routine effort."
      caption="A product can be easy to build while remaining difficult to operate independently."
      note="Qualitative assessment reference. None of the four conditions independently establishes profitability, commercial suitability or product viability. Useless Ads is not placed in a quadrant here."
    >
      <p className="mb-3 text-xs text-zinc-500">Vertical axis: continuing founder commitment, low at the bottom and high at the top. Horizontal axis: delivery and technical complexity, low on the left and high on the right.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {quadrants.map(([place, title, axes, question, example]) => (
          <Card key={place} kicker={place} title={title} body={`${axes} ${question} Hypothetical example: ${example}`} />
        ))}
      </div>
    </FigureFrame>
  );
}

const ladder = [
  ["01. Expressed interest", "A relevant person says the concept may be useful.", "Actual product behaviour."],
  ["02. Meaningful product engagement", "A person performs a relevant product action.", "Willingness to pay."],
  ["03. Initial payment", "A genuine commercial transaction occurs.", "Continuing demand."],
  ["04. Delivered customer value", "The service was delivered and, separately where possible, the intended benefit occurred.", "Repeat purchasing."],
  ["05. Repeat purchase or voluntary renewal", "A further commercial decision is observed.", "Repeatable acquisition. Automatic billing is not the same as preference."],
  ["06. Repeatable customer acquisition", "Relevant paying customers arrive through an identifiable mechanism.", "Sustainable economics."],
  ["07. Sustainable commercial contribution", "Receipts, costs, acquisition and founder commitments fit the objective.", "Scalability."],
];

export function MonetisationEvidenceLadder() {
  return (
    <FigureFrame
      number="05"
      title="The Monetisation Evidence Ladder"
      description="Seven forms of commercial evidence, from expressed interest to sustainable commercial contribution. Each states what it establishes and what it does not."
      caption="Commercial evidence should support the conclusion being drawn, not merely the conclusion the founder hopes to reach."
      note="Seven forms of evidence, not a mandatory maturity sequence. Different business models require different forms of continuing commercial evidence."
    >
      <ol className="space-y-3">
        {ladder.map(([title, established, notEstablished]) => (
          <li key={title} className="rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950">
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{title}</p>
            <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">Established: {established}</p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Not independently established: {notEstablished}</p>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

export function UselessAdsCommercialEvidence() {
  const rows = [
    ["Genuine payment activity", "Established. Genuine transactions occurred."],
    ["Recurring revenue", "Founder-reported. Not the same as deliberate continuing preference."],
    ["Product engagement", "Documented views and clicks in the case-study snapshot. Not unique visitors, and not current demand."],
    ["Customer value evidence", "Service delivery and customer benefit need separate evidence."],
    ["Continuing customer preference", "Not independently established."],
    ["Repeatable acquisition", "Not established."],
    ["Sustainable commercial contribution", "Not established."],
  ];
  return (
    <FigureFrame
      number="06"
      title="Useless Ads Commercial Evidence"
      description="A late November 2026 panel. Founder-reported cumulative revenue of about €140 and monthly recurring revenue of about €15. Separate classifications for payment, recurring revenue, engagement, customer value, preference, acquisition and sustainable contribution."
      caption="Initial commercial transactions establish willingness to pay under specific circumstances. They do not independently establish a sustainable business."
      note="Dated, founder-reported observations. Not a current financial report, product-market fit assessment or profitability statement. The dollar price is not converted into these euro figures."
    >
      <dl className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-md border border-zinc-200 p-3 dark:border-zinc-700">
          <dt className="text-xs uppercase tracking-wide text-zinc-500">Observation</dt>
          <dd className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">Late November 2026</dd>
        </div>
        <div className="rounded-md border border-zinc-200 p-3 dark:border-zinc-700">
          <dt className="text-xs uppercase tracking-wide text-zinc-500">Cumulative revenue, founder-reported</dt>
          <dd className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">About €140</dd>
        </div>
        <div className="rounded-md border border-zinc-200 p-3 dark:border-zinc-700">
          <dt className="text-xs uppercase tracking-wide text-zinc-500">Monthly recurring revenue, founder-reported</dt>
          <dd className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">About €15</dd>
        </div>
      </dl>
      <ul className="mt-4 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
        {rows.map(([label, text]) => (
          <li key={label}><span className="font-medium text-zinc-800 dark:text-zinc-200">{label}.</span> {text}</li>
        ))}
      </ul>
    </FigureFrame>
  );
}

export function SoloProductSustainabilityModel() {
  return (
    <FigureFrame
      number="07"
      title="The Solo Product Sustainability Model"
      description="Three separate questions: whether cash receipts cover entered cash operating payments, whether the result covers a selected value of founder time, and whether the founder can supply the required hours."
      caption="A product can be financially self-funding while remaining commercially unattractive under the founder's selected time assumptions."
      note="Financial contribution, operating capacity and entrepreneurial purpose require separate consideration. There is no combined score."
    >
      <div className="grid gap-3 lg:grid-cols-3">
        <Card title="Cash operating contribution" body="Does the product cover its entered cash operating payments?" />
        <Card title="Time-adjusted economic contribution" body="Does that result cover the selected economic value of founder time?" />
        <Card title="Continuing operating capacity" body="Can the founder maintain the required hours within the stated available time?" />
      </div>
    </FigureFrame>
  );
}

export function ContributionBreakdown() {
  const result = calculateSoloProductSustainability(DEFAULT_SOLO_PRODUCT_INPUTS);
  const steps = [
    { label: "Customer cash receipts", value: DEFAULT_SOLO_PRODUCT_INPUTS.monthlyCashReceipts, cash: true },
    { label: "Variable operating payments", value: -result.variableOperatingPayments, cash: true },
    { label: "Fixed operating payments", value: -DEFAULT_SOLO_PRODUCT_INPUTS.fixedMonthlyOperatingPayments, cash: true },
    { label: "Cash operating contribution", value: result.cashOperatingContribution, cash: true },
    { label: "Illustrative founder time value", value: -result.illustrativeFounderTimeValue, cash: false },
    { label: "Time-adjusted economic contribution", value: result.timeAdjustedEconomicContribution, cash: false },
  ];
  const max = Math.max(...steps.map((step) => Math.abs(step.value)));
  return (
    <FigureFrame
      number="08"
      title="Monthly Economic Contribution Breakdown"
      description="Hypothetical waterfall: €400 receipts, €32 variable payments, €50 fixed payments, €318 cash operating contribution, €480 illustrative founder time, and -€162 time-adjusted contribution. Founder time is not shown as a cash payment."
      caption="The product covers its entered cash operating payments while producing negative time-adjusted economic contribution under the selected assumptions."
      note="Hypothetical example. These figures are not actual Useless Ads expenditure, profitability or founder compensation."
    >
      <svg viewBox="0 0 640 220" className="h-auto w-full" role="img" aria-labelledby="spBreakTitle">
        <title id="spBreakTitle">Signed breakdown of the default hypothetical month</title>
        <line x1="24" y1="110" x2="620" y2="110" stroke="currentColor" strokeWidth="1" className="text-zinc-400" />
        {steps.map((step, index) => {
          const height = (Math.abs(step.value) / max) * 70;
          const x = 36 + index * 100;
          const y = step.value >= 0 ? 110 - height : 110;
          return (
            <g key={step.label}>
              <rect x={x} y={y} width="72" height={Math.max(height, 1)} fill={step.cash ? "#4ade80" : "none"} stroke={step.cash ? "#166534" : "#d97706"} strokeDasharray={step.cash ? undefined : "4 3"} />
              <text x={x + 36} y={step.value >= 0 ? y - 6 : y + height + 14} textAnchor="middle" fontSize="11" fill="currentColor">{formatEuro(step.value)}</text>
            </g>
          );
        })}
      </svg>
      <ul className="mt-3 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
        {steps.map((step) => (
          <li key={step.label}>{step.label}: {formatEuro(step.value)}{step.cash ? ", cash." : ", economic assumption, not a cash payment."}</li>
        ))}
      </ul>
    </FigureFrame>
  );
}

export function FounderOperatingCapacityFigure() {
  const result = calculateSoloProductSustainability(DEFAULT_SOLO_PRODUCT_INPUTS);
  const used = DEFAULT_SOLO_PRODUCT_INPUTS.monthlyFounderOperatingHours;
  const available = DEFAULT_SOLO_PRODUCT_INPUTS.availableMonthlyFounderHours;
  return (
    <FigureFrame
      number="09"
      title="Founder Operating Capacity"
      description="Twenty available monthly hours. Twelve operating hours represent 60% of the entered capacity, leaving eight hours, or 40%, available. Utilisation is not a productivity score."
      caption="A product can produce positive financial contribution while exceeding the founder's available operating capacity."
      note="Default hypothetical. If required hours exceed available hours, the excess is shown rather than hidden at 100%."
    >
      <div className="h-8 overflow-hidden rounded border border-zinc-300 dark:border-zinc-700" aria-hidden="true">
        <div className="h-full bg-zinc-400 dark:bg-zinc-600" style={{ width: `${(used / available) * 100}%` }} />
      </div>
      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
        Required {formatHours(used)}. Available {formatHours(available)}. Remaining {formatHours(result.capacity.remainingHours)}. Utilisation {formatPercent(result.capacity.utilisationPercent ?? 0)}.
      </p>
    </FigureFrame>
  );
}

export function RevenueSensitivityFigure() {
  const rows = calculateRevenueSensitivity(DEFAULT_SOLO_PRODUCT_INPUTS, REVENUE_SENSITIVITY_RECEIPTS);
  const width = 640;
  const height = 280;
  const pad = 36;
  const xs = rows.map((row) => row.monthlyCashReceipts);
  const ys = rows.flatMap((row) => [row.cashOperatingContribution, row.timeAdjustedEconomicContribution]);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys, 0);
  const maxY = Math.max(...ys, 0);
  const xOf = (value: number) => pad + ((value - minX) / (maxX - minX)) * (width - pad * 2);
  const yOf = (value: number) => pad + ((maxY - value) / (maxY - minY)) * (height - pad * 2);
  const line = (key: "cashOperatingContribution" | "timeAdjustedEconomicContribution") =>
    rows.map((row) => `${xOf(row.monthlyCashReceipts)},${yOf(row[key])}`).join(" ");
  const cashZero = 50 / 0.92;
  const timeZero = 530 / 0.92;
  return (
    <FigureFrame
      number="10"
      title="Revenue and Economic Contribution Sensitivity"
      description="Two lines against monthly receipts. Cash operating contribution and time-adjusted contribution. Break-even points sit on the zero line, near €54 and €576 under the default assumptions."
      caption="The receipts required to cover cash operating payments may be materially lower than the receipts required to cover the selected economic value of founder time."
      note="Hypothetical sensitivity analysis. Founder hours and cost assumptions are held constant as receipts change. Not a forecast."
    >
      <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full text-zinc-700 dark:text-zinc-300" role="img" aria-labelledby="spRevTitle">
        <title id="spRevTitle">Cash and time-adjusted contribution as receipts change</title>
        <line x1={pad} y1={yOf(0)} x2={width - pad} y2={yOf(0)} stroke="currentColor" strokeWidth="1" />
        <polyline fill="none" stroke="#166534" strokeWidth="2" points={line("cashOperatingContribution")} />
        <polyline fill="none" stroke="#d97706" strokeWidth="2" strokeDasharray="5 4" points={line("timeAdjustedEconomicContribution")} />
        <circle cx={xOf(cashZero)} cy={yOf(0)} r="4" fill="#166534" />
        <circle cx={xOf(timeZero)} cy={yOf(0)} r="4" fill="#d97706" />
        <circle cx={xOf(400)} cy={yOf(318)} r="3" fill="#166534" />
        <circle cx={xOf(400)} cy={yOf(-162)} r="3" fill="#d97706" />
      </svg>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">Solid line: cash operating contribution. Dashed line: time-adjusted economic contribution. Markers on the zero line are the two break-even points. The marked scenario is €400.</p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-sm">
          <caption className="mb-2 text-left text-zinc-500">Same calculations as the chart.</caption>
          <thead>
            <tr>
              <th className="py-1 pr-3">Monthly receipts</th>
              <th className="py-1 pr-3">Cash contribution</th>
              <th className="py-1">Time-adjusted contribution</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.monthlyCashReceipts} className="border-t border-zinc-200 dark:border-zinc-800">
                <th className="py-1 pr-3 font-medium" scope="row">{formatEuro(row.monthlyCashReceipts)}</th>
                <td className="py-1 pr-3">{formatEuro(row.cashOperatingContribution)}</td>
                <td className="py-1">{formatEuro(row.timeAdjustedEconomicContribution)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </FigureFrame>
  );
}

export function FounderTimeSensitivityTable() {
  const rows = calculateFounderTimeSensitivity(DEFAULT_SOLO_PRODUCT_INPUTS, TIME_SENSITIVITY_RECEIPTS, TIME_SENSITIVITY_HOURS);
  return (
    <FigureFrame
      number="11"
      title="Founder Time Sensitivity"
      description="Time-adjusted contribution for receipts of €200 to €1,000 and founder hours of 4 to 20. The variable rate stays at 8%, fixed payments at €50, and the hourly value at €40."
      caption="Changing founder hours changes the economic result in this table. It does not say that fewer hours would leave the product, the customers or the demand unchanged."
      note="Generated from the same contribution formula as the calculator. Effects on quality, support, reliability and retention are held constant."
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <caption className="mb-2 text-left text-zinc-500">Time-adjusted economic contribution.</caption>
          <thead>
            <tr>
              <th className="py-1 pr-3" scope="col">Receipts</th>
              {TIME_SENSITIVITY_HOURS.map((hours) => (
                <th key={hours} className="py-1 pr-3" scope="col">{hours}h</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.monthlyCashReceipts} className="border-t border-zinc-200 dark:border-zinc-800">
                <th className="py-1 pr-3" scope="row">{formatEuro(row.monthlyCashReceipts)}</th>
                {row.byHours.map((value, index) => (
                  <td key={TIME_SENSITIVITY_HOURS[index]} className="py-1 pr-3">{formatEuro(value)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </FigureFrame>
  );
}

const absence = [
  ["Product availability", "Can existing customers continue using the promised functionality?"],
  ["Payment functionality", "Can purchase and recurring payment events be handled appropriately?"],
  ["Customer information", "Can customers obtain essential information about their purchases?"],
  ["Service interruptions", "Can significant failures be identified and addressed?"],
  ["Existing commitments", "Would any obligation need immediate intervention?"],
  ["Recovery", "Can normal operation be restored after the founder returns?"],
];

export function FounderAbsenceTest() {
  return (
    <FigureFrame
      number="12"
      title="The Seven-Day Founder Absence Test"
      description="Six review questions for a hypothetical seven days without active founder involvement: availability, payments, customer information, interruptions, existing commitments and recovery."
      caption="Independence depends partly on how the product has been designed to operate when its founder is unavailable."
      note="Seven days is illustrative. It is not a service standard, and it is not an instruction to leave a live product unattended."
    >
      <ol className="grid gap-3 sm:grid-cols-2">
        {absence.map(([title, body], index) => (
          <li key={title}><Card kicker={`0${index + 1}`} title={title} body={body} /></li>
        ))}
      </ol>
    </FigureFrame>
  );
}

const outcomes = [
  "Conclude the experiment",
  "Maintain the product",
  "Conduct another commercial experiment",
  "Develop the product further",
  "Evaluate building an organisation",
  "Discontinue or transfer responsibly",
];

export function ExperimentDecisionFramework() {
  return (
    <FigureFrame
      number="13"
      title="The Experiment-to-Business Decision Framework"
      description="Five considerations, original purpose, established evidence, remaining uncertainty, continuing commitment and next condition, connected to six equally presented outcomes. Expansion is not shown as the highest achievement."
      caption="The founder should make the next commitment deliberately rather than assume that every experiment needs to become a larger business."
      note="Qualitative decision framework. Existing customer obligations remain relevant when maintaining, transferring or discontinuing a commercial service."
    >
      <ol className="grid gap-2 text-sm text-zinc-700 dark:text-zinc-300 sm:grid-cols-5">
        {["Original purpose", "Established evidence", "Remaining uncertainty", "Continuing commitment", "Next condition"].map((item, index) => (
          <li key={item} className="rounded-md border border-zinc-200 p-2 dark:border-zinc-700">{index + 1}. {item}</li>
        ))}
      </ol>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {outcomes.map((outcome) => (
          <li key={outcome} className="rounded-md border border-zinc-200 bg-white p-3 text-sm text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200">{outcome}</li>
        ))}
      </ul>
    </FigureFrame>
  );
}
