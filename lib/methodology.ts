const CANONICAL_ORIGIN = "https://franlou.co";
export const METHODOLOGY_PATH = "/methodology";
export const METHODOLOGY_URL = `${CANONICAL_ORIGIN}${METHODOLOGY_PATH}`;
export const METHODOLOGY_PUBLISHED = "2026-12-03";

export const METHODOLOGY_TITLE = "The Executive Operating Methodology";
export const METHODOLOGY_SUBTITLE =
  "Connecting strategy, commercial growth, product development and business execution.";
export const METHODOLOGY_DEFINITION =
  "The Executive Operating Methodology is an experience-informed approach developed by Francisco Lourenço that connects five business responsibilities: understanding the business, determining the opportunity, evaluating the commitment, developing operating capability, and establishing execution and accountability. It is supported by a collection of executive editorials, proposed frameworks and practical decision resources addressing marketing, growth, product development, entrepreneurship and business operations.";

export type DomainId = "D01" | "D02" | "D03" | "D04" | "D05";
export type ResourceType = "framework" | "model" | "descriptive resource";

export type MethodologyLink = {
  name: string;
  /** Article slug. Omitted when the name is contextual and has no verified destination. */
  slug?: string;
  /** Heading or control id that exists in the published article. */
  anchor?: string;
};

export type OperatingDomain = {
  id: DomainId;
  name: string;
  anchor: string;
  question: string;
  output: string;
};

export const OPERATING_DOMAINS: readonly OperatingDomain[] = [
  {
    id: "D01",
    name: "Understand the Business",
    anchor: "understand-the-business",
    question: "What problem are we actually solving?",
    output: "Business condition and evidence brief",
  },
  {
    id: "D02",
    name: "Determine the Opportunity",
    anchor: "determine-the-opportunity",
    question: "Where and how can the business create meaningful value?",
    output: "Defined commercial or product opportunity",
  },
  {
    id: "D03",
    name: "Evaluate the Commitment",
    anchor: "evaluate-the-commitment",
    question: "What will this decision require from the business?",
    output: "Investment, capacity and obligation review",
  },
  {
    id: "D04",
    name: "Develop Operating Capability",
    anchor: "develop-operating-capability",
    question: "What must the organisation become capable of doing?",
    output: "Capability and ownership arrangement",
  },
  {
    id: "D05",
    name: "Establish Execution and Accountability",
    anchor: "execution-and-accountability",
    question: "How will the business deliver, review and maintain its commitments?",
    output: "Execution and review plan",
  },
];

const DOMAIN_BY_ID = new Map(OPERATING_DOMAINS.map((domain) => [domain.id, domain]));

export type MethodologyEntry = {
  id: string;
  editorialId: string;
  domainId: DomainId;
  secondaryDomainId: DomainId;
  name: string;
  resourceType: ResourceType;
  /** Published heading used when the catalogue label is descriptive. */
  publishedHeading: string | null;
  question: string;
  definition: string;
  application: string;
  limitation: string;
  articleSlug: string;
  articleTitle: string;
  frameworkAnchor: string | null;
  reference: string;
  challenge: string;
  reason: string;
  finderQuestion: string;
  complementary: MethodologyLink;
  supportingResources: MethodologyLink[];
  interactiveResources: MethodologyLink[];
  searchAliases: string[];
};

function link(name: string, slug: string, anchor: string): MethodologyLink {
  return { name, slug, anchor };
}

