import Link from "next/link";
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

const metrics = [
  ["€140", "Approximate total revenue"],
  ["€15", "Approximate monthly recurring revenue"],
  ["15 of 50", "Occupied advertising spots"],
  ["3", "Recurring subscriptions"],
  ["15,288", "Recorded advertisement views"],
  ["541", "Recorded advertisement clicks"],
  ["3.54%", "Aggregate recorded click-through rate"],
];

export function DistributionEvidenceFigure() {
  return (
    <FigureFrame
      number="01"
      title="Useless Ads, the first six weeks"
      description="A historical snapshot of Useless Ads. Approximate total revenue €140. Approximate monthly recurring revenue €15. Fifteen of fifty advertising spots occupied. Three recurring subscriptions. 15,288 recorded advertisement views. 541 recorded clicks. An aggregate recorded click-through rate of 3.54%. A second list separates what was established from what was not."
      caption="Historical experiment snapshot, 26-30 November 2026. Approximate founder-reported financial figures."
      note="Occupied spots were counted on 26 November 2026. Views, clicks and the click-through rate are from 30 November 2026. Occupied spots are not subscriptions. Clicks are not advertiser conversions. Revenue is not profit."
    >
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {metrics.map(([value, label]) => (
          <div key={label} className={`${card} border-orange-400`}>
            <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{value}</p>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{label}</p>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <table className="w-full table-fixed border-collapse text-left text-sm">
          <caption className="sr-only">What the six-week snapshot did and did not establish</caption>
          <thead className="bg-zinc-50 dark:bg-zinc-900/60">
            <tr>
              <th scope="col" className="w-1/2 px-3 py-2 font-semibold text-zinc-900 dark:text-zinc-50">Area</th>
              <th scope="col" className="w-1/2 px-3 py-2 font-semibold text-zinc-900 dark:text-zinc-50">Historical assessment</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Technical implementation", "Established"],
              ["Willingness to pay", "Initial evidence"],
              ["Recurring commercial activity", "Initial evidence"],
              ["Advertisement interactions", "Recorded"],
              ["Repeatable acquisition", "Unproven"],
              ["Long-term retention", "Not established"],
              ["Profitability", "Not established"],
            ].map(([area, status]) => (
              <tr key={area} className="border-t border-zinc-200 dark:border-zinc-800">
                <th scope="row" className="w-1/2 break-words px-3 py-2 align-top font-medium text-zinc-800 dark:text-zinc-200">{area}</th>
                <td className="w-1/2 break-words px-3 py-2 align-top text-zinc-600 dark:text-zinc-400">{status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm">
        <Link href="/work/i-built-an-advertising-platform-that-promises-nothing" className="font-medium text-green-700 underline decoration-green-400 underline-offset-2 dark:text-green-400">
          Read the full Useless Ads case study
        </Link>
      </p>
    </FigureFrame>
  );
}

const signals = [
  ["Attention", "Visibility", "Someone encountered or noticed the proposition."],
  ["Interest", "Initial relevance", "Someone wanted to understand the product."],
  ["Intent", "Commercial interest", "Someone behaved in a way associated with evaluation or purchase."],
  ["Payment", "Willingness to pay", "Someone exchanged money for the product."],
  ["Continued value", "Sustained utility", "Someone returned, renewed or recommended the product."],
];

export function CommercialEvidenceFigure() {
  return (
    <FigureFrame
      number="02"
      title="Attention, Intent and Demand"
      description="Five evidence categories: attention, interest, intent, payment and continued value. Each names what it may show. The order is not a required sequence and there are no conversion rates."
      caption="Commercial evidence is not interchangeable."
      note="Illustrative evidence categories. Customer behaviours may occur in different sequences."
    >
      <ol className="grid gap-2 md:grid-cols-5">
        {signals.map(([name, evidence, detail], index) => (
          <li key={name} className={card}>
            <p className="text-[11px] font-semibold text-green-700 dark:text-green-400">{index + 1}. {name}</p>
            <p className="mt-1 text-xs font-semibold text-zinc-800 dark:text-zinc-200">{evidence}</p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{detail}</p>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

const readiness = [
  ["Customer", "Who needs the product?"],
  ["Problem", "Why does it matter?"],
  ["Access", "How can we repeatedly reach them?"],
  ["Trust", "Why should they believe us?"],
  ["Economics", "Can acquisition make commercial sense?"],
  ["Continued value", "Why should they return?"],
];

export function DistributionReadinessFigure() {
  return (
    <FigureFrame
      number="03"
      title="The Distribution Readiness Framework"
      description="Six connected questions around distribution readiness: customer, problem, access, trust, economics and continued value. They are not a sequence and they are not a score."
      caption="Six questions connecting product development with commercial opportunity."
      note="Original proposed framework for this editorial. Designed to identify commercial uncertainty rather than predict product success."
    >
      <div className={`${card} mb-2 border-green-400`}>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-green-700 dark:text-green-400">Distribution readiness</p>
        <p className="mt-1 text-sm text-zinc-800 dark:text-zinc-200">The six questions describe one commercial problem. Answering one does not answer the others.</p>
      </div>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {readiness.map(([name, question]) => (
          <div key={name} className={card}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{name}</p>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{question}</p>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

export function DistributionModelsTable() {
  return (
    <EditorialTable
      caption="Illustrative pairings, not mandatory channel recommendations. Several mechanisms may operate together."
      columns={["Business model", "Potential distribution mechanism", "Important commercial consideration"]}
      rows={[
        ["Low-cost self-service software", "Search, referrals, directories, organic content", "Acquisition effort relative to customer revenue"],
        ["B2B SaaS", "Founder-led outreach, sales, product-led adoption, partnerships", "Buyer access, conversion and retention"],
        ["Enterprise software", "Account-based sales, industry relationships, integrations", "Longer evaluation cycles and procurement"],
        ["Developer infrastructure", "Documentation, developer programmes, integrations", "Technical adoption and continued implementation"],
        ["Marketplace", "Targeted acquisition, partnerships, participant referrals", "Supply and demand balance"],
        ["Consumer application", "Social content, referrals, search, paid acquisition", "Activation, retention and acquisition economics"],
      ]}
    />
  );
}

export function BuildDistributionImbalanceFigure() {
  return (
    <FigureFrame
      number="04"
      title="The build-distribution imbalance"
      description="A conceptual drawing with two curves over time. Implementation capability rises more steeply. Distribution capability rises more slowly. The space between them is labelled as a possible imbalance. There is no numerical scale."
      caption="The ability to build can develop faster than the ability to reach customers."
      note="Conceptual illustration of the build-distribution imbalance. The curves are illustrative, not measured industry productivity or acquisition data."
    >
      <svg viewBox="0 0 640 280" className="h-auto w-full" role="img" aria-labelledby="imbalance-title imbalance-desc">
        <title id="imbalance-title">Illustrative build-distribution imbalance</title>
        <desc id="imbalance-desc">Implementation capability, in green, rises faster than distribution capability, in orange. The gap is conceptual.</desc>
        <line x1="48" y1="24" x2="48" y2="220" stroke="currentColor" className="text-zinc-300 dark:text-zinc-700" />
        <line x1="48" y1="220" x2="600" y2="220" stroke="currentColor" className="text-zinc-300 dark:text-zinc-700" />
        <text x="16" y="120" fill="currentColor" className="text-zinc-500" fontSize="11" transform="rotate(-90 16 120)">Relative capability</text>
        <text x="280" y="252" fill="currentColor" className="text-zinc-500" fontSize="11">Product development over time</text>
        <path d="M48 200 C 160 190, 280 120, 580 48" fill="none" stroke="#4ade80" strokeWidth="3" />
        <path d="M48 206 C 180 198, 340 170, 580 140" fill="none" stroke="#fb923c" strokeWidth="3" />
        <path d="M180 176 L180 188 M300 118 L300 168 M460 70 L460 148" fill="none" stroke="#fb923c" strokeWidth="1" strokeDasharray="3 3" opacity="0.8" />
      </svg>
      <div className="mt-3 flex flex-wrap gap-4 text-xs text-zinc-600 dark:text-zinc-400">
        <p><span className="mr-2 inline-block h-2 w-6 bg-green-400 align-middle" /> Implementation capability, rising</p>
        <p><span className="mr-2 inline-block h-2 w-6 bg-orange-400 align-middle" /> Distribution capability, rising more slowly in this illustration</p>
      </div>
    </FigureFrame>
  );
}

const quadrants = [
  ["Product validation", "Limited product evidence. Stronger distribution evidence.", "Use existing customer access to test utility and willingness to pay."],
  ["Evaluate expansion", "Stronger product evidence. Stronger distribution evidence.", "Assess the commercial and operational case for additional investment."],
  ["Market learning", "Limited product evidence. Limited distribution evidence.", "Investigate customer problems and plausible customer access."],
  ["Distribution testing", "Stronger product evidence. Limited distribution evidence.", "Test mechanisms for repeatedly reaching suitable customers."],
];

export function BuildDistributionMatrixFigure() {
  return (
    <FigureFrame
      number="05"
      title="The Build-Distribution Matrix"
      description="A qualitative matrix. Product evidence runs from limited on the left to stronger on the right. Distribution evidence runs from limited at the bottom to stronger at the top. The four conditions are product validation, evaluate expansion, market learning and distribution testing."
      caption="What deserves the next investment: product or distribution?"
      note="Original qualitative decision framework. The matrix represents operating conditions rather than validated maturity scores."
    >
      <p className="mb-2 text-xs text-zinc-500">Vertical axis: distribution evidence, limited at the bottom and stronger at the top. Horizontal axis: product evidence, limited on the left and stronger on the right. Each card names its position, so the meaning does not depend on colour or on the grid remaining two columns.</p>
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

const weeks = [
  ["Week 1", "Customer and access hypothesis", "Identify the customer, the problem and a plausible route through which to reach them.", "Defined commercial assumptions."],
  ["Week 2", "Proposition testing", "Introduce the product concept, collect objections and investigate willingness to pay.", "Initial customer evidence."],
  ["Week 3", "Distribution experiment", "Test a specific audience, message and acquisition mechanism with defined evaluation criteria.", "Channel and customer response evidence."],
  ["Week 4", "Review and decide", "Connect results with the next product, positioning or distribution decision.", "Evidence-informed priorities."],
];

export function DistributionValidationFigure() {
  return (
    <FigureFrame
      number="06"
      title="Distribution-led validation"
      description="A four-week sequence. Week one defines the customer and a route to them. Week two tests the proposition. Week three runs one distribution experiment. Week four turns the evidence into the next decision."
      caption="Distribution-led validation connects product development with commercial experimentation."
      note="Illustrative 30-day validation framework. Not a guarantee of revenue, customer acquisition or product-market fit within the proposed period."
    >
      <ol className="space-y-3 border-l border-zinc-300 pl-4 dark:border-zinc-700">
        {weeks.map(([week, title, activity, output]) => (
          <li key={week}>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-green-700 dark:text-green-400">{week}</p>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{title}</p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{activity}</p>
            <p className="mt-1 text-xs text-zinc-500">Output: {output}</p>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}
