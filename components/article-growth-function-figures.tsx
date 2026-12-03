import { FigureFrame } from "./article-editorial";

function Card({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950">
      <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{title}</p>
      <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{body}</p>
    </div>
  );
}

function Table({ caption, columns, rows }: { caption: string; columns: string[]; rows: string[][] }) {
  return (
    <div className="my-8 overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <caption className="border-b border-zinc-200 px-4 py-3 text-left text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">{caption}</caption>
        <thead className="bg-zinc-50 dark:bg-zinc-900/60">
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className="px-3 py-3 font-semibold text-zinc-900 dark:text-zinc-50">{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-zinc-200 dark:border-zinc-800">
              <th scope="row" className="px-3 py-3 align-top font-medium text-zinc-800 dark:text-zinc-200">{row[0]}</th>
              {row.slice(1).map((cell) => (
                <td key={cell} className="px-3 py-3 align-top text-zinc-600 dark:text-zinc-400">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CommercialConditionsFigure() {
  const items = [
    ["Commercial exploration", "Does a relevant commercial opportunity exist?", "Customer research, proposition investigation, market understanding and early conversations."],
    ["Early commercial validation", "Can useful customer relationships be created?", "Acquisition experiments, early adoption, commercial evidence and customer requirements."],
    ["Repeatability development", "Can the mechanism be reproduced under acceptable conditions?", "Distribution consistency, measurement, activation, retention and channel investigation."],
    ["Growth expansion", "Which capabilities justify further investment?", "Specialist ownership, additional capacity, efficiency, customer value and coordination."],
  ];
  return (
    <FigureFrame number="01" title="Growth function development by commercial condition" description="Four commercial conditions, each with a principal question and the capabilities that question tends to require. Movement between them is not a funding sequence." caption="The commercial evidence should influence the organisational investment." note="Conceptual commercial conditions, not formal funding stages. Different products or customer segments may require different approaches.">
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map(([title, question, body]) => (
          <Card key={title} title={title} body={`${question} ${body}`} />
        ))}
      </div>
    </FigureFrame>
  );
}

export function DevelopmentFrameworkFigure() {
  const items = [
    ["Commercial mandate", "Why does the function exist?"],
    ["Market knowledge", "What does the organisation understand about its market?"],
    ["Capability design", "What work must the organisation become capable of performing?"],
    ["Organisational design", "How should responsibilities be distributed?"],
    ["Working infrastructure", "What information and systems support the work?"],
    ["Capability development", "How should the function improve over time?"],
  ];
  return (
    <FigureFrame number="02" title="The Growth Function Development Framework" description="Six interconnected dimensions around a shared outcome: growth as an organisational capability. The dimensions are not a sequence of maturity levels." caption="Define the capabilities before defining the department." note="Original proposed methodology. The six dimensions are interconnected and do not represent mandatory development stages.">
      <p className="mb-3 text-center text-sm font-semibold text-zinc-900 dark:text-zinc-50">Growth as an organisational capability</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([title, body]) => (
          <Card key={title} title={title} body={body} />
        ))}
      </div>
    </FigureFrame>
  );
}

export function CapabilityStackFigure() {
  return (
    <FigureFrame number="03" title="The Growth Capability Stack" description="Six areas of growth work under a commercial mandate. Measurement informs several areas. Growth enablement supports the rest. The stack is not six jobs." caption="Six capability areas. Not necessarily six departments or six employees." note="Proposed capability model. Actual relevance, depth and ownership depend on the commercial mandate and operating conditions.">
      <div className="grid gap-3">
        <Card title="Commercial mandate" body="The reason the function exists, kept visible above the work." />
        <div className="grid gap-3 sm:grid-cols-2">
          <Card title="Market intelligence" body="Customers, competitors, requirements and opportunities." />
          <Card title="Proposition development" body="Positioning, messaging and commercial offers." />
          <Card title="Distribution" body="Access to suitable customers, channels and relationships." />
          <Card title="Customer value development" body="Activation, adoption, retention and expansion." />
        </div>
        <Card title="Measurement and learning" body="Informs the other areas. It is not a report produced only after acquisition." />
        <Card title="Growth enablement" body="The shared foundation: knowledge, tools, definitions and continuity." />
      </div>
    </FigureFrame>
  );
}

export function CapabilityTable() {
  return (
    <Table
      caption="The six capability areas and the responsibility each one carries. They are not departments."
      columns={["Capability area", "Principal responsibility"]}
      rows={[
        ["Market intelligence", "Understand customers, competitors, requirements and commercial opportunities"],
        ["Proposition development", "Translate market knowledge into relevant positioning, messaging and commercial offers"],
        ["Distribution", "Establish access to appropriate customers and commercial opportunities"],
        ["Customer value development", "Improve the conditions supporting activation, adoption, retention and expansion"],
        ["Measurement and learning", "Evaluate customer behaviour, commercial performance and growth evidence"],
        ["Growth enablement", "Maintain the working infrastructure, knowledge and resources supporting the function"],
      ]}
    />
  );
}

export function OwnershipMatrixFigure() {
  const cells = [
    ["Retained specialist support", "Continuing requirement. Lower dependence on company-specific knowledge. A retainer, fractional support or another continuing arrangement."],
    ["Dedicated internal capability", "Continuing requirement. Higher dependence on company-specific knowledge. Evaluate continuing internal ownership."],
    ["Project-based support", "Occasional requirement. Lower dependence on company-specific knowledge. A defined external engagement."],
    ["Shared internal responsibility", "Occasional requirement. Higher dependence on company-specific knowledge. An existing contributor or a shared responsibility."],
  ];
  return (
    <FigureFrame number="04" title="Capability Ownership Matrix" description="A two-by-two reference. Frequency increases upwards. Dependence on company-specific knowledge increases to the right. The four arrangements are starting points, not employment decisions." caption="Capability ownership should reflect the work, not an assumed preference for permanent employment." note="Qualitative organisational design reference. Frequency and company-specific knowledge are two considerations within a wider ownership decision.">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-500">Frequency increases upwards. Company-specific knowledge increases to the right.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {cells.map(([title, body]) => (
          <Card key={title} title={title} body={body} />
        ))}
      </div>
    </FigureFrame>
  );
}

