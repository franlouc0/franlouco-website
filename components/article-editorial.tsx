import type { ReactNode } from "react";
import { ExecutionProgressTable, OperatingRhythmTable } from "./article-execution-tables";
import { AuditAssessment } from "./article-audit-assessment";
import { OperatorAssessment } from "./article-operator-assessment";
import { FeatureAssessment } from "./article-feature-assessment";
import {
  FeatureAnalyticsTable,
  FeatureCommitmentFigure,
  FeatureCostTable,
  FeatureDebtFigure,
  FeatureDebtTable,
  FeatureEnvironmentFigure,
  FeatureEvidenceTable,
  FeatureExampleTable,
  FeatureFrameworkFigure,
  FeatureMatrixFigure,
  FeatureRecordTable,
  FeatureRequestFigure,
  FeatureRoadmapFigure,
  FeatureSnapshotTable,
  FeatureUselessFigure,
} from "./article-feature-figures";
import {
  BuildDistributionImbalanceFigure,
  BuildDistributionMatrixFigure,
  CommercialEvidenceFigure,
  DistributionEvidenceFigure,
  DistributionModelsTable,
  DistributionReadinessFigure,
  DistributionValidationFigure,
} from "./article-distribution-figures";

import { DistributionAssessment } from "./article-distribution-assessment";
import {
  AdoptionModesFigure,
  AdoptionModesTable,
  CapabilityMaturityFigure,
  GrowthCompressionFigure,
  GrowthContextFigure,
  GrowthMeasuresTable,
  GrowthOperatingFigure,
  NetCapacityFigure,
  NinetyDayFigure as GrowthNinetyDayFigure,
  ResponsibilityMatrixFigure,
  ResponsibilityTable,
  SlidesToSystemsFigure,
} from "./article-growth-ops-figures";
import { GrowthCapabilityAssessment, NetCapacityCalculator } from "./article-growth-ops-tools";
import {
  AbsorptionTable,
  AlignmentFigure,
  CommitmentTable,
  DemandCapacityFigure,
  DependencyMapFigure,
  DependencyTable,
  GrowthAbsorptionFigure,
  MeasureTable,
  PromiseGapFigure,
  PromiseResponsesTable,
  ReviewTable,
  SegmentEconomicsTable,
  ValueChainFigure,
  ValueChainTable,
} from "./article-intersection-figures";
import { GrowthAbsorptionCalculator, ReadinessAssessment, SegmentEconomicsCalculator } from "./article-intersection-tools";
import {
  CommitmentChainFigure,
  ContributionFigure,
  DecisionRadiusFigure,
  DisplacementFigure,
  InvolvementFigure,
  PerspectiveFigure,
  PrioritisationTable,
  ProfessionalDevelopmentFigure,
  ResponsibilityExpansionFigure,
  TimeHorizonsFigure,
  TradeoffFigure,
} from "./article-cmo-coo-figures";
import { ExecutiveDecisionReview } from "./article-cmo-coo-tools";
import {
  ActivityCapabilityTable,
  BusinessModelFigure,
  CapabilityStackFigure,
  CapabilityTable,
  CommercialConditionsFigure,
  DevelopmentFrameworkFigure,
  EvaluationTable,
  HiringConditionTable,
  HiringSequenceFigure,
  HypotheticalStackTable,
  InfrastructureFigure,
  NinetyDayFigure as GrowthFunctionNinetyDayFigure,
  OperatingModelFigure,
  OwnershipMatrixFigure,
  SensitivityTable,
} from "./article-growth-function-figures";
import { GrowthCapabilityGapAssessment, GrowthCapabilityInvestmentCalculator } from "./article-growth-function-tools";
import {
  AlternativeTable,
  ConstraintHierarchyFigure,
  ContributionTable,
  DiagnosticFigure,
  ExploratoryFigure,
  InterventionMatrixFigure,
  LeakageFigure,
  LeakageTable,
  MarginalPerformanceFigure,
  ResponsesFigure,
  SensitivityFigure,
  SensitivityTable as MarketingSensitivityTable,
} from "./article-marketing-investment-figures";
import { MarginalMarketingInvestmentCalculator, MarketingInvestmentReadinessAssessment } from "./article-marketing-investment-tools";
import {
  BuildBuyPartnerModel,
  IndirectPartnerDependency,
  JointValueCreationFramework,
  PartnerDependencyModel,
  PartnershipBusinessModels,
  PartnershipCommercialModel,
  PartnershipRelationshipConditions,
  PartnershipSensitivityFigure,
  PartnershipValueIntegrationFramework,
  PartnershipValueSpectrum,
  ProductPartnershipFitMatrix,
} from "./article-partnership-figures";
import { PartnershipApplicabilityAssessment, PartnershipCommercialContributionCalculator } from "./article-partnership-tools";
import {
  ContributionBreakdown,
  ExperimentDecisionFramework,
  FounderAbsenceTest,
  FounderAttentionAllocationFigure,
  FounderAttentionFramework,
  FounderOperatingCapacityFigure,
  MonetisationEvidenceLadder,
  ProductSimplicityMatrix,
  RevenueSensitivityFigure,
  SoloProductOperatingModel,
  SoloProductSustainabilityModel,
  FounderTimeSensitivityTable,
  UselessAdsCommercialEvidence,
} from "./article-solo-product-figures";
import {
  FounderAttentionPlanner,
  SoloProductSustainabilityCalculator,
  SoloProductViabilityAssessment,
} from "./article-solo-product-tools";
import {
  AccountabilityModelFigure,
  CommitmentMapFigure,
  ConsequenceMatrixFigure,
  FreedomObligationCurves,
  FreedomObligationFigure,
  InterventionFigure,
  OwnershipConditionsFigure,
  ResponsibilityTransferFigure,
  SelectedExperiencesFigure,
  TransitionFrameworkFigure,
} from "./article-founder-transition-figures";
import { FounderDecisionConsequenceReview, FounderToOperatorTransitionAssessment } from "./article-founder-transition-tools";
import {
  CommunityValueSpectrum,
  CrossIndustryApplicationConfigurations,
  EcosystemDistributionModel,
  IncentiveDependencyIllustration,
  IncentiveDependencyMatrix,
  ParticipationContributionExample,
  ParticipationToAdoptionModel,
  Web3MarketingTransferFramework,
} from "./article-web3-transfer-figures";
import { CrossIndustryMarketingApplicabilityAssessment } from "./article-web3-transfer-tools";
import {
  FounderDependencyFigure,
  OperatorAgreementTable,
  OperatorCapabilityFigure,
  OperatorCompareFigure,
  OperatorCompareTable,
  OperatorDecisionFigure,
  OperatorHireTable,
  OperatorMeasureTable,
  OperatorModesFigure,
} from "./article-operator-figures";
import {
  AuditConditionsFigure,
  AuditConditionsTable,
  AuditConstraintFigure,
  AuditConstraintTable,
  AuditEvidenceTable,
  AuditFrameworkFigure,
  AuditPriorityFigure,
  AuditSaasTable,
  AuditSymptomsFigure,
  AuditTimelineFigure,
  AuditTriangulationFigure,
} from "./article-audit-figures";
import {
  GtmChangeTable,
  GtmLaunchTable,
  GtmModelsTable,
  GtmPageTable,
  GtmSaasTable,
} from "./article-gtm-tables";
import {
  CmoAccountabilityFigure,
  CmoDiagnosticFigure,
  CmoMaturityFigure,
  CmoMeasurementTable,
  CmoNinetyDayFigure,
  CmoOperatingModelFigure,
} from "./article-cmo-figures";
import {
  AudienceCommunityFigure,
  CommunityHeroVisual,
  CommunityPlanFigure,
  CommunitySignalsTable,
  FeedbackLoopFigure,
  MotivationFigure,
  ParticipationLadderFigure,
  SequenceComparisonFigure,
  TokenReadinessFigure,
} from "./article-community-figures";

