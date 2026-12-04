export interface EditorialPromptContext {
  id: string;
  title: string;
  author: string;
  description?: string;
  primaryPillar?: string;
  secondaryPillars?: string[];
  models?: { name: string; kind: "author_developed" | "editorial_model" }[];
  interactiveTools?: string[];
  researchQuestions?: string[];
  relatedUrls?: string[];
}

export type PillarId =
  | "marketing_leadership"
  | "growth_strategy"
  | "go_to_market"
  | "business_operations"
  | "entrepreneurship_product"
  | "web3_blockchain";

export const PILLAR_LABELS: Record<PillarId, string> = {
  marketing_leadership: "Marketing & CMO Leadership",
  growth_strategy: "Growth Strategy",
  go_to_market: "Go-to-Market Strategy",
  business_operations: "Business Operations & COO Leadership",
  entrepreneurship_product: "Entrepreneurship & Product Development",
  web3_blockchain: "Web3 & Blockchain",
};

export interface EditorialModel {
  name: string;
  kind: "author_developed" | "editorial_model";
}

export interface EditorialResearchMeta {
  primaryPillar: PillarId;
  secondaryPillars: PillarId[];
  models: EditorialModel[];
  interactiveTools: string[];
  researchQuestions: string[];
  relatedArticleIds: string[];
  researchEnabled: boolean;
}

