import { FigureFrame } from "./article-editorial";
import { PARTICIPATION_EXAMPLE } from "@/lib/cross-industry-marketing-assessment";

const card = "rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950";

function Spectrum() {
  const items = [
    ["Awareness", "People encounter the product.", "Attention, not commitment."],
    ["Engagement", "People respond to content or events.", "Observable interest, not usage."],
    ["Contribution", "People add feedback, knowledge or resources.", "Value beyond consuming information."],
    ["Collaboration", "People join sustained work.", "Coordination, not a larger audience."],
    ["Shared value creation", "Participants create value with one another.", "The business is one contributor."],
  ];
  return (
    <ol className="grid gap-3 md:grid-cols-5">
      {items.map(([title, behaviour, evidence], index) => (
        <li key={title} className={card}>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">{index + 1}</p>
          <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">{title}</p>
          <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">{behaviour}</p>
          <p className="mt-2 text-xs text-zinc-500">{evidence}</p>
        </li>
      ))}
    </ol>
  );
}

function Adoption() {
  const steps = ["Exposure", "Participation", "Product understanding", "Product evaluation", "Product adoption", "Continuing usage"];
  return (
    <div>
      <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step} className={card}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{index + 1}. {step}</p>
          </li>
        ))}
      </ol>
      <p className={`${card} mt-3 text-sm text-zinc-700 dark:text-zinc-300`}>
        Contribution can connect to several of these conditions. It can happen without adoption, and adoption can happen without public participation.
      </p>
    </div>
  );
}