export function ArticleHeroVisual() {
  return (
    <figure className="my-8">
      <img
        src="/articles/plg-attention-utility.svg"
        alt="Abstract illustration of scattered signals on the left converging into a connected system on the right, from market attention to product utility."
        width={1600}
        height={900}
        className="h-auto w-full rounded-lg border border-zinc-200 bg-zinc-950 dark:border-zinc-800"
        loading="lazy"
        decoding="async"
      />
      <figcaption className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
        From market attention to product utility.
      </figcaption>
    </figure>
  );
}

export function ArticlePullQuote({ quote }: { quote: string }) {
  return (
    <blockquote className="my-8 border-l-2 border-green-400 pl-4 text-lg font-medium leading-snug text-zinc-900 dark:text-zinc-50 sm:text-xl">
      {quote}
    </blockquote>
  );
}

export function FigureFrame({
  number,
  title,
  description,
  caption,
  note,
  children,
}: {
  number: string;
  title: string;
  description: string;
  caption: string;
  note?: string;
  children: ReactNode;
}) {
  const titleId = `figure-${number}-title`;
  const descId = `figure-${number}-desc`;
  return (
    <figure
      className="my-8 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50 sm:p-6"
      aria-labelledby={titleId}
      aria-describedby={descId}
    >
      <figcaption>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
          Figure {number}
        </p>
        <p id={titleId} className="mt-1 text-base font-semibold text-zinc-900 dark:text-zinc-50">
          {title}
        </p>
      </figcaption>
      <div className="mt-5" role="img" aria-label={description}>
        {children}
      </div>
      <p id={descId} className="mt-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {caption}
      </p>
      {note ? (
        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-500">{note}</p>
      ) : null}
    </figure>
  );
}