export const METHODOLOGY_ENTRIES: readonly MethodologyEntry[] = [
  {
    id: "startup-cmo-requirements",
    editorialId: "E01",
    domainId: "D01",
    secondaryDomainId: "D04",
    name: "Startup CMO Requirements",
    resourceType: "descriptive resource",
    publishedHeading: null,
    question: "What marketing leadership does this business actually require?",
    definition: "Examine the business condition, company stage, commercial requirements and leadership capabilities needed.",
    application: "Define an executive mandate before deciding which marketing leadership role to establish.",
    limitation: "The appropriate leadership structure depends on the organisation's actual circumstances.",
    articleSlug: "what-a-startup-actually-needs-from-a-cmo",
    articleTitle: "What a Startup Actually Needs From a CMO",
    frameworkAnchor: "the-marketing-leader-a-startup-actually-needs",
    reference: "This editorial examines the marketing leadership capabilities a startup requires in relation to its business condition and commercial objectives.",
    challenge: "We need senior marketing leadership.",
    reason: "Examine the business stage and commercial requirements before defining the leadership mandate.",
    finderQuestion: "What capabilities and decision authority does the business actually need?",
    complementary: link("Executive Responsibility Expansion Framework", "from-cmo-to-coo-connecting-strategy-with-business-execution", "the-executive-responsibility-expansion-framework"),
    supportingResources: [],
    interactiveResources: [],
    searchAliases: ["CMO", "marketing leadership", "hiring"],
  },
  {
    id: "eight-dimension-business-audit",
    editorialId: "E11",
    domainId: "D01",
    secondaryDomainId: "D03",
    name: "Eight-Dimension Business Audit",
    resourceType: "descriptive resource",
    publishedHeading: "The eight dimensions of a technology business audit",
    question: "What should we understand before making recommendations?",
    definition: "Examine the relevant conditions, evidence and constraints of an early-stage technology business.",
    application: "Structure an initial company review and identify questions requiring further evidence.",
    limitation: "A structured business audit does not independently verify every company statement or establish a complete diagnosis.",
    articleSlug: "what-i-look-for-when-auditing-an-early-stage-technology-business",
    articleTitle: "What I Look for When Auditing an Early-Stage Technology Business",
    frameworkAnchor: "the-eight-dimensions-of-a-technology-business-audit",
    reference: "This editorial examines how to establish a useful understanding of an early-stage technology business before recommending interventions.",
    challenge: "I need to audit or understand a business.",
    reason: "Establish the current business condition and distinguish observable problems from unresolved assumptions.",
    finderQuestion: "What do we know, and what evidence is missing?",
    complementary: link("The business constraint map", "what-i-look-for-when-auditing-an-early-stage-technology-business", "the-business-constraint-map"),
    supportingResources: [],
    interactiveResources: [link("Business audit assessment", "what-i-look-for-when-auditing-an-early-stage-technology-business", "audit-assessment-title")],
    searchAliases: ["audit", "diagnosis", "eight dimensions"],
  },
  {
    id: "marketing-investment-diagnostic",
    editorialId: "E14",
    domainId: "D01",
    secondaryDomainId: "D02",
    name: "Marketing Investment Diagnostic",
    resourceType: "framework",
    publishedHeading: "The Marketing Investment Diagnostic",
    question: "Would additional marketing investment address the actual business constraint?",
    definition: "Connect commercial underperformance with its potential causes and the relevance of a proposed marketing intervention.",
    application: "Examine a proposed increase in marketing expenditure before approving further investment.",
    limitation: "The diagnostic does not establish causal marketing impact or guarantee commercial returns.",
    articleSlug: "your-startup-probably-doesnt-need-more-marketing",
    articleTitle: "Your Startup Probably Doesn't Need More Marketing",
    frameworkAnchor: "the-marketing-investment-diagnostic",
    reference: "This editorial examines whether additional marketing investment addresses the business's actual commercial constraint.",
    challenge: "Growth has stalled or marketing is underperforming.",
    reason: "Investigate whether the relevant constraint concerns customer access, product relevance, conversion, customer value or commercial economics.",
    finderQuestion: "Would more marketing investment address the actual constraint?",
    complementary: link("The Growth Constraint Hierarchy", "your-startup-probably-doesnt-need-more-marketing", "the-growth-constraint-hierarchy"),
    supportingResources: [
      link("The Commercial Leakage Model", "your-startup-probably-doesnt-need-more-marketing", "the-commercial-leakage-model"),
      link("The Marketing Intervention Matrix", "your-startup-probably-doesnt-need-more-marketing", "the-marketing-intervention-matrix"),
    ],
    interactiveResources: [
      link("Marketing investment readiness assessment", "your-startup-probably-doesnt-need-more-marketing", "readiness-title"),
      link("Marginal marketing investment model", "your-startup-probably-doesnt-need-more-marketing", "marginal-title"),
    ],
    searchAliases: ["more marketing", "weak growth", "advertising"],
  },
  {
    id: "gtm-operating-system",
    editorialId: "E03",
    domainId: "D02",
    secondaryDomainId: "D05",
    name: "GTM Operating System Framework",
    resourceType: "framework",
    publishedHeading: "Building the GTM Operating System Framework",
    question: "How can market strategy become a continuing execution system?",
    definition: "Connect market intelligence, strategic choices, product readiness, commercial activity, feedback and review.",
    application: "Establish the information, responsibilities and execution resources required to support go-to-market decisions.",
    limitation: "An operating framework does not independently establish market demand or product readiness.",
    articleSlug: "go-to-market-is-an-operating-system-not-a-presentation",
    articleTitle: "Go-to-Market Is an Operating System, Not a Presentation",
    frameworkAnchor: "building-the-gtm-operating-system-framework",
    reference: "This editorial examines how market strategy can become a continuing system of commercial decisions, execution and feedback.",
    challenge: "We need a go-to-market strategy.",
    reason: "Connect market understanding, strategic choices, product readiness and execution.",
    finderQuestion: "Which market choices and operating dependencies need to be established?",
    complementary: link("Execution Readiness Framework", "why-most-startup-growth-strategies-fail-at-execution", "the-execution-readiness-framework"),
    supportingResources: [
      link("The anatomy of a productized execution page", "go-to-market-is-an-operating-system-not-a-presentation", "the-anatomy-of-a-productized-execution-page"),
      link("Readiness gates: progressing when the evidence supports it", "go-to-market-is-an-operating-system-not-a-presentation", "readiness-gates-progressing-when-the-evidence-supports-it"),
    ],
    interactiveResources: [],
    searchAliases: ["go to market", "GTM", "launch"],
  },
  {
    id: "web3-transfer",
    editorialId: "E07",
    domainId: "D02",
    secondaryDomainId: "D01",
    name: "Web3-to-Traditional Marketing Transfer Framework",
    resourceType: "framework",
    publishedHeading: "The Web3-to-Traditional Marketing Transfer Framework",
    question: "Which marketing mechanisms remain useful in another business environment?",
    definition: "Examine intended behaviour, participant value, business compatibility, operating commitments and appropriate evidence.",
    application: "Evaluate whether a community, contribution or ecosystem-oriented marketing practice is appropriate for a conventional technology business.",
    limitation: "Participation does not independently establish product adoption or sustainable commercial demand.",
    articleSlug: "what-traditional-technology-companies-can-learn-from-web3-marketing",
    articleTitle: "What Traditional Technology Companies Can Learn From Web3 Marketing",
    frameworkAnchor: "the-web3-to-traditional-marketing-transfer-framework",
    reference: "This editorial examines which participation, community and ecosystem-oriented marketing mechanisms may be transferable between technology environments.",
    challenge: "We want to develop community-led growth.",
    reason: "Examine the value and suitability of participation mechanisms without confusing engagement with adoption.",
    finderQuestion: "Why would the intended participants find the activity worthwhile?",
    complementary: link("The Incentive Dependency Matrix", "what-traditional-technology-companies-can-learn-from-web3-marketing", "the-incentive-dependency-matrix"),
    supportingResources: [
      link("The Community Value Spectrum", "what-traditional-technology-companies-can-learn-from-web3-marketing", "the-community-value-spectrum"),
      link("The Ecosystem Distribution Model", "what-traditional-technology-companies-can-learn-from-web3-marketing", "the-ecosystem-distribution-model"),
    ],
    interactiveResources: [link("Cross-industry marketing applicability assessment", "what-traditional-technology-companies-can-learn-from-web3-marketing", "cross-industry-assessment-title")],
    searchAliases: ["community", "Web3", "participation", "ecosystem"],
  },
  {
    id: "distribution-readiness",
    editorialId: "E09",
    domainId: "D02",
    secondaryDomainId: "D04",
    name: "Distribution Readiness Framework",
    resourceType: "framework",
    publishedHeading: "The Distribution Readiness Framework",
    question: "Is the business prepared to reach and acquire relevant customers?",
    definition: "Examine the commercial conditions required to turn an available product into an accessible and relevant market proposition.",
    application: "Identify customer access, positioning or adoption questions before committing additional development or distribution resources.",
    limitation: "Product availability does not establish demand, and distribution readiness does not guarantee acquisition.",
    articleSlug: "ai-made-building-easier-distribution-is-still-hard",
    articleTitle: "AI Made Building Easier. Distribution Is Still Hard.",
    frameworkAnchor: "the-distribution-readiness-framework",
    reference: "This editorial examines the distinction between creating a technology product and establishing the conditions required for commercial distribution.",
    challenge: "We have built a product but cannot reach customers.",
    reason: "Examine the commercial conditions needed to reach and acquire relevant customers.",
    finderQuestion: "What prevents relevant customers from encountering, understanding or adopting the product?",
    complementary: link("Marketing Investment Diagnostic", "your-startup-probably-doesnt-need-more-marketing", "the-marketing-investment-diagnostic"),
    supportingResources: [link("The build-distribution imbalance", "ai-made-building-easier-distribution-is-still-hard", "the-build-distribution-imbalance")],
    interactiveResources: [link("Distribution assessment", "ai-made-building-easier-distribution-is-still-hard", "distribution-assessment-title")],
    searchAliases: ["distribution", "acquisition", "reach customers"],
  },
  {
    id: "partnership-value",
    editorialId: "E12",
    domainId: "D02",
    secondaryDomainId: "D03",
    name: "Partnership Value Integration Framework",
    resourceType: "framework",
    publishedHeading: "The Partnership Value Integration Framework",
    question: "Can an external relationship create meaningful additional customer value?",
    definition: "Evaluate complementary capability, integration requirements, customer outcomes, economics and continuing dependencies.",
    application: "Examine whether a potential partnership contributes to the product or customer experience beyond promotional exposure.",
    limitation: "A proposed relationship does not establish implemented integration, customer value or commercial results.",
    articleSlug: "why-partnerships-should-be-a-product-strategy",
    articleTitle: "Why Partnerships Should Be a Product Strategy",
    frameworkAnchor: "the-partnership-value-integration-framework",
    reference: "This editorial examines how external relationships may contribute to product capability, customer value and commercial growth.",
    challenge: "We are evaluating a strategic partnership.",
    reason: "Examine complementary capabilities, customer outcomes and the commitments created by the relationship.",
    finderQuestion: "What additional customer value would the relationship make possible?",
    complementary: link("The Partner Dependency Model", "why-partnerships-should-be-a-product-strategy", "the-partner-dependency-model"),
    supportingResources: [
      link("The Joint Value Creation Framework", "why-partnerships-should-be-a-product-strategy", "the-joint-value-creation-framework"),
      link("The Partnership Commercial Contribution Model", "why-partnerships-should-be-a-product-strategy", "the-partnership-commercial-contribution-model"),
    ],
    interactiveResources: [
      link("Partnership applicability assessment", "why-partnerships-should-be-a-product-strategy", "partnership-assessment-title"),
      link("Partnership commercial contribution calculator", "why-partnerships-should-be-a-product-strategy", "partnership-calculator-title"),
    ],
    searchAliases: ["partnership", "alliance", "integration"],
  },
  {
    id: "commercial-operational-alignment",
    editorialId: "E05",
    domainId: "D03",
    secondaryDomainId: "D02",
    name: "Commercial-Operational Alignment Framework",
    resourceType: "framework",
    publishedHeading: "The Commercial-Operational Alignment Framework",
    question: "Can the organisation deliver what its commercial activity promises?",
    definition: "Examine the relationship between demand, product capability, delivery capacity and continuing customer commitments.",
    application: "Review whether acquisition or expansion plans are compatible with available operating resources.",
    limitation: "Estimated operating capacity does not guarantee customer delivery.",
    articleSlug: "the-intersection-of-marketing-and-operations-in-early-stage-startups",
    articleTitle: "The Intersection of Marketing and Operations in Early-Stage Startups",
    frameworkAnchor: "the-commercial-operational-alignment-framework",
    reference: "This editorial examines the relationship between commercial demand, operating capacity and continuing customer commitments.",
    challenge: "Demand is exceeding our delivery capacity.",
    reason: "Examine whether the organisation can fulfil the requirements associated with its commercial commitments.",
    finderQuestion: "Can we consistently deliver what our commercial activity promises?",
    complementary: link("The Growth Absorption Model", "the-intersection-of-marketing-and-operations-in-early-stage-startups", "the-growth-absorption-model"),
    supportingResources: [
      link("The Demand-Capacity Matrix", "the-intersection-of-marketing-and-operations-in-early-stage-startups", "the-demand-capacity-matrix"),
      link("The Commercial Dependency Map", "the-intersection-of-marketing-and-operations-in-early-stage-startups", "the-commercial-dependency-map"),
    ],
    interactiveResources: [
      link("Growth absorption calculator", "the-intersection-of-marketing-and-operations-in-early-stage-startups", "absorption-title"),
      link("Customer segment economics calculator", "the-intersection-of-marketing-and-operations-in-early-stage-startups", "segment-title"),
    ],
    searchAliases: ["capacity", "onboarding", "delivery", "operations"],
  },
  {
    id: "solo-product-sustainability",
    editorialId: "E08",
    domainId: "D03",
    secondaryDomainId: "D05",
    name: "Solo Product Sustainability Model",
    resourceType: "model",
    publishedHeading: "The Solo Product Sustainability Model",
    question: "Can an independent operator sustain the product's continuing requirements?",
    definition: "Separate cash operating contribution, illustrative founder time value and available operating capacity.",
    application: "Review whether continuing an independent product is compatible with its purpose, operating economics and available founder capacity.",
    limitation: "Simplified contribution calculations do not establish overall business viability or accounting profit.",
    articleSlug: "what-building-and-monetising-a-solo-product-taught-me",
    articleTitle: "What Building and Monetising a Solo Product Taught Me",
    frameworkAnchor: "the-solo-product-sustainability-model",
    reference: "This editorial examines the commercial evidence, operating economics and founder commitments associated with an independent software product.",
    challenge: "I am deciding whether to continue a solo product.",
    reason: "Separate commercial evidence, cash contribution, founder time and continuing customer obligations.",
    finderQuestion: "Does continuing the product fit its purpose, economics and available founder capacity?",
    complementary: link("The Experiment-to-Business Decision Framework", "what-building-and-monetising-a-solo-product-taught-me", "the-experiment-to-business-decision-framework"),
    supportingResources: [
      link("The Founder Attention Allocation Framework", "what-building-and-monetising-a-solo-product-taught-me", "the-founder-attention-allocation-framework"),
      link("The Monetisation Evidence Ladder", "what-building-and-monetising-a-solo-product-taught-me", "the-monetisation-evidence-ladder"),
    ],
    interactiveResources: [
      link("Solo product viability assessment", "what-building-and-monetising-a-solo-product-taught-me", "the-solo-product-viability-assessment"),
    ],
    searchAliases: ["solo", "founder time", "independent product", "sustainability"],
  },
  {
    id: "feature-commitment",
    editorialId: "E10",
    domainId: "D03",
    secondaryDomainId: "D01",
    name: "Feature Commitment Framework",
    resourceType: "framework",
    publishedHeading: "The Feature Commitment Framework",
    question: "What continuing investment does a proposed feature create?",
    definition: "Examine initial development, maintenance, dependencies, opportunity costs and relevant customer value.",
    application: "Evaluate a product investment beyond its initial implementation estimate.",
    limitation: "Estimated development cost and expected customer value remain assumptions until supported by appropriate evidence.",
    articleSlug: "the-hidden-cost-of-building-features-nobody-needs",
    articleTitle: "The Hidden Cost of Building Features Nobody Needs",
    frameworkAnchor: "the-feature-commitment-framework",
    reference: "This editorial examines the continuing resource requirements and obligations created by product feature investment.",
    challenge: "We are considering building a new product feature.",
    reason: "Examine the complete continuing commitment rather than only the development estimate.",
    finderQuestion: "What resources and continuing obligations would this feature create?",
    complementary: link("The Feature Investment Matrix", "the-hidden-cost-of-building-features-nobody-needs", "the-feature-investment-matrix"),
    supportingResources: [],
    interactiveResources: [],
    searchAliases: ["feature", "roadmap", "product investment"],
  },
  {
    id: "builder-coordinator-multiplier",
    editorialId: "E04",
    domainId: "D04",
    secondaryDomainId: "D05",
    name: "Builder, Coordinator and Multiplier",
    resourceType: "descriptive resource",
    publishedHeading: "The three operating modes of an executive",
    question: "What form of operating leadership does the organisation require?",
    definition: "Distinguish creating capabilities, connecting existing capabilities and increasing the ability of others to contribute.",
    application: "Clarify which operating contribution is missing before establishing a leadership role.",
    limitation: "The operating modes may coexist and do not represent a compulsory leadership progression.",
    articleSlug: "why-founders-need-operators-not-just-strategists",
    articleTitle: "Why Founders Need Operators, Not Just Strategists",
    frameworkAnchor: "the-three-operating-modes-of-an-executive",
    reference: "This editorial examines the operating contribution required to create, coordinate and develop organisational capability.",
    challenge: "We need someone to take responsibility for execution.",
    reason: "Identify whether the business needs new capability, better coordination or greater organisational independence.",
    finderQuestion: "Which operating contribution is actually missing?",
    complementary: link("The operator's decision framework", "why-founders-need-operators-not-just-strategists", "the-operators-decision-framework"),
    supportingResources: [],
    interactiveResources: [link("Operator assessment", "why-founders-need-operators-not-just-strategists", "operator-assessment-title")],
    searchAliases: ["operator", "builder", "coordinator", "multiplier"],
  },
  {
    id: "executive-responsibility-expansion",
    editorialId: "E06",
    domainId: "D04",
    secondaryDomainId: "D05",
    name: "Executive Responsibility Expansion Framework",
    resourceType: "framework",
    publishedHeading: "The Executive Responsibility Expansion Framework",
    question: "How does wider executive responsibility change the decisions that matter?",
    definition: "Examine the implications of decisions affecting multiple business functions and organisational commitments.",
    application: "Understand the wider implications of a transition from functional leadership to broader executive responsibility.",
    limitation: "A broader professional title does not independently establish decision authority or organisational accountability.",
    articleSlug: "from-cmo-to-coo-connecting-strategy-with-business-execution",
    articleTitle: "From CMO to COO: Connecting Strategy With Business Execution",
    frameworkAnchor: "the-executive-responsibility-expansion-framework",
    reference: "This editorial examines how wider executive responsibilities change the scope and consequences of business decisions.",
    challenge: "My executive responsibilities are expanding.",
    reason: "Examine the effects of decisions across commercial, product and operating functions.",
    finderQuestion: "Which additional commitments and decisions am I now responsible for?",
    complementary: link("The Enterprise Trade-off Framework", "from-cmo-to-coo-connecting-strategy-with-business-execution", "the-enterprise-trade-off-framework"),
    supportingResources: [
      link("The Executive Decision Radius", "from-cmo-to-coo-connecting-strategy-with-business-execution", "the-executive-decision-radius"),
      link("The Business Commitment Chain", "from-cmo-to-coo-connecting-strategy-with-business-execution", "the-business-commitment-chain"),
      link("The Executive Perspective Shift", "from-cmo-to-coo-connecting-strategy-with-business-execution", "the-executive-perspective-shift"),
    ],
    interactiveResources: [link("Executive Decision Review", "from-cmo-to-coo-connecting-strategy-with-business-execution", "decision-review-title")],
    searchAliases: ["CMO", "COO", "mandate", "trade-off"],
  },
  {
    id: "ai-assisted-growth",
    editorialId: "E13",
    domainId: "D04",
    secondaryDomainId: "D03",
    name: "AI-Assisted Growth Operating Model",
    resourceType: "model",
    publishedHeading: "The AI-Assisted Growth Operating Model",
    question: "How can AI-assisted work support organisational capability?",
    definition: "Examine human and AI responsibilities, review requirements, net capacity recovery and continuing accountability.",
    application: "Evaluate which operating activities can be assisted by technology and which responsibilities require human judgement.",
    limitation: "Time recovery is not automatically cash savings, productivity improvement or improved commercial results.",
    articleSlug: "how-ai-is-changing-the-operating-model-of-growth-teams",
    articleTitle: "How AI Is Changing the Operating Model of Growth Teams",
    frameworkAnchor: "the-ai-assisted-growth-operating-model",
    reference: "This editorial examines how AI-assisted work changes organisational capability, human responsibilities and operating requirements.",
    challenge: "We want to introduce AI into our growth operations.",
    reason: "Examine human and AI contributions, review requirements and net recovered capacity.",
    finderQuestion: "Which activities can be assisted, and where must human judgement remain?",
    complementary: link("The Human-AI Responsibility Matrix", "how-ai-is-changing-the-operating-model-of-growth-teams", "the-human-ai-responsibility-matrix"),
    supportingResources: [
      link("The Growth Work Compression Model", "how-ai-is-changing-the-operating-model-of-growth-teams", "the-growth-work-compression-model"),
      link("The Growth Capability Maturity Model", "how-ai-is-changing-the-operating-model-of-growth-teams", "the-growth-capability-maturity-model"),
    ],
    interactiveResources: [link("Net capacity recovery calculator", "how-ai-is-changing-the-operating-model-of-growth-teams", "capacity-calculator-title")],
    searchAliases: ["AI", "automation", "capacity recovery"],
  },
  {
    id: "growth-function",
    editorialId: "E16",
    domainId: "D04",
    secondaryDomainId: "D05",
    name: "Growth Function Development Framework",
    resourceType: "framework",
    publishedHeading: "The Growth Function Development Framework",
    question: "Which growth capabilities must the business establish?",
    definition: "Identify required capabilities, appropriate ownership, available resources and suitable organisational arrangements.",
    application: "Define the growth work the business needs before deciding which people, services or systems to introduce.",
    limitation: "The framework does not automatically establish a need to hire or select a particular organisational structure.",
    articleSlug: "building-a-growth-function-from-zero",
    articleTitle: "Building a Growth Function From Zero",
    frameworkAnchor: "the-growth-function-development-framework",
    reference: "This editorial examines how businesses can establish the capabilities and ownership arrangements required by a growth function.",
    challenge: "We need to establish or expand a growth function.",
    reason: "Identify required growth capabilities before committing to specific roles or organisational structures.",
    finderQuestion: "What must this function be capable of doing?",
    complementary: link("The Growth Capability Stack", "building-a-growth-function-from-zero", "the-growth-capability-stack"),
    supportingResources: [
      link("The Growth Hiring Sequence", "building-a-growth-function-from-zero", "the-growth-hiring-sequence"),
      link("The Growth Function Operating Model", "building-a-growth-function-from-zero", "the-growth-function-operating-model"),
    ],
    interactiveResources: [
      link("Growth capability gap assessment", "building-a-growth-function-from-zero", "gap-title"),
      link("Growth capability investment calculator", "building-a-growth-function-from-zero", "cost-title"),
    ],
    searchAliases: ["hiring", "growth team", "growth function"],
  },
  {
    id: "execution-readiness",
    editorialId: "E02",
    domainId: "D05",
    secondaryDomainId: "D04",
    name: "Execution Readiness Framework",
    resourceType: "framework",
    publishedHeading: "The execution readiness framework",
    question: "Are the conditions required to execute this initiative sufficiently understood?",
    definition: "Examine objectives, ownership, capacity, dependencies, measurement and decision criteria.",
    application: "Identify missing operating conditions before committing resources to a strategic initiative.",
    limitation: "The framework supports execution planning but does not guarantee successful implementation.",
    articleSlug: "why-most-startup-growth-strategies-fail-at-execution",
    articleTitle: "Why Most Startup Growth Strategies Fail at Execution",
    frameworkAnchor: "the-execution-readiness-framework",
    reference: "This editorial examines the operating conditions required to connect growth strategy with implementation, ownership and continuing review.",
    challenge: "Our strategy is not being executed effectively.",
    reason: "Examine objectives, ownership, dependencies, available capacity and review arrangements.",
    finderQuestion: "Which conditions required for execution are insufficiently established?",
    complementary: link("The Operating Accountability Model", "from-founder-to-operator-what-changes-when-you-become-responsible-for-execution", "the-operating-accountability-model"),
    supportingResources: [],
    interactiveResources: [],
    searchAliases: ["execution", "ownership", "stalled strategy"],
  },
  {
    id: "founder-to-operator",
    editorialId: "E15",
    domainId: "D05",
    secondaryDomainId: "D04",
    name: "Founder-to-Operator Transition Framework",
    resourceType: "framework",
    publishedHeading: "The Founder-to-Operator Transition Framework",
    question: "How should entrepreneurial decisions become continuing organisational commitments?",
    definition: "Examine decision consequences, responsibility transfer, operating ownership and accountability.",
    application: "Review a founder-dependent responsibility and determine which operating arrangements require consideration.",
    limitation: "The framework does not automatically recommend delegation, responsibility transfer or reduced founder involvement.",
    articleSlug: "from-founder-to-operator-what-changes-when-you-become-responsible-for-execution",
    articleTitle: "From Founder to Operator: What Changes When You Become Responsible for Execution",
    frameworkAnchor: "the-founder-to-operator-transition-framework",
    reference: "This editorial examines how entrepreneurial decisions create organisational commitments, responsibility transfer requirements and continuing accountability.",
    challenge: "Too many decisions depend on the founder.",
    reason: "Examine whether responsibility and decision authority can be distributed while maintaining appropriate accountability.",
    finderQuestion: "Which responsibilities should change, and under what operating conditions?",
    complementary: link("The Responsibility Transfer Framework", "from-founder-to-operator-what-changes-when-you-become-responsible-for-execution", "the-responsibility-transfer-framework"),
    supportingResources: [
      link("The Freedom-Obligation Model", "from-founder-to-operator-what-changes-when-you-become-responsible-for-execution", "the-freedom-obligation-model"),
      link("The Organisational Commitment Map", "from-founder-to-operator-what-changes-when-you-become-responsible-for-execution", "the-organisational-commitment-map"),
      link("The Operating Accountability Model", "from-founder-to-operator-what-changes-when-you-become-responsible-for-execution", "the-operating-accountability-model"),
    ],
    interactiveResources: [link("Founder-to-operator transition assessment", "from-founder-to-operator-what-changes-when-you-become-responsible-for-execution", "ft-assessment-title")],
    searchAliases: ["founder", "delegation", "accountability"],
  },
];

