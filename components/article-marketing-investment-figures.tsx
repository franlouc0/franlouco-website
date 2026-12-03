import { FigureFrame } from "./article-editorial";
import { sensitivityContribution } from "@/lib/marketing-investment";

function Card({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950">
      <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{title}</p>
      <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{body}</p>
    </div>
  );
}

function Table({ caption, columns, rows, numeric = false }: { caption: string; columns: string[]; rows: string[][]; numeric?: boolean }) {
  return (
    <div className="my-8 overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <caption className="border-b border-zinc-200 px-4 py-3 text-left text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">{caption}</caption>
        <thead className="bg-zinc-50 dark:bg-zinc-900/60">
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className={`px-3 py-3 font-semibold text-zinc-900 dark:text-zinc-50 ${numeric ? "text-right first:text-left" : ""}`}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("|")} className="border-t border-zinc-200 dark:border-zinc-800">
              <th scope="row" className="px-3 py-3 align-top font-medium text-zinc-800 dark:text-zinc-200">{row[0]}</th>
              {row.slice(1).map((cell, index) => (
                <td key={`${row[0]}-${index}`} className={`px-3 py-3 align-top text-zinc-600 dark:text-zinc-400 ${numeric ? "text-right" : ""}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function DiagnosticFigure() {
  const steps = [
    ["1. Commercial outcome", "What business result needs to improve?"],
    ["2. Commercial underperformance", "Where is commercial potential being lost?"],
    ["3. Underlying cause", "What is preventing the desired outcome?"],
    ["4. Intervention relevance", "Can marketing materially influence that cause?"],
    ["5. Incremental contribution", "What additional commercial value could the investment create?"],
    ["6. Decision criteria", "What evidence would justify continuing, expanding or stopping?"],
  ];
  return (
    <FigureFrame number="01" title="The Marketing Investment Diagnostic" description="Six questions between a proposed marketing investment and four possible responses: increase, reallocate, investigate, or redirect or defer. Answering the questions does not authorise the spend." caption="More marketing is a possible intervention. It is not a diagnosis." note="Original proposed methodology. Investment decisions depend on commercial evidence, resources and executive judgement.">
      <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">Proposed marketing investment</p>
      <ol className="grid gap-3 sm:grid-cols-2">
        {steps.map(([title, body]) => <li key={title}><Card title={title} body={body} /></li>)}
      </ol>
      <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300">Possible responses, not scores: increase, reallocate, investigate, or redirect or defer. New evidence can change the diagnosis.</p>
    </FigureFrame>
  );
}

export function ConstraintHierarchyFigure() {
  const layers = [
    ["1. Market relevance", "Does the business address a meaningful requirement for an identifiable audience?"],
    ["2. Proposition and commercial credibility", "Can relevant customers understand and trust the proposition?"],
    ["3. Customer access", "Can the business reach the people for whom the proposition is relevant? This is the layer most directly associated with more distribution. Marketing can still influence the others."],
    ["4. Commercial conversion", "Can relevant interest become a meaningful commercial relationship?"],
    ["5. Customer value", "Can acquired customers obtain enough value to support the intended relationship?"],
    ["6. Commercial economics", "Does incremental acquisition justify its associated expenditure?"],
  ];
  return (
    <FigureFrame number="02" title="The Growth Constraint Hierarchy" description="Six commercial conditions that can limit growth. Customer access is marked as the layer most directly tied to more distribution. The layers interact. They are not a maturity sequence." caption="The visible growth problem may originate somewhere other than customer acquisition." note="Conceptual hierarchy of commercial conditions, not a validated maturity scale. Constraints may interact, and several layers may require simultaneous investigation.">
      <ol className="grid gap-3">
        {layers.map(([title, body]) => <li key={title}><Card title={title} body={body} /></li>)}
      </ol>
    </FigureFrame>
  );
}

export function LeakageTable() {
  return (
    <Table
      caption="Hypothetical baseline. Populations are nested and the observation periods are assumed to be compatible. Overall progression is 18 of 10,000, or 0.18 percent."
      columns={["Commercial condition", "Participants", "Progression from previous condition"]}
      rows={[
        ["Qualified visits", "10,000", "Not applicable"],
        ["Meaningful enquiries", "500", "5%"],
        ["Qualified commercial opportunities", "200", "40%"],
        ["Paying customers", "40", "20%"],
        ["Activated customers", "30", "75%"],
        ["Retained customers at selected review point", "18", "60%"],
      ]}
    />
  );
}

export function LeakageFigure() {
  const scenarios = [
    ["Baseline", "18"],
    ["More qualified visits", "27"],
    ["Better opportunity conversion", "27"],
    ["Both", "40.5"],
  ];
  const max = 40.5;
  return (
    <FigureFrame number="03" title="The Commercial Leakage Model" description="A hypothetical progression from 10,000 qualified visits to 18 retained customers, and three alternative interventions. Module size in the stage list does not represent population. The comparison bars use one scale." caption="Improving an existing commercial mechanism can produce the same theoretical outcome as increasing acquisition volume." note="Hypothetical example. Other progression rates remain constant. Intervention costs, feasibility, customer quality and dependencies are not modelled.">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">10,000 qualified visits, 500 enquiries (5%), 200 opportunities (40%), 40 paying customers (20%), 30 activated (75%), 18 retained (60%). Overall progression 0.18%. Not every person who does not progress should have converted.</p>
      <div className="mt-4 space-y-3">
        {scenarios.map(([label, value]) => (
          <div key={label}>
            <div className="flex justify-between text-sm text-zinc-700 dark:text-zinc-300"><span>{label}</span><span>{value} expected retained</span></div>
            <div className="mt-1 h-3 rounded bg-zinc-200 dark:bg-zinc-800" aria-hidden="true">
              <div className="h-3 rounded bg-zinc-700 dark:bg-zinc-300" style={{ width: `${(Number(value) / max) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

export function InterventionMatrixFigure() {
  const cells = [
    ["Improve commercial value conversion", "Established demand access. Limited value conversion. Investigate the demand already arriving before adding volume."],
    ["Evaluate growth expansion", "Established demand access. Established value conversion. Assess marginal economics. This is not an approval to scale."],
    ["Investigate the commercial mechanism", "Limited demand access. Limited value conversion. Research, proposition tests and small distribution experiments."],
    ["Develop distribution", "Limited demand access. Established value conversion. Consider more access, and still check the marginal economics."],
  ];
  return (
    <FigureFrame number="04" title="The Marketing Intervention Matrix" description="Demand access increases upwards. The ability to convert interest into continuing value increases to the right. The four cells are priorities for investigation, not investment approvals." caption="The appropriate marketing intervention depends on both customer access and the business's ability to convert that access into value." note="Qualitative decision reference. Actual priorities depend on commercial evidence, costs, customer economics and organisational conditions.">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-500">Demand access increases upwards. Value conversion increases to the right.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {cells.map(([title, body]) => <Card key={title} title={title} body={body} />)}
      </div>
    </FigureFrame>
  );
}

export function MarginalPerformanceFigure() {
  const bars = [
    ["Historical average", 100, "bg-zinc-500"],
    ["Marginal acquisition expenditure", 166.67, "bg-amber-500"],
    ["Combined average", 125, "bg-zinc-400"],
  ];
  return (
    <FigureFrame number="05" title="Average versus marginal marketing performance" description="The same hypothetical spend in two tranches. The first 100 customers cost 100 euros each. The next 60 cost about 166.67 euros each. The combined average of 125 euros hides that difference. The bars share one scale." caption="The combined average can conceal materially different incremental acquisition economics." note="Hypothetical example. The defined expenditure includes the marketing investment only. Commercial suitability depends on expected incremental customer contribution.">
      <div className="space-y-3">
        {bars.map(([label, value, color]) => (
          <div key={String(label)}>
            <div className="flex justify-between text-sm text-zinc-700 dark:text-zinc-300"><span>{label}</span><span>{Number(value).toLocaleString("en-GB", { maximumFractionDigits: 2 })} euros</span></div>
            <div className="mt-1 h-3 rounded bg-zinc-200 dark:bg-zinc-800" aria-hidden="true">
              <div className={`h-3 rounded ${color}`} style={{ width: `${(Number(value) / 166.67) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

export function ExploratoryFigure() {
  return (
    <FigureFrame number="07" title="Exploratory versus expansion investment" description="Two purposes. Exploration spends a limited amount to answer a commercial question. Expansion increases the volume of a mechanism the evidence already supports. Exploration does not have to show an immediate positive contribution." caption="Different investment purposes require different evidence and decision criteria." note="An exploratory investment can be justified by the decision it will inform. Expansion still leaves commercial uncertainty. Neither column is an approval.">
      <div className="grid gap-3 sm:grid-cols-2">
        <Card title="Exploratory investment" body="Reduce uncertainty: research, proposition tests, channel investigation, controlled experiments. Needs a question, a method, a spending limit, a learning outcome and a condition for the next decision." />
        <Card title="Expansion investment" body="Increase the volume of a supported mechanism: more acquisition, a wider channel, more commercial development. Needs relevant demand, conversion, customer value, marginal economics and the capacity to support the extra activity." />
      </div>
    </FigureFrame>
  );
}

export function ResponsesFigure() {
  const items = [
    ["Increase", "Expand activity the evidence supports. Example: more of a channel whose incremental customers still contribute."],
    ["Reallocate", "Change how existing marketing resources are used. Example: stop content that reaches the wrong audience and use the time on qualification."],
    ["Investigate", "Spend a limited amount to reduce uncertainty. Example: a bounded test of a segment before any larger commitment."],
    ["Redirect or defer", "Put the money somewhere else, or wait. Example: fix activation before buying more of the same traffic."],
  ];
  return (
    <FigureFrame number="08" title="Four marketing investment responses" description="Increase, reallocate, investigate, and redirect or defer. A company can use more than one at the same time, on different activities." caption="Doing less of one activity can be part of a stronger commercial strategy." note="These are not mutually exclusive decisions for the whole company.">
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map(([title, body]) => <Card key={title} title={title} body={body} />)}
      </div>
    </FigureFrame>
  );
}

export function ContributionTable() {
  return (
    <Table
      caption="Two hypothetical outcomes from the same 5,000 euro marketing spend, 300 euros of recognised revenue and 160 euros of direct cost per customer. Remaining contribution is not company profit."
      columns={["", "50 customers", "30 customers"]}
      rows={[
        ["Incremental revenue", "15,000 euros", "9,000 euros"],
        ["Direct customer-related costs", "8,000 euros", "4,800 euros"],
        ["Contribution before marketing", "7,000 euros", "4,200 euros"],
        ["Additional marketing expenditure", "5,000 euros", "5,000 euros"],
        ["Remaining incremental contribution", "2,000 euros", "negative 800 euros"],
      ]}
    />
  );
}

export function AlternativeTable() {
  return (
    <Table
      caption="A hypothetical 12,000 euro choice. The options are not compared as percentages, because the populations and the time horizons differ."
      columns={["Investment option", "Intended commercial contribution", "Principal uncertainty"]}
      rows={[
        ["Additional acquisition", "Increase access to qualified customers", "Whether additional customers can be acquired at an appropriate marginal cost"],
        ["Commercial conversion improvement", "Increase the proportion of qualified opportunities becoming customers", "Whether the identified conversion weakness is addressable"],
        ["Customer value improvement", "Increase the value generated by acquired customers", "Whether the intervention improves activation or continuing contribution"],
      ]}
    />
  );
}

const SENSITIVITY = [0, 20, 30, 35, 36, 40, 50, 60, 70];

export function SensitivityTable() {
  return (
    <Table
      caption="Remaining contribution if each customer contributes 140 euros and the investment is 5,000 euros. Other assumptions stay fixed."
      columns={["Incremental customers", "Remaining incremental contribution"]}
      numeric
      rows={SENSITIVITY.map((customers) => {
        const value = sensitivityContribution(customers);
        const formatted = value < 0 ? `negative ${Math.abs(value).toLocaleString("en-GB")} euros` : `${value.toLocaleString("en-GB")} euros`;
        return [String(customers), formatted];
      })}
    />
  );
}

export function SensitivityFigure() {
  const width = 640;
  const height = 280;
  const padL = 72;
  const padR = 16;
  const padT = 16;
  const padB = 32;
  const nMax = 70;
  const yMin = -5000;
  const yMax = 5000;
  const xOf = (customers: number) => padL + (customers / nMax) * (width - padL - padR);
  const yOf = (value: number) => padT + ((yMax - value) / (yMax - yMin)) * (height - padT - padB);
  const breakEven = 5000 / 140;
  const path = `M ${xOf(0)} ${yOf(sensitivityContribution(0))} L ${xOf(nMax)} ${yOf(sensitivityContribution(nMax))}`;
  const markers = [30, 50];
  return (
    <FigureFrame number="06" title="Marketing investment sensitivity" description="A straight line of remaining contribution as expected customers move from 0 to 70, with contribution per customer held at 140 euros and investment held at 5,000 euros. The line crosses zero at about 35.714 customers. The first whole-customer non-negative result is 36 customers, at 40 euros." caption="Small changes in incremental customer assumptions can materially change the expected financial contribution." note="Hypothetical sensitivity analysis. Contribution per customer and all other costs remain constant. Actual outcomes depend on the validity of the assumptions.">
      <svg viewBox={`0 0 ${width} ${height}`} role="img" className="h-auto w-full" aria-labelledby="sens-title sens-desc">
        <title id="sens-title">Remaining contribution against expected incremental customers</title>
        <desc id="sens-desc">The line starts at negative 5,000 euros when no customers are acquired and reaches 4,800 euros at 70 customers. It crosses zero contribution at approximately 35.714 customers.</desc>
        <line x1={padL} y1={yOf(0)} x2={width - padR} y2={yOf(0)} stroke="currentColor" strokeOpacity="0.35" />
        <path d={path} fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx={xOf(breakEven)} cy={yOf(0)} r="4" fill="currentColor" />
        {markers.map((customers) => (
          <circle key={customers} cx={xOf(customers)} cy={yOf(sensitivityContribution(customers))} r="3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        ))}
        <text x={padL} y={height - 8} fill="currentColor" fontSize="11">0</text>
        <text x={xOf(35)} y={height - 8} fill="currentColor" fontSize="11">35</text>
        <text x={xOf(70) - 16} y={height - 8} fill="currentColor" fontSize="11">70</text>
        <text x="4" y={yOf(5000)} fill="currentColor" fontSize="11">5,000</text>
        <text x="8" y={yOf(0)} fill="currentColor" fontSize="11">0</text>
        <text x="0" y={yOf(-5000)} fill="currentColor" fontSize="11">-5,000</text>
      </svg>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">The continuous break-even is about 35.714 customers. Thirty-six customers leave 40 euros. The open circles mark the 30-customer and 50-customer scenarios. Positions are calculated from the formula, on one scale.</p>
    </FigureFrame>
  );
}