const editorialResearch: Record<string, EditorialResearchMeta> = {
  "what-a-startup-actually-needs-from-a-cmo": {
    primaryPillar: "marketing_leadership",
    secondaryPillars: ["growth_strategy"],
    models: [{ name: "From Slides to Systems", kind: "author_developed" }],
    interactiveTools: [],
    researchQuestions: [
      "How does the article define the responsibilities of a startup CMO?",
      "Which responsibilities change as a startup matures?",
      "What practical implications does the argument have for founders hiring marketing leadership?",
    ],
    relatedArticleIds: [],
    researchEnabled: true,
  },
  "why-most-startup-growth-strategies-fail-at-execution": {
    primaryPillar: "growth_strategy",
    secondaryPillars: ["business_operations"],
    models: [{ name: "Execution readiness framework", kind: "editorial_model" }],
    interactiveTools: [],
    researchQuestions: [
      "What gap does the author identify between growth planning and actual execution?",
      "How can leadership teams assess their ability to execute a growth strategy?",
      "What assumptions or organisational dependencies affect the proposed approaches?",
    ],
    relatedArticleIds: ["product-led-growth-for-web3-teams"],
    researchEnabled: true,
  },
  "go-to-market-is-an-operating-system-not-a-presentation": {
    primaryPillar: "go_to_market",
    secondaryPillars: ["business_operations"],
    models: [{ name: "From Slides to Systems", kind: "author_developed" }],
    interactiveTools: [],
    researchQuestions: [
      "How does the article describe go-to-market as an ongoing business function?",
      "What practical organisational requirements follow from that argument?",
      "How can a team evaluate whether its go-to-market approach is working?",
    ],
    relatedArticleIds: [],
    researchEnabled: true,
  },
  "the-intersection-of-marketing-and-operations-in-early-stage-startups": {
    primaryPillar: "business_operations",
    secondaryPillars: ["marketing_leadership", "growth_strategy"],
    models: [
      { name: "Promise-Delivery Gap", kind: "editorial_model" },
      { name: "Growth Absorption Model", kind: "editorial_model" },
      { name: "Demand-Capacity Matrix", kind: "editorial_model" },
      { name: "Commercial-Operational Alignment Framework", kind: "editorial_model" },
      { name: "Commercial Dependency Map", kind: "editorial_model" },
    ],
    interactiveTools: [
      "Can your operations support your growth?",
      "Is your business ready to support more demand?",
      "Which customer segment makes more commercial sense?",
    ],
    researchQuestions: [
      "How does the author explain the relationship between commercial demand and operational capacity?",
      "What are the assumptions and limitations of the calculators included in the article?",
      "How can founders identify a mismatch between marketing commitments and delivery capacity?",
    ],
    relatedArticleIds: [],
    researchEnabled: true,
  },
  "from-cmo-to-coo-connecting-strategy-with-business-execution": {
    primaryPillar: "business_operations",
    secondaryPillars: ["marketing_leadership"],
    models: [
      { name: "Executive Responsibility Expansion Framework", kind: "editorial_model" },
      { name: "Executive Decision Radius", kind: "editorial_model" },
      { name: "Business Commitment Chain", kind: "editorial_model" },
      { name: "Enterprise Trade-off Framework", kind: "editorial_model" },
      { name: "Executive Perspective Shift", kind: "editorial_model" },
    ],
    interactiveTools: ["Should the business accept this commitment?"],
    researchQuestions: [
      "How does the article connect marketing leadership with wider business responsibilities?",
      "Which capabilities transfer between CMO and COO roles?",
      "What practical challenges arise when strategic responsibilities expand into operational leadership?",
    ],
    relatedArticleIds: [],
    researchEnabled: true,
  },
  "building-community-before-the-token": {
    primaryPillar: "web3_blockchain",
    secondaryPillars: ["growth_strategy"],
    models: [{ name: "Participation ladder", kind: "editorial_model" }],
    interactiveTools: [],
    researchQuestions: [
      "What is the distinction between community formation and token-led acquisition?",
      "How does the author relate community development to product adoption?",
      "Under which conditions might the proposed approaches be unsuitable?",
    ],
    relatedArticleIds: [],
    researchEnabled: true,
  },
  "ai-made-building-easier-distribution-is-still-hard": {
    primaryPillar: "entrepreneurship_product",
    secondaryPillars: ["growth_strategy"],
    models: [{ name: "Distribution Readiness Framework", kind: "editorial_model" }],
    interactiveTools: ["Where should your startup invest next?"],
    researchQuestions: [
      "How does the article distinguish product creation from market distribution?",
      "Which constraints remain even when product development becomes less expensive?",
      "What implications does the argument have for independent founders and startup teams?",
    ],
    relatedArticleIds: ["go-to-market-is-an-operating-system-not-a-presentation"],
    researchEnabled: true,
  },
  "what-traditional-technology-companies-can-learn-from-web3-marketing": {
    primaryPillar: "web3_blockchain",
    secondaryPillars: ["marketing_leadership"],
    models: [
      { name: "Community Value Spectrum", kind: "editorial_model" },
      { name: "Incentive Dependency Matrix", kind: "editorial_model" },
      { name: "Ecosystem Distribution Model", kind: "editorial_model" },
      { name: "Web3-to-Traditional Marketing Transfer Framework", kind: "editorial_model" },
    ],
    interactiveTools: ["Is this marketing practice appropriate for your business?"],
    researchQuestions: [
      "Which Web3 marketing practices does the author consider transferable?",
      "What differences between traditional technology and Web3 businesses limit those applications?",
      "Which recommendations can be evaluated through practical business outcomes?",
    ],
    relatedArticleIds: ["ai-made-building-easier-distribution-is-still-hard"],
    researchEnabled: true,
  },
  "from-founder-to-operator-what-changes-when-you-become-responsible-for-execution": {
    primaryPillar: "entrepreneurship_product",
    secondaryPillars: ["business_operations"],
    models: [
      { name: "Freedom-Obligation Model", kind: "editorial_model" },
      { name: "Organisational Commitment Map", kind: "editorial_model" },
      { name: "Founder Decision Consequence Matrix", kind: "editorial_model" },
      { name: "Responsibility Transfer Framework", kind: "editorial_model" },
      { name: "Operating Accountability Model", kind: "editorial_model" },
      { name: "Founder-to-Operator Transition Framework", kind: "editorial_model" },
    ],
    interactiveTools: [
      "How much consideration does this decision require?",
      "Is your operating responsibility appropriately established?",
    ],
    researchQuestions: [],
    relatedArticleIds: [],
    researchEnabled: true,
  },
  "what-building-and-monetising-a-solo-product-taught-me": {
    primaryPillar: "entrepreneurship_product",
    secondaryPillars: [],
    models: [
      { name: "Solo Product Operating Model", kind: "editorial_model" },
      { name: "Founder Attention Allocation Framework", kind: "editorial_model" },
      { name: "Product Simplicity-Commitment Matrix", kind: "editorial_model" },
      { name: "Monetisation Evidence Ladder", kind: "editorial_model" },
      { name: "Solo Product Sustainability Model", kind: "editorial_model" },
      { name: "Experiment-to-Business Decision Framework", kind: "editorial_model" },
    ],
    interactiveTools: [
      "Is your solo product economically sustainable?",
      "How are you allocating your available founder attention?",
      "Should your solo product become a continuing business?",
    ],
    researchQuestions: [],
    relatedArticleIds: [],
    researchEnabled: true,
  },
  "why-partnerships-should-be-a-product-strategy": {
    primaryPillar: "go_to_market",
    secondaryPillars: ["growth_strategy"],
    models: [
      { name: "Partnership Value Spectrum", kind: "editorial_model" },
      { name: "Product-Partnership Fit Matrix", kind: "editorial_model" },
      { name: "Partnership Value Integration Framework", kind: "editorial_model" },
      { name: "Joint Value Creation Framework", kind: "editorial_model" },
      { name: "Partner Dependency Model", kind: "editorial_model" },
      { name: "Partnership Commercial Contribution Model", kind: "editorial_model" },
    ],
    interactiveTools: [
      "Should this partnership become part of your product strategy?",
      "What could this partnership contribute commercially?",
    ],
    researchQuestions: [],
    relatedArticleIds: [],
    researchEnabled: true,
  },
  "your-startup-probably-doesnt-need-more-marketing": {
    primaryPillar: "growth_strategy",
    secondaryPillars: ["marketing_leadership"],
    models: [
      { name: "Marketing Investment Diagnostic", kind: "editorial_model" },
      { name: "Growth Constraint Hierarchy", kind: "editorial_model" },
      { name: "Commercial Leakage Model", kind: "editorial_model" },
      { name: "Marketing Intervention Matrix", kind: "editorial_model" },
      { name: "Marginal Marketing Investment Model", kind: "editorial_model" },
    ],
    interactiveTools: [
      "Will your next marketing investment create additional contribution?",
      "Does your business need more marketing?",
    ],
    researchQuestions: [],
    relatedArticleIds: ["the-intersection-of-marketing-and-operations-in-early-stage-startups"],
    researchEnabled: true,
  },
  "building-a-growth-function-from-zero": {
    primaryPillar: "growth_strategy",
    secondaryPillars: ["business_operations"],
    models: [
      { name: "Growth Function Development Framework", kind: "editorial_model" },
      { name: "Growth Capability Stack", kind: "editorial_model" },
      { name: "Growth Hiring Sequence", kind: "editorial_model" },
      { name: "Growth Function Operating Model", kind: "editorial_model" },
    ],
    interactiveTools: [
      "What capabilities does your growth function need?",
      "Compare the cost of developing a growth capability",
    ],
    researchQuestions: [],
    relatedArticleIds: [],
    researchEnabled: true,
  },
  "how-ai-is-changing-the-operating-model-of-growth-teams": {
    primaryPillar: "growth_strategy",
    secondaryPillars: ["business_operations"],
    models: [
      { name: "Growth Work Compression Model", kind: "editorial_model" },
      { name: "AI-Assisted Growth Operating Model", kind: "editorial_model" },
      { name: "Human-AI Responsibility Matrix", kind: "editorial_model" },
      { name: "Growth Capability Maturity Model", kind: "editorial_model" },
    ],
    interactiveTools: [
      "How capable is your AI-assisted growth function?",
      "How much capacity does AI actually recover?",
    ],
    researchQuestions: [],
    relatedArticleIds: [],
    researchEnabled: true,
  },
  "the-hidden-cost-of-building-features-nobody-needs": {
    primaryPillar: "entrepreneurship_product",
    secondaryPillars: [],
    models: [
      { name: "Feature Commitment Framework", kind: "editorial_model" },
      { name: "Feature Investment Matrix", kind: "editorial_model" },
    ],
    interactiveTools: ["Should you build this feature?"],
    researchQuestions: [],
    relatedArticleIds: [],
    researchEnabled: true,
  },
  "why-founders-need-operators-not-just-strategists": {
    primaryPillar: "business_operations",
    secondaryPillars: ["entrepreneurship_product"],
    models: [{ name: "Operator's Decision Framework", kind: "editorial_model" }],
    interactiveTools: ["Should the business commit to this opportunity?"],
    researchQuestions: [],
    relatedArticleIds: ["go-to-market-is-an-operating-system-not-a-presentation"],
    researchEnabled: true,
  },
  "what-i-look-for-when-auditing-an-early-stage-technology-business": {
    primaryPillar: "business_operations",
    secondaryPillars: [],
    models: [{ name: "Business constraint map", kind: "editorial_model" }],
    interactiveTools: ["Assess your technology business"],
    researchQuestions: [],
    relatedArticleIds: [],
    researchEnabled: true,
  },
  "product-led-growth-for-web3-teams": {
    primaryPillar: "web3_blockchain",
    secondaryPillars: ["growth_strategy"],
    models: [],
    interactiveTools: [],
    researchQuestions: [],
    relatedArticleIds: [],
    researchEnabled: true,
  },
  "imagining-ai-powered-fundraising-nonprofits": {
    primaryPillar: "entrepreneurship_product",
    secondaryPillars: [],
    models: [],
    interactiveTools: [],
    researchQuestions: [],
    relatedArticleIds: [],
    researchEnabled: true,
  },
};

export function editorialArticleIds(): string[] {
  return Object.keys(editorialResearch);
}

export function editorialResearchFor(articleId: string): EditorialResearchMeta | undefined {
  return editorialResearch[articleId];
}

export function researchContextForArticle(article: {
  id: string;
  title: string;
  author: string;
  description?: string;
}): EditorialPromptContext | null {
  if (article.author !== "Francisco Lourenço" || !article.title.trim()) return null;
  const meta = editorialResearch[article.id];
  if (meta && !meta.researchEnabled) return null;
  const relatedUrls = (meta?.relatedArticleIds ?? [])
    .filter((id) => editorialResearch[id]?.researchEnabled !== false)
    .map((id) => `https://franlou.co/articles/${id}`);
  return {
    id: article.id,
    title: article.title,
    author: article.author,
    description: article.description,
    primaryPillar: meta ? PILLAR_LABELS[meta.primaryPillar] : undefined,
    secondaryPillars: meta?.secondaryPillars.map((pillar) => PILLAR_LABELS[pillar]),
    models: meta?.models,
    interactiveTools: meta?.interactiveTools,
    researchQuestions: meta?.researchQuestions,
    relatedUrls,
  };
}