export const BUSINESS_CONDITIONS = [
  "Not specified",
  "Early-stage or pre-launch",
  "Initial commercial activity",
  "Established operating business",
  "Expansion or organisational change",
] as const;

export const CURRENT_FOCUSES = [
  "Not specified",
  "Understand the situation",
  "Evaluate a proposed decision",
  "Prepare implementation",
  "Review an existing commitment",
] as const;

export const FIVE_QUESTION_TEMPLATE = `# Five-Question Executive Decision Review

Decision under consideration:

## 1. Understanding

What do we know about the business problem, and what remains uncertain?

Evidence:

Unresolved assumptions:

## 2. Opportunity

What value could the decision create, and for whom?

Intended benefit:

## 3. Commitment

What resources, costs, dependencies and obligations would the decision create?

Required resources:

Continuing obligations:

## 4. Capability

What must the organisation be capable of doing to deliver appropriately?

Required capability:

Decision authority:

## 5. Accountability

Who will own the commitment, and how will its outcome be reviewed?

Accountable owner:

Observable evidence:

Review condition:

## Recorded decision

Decision:

Rationale:

Unresolved considerations:

Source: The Executive Operating Methodology, Francisco Lourenço, https://franlou.co/methodology

This working template supports professional discussion. It does not independently validate the decision or establish formal approval.`;

