import { FigureFrame } from "./article-editorial";
import {
  DEFAULT_PARTNERSHIP_INPUTS,
  SHARE_SENSITIVITY_RATES,
  calculatePartnershipContribution,
  contributionAt,
  partnershipShareTable,
  partnershipVolumeTable,
} from "@/lib/partnership-contribution";

function euros(value: number) {
  const formatted = new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(Math.abs(value));
  if (Object.is(value, -0) || value < 0) return `-${formatted}`;
  return formatted;
}

function Card({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950">
      <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{title}</p>
      <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{body}</p>
    </div>
  );
}

export function PartnershipValueSpectrum() {
  const forms = [
    ["01 Visibility", "Communication and credibility.", "Joint communication, events, educational content or promotion."],
    ["02 Access", "Relevant customers and commercial opportunities.", "Referrals, reseller arrangements, introductions or distribution agreements."],
    ["03 Adoption", "Education, implementation and meaningful product usage.", "Implementation services, technical education, specialist support or onboarding."],
    ["04 Capability", "Integrations and complementary functionality.", "Technology integrations, data access, embedded functionality or specialised services."],
    ["05 Joint value creation", "Combined solutions and customer workflows.", "Jointly developed solutions, connected workflows or coordinated customer experiences."],
  ];
  return (
    <FigureFrame number="01" title="The Partnership Value Spectrum" description="Five equally treated forms of partnership contribution: visibility, access, adoption, capability and joint value creation. Numbering identifies the forms. It is not a ranking." caption="The appropriate depth of a partnership depends on the customer requirement and intended contribution." note="Conceptual spectrum of partnership contributions, not a maturity ranking. The five forms can coexist.">
      <ol className="grid gap-3 lg:grid-cols-5">
        {forms.map(([title, body, example]) => (
          <li key={title}><Card title={title} body={`${body} Example: ${example}`} /></li>
        ))}
      </ol>
    </FigureFrame>
  );
}

export function ProductPartnershipFitMatrix() {
  const cells = [
    ["Top left. Alternative capability required", "Established customer requirement. Limited additional product value.", "Consider internal improvements or alternative capabilities."],
    ["Top right. Product partnership candidate", "Established customer requirement. Substantial additional product value.", "Evaluate technical feasibility, dependency and economics. This is not implementation approval."],
    ["Bottom left. Limited product justification", "Limited customer relevance. Limited additional product value.", "Avoid unnecessary product commitments. A conventional commercial arrangement may still be useful."],
    ["Bottom right. Technology-led hypothesis", "Limited customer relevance. Substantial potential product value.", "Investigate customer demand before committing significant resources."],
  ];
  return (
    <FigureFrame number="02" title="The Product-Partnership Fit Matrix" description="A qualitative matrix. Additional product value increases to the right. Customer-requirement relevance increases upwards. Insufficient evidence can remain unclassified." caption="An interesting technology relationship is not necessarily a meaningful product opportunity." note="Qualitative decision reference. Product relevance does not independently establish technical feasibility, commercial suitability or acceptable dependency.">
      <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">Vertical axis: relevance of the customer requirement, from limited or weakly supported at the bottom to established at the top. Horizontal axis: additional product value enabled, from limited on the left to substantial on the right.</p>
      <ol className="grid gap-3 sm:grid-cols-2">
        {cells.map(([title, body, action]) => <li key={title}><Card title={title} body={`${body} ${action}`} /></li>)}
      </ol>
    </FigureFrame>
  );
}

