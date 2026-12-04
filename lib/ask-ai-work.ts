export type WorkPillarId =
  | "marketing_leadership"
  | "growth_strategy"
  | "go_to_market"
  | "business_operations"
  | "entrepreneurship_product"
  | "web3_blockchain";

export const WORK_PILLAR_LABELS: Record<WorkPillarId, string> = {
  marketing_leadership: "Marketing & CMO Leadership",
  growth_strategy: "Growth Strategy",
  go_to_market: "Go-to-Market Strategy",
  business_operations: "Business Operations & COO Leadership",
  entrepreneurship_product: "Entrepreneurship & Product Development",
  web3_blockchain: "Web3 & Blockchain",
};

export interface WorkResearchMeta {
  primaryPillar: WorkPillarId;
  secondaryPillars: WorkPillarId[];
  description?: string;
  researchQuestions: string[];
  publicReferences: string[];
  cautions: string[];
  relatedWorkIds: string[];
  researchEnabled: boolean;
}

const CANONICAL_ORIGIN = "https://franlou.co";

/** Routes removed from the registry, or aliases that only redirect. They are not research subjects. */
const EXCLUDED_WORK_IDS = new Set([
  "building-web3-marketing-strategies",
  "strategic-partnerships-web3-digital-marketing",
  "useless-ads",
]);

const workResearch: Record<string, WorkResearchMeta> = {
  "how-we-raised-715k-ido": {
    primaryPillar: "go_to_market",
    secondaryPillars: ["marketing_leadership", "growth_strategy", "web3_blockchain", "entrepreneurship_product"],
    description:
      "A published account of positioning, community development and launch execution at Polkamarkets, a prediction-markets protocol. The page describes a historical CMO and co-founder role.",
    researchQuestions: [
      "What market and company context does the case study describe?",
      "Which positioning, community and launch responsibilities are documented for Francisco Lourenço?",
      "Which decisions are described as his contribution, and which belong to the founding team or the company?",
      "What public sources support the historical role, and which outcomes remain self-published?",
      "Which capabilities are transferable to other technology or startup businesses?",
    ],
    publicReferences: [
      "Historical interview, not independent corroboration of business outcomes: https://medium.com/gains-associates/polkamarkets-telegram-ama-february-21-f96f4e7ffcf4",
      "Investor-authored analysis, not independent journalism: https://medium.com/astronaut-capital/a-brief-analysis-on-polkamarkets-polk-c15ba0947f29",
    ],
    cautions: [
      "Verify the definition, timeframe, source and attribution of every quantitative outcome before drawing a conclusion.",
      "Do not treat funds raised, a strategic funding round, IDO proceeds, allocation requests, pledged interest, open interest, trading volume, market capitalisation, token-price changes and community membership as the same measure.",
      "Do not attribute company-wide launch results solely to one person.",
    ],
    relatedWorkIds: ["driving-growth-web3-blockchain", "i-built-an-advertising-platform-that-promises-nothing"],
    researchEnabled: true,
  },
  "how-we-achieved-166-mom-ngo-growth": {
    primaryPillar: "entrepreneurship_product",
    secondaryPillars: ["growth_strategy", "go_to_market", "marketing_leadership"],
    description:
      "A published account of building a marketplace that connects companies, nonprofits and volunteers, including positioning, partner adoption and product features that make participation visible.",
    researchQuestions: [
      "What marketplace problem does the case study describe?",
      "Which product, onboarding and commercial responsibilities are documented?",
      "Which decisions were individual, collective or company-wide?",
      "How is any reported growth outcome defined, and what baseline does the page actually give?",
      "What can the case study show about early-stage marketplace development?",
    ],
    publicReferences: [
      "Institutional page for one jury event. It records a historical Co-Founder and CMO attribution. It does not verify company growth: https://www.ipam.pt/noticias/xi-edicao-da-academia-grace-distingue-projeto-do-ipam-lisboa-com-premio-de-inovacao-em-sustentabilidade-e-tecnologia/",
      "English institutional page for the same jury event, not a second achievement: https://grace.pt/en/news/xi-grace-academy",
    ],
    cautions: [
      "Verify the definition, measurement period, starting baseline, ending value and source of any growth percentage. The published page does not define the baseline month.",
      "Distinguish documented co-founder and marketing-leadership responsibilities from company-wide marketplace growth. Do not treat the published role line as confirmation of the current title.",
      "Do not count several pages about one event as separate corroboration, and do not treat event participation as evidence of the growth figure.",
    ],
    relatedWorkIds: ["driving-growth-web3-blockchain"],
    researchEnabled: true,
  },
  "scaling-sales-partnerships-blockchain": {
    primaryPillar: "go_to_market",
    secondaryPillars: ["growth_strategy", "web3_blockchain"],
    description:
      "A published account of sales and ecosystem partnerships at BEPRO Network while the protocol moved from gambling tooling toward a developer-first product.",
    researchQuestions: [
      "What commercial problem and protocol shift does the case study describe?",
      "Which sales and partnership responsibilities are documented?",
      "Which client or ecosystem outcomes are individual, team or company-wide?",
      "What does the page establish about the later TAIKAI relationship, and what does it leave open?",
    ],
    publicReferences: [
      "Company announcement linked from the case study, not independent journalism: https://layerxlab.medium.com/taikai-x-bepro-the-future-of-the-developer-economy-6caff5985b72",
    ],
    cautions: [
      "Do not treat a later integration or acquisition as an individual outcome without evidence.",
      "A partnership or client relationship is not a separate employment.",
    ],
    relatedWorkIds: ["how-we-raised-715k-ido"],
    researchEnabled: true,
  },
  "super-muscles-card-collection": {
    primaryPillar: "entrepreneurship_product",
    secondaryPillars: [],
    description:
      "A published account of a father-and-son collectible-card experiment. It describes imagination, simple game stats and the use of AI as a making tool.",
    researchQuestions: [
      "What was the project trying to make?",
      "Which decisions about the cards, stats and sharing are described?",
      "What limits of using AI for the artwork does the page identify?",
      "What does the project show about making a small product with another person?",
    ],
    publicReferences: [],
    cautions: [
      "This is a personal creative experiment. Do not infer revenue, commercial scale or product-market fit.",
      "AI-assisted creation here is a cross-functional capability, not a separate professional pillar.",
    ],
    relatedWorkIds: ["i-built-an-advertising-platform-that-promises-nothing"],
    researchEnabled: true,
  },
  "driving-growth-web3-blockchain": {
    primaryPillar: "marketing_leadership",
    secondaryPillars: ["growth_strategy", "go_to_market", "business_operations", "web3_blockchain"],
    description:
      "A published account of connecting product, growth, go-to-market work and AI-assisted execution across technology and Web3 projects while employed at IBC Group.",
    researchQuestions: [
      "What kinds of marketing and growth work does the case study document?",
      "How is strategy described as being turned into execution?",
      "Which projects were employer work, and which involved clients, partners or advisory relationships?",
      "Which capabilities transfer to executive marketing and operational leadership?",
    ],
    publicReferences: [],
    cautions: [
      "The published role is Web3 Marketing and Growth Manager at IBC Group. Do not treat a client, partner or portfolio project as another employer, and do not invent an executive title at those organisations.",
      "Do not attribute a client company's results to one person without evidence.",
    ],
    relatedWorkIds: ["how-we-raised-715k-ido", "i-built-an-advertising-platform-that-promises-nothing"],
    researchEnabled: true,
  },
  "i-built-an-advertising-platform-that-promises-nothing": {
    primaryPillar: "entrepreneurship_product",
    secondaryPillars: ["marketing_leadership", "growth_strategy", "go_to_market"],
    description:
      "A published account of an independent advertising-product experiment covering product development, a small subscription and organic distribution.",
    researchQuestions: [
      "What behaviour or hypothesis was the project testing?",
      "How does the page describe the product, the commercial model and the distribution experiments?",
      "Which technical and product decisions show independent execution?",
      "What limitations does the case study identify, and which lessons transfer to other early products?",
    ],
    publicReferences: [],
    cautions: [
      "Treat any published revenue, recurring revenue, occupied advertising spots or directory listings as a dated self-reported snapshot. Do not infer product-market fit or current commercial success from those figures alone.",
      "AI-assisted product development is a cross-functional capability, not a separate professional pillar.",
    ],
    relatedWorkIds: ["how-we-raised-715k-ido"],
    researchEnabled: true,
  },
};

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function workResearchIds(): string[] {
  return Object.keys(workResearch);
}