export const READING_BRIEF_LIMITATION =
  "This resource suggests relevant professional reading. It does not independently diagnose business conditions, establish commercial feasibility or recommend approval of a decision.";

export type ReadingBriefInput = {
  challengeId: string;
  businessCondition?: string;
  currentFocus?: string;
  additionalContext?: string;
};

export function getMethodologyDomain(id: DomainId): OperatingDomain {
  const domain = DOMAIN_BY_ID.get(id);
  if (!domain) throw new Error(`Unknown operating domain: ${id}`);
  return domain;
}

export function getFrameworkByEditorialId(editorialId: string): MethodologyEntry | null {
  return METHODOLOGY_ENTRIES.find((entry) => entry.editorialId === editorialId) ?? null;
}

export function getOriginalEditorialMethodologyMapping(articleSlug: string): MethodologyEntry | null {
  return METHODOLOGY_ENTRIES.find((entry) => entry.articleSlug === articleSlug) ?? null;
}

export function resourceHref(resource: MethodologyLink): string | null {
  if (!resource.slug || !resource.anchor) return null;
  return `/articles/${resource.slug}#${resource.anchor}`;
}

export function articleHref(entry: MethodologyEntry): string {
  return entry.frameworkAnchor
    ? `/articles/${entry.articleSlug}#${entry.frameworkAnchor}`
    : `/articles/${entry.articleSlug}`;
}