export function HiringSequenceFigure() {
  const steps = [
    ["01. Identify the missing capability", "What work can the organisation not perform effectively?"],
    ["02. Establish the business consequence", "Which commercial or organisational outcome is affected?"],
    ["03. Determine whether the requirement is continuing", "Is the need recurring, occasional or temporary?"],
    ["04. Evaluate available ownership models", "Can the capability be developed internally, shared or supported externally?"],
    ["05. Establish contribution conditions", "Are the necessary information, authority and resources available?"],
    ["06. Define the capability improvement", "What should the organisation become capable of doing?"],
  ];
  return (
    <FigureFrame number="05" title="The Growth Hiring Sequence" description="Six questions before a recruitment decision. Possible outcomes include internal development, shared responsibility, founder ownership, external support, fractional leadership, a dedicated hire, or deferral." caption="Hire for the capability the business needs, not the title it thinks it should have." note="Qualitative recruitment methodology. The appropriate ownership arrangement depends on commercial evidence, work requirements and organisational conditions.">
      <ol className="grid gap-3">
        {steps.map(([title, body]) => (
          <li key={title}><Card title={title} body={body} /></li>
        ))}
      </ol>
    </FigureFrame>
  );
}

export function HiringConditionTable() {
  return (
    <Table
      caption="Illustrative capability investments by current business condition. These are not automatic recruitment recommendations."
      columns={["Current business condition", "Potential capability investment", "Important qualification"]}
      rows={[
        ["Unclear customer segment or proposition", "Customer research, commercial strategy or an experienced growth generalist", "A hire cannot independently establish market demand"],
        ["Early customer relationships without consistent acquisition", "Commercial development, founder-led sales support or distribution experimentation", "Existing customer evidence should inform the role"],
        ["Established demand through a specific channel", "Relevant channel specialist", "Confirm the channel's continuing commercial importance"],
        ["Acquisition without meaningful activation", "Product growth, lifecycle expertise or onboarding capability", "The underlying issue may require product changes"],
        ["Fragmented commercial information", "Analytics, marketing operations or revenue operations capability", "Establish what information will influence decisions"],
        ["Increasing complexity across several growth activities", "Growth leadership or additional functional ownership", "The mandate and decision authority must support the role"],
      ]}
    />
  );
}