export function isExcludedWorkId(id: string): boolean {
  return EXCLUDED_WORK_IDS.has(id);
}

export function isCaseStudyResearchEligible(
  id: string,
  work?: { id: string; title: string; noindex?: boolean } | null,
): boolean {
  if (!slugPattern.test(id) || EXCLUDED_WORK_IDS.has(id)) return false;
  if (!work || work.id !== id || work.noindex || !work.title.trim()) return false;
  if (workResearch[id]?.researchEnabled === false) return false;
  return true;
}

export interface CaseStudyResearchContext {
  id: string;
  title: string;
  description?: string;
  primaryPillarId?: WorkPillarId;
  primaryPillar?: string;
  secondaryPillars?: string[];
  researchQuestions?: string[];
  publicReferences?: string[];
  cautions?: string[];
  relatedUrls?: string[];
}

export function researchContextForWork(work: {
  id: string;
  title: string;
  noindex?: boolean;
}): CaseStudyResearchContext | null {
  if (!isCaseStudyResearchEligible(work.id, work)) return null;
  const meta = workResearch[work.id];
  const relatedUrls = (meta?.relatedWorkIds ?? [])
    .filter((id) => workResearch[id]?.researchEnabled && !EXCLUDED_WORK_IDS.has(id))
    .map((id) => `${CANONICAL_ORIGIN}/work/${id}`);
  return {
    id: work.id,
    title: work.title,
    description: meta?.description,
    primaryPillarId: meta?.primaryPillar,
    primaryPillar: meta ? WORK_PILLAR_LABELS[meta.primaryPillar] : undefined,
    secondaryPillars: meta?.secondaryPillars.map((pillar) => WORK_PILLAR_LABELS[pillar]),
    researchQuestions: meta?.researchQuestions,
    publicReferences: meta?.publicReferences,
    cautions: meta?.cautions,
    relatedUrls,
  };
}