function fold(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function searchableText(entry: MethodologyEntry): string {
  const domain = getMethodologyDomain(entry.domainId);
  return fold(
    [
      entry.name,
      entry.publishedHeading ?? "",
      entry.question,
      entry.definition,
      entry.application,
      domain.name,
      entry.articleTitle,
      ...entry.supportingResources.map((item) => item.name),
      ...entry.interactiveResources.map((item) => item.name),
      ...entry.searchAliases,
    ].join(" "),
  );
}

export function filterMethodologyResources(
  query: string,
  domainId: DomainId | "all" | string,
): MethodologyEntry[] {
  if (domainId !== "all" && !DOMAIN_BY_ID.has(domainId as DomainId)) return [];
  const tokens = fold(query).trim().split(/\s+/).filter(Boolean);
  return METHODOLOGY_ENTRIES.filter((entry) => {
    if (domainId !== "all" && entry.domainId !== domainId) return false;
    if (tokens.length === 0) return true;
    const haystack = searchableText(entry);
    return tokens.every((token) => haystack.includes(token));
  });
}

export function getDecisionFinderResult(challengeId: string): MethodologyEntry | null {
  if (typeof challengeId !== "string" || challengeId.trim() === "") return null;
  return METHODOLOGY_ENTRIES.find((entry) => entry.editorialId === challengeId) ?? null;
}

function recorded(value: string | undefined, emptyLabel: string): string {
  const text = (value ?? "").replace(/\r\n/g, "\n").trim();
  return text.length > 0 ? text : emptyLabel;
}

export function generateExecutiveDecisionReadingBrief(input: ReadingBriefInput): string | null {
  const entry = getDecisionFinderResult(input.challengeId);
  if (!entry) return null;
  const domain = getMethodologyDomain(entry.domainId);
  const practical = entry.interactiveResources
    .map((item) => {
      const href = resourceHref(item);
      return href ? `${item.name}\n${CANONICAL_ORIGIN}${href}` : null;
    })
    .filter((item): item is string => Boolean(item));
  const complementaryHref = resourceHref(entry.complementary);
  return [
    "# Executive Decision Reading Brief",
    "",
    "## Business context",
    "",
    `Business challenge: ${entry.challenge}`,
    `Business condition: ${recorded(input.businessCondition, "Not specified")}`,
    `Current focus: ${recorded(input.currentFocus, "Not specified")}`,
    `Additional context: ${recorded(input.additionalContext, "Not recorded")}`,
    "",
    "## Suggested starting point",
    "",
    `Operating domain: ${domain.name}`,
    `Framework: ${entry.name}`,
    `Reason: ${entry.reason}`,
    `Principal question: ${entry.finderQuestion}`,
    "",
    "## Supporting methodology",
    "",
    entry.complementary.name,
    complementaryHref ? `${CANONICAL_ORIGIN}${complementaryHref}` : "Not recorded",
    "",
    "## Recommended reading",
    "",
    entry.articleTitle,
    `${CANONICAL_ORIGIN}/articles/${entry.articleSlug}`,
    "",
    "## Available practical resources",
    "",
    practical.length > 0 ? practical.join("\n\n") : "Not recorded",
    "",
    "## Source",
    "",
    "The Executive Operating Methodology",
    "Francisco Lourenço",
    METHODOLOGY_URL,
    "",
    "## Limitations",
    "",
    READING_BRIEF_LIMITATION,
  ].join("\n");
}
