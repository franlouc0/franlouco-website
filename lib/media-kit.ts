export const MEDIA_KIT_VERSION = "v1";

export const MEDIA_DESCRIPTION =
  "Official biographies, speaking topics and media resources for Francisco Lourenço, a Portugal-based Marketing, Growth & Operations Executive.";

function words(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

const micro = "Francisco Lourenço is a Portugal-based Marketing, Growth & Operations Executive focused on connecting commercial strategy, technology, product development and business execution.";

const short = "Francisco Lourenço is a Marketing, Growth & Operations Executive based in Portugal. With over a decade of experience across established businesses and technology startups, he combines marketing leadership, go-to-market strategy, product development and business operations. His background includes executive and founder roles, Web3 projects, digital commerce and independent entrepreneurship.";

const medium = `Francisco Lourenço is a Marketing, Growth & Operations Executive based in Portugal, with over a decade of experience across established businesses, technology startups and entrepreneurial ventures.

His work connects marketing leadership, go-to-market strategy, product development and operational execution. His professional background includes digital marketing and e-business at Würth Portugal, co-founding and leading marketing at Polkamarkets and Coompass, Web3 marketing and growth at IBC Group, and operational leadership at AMPLEAR.

Alongside his executive work, Francisco builds independent digital products and publishes articles and practical frameworks on startup growth, commercial strategy, product development and business execution.

His interests include technology entrepreneurship, AI-assisted product development, Web3 adoption and the relationship between strategic decisions and organisational performance.`;

const long = `Francisco Lourenço is a Marketing, Growth & Operations Executive based in Portugal, with over a decade of professional experience spanning established businesses, technology startups and entrepreneurial ventures.

His career began in digital marketing, performance marketing and digital commerce, developing through organisations including ZON OPTIMUS, Havas Media, AKI Portugal and Würth Portugal. At Würth, he worked across digital marketing, e-business development, commercial digitalisation and the adoption of digital processes within the wider sales organisation.

He subsequently moved into technology entrepreneurship and Web3, holding business development and partnership responsibilities at BEPRO Network and Polkastarter before co-founding Polkamarkets, a decentralised prediction markets protocol. As CMO and co-founder, his responsibilities included positioning, go-to-market strategy, launch execution, community development and ecosystem partnerships.

Francisco later co-founded Coompass, a technology platform connecting companies, nonprofits and volunteers. His work included marketing strategy, marketplace development, partner onboarding and product adoption. In 2025, he participated as a jury member in the XI Academia GRACE, an initiative involving companies and academic institutions in Portugal.

His more recent professional experience includes Web3 marketing and growth at IBC Group and operational leadership at AMPLEAR, bringing together commercial strategy, product delivery, organisational alignment and business execution.

Alongside his executive responsibilities, Francisco develops independent digital products, including Useless Ads, an advertising platform created to explore product development, positioning, subscription monetisation and digital distribution.

He publishes original articles, strategic frameworks and practical tools through his professional website, franlou.co, covering marketing leadership, growth strategy, go-to-market, operations, entrepreneurship and emerging technologies.

His professional approach is grounded in the belief that strategy, product decisions and commercial execution should operate as connected business functions rather than isolated disciplines.`;

const speaker = `Our next speaker is Francisco Lourenço, a Marketing, Growth & Operations Executive based in Portugal.

His professional experience spans digital commerce, technology startups, Web3 entrepreneurship and operational leadership, including roles at Würth Portugal, Polkamarkets, Coompass, IBC Group and AMPLEAR.

His work focuses on connecting strategy with execution and helping businesses bring marketing, product, growth and operations together.`;

export const biographies = [
  { id: "micro", label: "Micro", use: "Captions, directories and very short introductions.", text: micro, words: words(micro) },
  { id: "short", label: "Short", use: "Event listings and brief professional profiles.", text: short, words: words(short) },
  { id: "medium", label: "Medium", use: "The recommended general-purpose biography.", text: medium, words: words(medium) },
  { id: "long", label: "Long", use: "Features, programmes and fuller speaker notes.", text: long, words: words(long) },
  { id: "speaker_intro", label: "Speaker introduction", use: "A host introducing Francisco before a conversation.", text: speaker, words: words(speaker) },
] as const;

export const pillars = [
  { title: "Marketing & CMO", body: "Marketing leadership, positioning, brand strategy and digital commerce. AI-assisted work sits inside this practice. It is not a separate identity." },
  { title: "Growth Strategy", body: "Customer acquisition, adoption, retention and practical growth systems." },
  { title: "Go-to-Market", body: "Market entry, segmentation, product positioning and commercial launches." },
  { title: "Operations & COO", body: "Operational planning, cross-functional coordination and business execution." },
  { title: "Entrepreneurship & Product Development", body: "Business models, product validation, MVP development and monetisation." },
  { title: "Web3 & Blockchain", body: "Ecosystem development, decentralised products, token launches and adoption." },
];

export const experience = [
  { organisation: "AMPLEAR", role: "Operational leadership", detail: "Growth strategy and cross-functional execution. The public title and the dates are not confirmed in this kit. Francisco is not a founder of AMPLEAR." },
  { organisation: "IBC Group", role: "Former Web3 Marketing & Growth Manager", detail: "Marketing strategy, go-to-market, positioning and ecosystem development. Client projects supported through this role are not separate employers." },
  { organisation: "Coompass", role: "Co-Founder and former CMO", detail: "Entrepreneurship, marketplace development, growth and product adoption. This is not a description of a current CMO appointment." },
  { organisation: "Polkamarkets", role: "Co-Founder and former CMO", detail: "Historical marketing leadership, product launches, partnerships and ecosystem development." },
  { organisation: "Würth Portugal", role: "Digital Marketing & E-Business Manager", detail: "Digital commerce, commercial digitalisation and organisational adoption." },
];

export const topics = [
  { title: "What a Startup Actually Needs From a CMO", description: "Why early-stage companies need more than marketing campaigns, and how executive marketing responsibilities should change as a business develops.", audience: "Founders, CEOs, CMOs and investors." },
  { title: "Why Most Startup Growth Strategies Fail at Execution", description: "The organisational, commercial and operational reasons growth plans fail, even when the underlying strategy appears sound.", audience: "Startup leaders, growth teams and operators." },
  { title: "Go-to-Market Is an Operating System, Not a Presentation", description: "How positioning, customer acquisition, product readiness, commercial processes and team responsibilities combine into a practical GTM system.", audience: "B2B technology businesses, founders and commercial leaders." },
  { title: "From CMO to COO: Connecting Strategy With Business Execution", description: "What changes when marketing leaders assume responsibility for wider business operations, product delivery and organisational performance.", audience: "CEOs, executives and leadership teams." },
  { title: "AI Made Building Easier. Distribution Is Still Hard.", description: "How AI-assisted development changes the economics of building products, while demand, positioning and distribution remain difficult commercial problems.", audience: "Founders, independent makers and product teams." },
  { title: "Building Community Before the Token", description: "Why long-term adoption depends on product utility, trust, education and community participation rather than short-term attention.", audience: "Blockchain founders, ecosystem teams and Web3 professionals." },
];

export const questions = [
  "What changes when a CMO becomes responsible for business operations?",
  "Why do so many startup growth plans fail despite having reasonable strategies?",
  "When should a founder hire a senior marketing executive?",
  "How do you identify whether a growth problem is actually an operational problem?",
  "What did your corporate experience teach you about building startups?",
  "What did Polkamarkets teach you about launching technology products?",
  "When does blockchain create real product value, and when does it introduce unnecessary complexity?",
  "How has AI changed your approach to building independent products?",
  "What have you learned about distribution from the Useless Ads experiment?",
  "What should founders validate before committing resources to a growth strategy?",
];

export const primaryArticleIds = [
  "from-cmo-to-coo-connecting-strategy-with-business-execution",
  "why-most-startup-growth-strategies-fail-at-execution",
  "what-a-startup-actually-needs-from-a-cmo",
  "go-to-market-is-an-operating-system-not-a-presentation",
] as const;

export const supportingArticleIds = [
  "how-i-decide-if-idea-is-worth-building",
  "when-web3-makes-sense-and-when-it-does-not",
] as const;

export const caseStudies = [
  { id: "how-we-raised-715k-ido", title: "Polkamarkets: go-to-market and launch execution", image: "/grid/grid-polkamarkets3.png", description: "Historical co-founder and CMO experience covering positioning, product launches, community development and ecosystem partnerships." },
  { id: "how-we-achieved-166-mom-ngo-growth", title: "Coompass: marketplace go-to-market", image: "/grid/grid-coompass.png", description: "Developing a technology marketplace connecting companies, nonprofits and volunteers, with a focus on positioning, partner adoption and growth." },
  { id: "driving-growth-web3-blockchain", title: "From strategy to systems: driving growth at IBC Group", image: "/grid/grid-ibc.png", description: "Web3 marketing and growth experience across project positioning, commercial planning and execution processes." },
  { id: "i-built-an-advertising-platform-that-promises-nothing", title: "I built an advertising platform that promises nothing", image: "/grid/grid-useless.png", description: "An independent product experiment covering product development, positioning, subscription monetisation and digital distribution." },
] as const;

export const references = [
  {
    id: "grace-2025",
    year: "2025",
    context: "Institutional references documenting Francisco Lourenço's participation as a jury member in the XI Academia GRACE, and the historical Co-Founder and CMO attribution at Coompass. These are two publications of one event, not two achievements.",
    links: [
      { publisher: "IPAM", slug: "ipam", title: "XI Academia GRACE distinguishes an IPAM Lisboa project", href: "https://www.ipam.pt/noticias/xi-edicao-da-academia-grace-distingue-projeto-do-ipam-lisboa-com-premio-de-inovacao-em-sustentabilidade-e-tecnologia/", type: "Institutional publication" },
      { publisher: "GRACE", slug: "grace", title: "XI GRACE Academy", href: "https://grace.pt/en/news/xi-grace-academy", type: "Institutional publication, English" },
    ],
  },
  {
    id: "gains-2021",
    year: "2021",
    context: "An externally hosted Polkamarkets interview documenting historical CMO and co-founder attribution, and discussion of product positioning, partnerships and market strategy.",
    links: [
      { publisher: "GAINS Associates", slug: "gains-associates", title: "Polkamarkets Telegram AMA, February 21", href: "https://medium.com/gains-associates/polkamarkets-telegram-ama-february-21-f96f4e7ffcf4", type: "Historical interview" },
    ],
  },
  {
    id: "astronaut-2021",
    year: "2021",
    context: "Investor-authored research documenting historical Polkamarkets CMO attribution and earlier Würth Portugal marketing experience. This is not independent journalism.",
    links: [
      { publisher: "Astronaut Capital / Picolo Research", slug: "astronaut-capital", title: "A brief analysis on Polkamarkets (POLK)", href: "https://medium.com/astronaut-capital/a-brief-analysis-on-polkamarkets-polk-c15ba0947f29", type: "Investor-authored research" },
    ],
  },
] as const;

export const profiles = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/franlouco/", type: "linkedin" },
  { label: "GitHub", href: "https://github.com/franlouc0", type: "github" },
  { label: "X", href: "https://x.com/franagl", type: "x" },
] as const;

export type MediaResource = {
  id: string;
  title: string;
  description: string;
  href: string;
  filename: string;
  format: "pdf";
  orientation: "landscape" | "portrait";
  pageCount: number;
  /** Measured byte length of the public file. Display uses this value. */
  fileSizeBytes: number;
  contentVersion: string;
};

export const mediaResources: readonly MediaResource[] = [
  {
    id: "executive-one-pager",
    title: "Executive One-Pager",
    description: "A concise overview of my professional background, areas of expertise, selected writing and public references.",
    href: "/media/francisco-lourenco-executive-one-pager.pdf",
    filename: "francisco-lourenco-executive-one-pager.pdf",
    format: "pdf",
    orientation: "landscape",
    pageCount: 1,
    fileSizeBytes: 1326988,
    contentVersion: "v2",
  },
];

export function formatFileSize(bytes: number): string {
  const megabytes = bytes / 1_000_000;
  return `${megabytes.toFixed(2)} MB`;
}