const attentionStages = [
  {
    width: "100%",
    label: "Market attention",
    detail: "KOLs, community, token launches, campaigns",
    tone: "gap" as const,
  },
  {
    width: "78%",
    label: "Product acquisition",
    detail: "People for whom the product can matter",
    tone: "gap" as const,
  },
  {
    width: "52%",
    label: "Activation",
    detail: "First product value",
    tone: "value" as const,
  },
  {
    width: "32%",
    label: "Retention",
    detail: "Recurring usage",
    tone: "value" as const,
  },
];

export function AttentionGapFigure() {
  return (
    <FigureFrame
      number="01"
      title="The attention-to-adoption gap"
      description="A narrowing sequence from broad market attention, through product acquisition and activation, to a much smaller set of retained users. KOLs, community, token launches and campaigns sit at the wide end. First product value and recurring usage sit at the narrow end."
      caption="Attention is an input, not an outcome."
      note="Conceptual illustration. Not measured data."
    >
      <ol className="mx-auto flex max-w-xl flex-col items-center gap-2">
        {attentionStages.map((stage) => (
          <li
            key={stage.label}
            style={{ width: stage.width }}
            className={
              stage.tone === "value"
                ? "rounded-md border border-green-400/40 bg-green-400/10 px-3 py-2.5 text-center"
                : "rounded-md border border-zinc-300 bg-white px-3 py-2.5 text-center dark:border-zinc-700 dark:bg-zinc-950"
            }
          >
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{stage.label}</p>
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{stage.detail}</p>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-center text-xs font-medium text-zinc-500 dark:text-zinc-400">
        The narrow end is retained product usage. Everything above it can exist without that outcome.
      </p>
    </FigureFrame>
  );
}

const loopStages = [
  { n: "1", name: "Acquisition", detail: "Right audience" },
  { n: "2", name: "Activation", detail: "First meaningful value" },
  { n: "3", name: "Retention", detail: "Recurring usage" },
  { n: "4", name: "Expansion", detail: "Increased utility" },
  { n: "5", name: "Advocacy", detail: "Organic distribution" },
];

export function GrowthLoopFigure() {
  return (
    <FigureFrame
      number="02"
      title="The Web3 product-led growth loop"
      description="Five stages around product value: acquisition of the right audience, activation as first meaningful value, retention as recurring usage, expansion as increased utility, and advocacy as organic distribution. Advocacy feeds back into acquisition."
      caption="Product value sits at the centre of sustainable growth."
    >
      <div className="lg:hidden">
        <ol className="space-y-2">
          {loopStages.map((stage, index) => (
            <li key={stage.name}>
              <div className="rounded-md border border-zinc-300 bg-white px-3 py-2.5 dark:border-zinc-700 dark:bg-zinc-950">
                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                  <span className="mr-2 text-green-500">{stage.n}</span>
                  {stage.name}
                </p>
                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{stage.detail}</p>
              </div>
              {index < loopStages.length - 1 ? (
                <p className="py-1 text-center text-xs text-zinc-400" aria-hidden="true">
                  ↓
                </p>
              ) : null}
            </li>
          ))}
        </ol>
        <p className="mt-3 rounded-md border border-dashed border-green-400/50 px-3 py-2 text-center text-xs text-zinc-600 dark:text-zinc-300">
          Advocacy returns to acquisition. Product value sits at the centre of each step.
        </p>
      </div>
      <div className="relative mx-auto hidden h-[420px] max-w-lg lg:block">
        <svg viewBox="0 0 100 100" className="absolute inset-6 h-[calc(100%-3rem)] w-[calc(100%-3rem)]" aria-hidden="true">
          <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.4" className="text-zinc-300 dark:text-zinc-700" />
          <path d="M50 18 L53 23 L47 23 Z" fill="currentColor" className="text-green-400" />
        </svg>
        <div className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-green-400/50 bg-green-400/10 text-center">
          <p className="px-3 text-sm font-semibold leading-tight text-zinc-900 dark:text-zinc-50">
            Product value
          </p>
        </div>
        {loopStages.map((stage, index) => {
          const angle = (-90 + index * 72) * (Math.PI / 180);
          const x = 50 + Math.cos(angle) * 38;
          const y = 50 + Math.sin(angle) * 38;
          return (
            <div
              key={stage.name}
              className="absolute w-36 -translate-x-1/2 -translate-y-1/2 rounded-md border border-zinc-300 bg-white px-2.5 py-2 text-center dark:border-zinc-700 dark:bg-zinc-950"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-50">
                <span className="text-green-500">{stage.n}</span> {stage.name}
              </p>
              <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">{stage.detail}</p>
            </div>
          );
        })}
      </div>
    </FigureFrame>
  );
}

const planPhases = [
  {
    label: "Days 1-30",
    name: "Diagnose",
    items: ["Customer and product audit", "Activation definition", "Performance baseline"],
  },
  {
    label: "Days 31-60",
    name: "Experiment",
    items: ["Prioritised experiments", "Onboarding improvements", "Channel validation"],
  },
  {
    label: "Days 61-90",
    name: "Consolidate",
    items: ["Retention analysis", "Commercial evaluation", "Operating rhythm"],
  },
];

export function NinetyDayFigure() {
  return (
    <FigureFrame
      number="03"
      title="The 90-day growth operating plan"
      description="Three equal phases. Days 1 to 30 diagnose the customer, the product and a performance baseline, including a definition of activation. Days 31 to 60 run prioritised experiments, onboarding improvements and channel validation. Days 61 to 90 consolidate retention analysis, commercial evaluation and an operating rhythm."
      caption="Growth begins with understanding the business, followed by experimentation and evidence-based execution."
    >
      <ol className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        {planPhases.map((phase, index) => (
          <li
            key={phase.name}
            className="rounded-md border border-zinc-300 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-950"
          >
            <p className="text-[11px] font-semibold uppercase tracking-wide text-green-500">
              {phase.label}
            </p>
            <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">{phase.name}</p>
            <ul className="mt-3 space-y-1.5">
              {phase.items.map((item) => (
                <li key={item} className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item}
                </li>
              ))}
            </ul>
            {index < planPhases.length - 1 ? (
              <p className="mt-3 text-xs text-zinc-400 lg:hidden" aria-hidden="true">
                Continues into the next phase
              </p>
            ) : null}
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}

const functions = [
  { name: "Product", detail: "Utility and user experience" },
  { name: "Marketing", detail: "Demand and positioning" },
  { name: "Commercial", detail: "Revenue and partnerships" },
  { name: "Operations", detail: "Systems and execution" },
];

export function LeadershipFigure() {
  return (
    <FigureFrame
      number="04"
      title="Cross-functional growth leadership"
      description="Growth leadership at the centre, connected to product, marketing, commercial and operations. Product covers utility and user experience. Marketing covers demand and positioning. Commercial covers revenue and partnerships. Operations covers systems and execution. The functions share objectives, data and accountability."
      caption="Growth is a business responsibility, not just a marketing function."
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {functions.slice(0, 2).map((item) => (
          <div
            key={item.name}
            className="rounded-md border border-zinc-300 bg-white px-3 py-3 dark:border-zinc-700 dark:bg-zinc-950"
          >
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{item.name}</p>
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{item.detail}</p>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-3 max-w-xs rounded-md border border-green-400/40 bg-green-400/10 px-3 py-3 text-center">
        <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Growth leadership</p>
        <p className="mt-1 text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-300">
          Connects the four functions to one business outcome.
        </p>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {functions.slice(2).map((item) => (
          <div
            key={item.name}
            className="rounded-md border border-zinc-300 bg-white px-3 py-3 dark:border-zinc-700 dark:bg-zinc-950"
          >
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{item.name}</p>
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{item.detail}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-center text-xs font-medium text-zinc-500 dark:text-zinc-400">
        Shared objectives. Shared data. Shared accountability.
      </p>
    </FigureFrame>
  );
}

const comparisonRows = [
  ["Social media followers", "Qualified acquisition and product conversion"],
  ["Connected wallets", "Participants completing a core product action"],
  ["Transaction volume", "Recurring, meaningful product activity"],
  ["Total value locked", "Retained and actively utilised capital"],
  ["Airdrop participation", "Post-incentive participant retention"],
  ["Announced partnerships", "Live integrations generating activity"],
  ["Developer registrations", "Active production deployments"],
  ["Token price", "Sustainable utility and protocol economics"],
];

export function AdoptionComparisonTable() {
  return (
    <div className="my-8 overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
      <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
        <caption className="border-b border-zinc-200 px-4 py-3 text-left text-sm font-medium text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
          Common indicators compared with more meaningful measures of adoption. The first column is not useless. Its relevance depends on context.
        </caption>
        <thead>
          <tr className="bg-zinc-50 dark:bg-zinc-900/60">
            <th scope="col" className="px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-50">
              Common indicator
            </th>
            <th scope="col" className="px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-50">
              More meaningful adoption indicator
            </th>
          </tr>
        </thead>
        <tbody>
          {comparisonRows.map(([common, meaningful]) => (
            <tr key={common} className="border-t border-zinc-200 dark:border-zinc-800">
              <th scope="row" className="px-4 py-3 font-medium text-zinc-700 dark:text-zinc-300">
                {common}
              </th>
              <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{meaningful}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ArticleDirective({ kind }: { kind: string }) {
  switch (kind) {
    case "hero":
      return <ArticleHeroVisual />;
    case "figure attention":
      return <AttentionGapFigure />;
    case "figure loop":
      return <GrowthLoopFigure />;
    case "figure plan":
      return <NinetyDayFigure />;
    case "figure leadership":
      return <LeadershipFigure />;
    case "table adoption":
      return <AdoptionComparisonTable />;
    case "hero community":
      return <CommunityHeroVisual />;
    case "figure audience":
      return <AudienceCommunityFigure />;
    case "figure sequences":
      return <SequenceComparisonFigure />;
    case "figure ladder":
      return <ParticipationLadderFigure />;
    case "figure motivation":
      return <MotivationFigure />;
    case "figure feedback":
      return <FeedbackLoopFigure />;
    case "figure readiness":
      return <TokenReadinessFigure />;
    case "figure community-plan":
      return <CommunityPlanFigure />;
    case "table signals":
      return <CommunitySignalsTable />;
    case "figure cmo-diagnostic":
      return <CmoDiagnosticFigure />;
    case "figure cmo-maturity":
      return <CmoMaturityFigure />;
    case "figure cmo-operating":
      return <CmoOperatingModelFigure />;
    case "figure cmo-accountability":
      return <CmoAccountabilityFigure />;
    case "figure cmo-ninety":
      return <CmoNinetyDayFigure />;
    case "table cmo-measures":
      return <CmoMeasurementTable />;
    case "table execution-progress":
      return <ExecutionProgressTable />;
    case "table operating-rhythm":
      return <OperatingRhythmTable />;
    case "table gtm-launch":
      return <GtmLaunchTable />;
    case "table gtm-page":
      return <GtmPageTable />;
    case "table gtm-saas":
      return <GtmSaasTable />;
    case "table gtm-models":
      return <GtmModelsTable />;
    case "table gtm-change":
      return <GtmChangeTable />;
    case "figure audit-symptoms":
      return <AuditSymptomsFigure />;
    case "figure audit-conditions":
      return <AuditConditionsFigure />;
    case "table audit-conditions":
      return <AuditConditionsTable />;
    case "figure audit-framework":
      return <AuditFrameworkFigure />;
    case "table audit-evidence":
      return <AuditEvidenceTable />;
    case "figure audit-triangulation":
      return <AuditTriangulationFigure />;
    case "table audit-constraints":
      return <AuditConstraintTable />;
    case "figure audit-constraint":
      return <AuditConstraintFigure />;
    case "figure audit-priority":
      return <AuditPriorityFigure />;
    case "table audit-saas":
      return <AuditSaasTable />;
    case "figure audit-timeline":
      return <AuditTimelineFigure />;
    case "audit-assessment":
      return <AuditAssessment />;
    case "table operator-compare":
      return <OperatorCompareTable />;
    case "figure operator-compare":
      return <OperatorCompareFigure />;
    case "figure ft-experiences":
      return <SelectedExperiencesFigure />;
    case "figure ft-freedom":
      return <FreedomObligationFigure />;
    case "figure ft-curves":
      return <FreedomObligationCurves />;
    case "figure ft-map":
      return <CommitmentMapFigure />;
    case "figure ft-matrix":
      return <ConsequenceMatrixFigure />;
    case "ft-review":
      return <FounderDecisionConsequenceReview />;
    case "figure ft-transfer":
      return <ResponsibilityTransferFigure />;
    case "figure ft-ownership":
      return <OwnershipConditionsFigure />;
    case "figure ft-intervention":
      return <InterventionFigure />;
    case "figure ft-accountability":
      return <AccountabilityModelFigure />;
    case "figure ft-transition":
      return <TransitionFrameworkFigure />;
    case "ft-assessment":
      return <FounderToOperatorTransitionAssessment />;
    case "figure operator-founder":
      return <FounderDependencyFigure />;
    case "figure operator-modes":
      return <OperatorModesFigure />;
    case "table operator-agreement":
      return <OperatorAgreementTable />;
    case "figure operator-decision":
      return <OperatorDecisionFigure />;
    case "operator-assessment":
      return <OperatorAssessment />;
    case "table operator-hire":
      return <OperatorHireTable />;
    case "table operator-measure":
      return <OperatorMeasureTable />;
    case "figure operator-capability":
      return <OperatorCapabilityFigure />;
    case "table feature-costs":
      return <FeatureCostTable />;
    case "figure feature-commitment":
      return <FeatureCommitmentFigure />;
    case "table feature-snapshot":
      return <FeatureSnapshotTable />;
    case "figure feature-useless":
      return <FeatureUselessFigure />;
    case "figure feature-request":
      return <FeatureRequestFigure />;
    case "table feature-debt":
      return <FeatureDebtTable />;
    case "figure feature-debt":
      return <FeatureDebtFigure />;
    case "figure feature-framework":
      return <FeatureFrameworkFigure />;
    case "feature-assessment":
      return <FeatureAssessment />;
    case "table feature-evidence":
      return <FeatureEvidenceTable />;
    case "figure feature-matrix":
      return <FeatureMatrixFigure />;
    case "figure feature-roadmap":
      return <FeatureRoadmapFigure />;
    case "table feature-analytics":
      return <FeatureAnalyticsTable />;
    case "table feature-example":
      return <FeatureExampleTable />;
    case "table feature-record":
      return <FeatureRecordTable />;
    case "figure feature-environments":
      return <FeatureEnvironmentFigure />;
    case "figure distribution-evidence":
      return <DistributionEvidenceFigure />;
    case "figure distribution-signals":
      return <CommercialEvidenceFigure />;
    case "figure distribution-readiness":
      return <DistributionReadinessFigure />;
    case "table distribution-models":
      return <DistributionModelsTable />;
    case "figure distribution-imbalance":
      return <BuildDistributionImbalanceFigure />;
    case "figure distribution-matrix":
      return <BuildDistributionMatrixFigure />;
    case "figure distribution-validation":
      return <DistributionValidationFigure />;
    case "distribution-assessment":
      return <DistributionAssessment />;
    case "figure growth-compression":
      return <GrowthCompressionFigure />;
    case "figure slides-systems":
      return <SlidesToSystemsFigure />;
    case "table adoption-modes":
      return <AdoptionModesTable />;
    case "figure adoption-modes":
      return <AdoptionModesFigure />;
    case "figure growth-operating":
      return <GrowthOperatingFigure />;
    case "figure growth-context":
      return <GrowthContextFigure />;
    case "table responsibility-modes":
      return <ResponsibilityTable />;
    case "figure responsibility-matrix":
      return <ResponsibilityMatrixFigure />;
    case "figure capability-maturity":
      return <CapabilityMaturityFigure />;
    case "table growth-measures":
      return <GrowthMeasuresTable />;
    case "growth-assessment":
      return <GrowthCapabilityAssessment />;
    case "figure net-capacity":
      return <NetCapacityFigure />;
    case "growth-calculator":
      return <NetCapacityCalculator />;
    case "figure ninety-day":
      return <GrowthNinetyDayFigure />;
    case "table promise-responses":
      return <PromiseResponsesTable />;
    case "figure promise-gap":
      return <PromiseGapFigure />;
    case "table absorption-capacities":
      return <AbsorptionTable />;
    case "figure growth-absorption":
      return <GrowthAbsorptionFigure />;
    case "growth-absorption-calculator":
      return <GrowthAbsorptionCalculator />;
    case "figure demand-capacity":
      return <DemandCapacityFigure />;
    case "readiness-assessment":
      return <ReadinessAssessment />;
    case "figure alignment":
      return <AlignmentFigure />;
    case "table dependency-example":
      return <DependencyTable />;
    case "figure dependency-map":
      return <DependencyMapFigure />;
    case "table segment-economics":
      return <SegmentEconomicsTable />;
    case "segment-calculator":
      return <SegmentEconomicsCalculator />;
    case "table value-chain":
      return <ValueChainTable />;
    case "figure value-chain":
      return <ValueChainFigure />;
    case "table commitment-levels":
      return <CommitmentTable />;
    case "table review-assessment":
      return <ReviewTable />;
    case "table measure-areas":
      return <MeasureTable />;
    case "figure professional-development":
      return <ProfessionalDevelopmentFigure />;
    case "figure responsibility-expansion":
      return <ResponsibilityExpansionFigure />;
    case "figure decision-radius":
      return <DecisionRadiusFigure />;
    case "figure commitment-chain":
      return <CommitmentChainFigure />;
    case "figure tradeoff":
      return <TradeoffFigure />;
    case "table prioritisation":
      return <PrioritisationTable />;
    case "figure displacement":
      return <DisplacementFigure />;
    case "figure perspective":
      return <PerspectiveFigure />;
    case "figure involvement":
      return <InvolvementFigure />;
    case "figure time-horizons":
      return <TimeHorizonsFigure />;
    case "figure contribution":
      return <ContributionFigure />;
    case "decision-review":
      return <ExecutiveDecisionReview />;
    case "figure gf-conditions":
      return <CommercialConditionsFigure />;
    case "figure gf-framework":
      return <DevelopmentFrameworkFigure />;
    case "figure gf-stack":
      return <CapabilityStackFigure />;
    case "table gf-stack":
      return <CapabilityTable />;
    case "figure gf-ownership":
      return <OwnershipMatrixFigure />;
    case "figure gf-hiring":
      return <HiringSequenceFigure />;
    case "table gf-hiring":
      return <HiringConditionTable />;
    case "table gf-activity":
      return <ActivityCapabilityTable />;
    case "figure gf-infrastructure":
      return <InfrastructureFigure />;
    case "figure gf-operating":
      return <OperatingModelFigure />;
    case "figure gf-models":
      return <BusinessModelFigure />;
    case "table gf-hypothetical":
      return <HypotheticalStackTable />;
    case "figure gf-ninety":
      return <GrowthFunctionNinetyDayFigure />;
    case "table gf-evaluation":
      return <EvaluationTable />;
    case "table gf-sensitivity":
      return <SensitivityTable />;
    case "growth-gap-assessment":
      return <GrowthCapabilityGapAssessment />;
    case "growth-cost-calculator":
      return <GrowthCapabilityInvestmentCalculator />;
    case "figure mi-diagnostic":
      return <DiagnosticFigure />;
    case "figure mi-hierarchy":
      return <ConstraintHierarchyFigure />;
    case "table mi-leakage":
      return <LeakageTable />;
    case "figure mi-leakage":
      return <LeakageFigure />;
    case "figure mi-matrix":
      return <InterventionMatrixFigure />;
    case "figure mi-marginal":
      return <MarginalPerformanceFigure />;
    case "figure mi-exploratory":
      return <ExploratoryFigure />;
    case "figure mi-responses":
      return <ResponsesFigure />;
    case "table mi-contribution":
      return <ContributionTable />;
    case "table mi-alternatives":
      return <AlternativeTable />;
    case "table mi-sensitivity":
      return <MarketingSensitivityTable />;
    case "figure mi-sensitivity":
      return <SensitivityFigure />;
    case "growth-readiness":
      return <MarketingInvestmentReadinessAssessment />;
    case "growth-marginal-calculator":
      return <MarginalMarketingInvestmentCalculator />;
    case "figure ps-spectrum":
      return <PartnershipValueSpectrum />;
    case "figure ps-matrix":
      return <ProductPartnershipFitMatrix />;
    case "figure ps-build":
      return <BuildBuyPartnerModel />;
    case "figure ps-integration":
      return <PartnershipValueIntegrationFramework />;
    case "figure ps-joint":
      return <JointValueCreationFramework />;
    case "figure ps-dependency":
      return <PartnerDependencyModel />;
    case "figure ps-indirect":
      return <IndirectPartnerDependency />;
    case "figure ps-commercial":
      return <PartnershipCommercialModel />;
    case "figure ps-sensitivity":
      return <PartnershipSensitivityFigure />;
    case "figure ps-models":
      return <PartnershipBusinessModels />;
    case "figure ps-conditions":
      return <PartnershipRelationshipConditions />;
    case "partnership-assessment":
      return <PartnershipApplicabilityAssessment />;
    case "partnership-calculator":
      return <PartnershipCommercialContributionCalculator />;
    case "figure sp-operating":
      return <SoloProductOperatingModel />;
    case "figure sp-attention":
      return <FounderAttentionFramework />;
    case "figure sp-allocation":
      return <FounderAttentionAllocationFigure />;
    case "figure sp-matrix":
      return <ProductSimplicityMatrix />;
    case "figure sp-ladder":
      return <MonetisationEvidenceLadder />;
    case "figure sp-evidence":
      return <UselessAdsCommercialEvidence />;
    case "figure sp-sustainability":
      return <SoloProductSustainabilityModel />;
    case "figure sp-breakdown":
      return <ContributionBreakdown />;
    case "figure sp-capacity":
      return <FounderOperatingCapacityFigure />;
    case "figure sp-revenue":
      return <RevenueSensitivityFigure />;
    case "figure sp-time":
      return <FounderTimeSensitivityTable />;
    case "figure sp-absence":
      return <FounderAbsenceTest />;
    case "figure sp-decision":
      return <ExperimentDecisionFramework />;
    case "founder-attention-planner":
      return <FounderAttentionPlanner />;
    case "solo-sustainability-calculator":
      return <SoloProductSustainabilityCalculator />;
    case "solo-viability-assessment":
      return <SoloProductViabilityAssessment />;
    case "figure e07-spectrum":
      return <CommunityValueSpectrum />;
    case "figure e07-adoption":
      return <ParticipationToAdoptionModel />;
    case "figure e07-matrix":
      return <IncentiveDependencyMatrix />;
    case "figure e07-trajectories":
      return <IncentiveDependencyIllustration />;
    case "figure e07-ecosystem":
      return <EcosystemDistributionModel />;
    case "figure e07-transfer":
      return <Web3MarketingTransferFramework />;
    case "figure e07-applications":
      return <CrossIndustryApplicationConfigurations />;
    case "figure e07-contribution":
      return <ParticipationContributionExample />;
    case "e07-assessment":
      return <CrossIndustryMarketingApplicabilityAssessment />;
    default:
      if (kind.startsWith("quote ")) {
        return <ArticlePullQuote quote={kind.slice(6)} />;
      }
      if (kind.startsWith("lead ")) {
        return (
          <p className="text-lg font-medium leading-relaxed text-zinc-800 dark:text-zinc-200">
            {kind.slice(5)}
          </p>
        );
      }
      return null;
  }
}
