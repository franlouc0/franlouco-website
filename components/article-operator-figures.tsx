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

export function OperatorCompareTable() {
  return (
    <EditorialTable
      caption="Contributions, not job titles. The same person can do both."
      columns={["Dimension", "Strategic contribution", "Operational contribution"]}
      rows={[
        ["Market opportunity", "Identify attractive opportunities", "Decide which opportunities the business can pursue"],
        ["Priorities", "Recommend a direction", "Turn that direction into commitments the organisation can carry"],
        ["Resources", "Identify what may be required", "Allocate and coordinate what is actually available"],
        ["Organisation", "Recommend improvements", "Establish responsibilities and working processes"],
        ["Uncertainty", "Evaluate possible scenarios", "Decide as those scenarios develop"],
        ["Measurement", "Define the intended outcome", "Review the evidence and adjust the work"],
        ["Accountability", "Assess the quality of a recommendation", "Take responsibility for implementation and the next decision"],
      ]}
    />
  );
}

export function OperatorCompareFigure() {
  return (
    <FigureFrame
      number="01"
      title="Strategist and operator"
      description="A business opportunity can be understood, evaluated and recommended, and it can be decided, coordinated and delivered. Both paths are meant to reach business outcomes and learning. Neither role sits above the other."
      caption="Different contributions. Shared business objectives."
      note="Strategic and operational responsibilities may be performed by the same individual."
    >
      <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
        <div className={card}>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Strategic contribution</p>
          <p className="mt-2 text-sm font-semibold text-zinc-900 dark:text-zinc-50">Understand, evaluate, recommend</p>
        </div>
        <p className="self-center text-center text-xs font-semibold text-zinc-500">Same opportunity</p>
        <div className={card}>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Operational contribution</p>
          <p className="mt-2 text-sm font-semibold text-zinc-900 dark:text-zinc-50">Decide, coordinate, deliver</p>
        </div>
      </div>
      <p className={`${card} mt-3 border-green-400 text-sm text-zinc-800 dark:text-zinc-200`}>
        Shared destination: business outcomes, and the learning that follows them.
      </p>
    </FigureFrame>
  );
}

export function FounderDependencyFigure() {
  return (
    <FigureFrame
      number="02"
      title="Founder dependency"
      description="Two illustrative models. In the first, important decisions return to the founder. In the second, the founder sets direction and agreed leaders decide within defined responsibilities, escalating when the decision requires it. Founder involvement is not treated as a failure."
      caption="Reducing unnecessary founder dependency while preserving strategic direction."
      note="Illustrative organisational models. Actual decision authority depends on the business."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className={`${card} border-orange-400`}>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-orange-700 dark:text-orange-300">
            Concentrated decisions
          </p>
          <p className="mt-2 text-sm font-semibold text-zinc-900 dark:text-zinc-50">Founder-dependent</p>
          <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
            Product, commercial, technical and people decisions repeatedly return to one person. The functions have little authority to proceed on their own.
          </p>
        </div>
        <div className={`${card} border-green-400`}>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-green-700 dark:text-green-400">
            Distributed decisions
          </p>
          <p className="mt-2 text-sm font-semibold text-zinc-900 dark:text-zinc-50">Delegated operating model</p>
          <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
            The founder sets direction. Agreed leaders own defined outcomes. Teams act within those boundaries and escalate when the decision is theirs to raise, not by default.
          </p>
        </div>
      </div>
    </FigureFrame>
  );
}

const modes = [
  ["Builder", "What capability is missing?", "Creates something the organisation does not yet have."],
  ["Coordinator", "What needs to work together?", "Connects capabilities that already exist."],
  ["Multiplier", "What can the team learn to own?", "Reduces the need for the executive to be in every decision."],
];