export function ActivityCapabilityTable() {
  return (
    <Table
      caption="A professional activity and the organisational capability it is intended to establish. The activity does not create the capability by itself."
      columns={["Professional activity", "Intended capability improvement"]}
      rows={[
        ["Manage paid acquisition campaigns", "Develop a reliable understanding of which acquisition conditions produce commercially relevant customers"],
        ["Produce content", "Develop the ability to communicate technical value and reach appropriate audiences"],
        ["Maintain commercial reports", "Develop consistent interpretation of relevant customer and commercial evidence"],
      ]}
    />
  );
}

export function HypotheticalStackTable() {
  return (
    <Table
      caption="Illustrative current condition of a hypothetical early-stage B2B company. This is not a record of any employer."
      columns={["Capability", "Current illustrative condition"]}
      rows={[
        ["Market intelligence", "Customer knowledge is primarily held by the founder"],
        ["Proposition development", "Positioning is communicated effectively by the founder but not consistently documented"],
        ["Distribution", "Early customers have come through individual relationships"],
        ["Customer value development", "Product and technical contributors support onboarding"],
        ["Measurement and learning", "Commercial information exists but definitions remain incomplete"],
        ["Growth enablement", "No shared commercial knowledge repository exists"],
      ]}
    />
  );
}

export function OperatingModelFigure() {
  return (
    <FigureFrame number="06" title="The Growth Function Operating Model" description="Four responsibility areas: growth leadership, growth delivery, shared business capabilities, and commercial knowledge. Shared functions are collaborators, not automatic reports." caption="An effective growth function connects specialist work with the capabilities and information of the wider business." note="Conceptual responsibility model, not a reporting hierarchy. Actual mandates and decision rights depend on the organisation.">
      <div className="grid gap-3">
        <Card title="Growth leadership" body="Commercial mandate, capability priorities, resource decisions and organisational development. A founder, a CMO, a Head of Growth, or another appropriate executive." />
        <div className="grid gap-3 sm:grid-cols-2">
          <Card title="Growth delivery" body="Research, proposition, distribution, experiments and lifecycle work. The arrangement follows the company's requirements." />
          <Card title="Shared business capabilities" body="Product, engineering, sales, customer experience, operations, finance and legal. Collaboration, not a reporting line into growth." />
        </div>
        <Card title="Commercial knowledge and learning" body="Market evidence, customer behaviour, outcomes, interpretation and shared working knowledge, available to the decisions that need them." />
      </div>
    </FigureFrame>
  );
}

export function BusinessModelFigure() {
  const items = [
    ["Founder-led B2B SaaS", "Direct relationships and a qualified pipeline.", "Founder or commercial lead, a growth generalist, commercial development, sales collaboration and product support."],
    ["Product-led SaaS", "Activation and continuing product usage.", "Growth or product leadership, distribution, lifecycle work, product analytics and engineering collaboration."],
    ["Multi-sided marketplace", "Relevant interactions between participant groups.", "Growth leadership, participant-specific acquisition, partnerships, engagement, and product and operations collaboration."],
    ["Developer-facing technology", "Technical adoption and ecosystem participation.", "Commercial and technical leadership, technical communication, developer relations, partnerships and integration support."],
  ];
  return (
    <FigureFrame number="07" title="Business model growth function configurations" description="Four illustrative responsibility configurations. None assigns a headcount or a mandatory hiring order." caption="The underlying commercial mechanism should influence the design of the growth function." note="Illustrative responsibility configurations. Actual structures depend on the product, resources, customer requirements and commercial evidence.">
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map(([title, mechanism, body]) => (
          <Card key={title} title={title} body={`${mechanism} ${body}`} />
        ))}
      </div>
    </FigureFrame>
  );
}

