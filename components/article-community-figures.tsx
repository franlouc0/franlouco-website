import { FigureFrame } from "./article-editorial";

const plate = "overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950";
const cell = "rounded-md border border-zinc-800 bg-zinc-900/80 px-3 py-2.5";

export function CommunityHeroVisual() {
  return (
    <figure className="my-8">
      <img
        src="/articles/community-before-token.svg"
        alt="A network of connected participant clusters, with a separate geometric token sitting beside the network rather than at its centre."
        width={1600}
        height={900}
        className="h-auto w-full rounded-lg border border-zinc-200 bg-zinc-950 dark:border-zinc-800"
        loading="lazy"
        decoding="async"
      />
      <figcaption className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
        The network is already there. The token is not what holds it together.
      </figcaption>
    </figure>
  );
}

const rings = [
  {
    label: "Audience",
    detail: "People who receive information. Many never go further.",
  },
  {
    label: "Community",
    detail: "People who share a purpose and interact with one another.",
  },
  {
    label: "Ecosystem",
    detail: "Products, contributors and organisations exchanging value.",
  },
];

export function AudienceCommunityFigure() {
  return (
    <FigureFrame
      number="01"
      title="Audience, community and ecosystem"
      description="Three nested groups. The widest is an audience of people who receive information. Inside that, a smaller community of people who interact around a shared purpose. Inside that, a smaller ecosystem of products, contributors and organisations that exchange value. Not every audience member becomes part of the ecosystem."
      caption="An audience receives information. A community participates. An ecosystem creates and exchanges value."
    >
      <div className={`${plate} p-4 sm:p-6`}>
        <div className="mx-auto max-w-lg space-y-3">
          <div className="rounded-2xl border border-dashed border-zinc-700 p-3 sm:p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">Audience</p>
            <div className="mt-3 rounded-xl border border-zinc-700 p-3 sm:p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-300">Community</p>
              <div className="mt-3 rounded-lg border border-green-400/40 bg-green-400/10 p-3 sm:p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-green-400">Ecosystem</p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                  Products, contributors, infrastructure and economic relationships.
                </p>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                Shared interests, interaction and participation. Smaller than the audience around it.
              </p>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-zinc-500">
              Broad awareness and passive consumption. Most of this group never enters the rings inside.
            </p>
          </div>
        </div>
        <ol className="mt-4 grid gap-2 sm:grid-cols-3">
          {rings.map((ring) => (
            <li key={ring.label} className={cell}>
              <p className="text-xs font-semibold text-zinc-100">{ring.label}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">{ring.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </FigureFrame>
  );
}

const tokenFirst = [
  "Financial expectations",
  "Audience acquisition",
  "Reward-driven activity",
  "Token distribution",
  "Search for recurring utility",
];

const communityFirst = [
  "Shared purpose",
  "Qualified participation",
  "Product feedback",
  "Early utility",
  "Token where justified",
];

function Sequence({
  title,
  steps,
  tone,
}: {
  title: string;
  steps: string[];
  tone: "neutral" | "green";
}) {
  return (
    <div className={cell}>
      <p className={`text-xs font-semibold ${tone === "green" ? "text-green-400" : "text-zinc-200"}`}>{title}</p>
      <ol className="mt-3 space-y-2">
        {steps.map((step, index) => (
          <li key={step} className="text-xs leading-relaxed text-zinc-400">
            <span className={tone === "green" ? "text-green-400" : "text-zinc-500"}>{index + 1}. </span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function SequenceComparisonFigure() {
  return (
    <FigureFrame
      number="02"
      title="Two approaches to community development"
      description="A comparison of two sequences. The token-first sequence starts with financial expectations, acquires an audience, drives activity with rewards, distributes a token, and then searches for recurring utility. The community-first sequence starts with a shared purpose, builds qualified participation and product feedback, reaches early utility, and introduces a token only where it is justified. Neither sequence is a guarantee."
      caption="The order of operations influences the expectations a project creates."
      note="Conceptual strategic comparison. Not measured outcomes."
    >
      <div className={`${plate} grid gap-3 p-4 sm:p-5 lg:grid-cols-2`}>
        <Sequence title="Token-first" steps={tokenFirst} tone="neutral" />
        <Sequence title="Community-first" steps={communityFirst} tone="green" />
      </div>
    </FigureFrame>
  );
}

const ladder = [
  { name: "Awareness", detail: "Encounter the project." },
  { name: "Understanding", detail: "Learn its purpose." },
  { name: "Participation", detail: "Engage meaningfully." },
  { name: "Contribution", detail: "Create useful value." },
  { name: "Ownership", detail: "Assume an ongoing role where appropriate." },
];

export function ParticipationLadderFigure() {
  return (
    <FigureFrame
      number="03"
      title="The community participation ladder"
      description="Five stages of involvement: awareness, understanding, participation, contribution and ownership. Each stage represents a more meaningful behaviour. Not every participant moves through every stage, and the path is not always linear."
      caption="Community development is a progression of meaningful behaviours, not simply an increase in audience size."
      note="Not every participant follows this path, and not every path is linear."
    >
      <ol className={`${plate} space-y-2 p-4 sm:p-5`}>
        {ladder.map((step, index) => (
          <li key={step.name} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-green-400/40 text-[11px] font-semibold text-green-400">
              {index + 1}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-zinc-100">{step.name}</span>
              <span className="mt-0.5 block text-xs text-zinc-500">{step.detail}</span>
              <span className="mt-2 flex gap-1" aria-hidden="true">
                {Array.from({ length: index + 1 }, (_, dot) => (
                  <span key={dot} className="h-1.5 w-1.5 rounded-full bg-green-400" style={{ opacity: 0.35 + index * 0.15 }} />
                ))}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

const motives = [
  { name: "Financial", detail: "Rewards, economic participation and ownership." },
  { name: "Functional", detail: "Useful products, services and infrastructure." },
  { name: "Social", detail: "Relationships, shared purpose and contribution." },
];

export function MotivationFigure() {
  return (
    <FigureFrame
      number="04"
      title="Community motivation and incentive alignment"
      description="Three sources of motivation that often overlap: financial motivation from rewards and ownership, functional motivation from a useful product, and social motivation from relationships and contribution. Aligned participation sits where these reasons reinforce one another. No weights are assigned."
      caption="Financial incentives can strengthen participation when they complement other sources of value."
    >
      <div className={`${plate} p-4 sm:p-5`}>
        <div className="grid gap-2 sm:grid-cols-3">
          {motives.map((item) => (
            <div key={item.name} className={cell}>
              <p className="text-xs font-semibold text-zinc-100">{item.name}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">{item.detail}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-3 max-w-sm rounded-md border border-green-400/40 bg-green-400/10 px-3 py-2 text-center text-xs font-semibold text-zinc-100">
          Aligned participation
        </p>
      </div>
    </FigureFrame>
  );
}

const feedbackLoop = [
  "Community participation",
  "Feedback and signals",
  "Product prioritisation",
  "Product improvements",
  "Increased utility",
];

export function FeedbackLoopFigure() {
  return (
    <FigureFrame
      number="05"
      title="The community-to-product feedback loop"
      description="A loop from community participation to feedback, product prioritisation, product improvements and increased utility, which returns people to participation. Shared learning sits at the centre."
      caption="Community becomes a strategic asset when its insights inform better product decisions."
    >
      <div className={`${plate} p-4 sm:p-5`}>
        <p className="mb-3 text-center text-xs font-semibold text-green-400">Shared learning</p>
        <ol className="space-y-2">
          {feedbackLoop.map((step, index) => (
            <li key={step}>
              <div className={cell}>
                <p className="text-xs font-semibold text-zinc-100">
                  <span className="mr-2 text-green-400">{index + 1}</span>
                  {step}
                </p>
              </div>
              {index < feedbackLoop.length - 1 ? (
                <p className="py-1 text-center text-[11px] text-zinc-600" aria-hidden="true">↓</p>
              ) : null}
            </li>
          ))}
        </ol>
        <p className="mt-3 rounded-md border border-dashed border-green-400/40 px-3 py-2 text-center text-[11px] text-zinc-400">
          Increased utility returns people to participation.
        </p>
      </div>
    </FigureFrame>
  );
}

const readiness = [
  { name: "Product utility", detail: "A credible reason for the product to exist." },
  { name: "Meaningful participation", detail: "Activity beyond the expectation of a token." },
  { name: "Token purpose", detail: "A defined economic, technical or governance function." },
  { name: "Operational readiness", detail: "A plan for the period after launch." },
  { name: "Governance and risk", detail: "The ability to communicate limits, duties and risks." },
];

export function TokenReadinessFigure() {
  return (
    <FigureFrame
      number="06"
      title="Token readiness framework"
      description="Token readiness sits among five factors: product utility, meaningful participation, a defined token purpose, operational readiness, and governance and risk. The diagram does not score or certify readiness."
      caption="Token readiness is a business, product, economic and operational decision."
    >
      <div className={`${plate} p-4 sm:p-5`}>
        <p className="mx-auto mb-3 max-w-xs rounded-md border border-green-400/40 bg-green-400/10 px-3 py-2 text-center text-xs font-semibold text-zinc-100">
          Token readiness
        </p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {readiness.map((item) => (
            <li key={item.name} className={cell}>
              <p className="text-xs font-semibold text-zinc-100">{item.name}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">{item.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </FigureFrame>
  );
}

const communityPlan = [
  {
    label: "Days 1-30",
    name: "Foundations",
    items: ["Participant segmentation", "Community strategy", "Measurement baseline"],
  },
  {
    label: "Days 31-60",
    name: "Participation",
    items: ["Qualified engagement", "Product feedback", "Growth experiments"],
  },
  {
    label: "Days 61-90",
    name: "Evaluation",
    items: ["Retention assessment", "Contribution analysis", "Readiness recommendations"],
  },
];

export function CommunityPlanFigure() {
  return (
    <FigureFrame
      number="07"
      title="The 90-day community-first operating plan"
      description="Three phases. Days 1 to 30 establish participant segmentation, a community strategy and a measurement baseline. Days 31 to 60 produce qualified engagement, product feedback and growth experiments. Days 61 to 90 assess retention and contribution, and make readiness recommendations. This is not a schedule for launching a token."
      caption="Establish the foundations, create meaningful participation and evaluate the evidence before scaling incentives."
    >
      <ol className={`${plate} grid gap-3 p-4 sm:p-5 lg:grid-cols-3`}>
        {communityPlan.map((phase) => (
          <li key={phase.name} className={cell}>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-green-400">{phase.label}</p>
            <p className="mt-1 text-sm font-semibold text-zinc-100">{phase.name}</p>
            <ul className="mt-2 space-y-1">
              {phase.items.map((item) => (
                <li key={item} className="text-[11px] leading-relaxed text-zinc-400">{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

const signalRows = [
  ["Social follow", "Initial awareness", "Recurring relevant engagement"],
  ["Discord or Telegram membership", "Interest", "Meaningful participation"],
  ["Educational quest", "Content interaction", "Demonstrated understanding"],
  ["Wallet connection", "Technical onboarding", "Completion of a core product action"],
  ["Testnet participation", "Product exploration", "Repeat usage and useful feedback"],
  ["Referral", "Distribution", "Retained referred participants"],
  ["Ambassador activity", "Promotional contribution", "Qualified acquisition or ecosystem value"],
  ["Governance participation", "Expressed interest in decisions", "Informed and recurring contribution"],
];

export function CommunitySignalsTable() {
  return (
    <div className="my-8 overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
      <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
        <caption className="border-b border-zinc-200 px-4 py-3 text-left text-sm font-medium text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
          Community activities, the signal they give immediately, and the stronger signal worth looking for afterwards. Adapt both columns to the product.
        </caption>
        <thead>
          <tr className="bg-zinc-50 dark:bg-zinc-900/60">
            <th scope="col" className="px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-50">Activity</th>
            <th scope="col" className="px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-50">Immediate signal</th>
            <th scope="col" className="px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-50">Stronger follow-up signal</th>
          </tr>
        </thead>
        <tbody>
          {signalRows.map(([activity, immediate, follow]) => (
            <tr key={activity} className="border-t border-zinc-200 dark:border-zinc-800">
              <th scope="row" className="px-4 py-3 font-medium text-zinc-700 dark:text-zinc-300">{activity}</th>
              <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{immediate}</td>
              <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{follow}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