export function OperatorModesFigure() {
  return (
    <FigureFrame
      number="03"
      title="The three operating modes of an executive"
      description="Three complementary modes around an executive operator: Builder creates a missing capability, Coordinator connects existing capabilities, and Multiplier develops the team's ability to own the work. They are not career stages and none is always superior."
      caption="Adapt the operating mode to the business need."
      note="Original proposed executive operating model by Francisco Lourenço. The modes are complementary and may be used simultaneously."
    >
      <div className="grid gap-3 sm:grid-cols-3">
        <div className={`${card} border-green-400 sm:col-span-3`}>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-green-700 dark:text-green-400">Centre</p>
          <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">Executive operator</p>
          <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">Moves between the modes. Does not graduate from one to the next.</p>
        </div>
        {modes.map(([name, question, detail]) => (
          <div key={name} className={card}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{name}</p>
            <p className="mt-1 text-xs font-medium text-zinc-700 dark:text-zinc-300">{question}</p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{detail}</p>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

export function OperatorDecisionFigure() {
  const steps = [
    ["Value", "What business outcome does this support?"],
    ["Evidence", "What do we know, and what remains uncertain?"],
    ["Capacity", "Can the business support the commitment?"],
    ["Consequences", "What happens if the decision is wrong?"],
    ["Ownership", "Who will take responsibility for the outcome?"],
  ];
  return (
    <FigureFrame
      number="04"
      title="The Operator's Decision Framework"
      description="Five qualitative considerations before a commitment: value, evidence, capacity, consequences and ownership. The decision may be to proceed, investigate, defer or decline. There is no numerical score."
      caption="Make an informed commitment before allocating organisational resources."
      note="Original qualitative decision framework. It supports executive judgement rather than replacing it. A serious legal, security, contractual or financial risk can override otherwise encouraging answers."
    >
      <ol className="grid gap-3 sm:grid-cols-5">
        {steps.map(([name, question], index) => (
          <li key={name} className={card}>
            <p className="text-[11px] font-semibold text-green-700 dark:text-green-400">{index + 1}. {name}</p>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{question}</p>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs text-zinc-500">
        Possible decisions, named rather than scored: proceed, investigate further, defer, or decline.
      </p>
    </FigureFrame>
  );
}

export function OperatorCapabilityFigure() {
  return (
    <FigureFrame
      number="05"
      title="Individual dependency and organisational capability"
      description="A conceptual comparison. As people, information and decision authority develop, direct dependence on one executive can fall and the organisation can carry more of the work. This is not a measured chart and it is not a guaranteed progression."
      caption="The objective is a more capable business, not an increasingly indispensable executive."
      note="Conceptual illustration. The descriptions are not measured company performance and they are not a guaranteed organisational progression."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className={`${card} border-orange-400`}>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-orange-700 dark:text-orange-300">Direct executive dependency</p>
          <p className="mt-2 text-sm text-zinc-800 dark:text-zinc-200">High while decisions, information and exceptions sit with one person. It can fall as ownership and authority spread. Labelled as a direction, not a result.</p>
        </div>
        <div className={`${card} border-green-400`}>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-green-700 dark:text-green-400">Organisational capability</p>
          <p className="mt-2 text-sm text-zinc-800 dark:text-zinc-200">Still forming at the start. It can broaden as teams learn to own recurring work. Labelled as a direction, not a measured curve.</p>
        </div>
      </div>
    </FigureFrame>
  );
}

export function OperatorAgreementTable() {
  return (
    <EditorialTable
      caption="Questions a founder and an operator should be able to answer together. They are not a contract template."
      columns={["Area", "Question to resolve"]}
      rows={[
        ["Strategic direction", "What is the company trying to achieve, and which principles should guide its decisions?"],
        ["Executive mandate", "Which outcomes and responsibilities belong to the operator?"],
        ["Decision authority", "What can the operator decide independently, and what requires agreement?"],
        ["Information and trust", "What information must remain visible to both parties?"],
        ["Escalation", "Under what circumstances should the founder become directly involved?"],
      ]}
    />
  );
}

export function OperatorHireTable() {
  return (
    <EditorialTable
      caption="Signals that operating leadership may be missing. They do not automatically mean the company should hire a COO."
      columns={["Operating condition", "What it may indicate"]}
      rows={[
        ["Most important decisions depend on the founder", "The business may need greater delegated authority"],
        ["Multiple functions have competing priorities", "The business may need stronger cross-functional coordination"],
        ["Strategic initiatives repeatedly lose momentum", "The business may lack ownership or execution capacity"],
        ["Commercial opportunities exceed delivery capabilities", "Product, sales and operations may need stronger alignment"],
        ["Leadership repeatedly resolves the same issues", "Existing processes or responsibilities may need improvement"],
        ["The company is entering a new operating stage", "Existing capabilities may no longer fit its requirements"],
        ["The founder has little time for strategic relationships", "Broader executive support may be justified"],
      ]}
    />
  );
}

export function OperatorMeasureTable() {
  return (
    <EditorialTable
      caption="Qualitative areas, not universal key performance indicators. The useful measures depend on the mandate that was actually agreed."
      columns={["Area", "What improvement might look like"]}
      rows={[
        ["Decision quality", "Important decisions are made with clearer evidence and reasoning"],
        ["Execution reliability", "Prioritised initiatives progress with fewer avoidable delays"],
        ["Commercial alignment", "Product, marketing and sales decisions support compatible objectives"],
        ["Organisational capability", "Teams handle more without repeated escalation"],
        ["Resource effectiveness", "Time, capital and people go towards work that supports business value"],
      ]}
    />
  );
}