export function NinetyDayFigure() {
  const phases = [
    ["Days 1 to 30. Understand and establish.", "Growth mandate, consolidated customer knowledge, an initial capability assessment, agreed commercial priorities and essential measurement definitions."],
    ["Days 31 to 60. Develop and test.", "Positioning resources, customer evidence, initial distribution experiments, working measurement and clearer capability ownership."],
    ["Days 61 to 90. Consolidate and define the next investment.", "An updated assessment, an operating model, documented working methods, evidence for capability investment and a plan for the next period."],
  ];
  return (
    <FigureFrame number="08" title="First 90 days growth function blueprint" description="Three overlapping planning phases. Existing commercial activity may continue. The plan does not promise revenue, repeatability or a hiring decision." caption="The first 90 days should leave the organisation more capable, not simply more active." note="Proposed planning reference. Phases may overlap or change according to company conditions. Commercial growth within 90 days is not guaranteed.">
      <ol className="grid gap-3">
        {phases.map(([title, body]) => (
          <li key={title}><Card title={title} body={body} /></li>
        ))}
      </ol>
    </FigureFrame>
  );
}

export function EvaluationTable() {
  return (
    <Table
      caption="Capability development can be examined alongside commercial performance. These are examples of evidence, not a score."
      columns={["Evaluation area", "Example evidence"]}
      rows={[
        ["Market knowledge", "Customer requirements, objections and assumptions are documented and investigated"],
        ["Proposition capability", "Relevant positioning can be developed and maintained using evidence"],
        ["Distribution capability", "The organisation understands which customer access mechanisms deserve investment"],
        ["Measurement capability", "Relevant commercial and customer outcomes can be evaluated consistently"],
        ["Knowledge continuity", "Useful commercial information remains accessible beyond individual contributors"],
        ["Functional ownership", "Important responsibilities have appropriate owners and supporting resources"],
        ["Commercial contribution", "The function contributes to relevant customer and business outcomes"],
      ]}
    />
  );
}

export function InfrastructureFigure() {
  const items = [
    ["Customer knowledge repository", "Requirements, objections, research, observations and unresolved assumptions."],
    ["Commercial activity record", "Opportunities, relationships, acquisition activity and relevant outcomes. A CRM is one option, not a requirement."],
    ["Growth initiative register", "The objective, the assumption, the owner, what was observed and what was decided next."],
    ["Measurement definitions", "What a figure means, where it comes from, its limits and the decision it is meant to inform."],
    ["Commercial asset library", "Approved positioning, messaging, product information, materials, customer evidence and content."],
    ["Capability ownership record", "The capability, the current owner, its condition, the supporting resources and what still needs developing."],
  ];
  return (
    <FigureFrame number="09" title="Minimum useful growth infrastructure" description="Six working resources that keep commercial knowledge accessible. Several may live in the same tool. They are not six software subscriptions." caption="Build infrastructure around the work the organisation needs to perform." note="A shared outcome is accessible commercial knowledge. Existing tools may already cover more than one of these resources.">
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map(([title, body]) => (
          <Card key={title} title={title} body={body} />
        ))}
      </div>
    </FigureFrame>
  );
}

export function SensitivityTable() {
  return (
    <Table
      caption="Illustrative direct monthly cost at a fixed internal cost of 5,300 euros and an external rate of 75 euros. The internal cost does not fall when the required hours fall."
      columns={["Required specialist hours", "Internal monthly cost", "External monthly cost"]}
      rows={[
        ["20", "5,300 euros", "1,500 euros"],
        ["40", "5,300 euros", "3,000 euros"],
        ["60", "5,300 euros", "4,500 euros"],
        ["80", "5,300 euros", "6,000 euros"],
        ["100", "5,300 euros", "7,500 euros"],
      ]}
    />
  );
}