export function BuildBuyPartnerModel() {
  return (
    <FigureFrame number="03" title="Build, Buy or Partner" description="A required product capability can be developed internally, purchased as an existing service, or combined with a complementary organisation. The approaches can overlap." caption="The appropriate capability arrangement depends on customer value, control requirements, commercial economics and continuing responsibilities." note="Alternative and potentially overlapping approaches. Purchasing a service does not automatically require a strategic partnership.">
      <p className="mb-3 text-sm font-semibold text-zinc-900 dark:text-zinc-50">Required product capability</p>
      <ol className="grid gap-3 md:grid-cols-3">
        <li><Card title="Build" body="Develop internally. Principal characteristic: direct capability ownership." /></li>
        <li><Card title="Buy" body="Obtain an existing service or capability. Principal characteristic: commercial access to established functionality." /></li>
        <li><Card title="Partner" body="Combine complementary capabilities. Principal characteristic: coordinated customer value." /></li>
      </ol>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <caption className="mb-2 text-left text-sm text-zinc-600 dark:text-zinc-400">Shared considerations. Not a recommendation.</caption>
          <thead className="bg-zinc-100 dark:bg-zinc-900/60">
            <tr>
              {["Consideration", "Build", "Buy", "Partner"].map((column) => <th key={column} scope="col" className="px-3 py-2 font-semibold text-zinc-900 dark:text-zinc-50">{column}</th>)}
            </tr>
          </thead>
          <tbody>
            {[
              ["Principal mechanism", "Internal development", "Procurement of an existing service", "Complementary contributions"],
              ["Product control", "Greater control of selected decisions", "Control defined by the contract", "Shared across the relationship"],
              ["Development requirements", "The company builds the capability", "Integration with an established service", "Coordinated development or delivery"],
              ["Continuing obligations", "Maintenance stays internal", "Supplier management and the contract", "Relationship management and shared duties"],
              ["Commercial economics", "Internal cost of building and keeping it", "Price of the service", "Payments, revenue allocation and continuing cost"],
              ["Strategic differentiation", "Can be owned, if the capability matters", "Usually available to other buyers", "Depends on the combined proposition"],
              ["External dependency", "Lower for this capability", "Dependency on the supplier", "Dependency on the partner and its conditions"],
            ].map((row) => (
              <tr key={row[0]} className="border-t border-zinc-200 dark:border-zinc-800">
                <th scope="row" className="px-3 py-2 font-medium text-zinc-800 dark:text-zinc-200">{row[0]}</th>
                {row.slice(1).map((cell) => <td key={cell} className="px-3 py-2 text-zinc-600 dark:text-zinc-400">{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </FigureFrame>
  );
}

export function PartnershipValueIntegrationFramework() {
  const steps = [
    ["01 Customer outcome", "What does the customer need to achieve?"],
    ["02 Capability gap", "What currently prevents or limits that outcome?"],
    ["03 Complementary contribution", "What would each organisation provide?"],
    ["04 Product integration and experience", "How would the combined capabilities become useful?"],
    ["05 Commercial and operating structure", "How would the relationship operate and remain commercially appropriate?"],
    ["06 Evidence and evolution", "What would demonstrate useful value and justify continuing the relationship?"],
  ];
  return (
    <FigureFrame number="04" title="The Partnership Value Integration Framework" description="A proposed methodology that starts from the customer outcome, considers internal and external capabilities, and can end in several decisions, including not proceeding." caption="The relationship should be designed around the customer outcome, not the partnership announcement." note="Original proposed executive methodology. The six dimensions are connected considerations rather than mandatory sequential stages.">
      <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">Starting condition: the customer outcome and the existing requirement. Inputs: internal capabilities and external complementary capabilities. Neither input is assumed to be sufficient on its own.</p>
      <ol className="grid gap-3 sm:grid-cols-2">
        {steps.map(([title, body]) => <li key={title}><Card title={title} body={body} /></li>)}
      </ol>
      <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300">Possible decisions: investigate further, test a limited joint proposition, pursue deeper product integration, retain a conventional commercial arrangement, select an internal or supplier alternative, defer, or do not proceed. Evidence can send the question back to the original customer requirement.</p>
    </FigureFrame>
  );
}

export function JointValueCreationFramework() {
  return (
    <FigureFrame number="05" title="The Joint Value Creation Framework" description="Two distinct contributions meet in a joint mechanism. The customer outcome is conditional. Each organisation also receives value and acquires responsibilities." caption="Complementary capabilities create potential. The joint mechanism determines whether that potential becomes useful." note="Conceptual value creation framework. Combined capabilities do not automatically establish additional customer value or commercial sustainability.">
      <div className="grid gap-3 md:grid-cols-2">
        <Card title="Company A" body="Existing product capability. Illustrative contributions: workflow functionality, customer experience, commercial relationships." />
        <Card title="Company B" body="Complementary capability. Illustrative contributions: specialised technology, technical expertise, supporting infrastructure." />
      </div>
      <div className="mt-3 grid gap-3">
        <Card title="Joint mechanism" body="How the contributions become usable: an integration, a combined service, a coordinated workflow or a shared implementation. This is not a guaranteed sum of the two contributions." />
        <Card title="Customer outcome" body="What the customer could achieve, compared with the relevant existing alternative. The outcome remains conditional." />
        <Card title="Value received and responsibilities acquired" body="What each organisation receives, and what each must keep doing: revenue, adoption, support, cost and contractual duties. Organisational benefit does not establish customer benefit." />
      </div>
    </FigureFrame>
  );
}

export function PartnerDependencyModel() {
  return (
    <FigureFrame number="06" title="The Partner Dependency Model" description="An external capability can support a customer outcome and introduce a dependency at the same time. Five qualitative dimensions. No disruption probability and no risk score." caption="A strategic partnership should be evaluated both for the capability it provides and for the conditions it introduces." note="Qualitative dependency assessment. The model does not calculate disruption probability or establish a validated risk score.">
      <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">Company product, supported by an external partner capability, producing a customer outcome. A change in those conditions is a potential disruption, not a forecast.</p>
      <ol className="grid gap-3 sm:grid-cols-2">
        {[
          ["01 Capability criticality", "Optional functionality, an important but replaceable workflow, a principal customer experience, or essential product operation."],
          ["02 Substitutability", "Whether another organisation or an internal solution could provide the capability, including migration. An available alternative is not an immediate one."],
          ["03 Control and visibility", "Documentation, monitoring, change notices, permissions, development coordination and the contract."],
          ["04 Concentration", "How much of the customer experience depends on this organisation or on infrastructure beneath it."],
          ["05 Recovery and exit", "Support, portability, migration, contractual duties, temporary alternatives and the work of leaving."],
        ].map(([title, body]) => <li key={title}><Card title={title} body={body} /></li>)}
      </ol>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <caption className="mb-2 text-left text-sm text-zinc-600 dark:text-zinc-400">Hypothetical comparison. These conditions do not apply to every optional integration or every payment service.</caption>
          <thead className="bg-zinc-100 dark:bg-zinc-900/60">
            <tr>
              {["Dimension", "Optional integration", "Principal payment infrastructure"].map((column) => <th key={column} scope="col" className="px-3 py-2 font-semibold text-zinc-900 dark:text-zinc-50">{column}</th>)}
            </tr>
          </thead>
          <tbody>
            {[
              ["Criticality", "Additional functionality", "Potentially essential commercial process"],
              ["Substitutability", "May have several alternatives", "May require complex migration"],
              ["Control", "Limited product consequences", "Requires appropriate service visibility"],
              ["Concentration", "Selected customer groups", "Potentially broad customer exposure"],
              ["Recovery", "Disable or replace functionality", "Coordinated technical and customer recovery"],
            ].map((row) => (
              <tr key={row[0]} className="border-t border-zinc-200 dark:border-zinc-800">
                <th scope="row" className="px-3 py-2 font-medium text-zinc-800 dark:text-zinc-200">{row[0]}</th>
                <td className="px-3 py-2 text-zinc-600 dark:text-zinc-400">{row[1]}</td>
                <td className="px-3 py-2 text-zinc-600 dark:text-zinc-400">{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </FigureFrame>
  );
}

export function IndirectPartnerDependency() {
  return (
    <FigureFrame number="07" title="Direct and Indirect Partner Dependency" description="A company product connected to three partners, and those three partners connected to one shared underlying infrastructure component. The shared component is the indirect concentration." caption="Several partners can still create a single underlying dependency." note="Hypothetical technical arrangement illustrating indirect concentration. Multiple providers do not necessarily establish independent infrastructure.">
      <svg viewBox="0 0 640 280" role="img" aria-labelledby="depTitle depDesc" className="h-auto w-full">
        <title id="depTitle">Three partners sharing one infrastructure dependency</title>
        <desc id="depDesc">The company product connects to Partner A, Partner B and Partner C. All three connect to the same shared underlying infrastructure.</desc>
        <rect x="230" y="16" width="180" height="44" rx="8" fill="#18181b" stroke="#4ade80" />
        <text x="320" y="43" textAnchor="middle" fill="#e4e4e7" fontSize="14">Company product</text>
        {[["A", 70], ["B", 250], ["C", 430]].map(([label, x]) => (
          <g key={label}>
            <line x1="320" y1="60" x2={Number(x) + 70} y2="110" stroke="#a1a1aa" />
            <rect x={x} y="110" width="140" height="40" rx="8" fill="#18181b" stroke="#7dd3fc" />
            <text x={Number(x) + 70} y="135" textAnchor="middle" fill="#e4e4e7" fontSize="14">Partner {label}</text>
            <line x1={Number(x) + 70} y1="150" x2="320" y2="200" stroke="#fb923c" />
          </g>
        ))}
        <rect x="170" y="200" width="300" height="48" rx="8" fill="#18181b" stroke="#fb923c" strokeWidth="2" />
        <text x="320" y="229" textAnchor="middle" fill="#e4e4e7" fontSize="14">Shared underlying infrastructure</text>
      </svg>
      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">A second hypothetical arrangement, three partners on independently supported infrastructure, would still not remove every concentration. The partners could share a region, a data provider, a standard or an owner. This diagram is not a map of infrastructure at any company discussed in the article.</p>
    </FigureFrame>
  );
}

export function PartnershipCommercialModel() {
  const result = calculatePartnershipContribution(DEFAULT_PARTNERSHIP_INPUTS);
  const rows = [
    ["Incremental recognised revenue", result.incrementalRevenue],
    ["Direct incremental customer costs", -result.directCustomerCosts],
    ["Partner revenue share", -result.partnerPayments],
    ["Implementation and operating expenditure", -DEFAULT_PARTNERSHIP_INPUTS.implementationAndOperatingExpenditure],
    ["Supported avoided expenditure", DEFAULT_PARTNERSHIP_INPUTS.supportedAvoidedExpenditure],
    ["Remaining incremental contribution", result.remainingContribution],
  ] as const;
  return (
    <FigureFrame number="08" title="The Partnership Commercial Contribution Model" description="A hypothetical 12-month breakdown for 40 incremental customers. The final figure is direct incremental contribution, not company profit." caption="A partnership can extend product capability while producing different financial outcomes depending on its incremental customer contribution and continuing costs." note="Illustrative direct incremental contribution model. Not a complete profitability, cash flow or investment assessment.">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-left text-sm">
          <caption className="mb-2 text-left text-sm text-zinc-600 dark:text-zinc-400">Hypothetical worked example. Comparison: continue without the proposed partnership. Not attributed to any employer.</caption>
          <thead>
            <tr>
              <th scope="col" className="px-3 py-2 font-semibold text-zinc-900 dark:text-zinc-50">Financial element</th>
              <th scope="col" className="px-3 py-2 text-right font-semibold text-zinc-900 dark:text-zinc-50">Amount</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, amount]) => (
              <tr key={label} className="border-t border-zinc-200 dark:border-zinc-800">
                <th scope="row" className="px-3 py-2 font-medium text-zinc-800 dark:text-zinc-200">{label}</th>
                <td className="px-3 py-2 text-right text-zinc-700 dark:text-zinc-300">{euros(amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">Contribution per incremental customer is {euros(result.contributionPerCustomer)}. The {euros(result.remainingContribution)} result is not net company profit, EBITDA, free cash flow or a guaranteed return.</p>
    </FigureFrame>
  );
}

export function PartnershipSensitivityFigure() {
  const inputs = DEFAULT_PARTNERSHIP_INPUTS;
  const result = calculatePartnershipContribution(inputs);
  const volumes = partnershipVolumeTable();
  const width = 640;
  const height = 320;
  const left = 56;
  const right = 16;
  const top = 16;
  const bottom = 36;
  const minN = 0;
  const maxN = 60;
  const values = volumes.map((row) => row.contribution);
  const minY = Math.min(...values);
  const maxY = Math.max(...values);
  const xOf = (customers: number) => left + ((customers - minN) / (maxN - minN)) * (width - left - right);
  const yOf = (value: number) => top + ((maxY - value) / (maxY - minY)) * (height - top - bottom);
  const points = Array.from({ length: 61 }, (_, customers) => `${xOf(customers)},${yOf(contributionAt(customers, inputs))}`).join(" ");
  const zeroY = yOf(0);
  const breakX = result.continuousThreshold === null ? null : xOf(result.continuousThreshold);
  return (
    <FigureFrame number="09" title="Commercial Contribution Sensitivity" description="Remaining incremental contribution against expected incremental customers under the default assumptions. The curve is calculated from the same function as the table." caption="Small changes in genuinely incremental customer volume can materially change the commercial contribution of an external relationship." note="Hypothetical sensitivity analysis. The relationship assumes constant customer-level revenue and costs over the selected period.">
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby="sensTitle sensDesc" className="h-auto w-full">
        <title id="sensTitle">Contribution against incremental customers</title>
        <desc id="sensDesc">A straight line from negative 12,000 euros at zero customers to 28,200 euros at 60 customers, crossing zero at about 17.91 customers.</desc>
        <line x1={left} y1={zeroY} x2={width - right} y2={zeroY} stroke="#a1a1aa" strokeDasharray="4 4" />
        <text x={left} y={zeroY - 6} fill="#a1a1aa" fontSize="11">Zero contribution</text>
        <polyline fill="none" stroke="#4ade80" strokeWidth="2" points={points} />
        {breakX !== null ? <circle cx={breakX} cy={zeroY} r="4" fill="#fb923c" /> : null}
        <text x={left} y={height - 12} fill="#a1a1aa" fontSize="11">0 customers</text>
        <text x={width - right - 70} y={height - 12} fill="#a1a1aa" fontSize="11">60 customers</text>
      </svg>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-left text-sm">
          <caption className="mb-2 text-left text-sm text-zinc-600 dark:text-zinc-400">Downside is 12 customers. The base is 40. Mathematical break-even is about 17.91 customers. The minimum whole-customer requirement is 18. These are not a forecast and have no probabilities.</caption>
          <thead>
            <tr>
              {["Expected incremental customers", "Incremental recognised revenue", "Remaining contribution"].map((column) => <th key={column} scope="col" className="px-3 py-2 text-right font-semibold text-zinc-900 first:text-left dark:text-zinc-50">{column}</th>)}
            </tr>
          </thead>
          <tbody>
            {volumes.map((row) => (
              <tr key={row.customers} className="border-t border-zinc-200 dark:border-zinc-800">
                <th scope="row" className="px-3 py-2 text-left font-medium text-zinc-800 dark:text-zinc-200">{row.customers}</th>
                <td className="px-3 py-2 text-right text-zinc-700 dark:text-zinc-300">{euros(row.revenue)}</td>
                <td className="px-3 py-2 text-right text-zinc-700 dark:text-zinc-300">{euros(row.contribution)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <caption className="mb-2 text-left text-sm text-zinc-600 dark:text-zinc-400">Partner revenue share sensitivity. Revenue, direct cost, fixed expenditure and avoided expenditure stay at the default. A lower share is not automatically preferable, because the table holds every other relationship constant.</caption>
          <thead>
            <tr>
              <th scope="col" className="px-3 py-2 text-left font-semibold text-zinc-900 dark:text-zinc-50">Customers</th>
              {SHARE_SENSITIVITY_RATES.map((rate) => <th key={rate} scope="col" className="px-3 py-2 text-right font-semibold text-zinc-900 dark:text-zinc-50">{rate}% share</th>)}
            </tr>
          </thead>
          <tbody>
            {partnershipShareTable().map((row) => (
              <tr key={row.customers} className="border-t border-zinc-200 dark:border-zinc-800">
                <th scope="row" className="px-3 py-2 font-medium text-zinc-800 dark:text-zinc-200">{row.customers}</th>
                {row.values.map((value, index) => <td key={SHARE_SENSITIVITY_RATES[index]} className="px-3 py-2 text-right text-zinc-700 dark:text-zinc-300">{euros(value)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </FigureFrame>
  );
}

export function PartnershipBusinessModels() {
  const items = [
    ["A. Enterprise software", "Successful implementation and connected workflows.", "Enterprise software functionality.", "External business systems and implementation services.", "Connected enterprise workflows."],
    ["B. Developer infrastructure", "Technical capability and compatibility.", "Core technical infrastructure.", "External APIs and specialised technical services.", "Additional supported use cases."],
    ["C. Multi-sided marketplaces", "Useful participant interactions.", "Marketplace functionality.", "Relevant opportunities, information and supporting services.", "More complete participant value."],
    ["D. AI and automated workflows", "Successful completion of customer tasks.", "Agent functionality or automated workflow logic.", "Data, services, tools and payment infrastructure.", "More complete customer tasks."],
  ];
  return (
    <FigureFrame number="10" title="Business-Model-Specific Partnership Configurations" description="Four hypothetical configurations. None of the complementary contributions is mandatory, and none is a measured company outcome." caption="The same partnership question changes with the business model. The dependency does not disappear." note="Hypothetical configurations. Illustrated outcomes are not guaranteed.">
      <ol className="grid gap-3 md:grid-cols-2">
        {items.map(([title, requirement, existing, complementary, outcome]) => (
          <li key={title}><Card title={title} body={`Principal requirement: ${requirement} Existing capability: ${existing} Complementary contribution: ${complementary} Intended customer outcome: ${outcome} Each configuration also introduces an external dependency.`} /></li>
        ))}
      </ol>
    </FigureFrame>
  );
}

export function PartnershipRelationshipConditions() {
  const rows = [
    ["01 Identified opportunity", "A potentially relevant organisation or capability has been identified."],
    ["02 Exploratory discussion", "The organisations are investigating potential alignment."],
    ["03 Defined collaboration proposal", "A possible contribution, scope or arrangement has been described."],
    ["04 Agreed arrangement", "The relevant parties have established an appropriate agreement."],
    ["05 Operational capability", "The intended commercial or technical mechanism is available."],
    ["06 Supported customer value", "Evidence exists that customers obtain meaningful value."],
    ["07 Continuing strategic contribution", "The relationship is maintained and evaluated."],
  ];
  return (
    <FigureFrame number="11" title="Partnership Relationship Conditions" description="Seven descriptive conditions. They are not a maturity scale, not a completion percentage, and not a sequence every relationship must finish." caption="Potential alignment is not an established partnership. An established partnership is not necessarily an established product capability." note="A relationship can be discontinued at any point without having failed a sequence. Some relationships never need a technical integration.">
      <ol className="grid gap-3">
        {rows.map(([title, body]) => <li key={title}><Card title={title} body={body} /></li>)}
      </ol>
    </FigureFrame>
  );
}
