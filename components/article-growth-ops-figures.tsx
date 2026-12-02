import Link from "next/link";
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
              <th scope="row" className="px-4 py-3 align-top font-medium text-zinc-800 dark:text-zinc-200">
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

const compression = [
  ["Information processing", "Research, synthesis and reporting.", "Reduced manual information processing.", "Someone still decides which sources count."],
  ["Decision preparation", "Alternatives, hypotheses and analysis.", "More options available for evaluation.", "People choose among the options."],
  ["Production", "Content, prototypes and working resources.", "Greater access to certain deliverables.", "Quality, truth and suitability remain human duties."],
  ["Execution and accountability", "Coordination, authority and outcomes.", "Support for the work.", "The organisation keeps the responsibility."],
];

export function GrowthCompressionFigure() {
  return (
    <FigureFrame
      number="01"
      title="Growth Work Compression Model"
      description="Four stacked categories of growth work. Each names the nature of the work, a potential AI contribution, and the responsibility people still hold. The categories are information processing, decision preparation, production, and execution and accountability."
      caption="Reduced production effort does not mean reduced business responsibility."
      note="Conceptual model. Potential effects vary by task, team, technology and quality requirements. No measured compression ratio is shown."
    >
      <ol className="space-y-3">
        {compression.map(([name, nature, ai, human], index) => (
          <li key={name} className={card}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{index + 1}. {name}</p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{nature}</p>
            <p className="mt-2 text-sm text-green-700 dark:text-green-400">AI may support: {ai}</p>
            <p className="mt-1 text-sm text-orange-700 dark:text-orange-300">People still own: {human}</p>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

const stages = [
  ["1. Gather", "Client briefing, existing channels and service requirements."],
  ["2. Synthesise", "Use a language model to organise the relevant strategic information."],
  ["3. Specify", "Translate the brief into an implementation specification for Cursor."],
  ["4. Build and iterate", "Develop a functional working resource and revise it as the work changes."],
];

export function SlidesToSystemsFigure() {
  return (
    <FigureFrame
      number="02"
      title="From Slides to Systems"
      description="Four documented stages: gather, synthesise, specify, and build and iterate. Three example applications are named: REalloys for competitive analysis, SIXR Cricket for go-to-market planning, and LitVM for growth execution."
      caption="An AI-assisted workflow connecting strategic information with functional implementation."
      note="Documented methodology and example deliverables. No measured productivity or commercial performance improvement is implied."
    >
      <p className="text-sm text-zinc-600 dark:text-zinc-400">Turning GTM Strategy Into Productized Execution Pages.</p>
      <ol className="mt-3 grid gap-3 sm:grid-cols-2">
        {stages.map(([name, detail]) => (
          <li key={name} className={card}>
            <p className="text-sm font-semibold text-green-700 dark:text-green-400">{name}</p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{detail}</p>
          </li>
        ))}
      </ol>
      <ul className="mt-3 grid gap-2 sm:grid-cols-3">
        {[
          ["REalloys", "Competitive analysis", "https://realloys-insights.vercel.app/"],
          ["SIXR Cricket", "GTM planning", "https://sixr-gtm-plan.vercel.app/"],
          ["LitVM", "Growth execution", "https://litvm-momentum.vercel.app/"],
        ].map(([name, detail, href]) => (
          <li key={name} className={card}>
            <a href={href} className="text-sm font-semibold text-zinc-900 underline decoration-zinc-400 underline-offset-2 dark:text-zinc-50" target="_blank" rel="noreferrer">
              {name}
            </a>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{detail}</p>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
        <a href="https://ibc-growth-system-framework.vercel.app/" className="underline decoration-zinc-400 underline-offset-2" target="_blank" rel="noreferrer">From Slides to Systems</a>
        {" · "}
        <Link href="/work/driving-growth-web3-blockchain" className="underline decoration-zinc-400 underline-offset-2">IBC Group case study</Link>
      </p>
    </FigureFrame>
  );
}

export function AdoptionModesTable() {
  return (
    <EditorialTable
      fixed
      caption="Three forms of AI adoption. A company may use more than one at the same time."
      columns={["Adoption type", "Principal characteristic"]}
      rows={[
        ["Task assistance", "AI supports an individual activity within an existing process."],
        ["Workflow integration", "AI connects several activities within a recurring process."],
        ["Operating model redesign", "Responsibilities, information flows and working practices are reconsidered around available capabilities."],
      ]}
    />
  );
}

const adoption = [
  ["Task assistance", "Improve an individual activity.", "AI helps prepare a monthly report."],
  ["Workflow integration", "Connect several related activities.", "Research, analysis and reporting become a recurring working process."],
  ["Operating model redesign", "Reconsider how work, information and responsibility are organised.", "Commercial information stays connected with decisions, implementation and later evidence."],
];

export function AdoptionModesFigure() {
  return (
    <FigureFrame
      number="03"
      title="Three types of AI adoption"
      description="Three forms of adoption shown as separate choices, not a required sequence. Task assistance improves one activity. Workflow integration connects related activities. Operating model redesign reconsiders how work, information and responsibility are organised."
      caption="AI adoption can change a task, a workflow or the way an organisation operates."
      note="Different forms of adoption. Not every organisation needs to redesign its complete operating model."
    >
      <ol className="grid gap-3 lg:grid-cols-3">
        {adoption.map(([name, trait, example], index) => (
          <li key={name} className={card}>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Form {index + 1}</p>
            <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">{name}</p>
            <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">{trait}</p>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{example}</p>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

const capabilities = [
  ["Context and knowledge", "What do we know?"],
  ["Intelligence and interpretation", "What does the information mean?"],
  ["Decision and prioritisation", "What should we do?"],
  ["Production and implementation", "What needs to be produced?"],
  ["Coordination and governance", "Who owns and approves the work?"],
  ["Measurement and organisational learning", "What changed, and what did we learn?"],
];

export function GrowthOperatingFigure() {
  return (
    <FigureFrame
      number="04"
      title="The AI-Assisted Growth Operating Model"
      description="Six connected capabilities in a loop: context and knowledge, intelligence and interpretation, decision and prioritisation, production and implementation, coordination and governance, and measurement and organisational learning. Learning feeds back into context. AI contribution and human responsibility apply across the whole loop. AI is not shown as the decision-maker."
      caption="AI supports the connections between organisational capabilities. It does not replace responsibility for them."
      note="Original proposed operating model for this editorial. The six capabilities are interconnected rather than isolated departments or mandatory implementation stages."
    >
      <div className="grid gap-3 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)_minmax(0,0.8fr)]">
        <aside className={`${card} h-full border-orange-400`}>
          <p className="text-sm font-semibold text-orange-700 dark:text-orange-300">Human responsibility, throughout</p>
          <ul className="mt-2 space-y-1 text-sm text-zinc-700 dark:text-zinc-300">
            <li>Judgement</li>
            <li>Authority</li>
            <li>Verification</li>
            <li>Accountability</li>
            <li>Business outcomes</li>
          </ul>
        </aside>
        <ol className="space-y-2">
          {capabilities.map(([name, question], index) => (
            <li key={name} className={card}>
              <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{index + 1}. {name}</p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{question}</p>
              {index === 5 ? (
                <p className="mt-2 text-sm text-green-700 dark:text-green-400">Returns to maintained context.</p>
              ) : null}
            </li>
          ))}
        </ol>
        <aside className={`${card} h-full border-green-400`}>
          <p className="text-sm font-semibold text-green-700 dark:text-green-400">AI contribution, where suitable</p>
          <ul className="mt-2 space-y-1 text-sm text-zinc-700 dark:text-zinc-300">
            <li>Information processing</li>
            <li>Analysis support</li>
            <li>Production</li>
            <li>Approved automation</li>
          </ul>
        </aside>
      </div>
    </FigureFrame>
  );
}

const contexts = [
  ["Business context", "Product, customers, commercial model, strategic direction and constraints."],
  ["Market context", "Research, competitive observations, buyer behaviour and customer feedback."],
  ["Decision context", "Priorities, assumptions, approved initiatives and the reasons behind decisions."],
  ["Execution context", "Responsibilities, implementation requirements, results and unresolved dependencies."],
];

export function GrowthContextFigure() {
  return (
    <FigureFrame
      number="05"
      title="Organisational context"
      description="Four categories of organisational context: business, market, decision and execution. Shared requirements are ownership, information quality, appropriate access and maintenance."
      caption="Shared context is an organisational capability, not a personal prompt library."
      note="A maintained set of approved information may be enough. This is not a requirement to build custom retrieval infrastructure."
    >
      <ul className="grid gap-3 sm:grid-cols-2">
        {contexts.map(([name, detail]) => (
          <li key={name} className={card}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{name}</p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{detail}</p>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300">Shared requirements: ownership, information quality, appropriate access, maintenance.</p>
    </FigureFrame>
  );
}

export function ResponsibilityTable() {
  return (
    <EditorialTable
      caption="Illustrative allocation of contribution and responsibility. A workflow can use more than one row."
      columns={["Activity", "AI contribution", "Human responsibility"]}
      rows={[
        ["Market research", "Collect, organise and compare information", "Verify sources and assess commercial relevance"],
        ["Customer analysis", "Identify recurring themes", "Interpret motivations and validate assumptions"],
        ["Strategic planning", "Develop alternatives and identify considerations", "Select priorities and allocate resources"],
        ["Content production", "Prepare drafts and variations", "Verify claims, positioning and brand suitability"],
        ["Software development", "Support prototypes and implementation", "Review security, reliability and production readiness"],
        ["Reporting", "Consolidate information and highlight patterns", "Establish whether the interpretation is justified"],
        ["Controlled automation", "Perform approved actions within defined limits", "Maintain permissions, oversight and exception handling"],
        ["Commercial commitments", "Prepare analysis and decision materials", "Approve decisions and accept responsibility"],
      ]}
    />
  );
}

const quadrants = [
  ["Human-led collaboration", "Prepare or recommend. Consequences more material or harder to reverse.", "Strategic analysis, commercial planning, product prioritisation.", "Human direction and appropriate review."],
  ["Human-owned decisions", "Act or commit. Consequences more material or harder to reverse.", "Material commercial commitments, significant expenditure, consequential organisational decisions.", "Explicit human authority."],
  ["AI-assisted preparation", "Prepare or recommend. Consequences more contained and reversible.", "Drafting, research summaries, initial documentation.", "Verify before use."],
  ["Controlled automation", "Act or commit. Consequences more contained and reversible.", "Approved recurring actions inside defined limits.", "Permissions, monitoring and exception handling."],
];

export function ResponsibilityMatrixFigure() {
  return (
    <FigureFrame
      number="06"
      title="Human-AI Responsibility Matrix"
      description="A qualitative two-by-two matrix. The horizontal axis runs from prepare or recommend to act or commit. The vertical axis runs from more contained and reversible consequences to more material or harder-to-reverse consequences. Top left is human-led collaboration. Top right is human-owned decisions. Bottom left is AI-assisted preparation. Bottom right is controlled automation. Placement is not permission to automate."
      caption="The degree of autonomy should reflect the consequences of the action."
      note="Proposed governance model. Actual automation permissions must reflect the organisation's security, legal, contractual and operational requirements. An activity can pass through more than one mode."
    >
      <p className="text-sm text-zinc-600 dark:text-zinc-400">Horizontal axis: nature of authority, from prepare or recommend to act or commit. Vertical axis: potential consequences of error, from more contained to more material.</p>
      <ol className="mt-3 grid gap-3 sm:grid-cols-2">
        {quadrants.map(([name, position, examples, action]) => (
          <li key={name} className={card}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{name}</p>
            <p className="mt-1 text-xs font-medium text-zinc-500">{position}</p>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{examples}</p>
            <p className="mt-2 text-sm text-orange-700 dark:text-orange-300">Required: {action}</p>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

const levels = [
  ["Level 1", "Individual assistance", "Individual capability"],
  ["Level 2", "Repeatable workflows", "Process capability"],
  ["Level 3", "Shared context", "Knowledge capability"],
  ["Level 4", "Connected execution", "Operating capability"],
  ["Level 5", "Evidence-informed adaptation", "Learning capability"],
];

export function CapabilityMaturityFigure() {
  return (
    <FigureFrame
      number="07"
      title="Growth Capability Maturity Model"
      description="Five conceptual operating conditions in a vertical sequence, without a score. Level 1 individual assistance. Level 2 repeatable workflows. Level 3 shared context. Level 4 connected execution. Level 5 evidence-informed adaptation. Different functions may sit at different levels."
      caption="Move from individual AI usage towards maintained organisational capabilities where the business requires them."
      note="Conceptual maturity model, not an independently validated measurement instrument. Companies may operate at different levels across different functions. There is no numerical score."
    >
      <ol className="space-y-2">
        {levels.map(([level, name, capability]) => (
          <li key={level} className={`${card} flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between`}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{level}. {name}</p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{capability}</p>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

export function NetCapacityFigure() {
  const original = 12;
  const parts = [
    { label: "Production", hours: 5, className: "bg-green-400 text-zinc-900" },
    { label: "Verification", hours: 2, className: "bg-orange-300 text-zinc-900" },
    { label: "Coordination", hours: 1, className: "bg-zinc-400 text-zinc-900" },
  ];
  return (
    <FigureFrame
      number="08"
      title="Net Capacity Recovery"
      description="A hypothetical comparison on one scale. The original complete workflow is 12 hours. The revised workflow is 8 hours: 5 hours of production, 2 hours of verification and 1 hour of coordination. Maintenance is 0 hours. Net capacity recovered is 4 hours."
      caption="The total effort of a revised workflow matters more than the time required to generate its initial output."
      note="Hypothetical example. The comparison assumes equivalent scope and appropriate output quality. Recovered labour capacity does not necessarily represent a cash saving."
    >
      <div className="space-y-4">
        <div>
          <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">Original complete workflow: 12 hours</p>
          <div className="mt-2 h-8 w-full rounded bg-zinc-200 dark:bg-zinc-800" role="img" aria-label="Original workflow, 12 hours, shown as the full baseline rather than production only.">
            <div className="h-8 rounded bg-zinc-500" style={{ width: "100%" }} />
          </div>
        </div>
        <div>
          <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">Revised workflow: 8 hours</p>
          <div className="mt-2 flex h-8 w-full overflow-hidden rounded bg-zinc-200 dark:bg-zinc-800">
            {parts.map((part) => (
              <div key={part.label} className={`h-8 ${part.className}`} style={{ width: `${(part.hours / original) * 100}%` }} title={`${part.label}: ${part.hours} hours`} />
            ))}
          </div>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-600 dark:text-zinc-400">
            <li>Production, 5 hours</li>
            <li>Verification, 2 hours</li>
            <li>Coordination, 1 hour</li>
            <li>Maintenance, 0 hours</li>
          </ul>
        </div>
        <p className="text-sm text-zinc-700 dark:text-zinc-300">Net capacity recovered: 4 hours. Relative effort reduction: 33.3%.</p>
      </div>
    </FigureFrame>
  );
}

const roadmap = [
  ["Days 1-30", "Understand the work", "Map workflows, identify recurring friction, establish baseline effort and quality, review information handling.", "Prioritised workflow opportunities."],
  ["Days 31-60", "Establish repeatable capabilities", "Test selected workflows, define output standards, assign owners, evaluate net capacity recovery.", "Documented, tested working methods."],
  ["Days 61-90", "Connect useful capabilities", "Integrate approved workflows, maintain shared context, improve coordination, allocate recovered capacity.", "Evidence-informed operating model."],
];

export function NinetyDayFigure() {
  return (
    <FigureFrame
      number="09"
      title="90-day implementation roadmap"
      description="Three stages. Days 1 to 30 understand the work and produce prioritised opportunities. Days 31 to 60 establish repeatable capabilities and produce documented methods. Days 61 to 90 connect useful capabilities and produce an evidence-informed operating model."
      caption="Develop AI-assisted organisational capabilities through measured implementation."
      note="Illustrative implementation roadmap. Actual timing depends on organisational complexity, information quality, technical requirements and available resources. No saving or commercial result is promised."
    >
      <ol className="grid gap-3 lg:grid-cols-3">
        {roadmap.map(([when, name, activities, output]) => (
          <li key={when} className={card}>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">{when}</p>
            <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">{name}</p>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{activities}</p>
            <p className="mt-2 text-sm text-zinc-800 dark:text-zinc-200">Output: {output}</p>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

export function GrowthMeasuresTable() {
  return (
    <EditorialTable
      fixed
      caption="Complementary performance dimensions. The right measures depend on the business. Faster is not automatically better."
      columns={["Dimension", "Example measures"]}
      rows={[
        ["Decision speed", "Time from an important question to an informed decision."],
        ["Decision quality", "Evidence completeness, documented assumptions and later corrections."],
        ["Execution reliability", "Delivery predictability, unresolved dependencies and rework."],
        ["Commercial learning", "Assumptions investigated, and decisions changed because of evidence."],
        ["Organisational capability", "Reusable workflows, accessible context and less dependence on one person."],
        ["Business contribution", "Acquisition, activation, retention, revenue or another relevant commercial outcome."],
      ]}
    />
  );
}