function Matrix() {
  const cells = [
    ["Incentive-dependent activity", "High reward dependence. Limited independent value."],
    ["Incentive-supported participation", "High reward dependence. Substantial independent value."],
    ["Weak participation proposition", "Low reward dependence. Limited independent value."],
    ["Independent participation", "Low reward dependence. Substantial independent value."],
  ];
  return (
    <div>
      <p className="mb-2 text-xs text-zinc-500">Vertical axis: dependency on external incentives, low at the bottom. Horizontal axis: underlying participant value, limited on the left.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {cells.map(([title, body]) => (
          <div key={title} className={card}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{title}</p>
            <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">{body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Trajectories() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <div className={card}>
        <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Scenario A. Incentive-led</p>
        <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">Before the incentive, participation is limited. While the incentive is available, activity rises. After it is reduced, activity may fall substantially. This is a conceptual path, not a measured result.</p>
      </div>
      <div className={card}>
        <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Scenario B. Value-supported</p>
        <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">The incentive may help people start. After it is reduced, more of the activity may continue because the product or the exchange still has a reason to exist. Either path can behave differently in practice.</p>
      </div>
    </div>
  );
}

function Ecosystem() {
  const items = [
    ["Owned distribution", "Website, editorial, email, sales and existing customers."],
    ["Participant distribution", "Recommendations, customer resources and specialist discussion."],
    ["Integration distribution", "Marketplaces, APIs, extensions and complementary applications."],
    ["Partner distribution", "Implementation partners, resellers and joint customer work."],
    ["Institutional distribution", "Associations, events, education and professional networks."],
  ];
  return (
    <div>
      <p className={`${card} text-sm font-semibold text-zinc-900 dark:text-zinc-50`}>Product and the customer value it creates</p>
      <ul className="mt-3 grid gap-3 md:grid-cols-2">
        {items.map(([title, body]) => (
          <li key={title} className={card}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{title}</p>
            <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">{body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Transfer() {
  const steps = [
    "Intended behaviour",
    "Underlying participant value",
    "Separation from the original technological mechanism",
    "Appropriate business-model application",
    "Operating commitment",
    "Observable evidence and review",
  ];
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr_1fr]">
      <div className={card}>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Original mechanism</p>
        <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">Reward participants for useful product contributions. Hypothetical Web3 example.</p>
      </div>
      <ol className="space-y-2">
        {steps.map((step, index) => (
          <li key={step} className={card}>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{index + 1}. {step}</p>
          </li>
        ))}
      </ol>
      <div className={card}>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Traditional application</p>
        <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">A customer contribution and recognition programme for reusable implementation knowledge. Hypothetical. It needs review, documentation and participant support. Evidence is useful contributions, use of the resources, and relevant product feedback.</p>
      </div>
    </div>
  );
}

function Applications() {
  const rows = [
    ["B2B SaaS", "Advisory groups, templates, peer discussion", "Implementation knowledge and feedback", "Usage, feedback, qualified referrals", "Not every customer needs a community."],
    ["Developer platforms", "Documentation, examples, integrations", "Technical progress and reduced effort", "Contributions and continuing usage", "Stars and membership are not commercial success."],
    ["Technology marketplaces", "Education, reputation, shared opportunities", "Better interactions between participants", "Relevant interactions and repeat participation", "Headcount is not liquidity."],
    ["Consumer technology", "Education, feedback, referrals", "A product action worth repeating", "Meaningful actions and continuing usage", "Promotional engagement is not adoption."],
    ["Industrial and B2B technology", "Specialist exchange and implementation support", "Practical knowledge", "Understanding, implementation, continuing relationships", "Do not add effort without customer value."],
  ];
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-zinc-200 text-zinc-500 dark:border-zinc-700">
            <th className="py-2 pr-3 font-semibold">Business</th>
            <th className="py-2 pr-3 font-semibold">Mechanism</th>
            <th className="py-2 pr-3 font-semibold">Participant value</th>
            <th className="py-2 pr-3 font-semibold">Evidence</th>
            <th className="py-2 font-semibold">Limitation</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-b border-zinc-200 align-top dark:border-zinc-800">
              {row.map((cell) => (
                <td key={cell} className="py-3 pr-3 text-zinc-700 dark:text-zinc-300">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function money(value: number) {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
}

function Contribution() {
  const rows = [
    ["Attributable customer contribution", money(PARTICIPATION_EXAMPLE.customerContribution)],
    ["Contribution after direct expenditure", money(PARTICIPATION_EXAMPLE.afterDirect)],
    ["Illustrative internal time value", money(PARTICIPATION_EXAMPLE.timeValue)],
    ["Time-adjusted contribution", money(PARTICIPATION_EXAMPLE.timeAdjusted)],
  ];
  return (
    <div>
      <p className="text-sm text-zinc-700 dark:text-zinc-300">Eight attributable customers, €300 relevant contribution each, €600 direct expenditure, 20 internal hours at an illustrative €40. One defined measurement period. Hypothetical.</p>
      <dl className="mt-3 grid gap-2 sm:grid-cols-2">
        {rows.map(([label, value]) => (
          <div key={label} className={card}>
            <dt className="text-xs text-zinc-500">{label}</dt>
            <dd className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function CommunityValueSpectrum() {
  return (
    <FigureFrame number="01" title="Community Value Spectrum" description="Five participation conditions from awareness to shared value creation, without a required progression." caption="Community value depends on what participants contribute and receive, not simply how many people belong to an audience." note="Participants may occupy different conditions at once, or remain in one condition. This is not a community score.">
      <Spectrum />
    </FigureFrame>
  );
}

export function ParticipationToAdoptionModel() {
  return (
    <FigureFrame number="02" title="Participation-to-Adoption Model" description="Six conditions from exposure to continuing usage, with contribution able to connect to several of them." caption="Participation may contribute to adoption, but the two require different forms of evidence." note="People may skip conditions. No conversion rate is implied.">
      <Adoption />
    </FigureFrame>
  );
}

export function IncentiveDependencyMatrix() {
  return (
    <FigureFrame number="03" title="Incentive Dependency Matrix" description="A two by two comparison of incentive dependence and underlying participant value." caption="Identical participation behaviour can have very different commercial interpretations depending on the value and incentives supporting it." note="The dimensions need contextual evidence. They do not approve or reject an activity on their own.">
      <Matrix />
    </FigureFrame>
  );
}

export function IncentiveDependencyIllustration() {
  return (
    <FigureFrame number="04" title="Conceptual incentive trajectories" description="Two illustrative paths for participation before, during and after an incentive." caption="The commercial significance of incentivised participation becomes clearer when the business understands what may remain without the incentive." note="Conceptual only. No historical series, retention percentage or guaranteed result.">
      <Trajectories />
    </FigureFrame>
  );
}

export function EcosystemDistributionModel() {
  return (
    <FigureFrame number="05" title="Ecosystem Distribution Model" description="A product connected to five possible distribution relationships." caption="Distribution can emerge through the relationships surrounding a useful product, rather than exclusively through channels directly owned by the company." note="The relationships are not equally effective, and a business does not need all five. A list of logos is not an ecosystem.">
      <Ecosystem />
    </FigureFrame>
  );
}

export function Web3MarketingTransferFramework() {
  return (
    <FigureFrame number="06" title="Web3-to-Traditional Marketing Transfer Framework" description="Six considerations between an original Web3 mechanism and a traditional technology application." caption="Transfer the intended behaviour and value, not necessarily the mechanism through which they were originally produced." note="Original proposed methodology by Francisco Lourenço. It does not claim exclusive ownership of established marketing or community concepts. The worked example is hypothetical.">
      <Transfer />
    </FigureFrame>
  );
}

export function CrossIndustryApplicationConfigurations() {
  return (
    <FigureFrame number="07" title="Cross-industry application configurations" description="Five business models with a relevant participation mechanism, participant value, evidence and limitation." caption="Similar commercial principles can produce different applications. None of these is a compulsory structure.">
      <Applications />
    </FigureFrame>
  );
}

export function ParticipationContributionExample() {
  return (
    <FigureFrame number="08" title="Participation Contribution Model" description="A hypothetical calculation separating customer contribution, direct expenditure and internal time." caption="The figures make the commercial assumptions visible. They are not historical results and they are not accounting profit." note="Customer attribution is not proof of cause. Product feedback is left outside the calculation.">
      <Contribution />
    </FigureFrame>
  );
}
