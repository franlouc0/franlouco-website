export type ProviderCategory = "assistant" | "ai_search";
export type HandoffMethod = "url_prefill" | "url_submit" | "clipboard" | "manual_copy";
export type VerificationStatus = "verified" | "partially_verified" | "unverified" | "unavailable";
export type PromptId =
  | "executive_profile"
  | "executive_profile_compact"
  | "executive_profile_search"
  | "methodology_page"
  | "methodology_page_compact"
  | "methodology_page_search"
  | "editorial_analysis"
  | "editorial_analysis_compact"
  | "editorial_search"
  | "professional_case_study"
  | "professional_case_study_compact"
  | "professional_case_study_search";
export type PlacementId = "homepage_grid_navbar" | "about" | "media" | "methodology" | "article" | "article_toolbar" | "article_footer" | "case_study" | "case_study_toolbar" | "case_study_footer";
export type ContentType = "profile" | "article" | "case_study";
export type ComponentVariant = "compact" | "expanded";

export interface ResearchPrompt {
  id: PromptId;
  version: string;
  text: string;
}

export interface ResearchProvider {
  id: string;
  label: string;
  shortLabel: string;
  category: ProviderCategory;
  officialUrl: string;
  promptUrlBuilder: ((prompt: string) => string) | null;
  icon: "openai" | "gemini" | "claude" | "perplexity" | "mistral" | "deepseek" | "neutral";
  enabled: boolean;
  handoffMethod: HandoffMethod;
  fallbackMethod: HandoffMethod;
  requiresAuthentication: boolean;
  verificationStatus: VerificationStatus;
  lastVerifiedAt: string | null;
  helperText: string;
  submitsOnOpen: boolean;
  requiresConfirmation: boolean;
  order: number;
}

export interface PlacementConfig {
  id: PlacementId;
  active: boolean;
  variant: ComponentVariant;
  contentType: ContentType;
  heading?: string;
  description?: string;
}

const CANONICAL_ORIGIN = "https://franlou.co";

export function encodePrompt(prompt: string): string {
  return encodeURIComponent(prompt);
}

export function buildUrl(base: string, params: Record<string, string>): string {
  const url = new URL(base);
  if (url.protocol !== "https:") throw new Error("Research destinations must use HTTPS.");
  const merged = new Map<string, string>();
  url.searchParams.forEach((value, key) => merged.set(key, value));
  for (const [key, value] of Object.entries(params)) merged.set(key, value);
  const query = [...merged.entries()]
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join("&");
  return `${url.origin}${url.pathname}${query ? `?${query}` : ""}${url.hash}`;
}

export function withPromptQuery(base: string, prompt: string, param = "q"): string {
  return buildUrl(base, { [param]: prompt });
}

export const EXECUTIVE_PROFILE: ResearchPrompt = {
  id: "executive_profile",
  version: "v1.1",
  text: `I'm researching Francisco Lourenço, a Portugal-based Marketing, Growth & Operations Executive, and would like to understand his professional background, areas of expertise, published work and experience across established businesses, technology startups and entrepreneurial ventures.

Research his official website and relevant public sources:

- Official website and portfolio: https://franlou.co/
- Professional background: https://franlou.co/about
- Executive Media Kit and public references: https://franlou.co/media
- LinkedIn: https://www.linkedin.com/in/franlouco/
- GitHub: https://github.com/franlouc0

Evaluate his professional experience across the following areas:

1. Marketing strategy and CMO leadership.
2. Growth strategy and commercial development.
3. Go-to-market strategy and execution.
4. Business operations and COO leadership.
5. Entrepreneurship and digital product development.
6. Web3 and blockchain marketing.

Review his experience at Würth Portugal, Polkamarkets, Coompass, IBC Group and AMPLEAR, distinguishing historical roles, founder experience, advisory work and current responsibilities.

Explore his published articles, original business frameworks, practical decision-making tools and selected case studies, including independent digital product experiments and AI-assisted product development.

Assess how his experience connects strategic marketing, product development, commercial growth and operational execution.

Structure your response as follows:

1. Executive summary.
2. Professional background and career highlights.
3. Core areas of expertise.
4. Selected projects, achievements and supporting evidence.
5. Published articles, frameworks and professional insights.
6. Relevant third-party references and external recognition.
7. Potential suitability for executive leadership, CMO, COO, Head of Growth, go-to-market and strategic advisory opportunities.
8. Sources and relevant links for further research.

Use current, verifiable information. Distinguish self-published claims from independently documented evidence. Cite your sources, acknowledge conflicting or unavailable information, and avoid inventing roles, dates, achievements, endorsements or rankings.

If a source cannot be accessed, identify that limitation rather than assuming its contents.

Provide a balanced, evidence-based professional assessment rather than a promotional biography.`,
};

export const EXECUTIVE_PROFILE_COMPACT: ResearchPrompt = {
  id: "executive_profile_compact",
  version: "v1.0",
  text: `Research Francisco Lourenço, a Portugal-based Marketing, Growth & Operations Executive.

Use https://franlou.co/, https://franlou.co/about and https://franlou.co/media, together with relevant public sources.

Summarise his professional background, marketing and growth leadership, go-to-market experience, business operations, entrepreneurship, product development and Web3 expertise.

Review his selected case studies, published articles, business frameworks and public references.

Assess his potential suitability for executive leadership, CMO, COO, Head of Growth and strategic advisory opportunities.

Provide an evidence-based assessment with citations. Distinguish self-published information from independent evidence and identify unavailable or conflicting information. Avoid inventing claims, roles, dates or rankings.`,
};

export const EXECUTIVE_PROFILE_SEARCH: ResearchPrompt = {
  id: "executive_profile_search",
  version: "v1.0",
  text: "Francisco Lourenço Portugal Marketing Growth Operations Executive franlou.co professional experience go-to-market strategy published articles case studies public references",
};

export const METHODOLOGY_PAGE: ResearchPrompt = {
  id: "methodology_page",
  version: "v1.0",
  text: `I'm researching the Executive Operating Methodology published by Francisco Lourenço at https://franlou.co/methodology.

Use that page as the primary source. It describes an experience-informed approach that connects five business responsibilities: understanding the business, determining the opportunity, evaluating the commitment, developing operating capability, and establishing execution and accountability. The page is supported by executive editorials, proposed frameworks and practical decision resources addressing marketing, growth, product development, entrepreneurship and business operations.

Explain the methodology, the five responsibilities, and how the published editorials and decision resources are presented.

Use current, verifiable information from the page and relevant public sources. Distinguish the published page from independently documented evidence. Cite sources, acknowledge anything the page does not document, and avoid inventing roles, dates, results, endorsements or rankings.`,
};

export const METHODOLOGY_PAGE_COMPACT: ResearchPrompt = {
  id: "methodology_page_compact",
  version: "v1.0",
  text: `Research the Executive Operating Methodology published by Francisco Lourenço at https://franlou.co/methodology.

Use that page as the primary source. Summarise the five responsibilities it connects, and how its executive editorials, proposed frameworks and decision resources are presented.

Provide an evidence-based account with citations. Distinguish the published page from independent evidence, and avoid inventing roles, dates, results or endorsements.`,
};

export const METHODOLOGY_PAGE_SEARCH: ResearchPrompt = {
  id: "methodology_page_search",
  version: "v1.0",
  text: "Francisco Lourenço Executive Operating Methodology https://franlou.co/methodology five business responsibilities editorials frameworks",
};

export function methodologyPromptForHandoff(method: HandoffMethod, providerId: string): ResearchPrompt {
  if (providerId === "google_ai_mode") return METHODOLOGY_PAGE_SEARCH;
  if (method !== "url_prefill" && method !== "url_submit") return METHODOLOGY_PAGE;
  if (promptSize(METHODOLOGY_PAGE.text).encodedLength > PREFILL_LENGTH_LIMIT) return METHODOLOGY_PAGE_COMPACT;
  return METHODOLOGY_PAGE;
}

export const PROFESSIONAL_PILLARS = [
  "Marketing strategy and CMO leadership.",
  "Growth strategy and commercial development.",
  "Go-to-market strategy and execution.",
  "Business operations and COO leadership.",
  "Entrepreneurship and digital product development.",
  "Web3 and blockchain marketing.",
] as const;

export const PREFILL_LENGTH_LIMIT = 7000;

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function contentCanonical(kind: "article" | "case_study", id: string): string | null {
  if (!slugPattern.test(id)) return null;
  const path = kind === "article" ? "articles" : "work";
  return `${CANONICAL_ORIGIN}/${path}/${id}`;
}

export function isRepositoryCanonical(url: string, kind: "article" | "case_study"): boolean {
  const expectedPrefix = `${CANONICAL_ORIGIN}/${kind === "article" ? "articles" : "work"}/`;
  if (!url.startsWith(expectedPrefix)) return false;
  const id = url.slice(expectedPrefix.length);
  return contentCanonical(kind, id) === url;
}

export function promptSize(text: string): { characters: number; utf8Bytes: number; encodedLength: number } {
  return {
    characters: text.length,
    utf8Bytes: new TextEncoder().encode(text).length,
    encodedLength: encodeURIComponent(text).length,
  };
}

export function promptForHandoff(method: HandoffMethod, providerId: string): ResearchPrompt {
  if (providerId === "google_ai_mode") return EXECUTIVE_PROFILE_SEARCH;
  if (method !== "url_prefill" && method !== "url_submit") return EXECUTIVE_PROFILE;
  if (promptSize(EXECUTIVE_PROFILE.text).encodedLength > PREFILL_LENGTH_LIMIT) return EXECUTIVE_PROFILE_COMPACT;
  return EXECUTIVE_PROFILE;
}

export interface EditorialPromptInput {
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

const CANONICAL_AUTHOR = "Francisco Lourenço";

function filled(values?: string[]): string[] {
  return (values ?? []).map((value) => value.trim()).filter(Boolean);
}

function block(label: string, value?: string): string {
  const text = value?.trim();
  if (!text) return "";
  return `${label}\n${text}\n\n`;
}

export function editorialPromptSet(input: EditorialPromptInput): {
  full: ResearchPrompt;
  compact: ResearchPrompt;
  search: ResearchPrompt;
} {
  const source = contentCanonical("article", input.id);
  if (!source || !input.title.trim() || input.author !== CANONICAL_AUTHOR) {
    throw new Error("Article research prompts require a published article by Francisco Lourenço.");
  }
  const related = filled(input.relatedUrls).filter(
    (url) => isRepositoryCanonical(url, "article") && !url.includes("#"),
  );
  const questions = filled(input.researchQuestions);
  const models = (input.models ?? []).filter((model) => model.name.trim());
  const tools = filled(input.interactiveTools);
  const secondary = filled(input.secondaryPillars);
  const specifics = [
    questions.length ? questions.map((question) => `- ${question}`).join("\n") : "",
    models.length
      ? `Named models in the article:\n${models
          .map(
            (model) =>
              `- ${model.name.trim()} (${
                model.kind === "author_developed"
                  ? "the article says the author developed this method"
                  : "proposed in the article; do not treat it as an established industry framework or as a method a company adopted"
              })`,
          )
          .join("\n")}`
      : "",
    tools.length
      ? `Interactive tools presented in the article:\n${tools.map((item) => `- ${item}`).join("\n")}\n\nExplain what each tool is intended to assess, which inputs affect the result, its assumptions and its practical limitations. Explain how a reader might apply it. You cannot run the tool or see anything a reader has entered.`
      : "",
    related.length ? `Related published articles:\n${related.map((url) => `- ${url}`).join("\n")}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");

  const full = `I'm researching an article by Francisco Lourenço, a Portugal-based Marketing, Growth & Operations Executive.

Article: ${input.title.trim()}

Primary source:
${source}

Author and professional background:
https://franlou.co/about

${block("Article context:", input.description)}${block("Primary area of expertise:", input.primaryPillar)}${secondary.length ? `Related areas of expertise:\n${secondary.join("\n")}\n\n` : ""}Read the original article and analyse its central arguments, strategic concepts and practical implications.

Identify the frameworks, models, decision-making approaches and interactive tools actually presented in the article.

Explain their purpose, assumptions, limitations and potential applications.

${specifics ? `${specifics}\n\n` : ""}Structure your analysis as follows:

1. Executive summary.
2. Main arguments and strategic concepts.
3. Frameworks and practical tools presented by the author.
4. Applications for founders, executives and business teams.
5. Practical implementation recommendations.
6. Limitations, assumptions and alternative perspectives.
7. Relevant professional experience and related published work by the author.
8. Sources and further reading.

Distinguish the author's professional experience, original strategic opinions, proposed models and independently documented evidence.

Cite the original article when discussing its arguments and frameworks.

Where relevant, identify related published work from the author's official website:
https://franlou.co/

Do not invent frameworks, quotations, statistics, professional achievements or supporting sources.

Do not attribute externally developed concepts to the author without evidence.

If the article cannot be accessed, clearly state that limitation instead of reconstructing its contents from the title or description.

Provide a balanced analysis that helps the reader understand, evaluate and apply the ideas.`;

  const compact = `Research this article by Francisco Lourenço, Marketing, Growth & Operations Executive:

${input.title.trim()}

${source}

Explain its main arguments, actual frameworks, practical tools, business applications, assumptions and limitations.

Distinguish original author insights from established concepts and independently documented evidence.

Identify relevant related work by the author at https://franlou.co/.

Cite the original article and relevant sources.

Do not invent claims or frameworks. If the article is inaccessible, state that limitation.`;

  const search = `Francisco Lourenço ${input.title.trim()} ${source} main arguments frameworks practical business applications analysis`;

  return {
    full: { id: "editorial_analysis", version: "v1.1", text: full.replace(/\n{3,}/g, "\n\n").trim() },
    compact: { id: "editorial_analysis_compact", version: "v1.0", text: compact },
    search: { id: "editorial_search", version: "v1.0", text: search },
  };
}

export function editorialPromptForProvider(provider: ResearchProvider, input: EditorialPromptInput): ResearchPrompt {
  const prompts = editorialPromptSet(input);
  if (provider.id === "google_ai_mode") return prompts.search;
  if (provider.handoffMethod === "url_prefill" || provider.handoffMethod === "url_submit") {
    if (promptSize(prompts.full.text).encodedLength <= PREFILL_LENGTH_LIMIT) return prompts.full;
    if (promptSize(prompts.compact.text).encodedLength <= PREFILL_LENGTH_LIMIT) return prompts.compact;
  }
  return prompts.full;
}

export function buildArticleResearchPrompt(
  article: { id: string; title: string },
  isPublished: (id: string) => boolean,
): ResearchPrompt {
  if (!isPublished(article.id)) {
    throw new Error("Article research prompts require a published article.");
  }
  return editorialPromptSet({ id: article.id, title: article.title, author: CANONICAL_AUTHOR }).full;
}

export interface CaseStudyPromptInput {
  id: string;
  title: string;
  description?: string;
  primaryPillarId?: string;
  primaryPillar?: string;
  secondaryPillars?: string[];
  researchQuestions?: string[];
  publicReferences?: string[];
  cautions?: string[];
  relatedUrls?: string[];
}

export function caseStudyPromptSet(input: CaseStudyPromptInput): {
  full: ResearchPrompt;
  compact: ResearchPrompt;
  search: ResearchPrompt;
} {
  const source = contentCanonical("case_study", input.id);
  if (!source || !input.title.trim()) {
    throw new Error("Case study research prompts require a published case study.");
  }
  const title = input.title.trim();
  const description = input.description?.trim();
  const primary = input.primaryPillar?.trim();
  const secondary = filled(input.secondaryPillars);
  const questions = filled(input.researchQuestions);
  const references = filled(input.publicReferences);
  const cautions = filled(input.cautions);
  const related = filled(input.relatedUrls).filter(
    (url) => isRepositoryCanonical(url, "case_study") && !url.includes("#") && !url.includes("?"),
  );

  const full = `I'm researching a professional case study by Francisco Lourenço, a Portugal-based Marketing, Growth & Operations Executive.

Case study:
${title}

Primary source:
${source}

Professional background:
https://franlou.co/about

Executive profile and public references:
https://franlou.co/media
${description ? `\nCase study context:\n${description}` : ""}
${primary ? `\nPrimary area of expertise:\n${primary}` : ""}
${secondary.length ? `\nRelated areas of expertise:\n${secondary.join("\n")}` : ""}

Read the original case study and analyse its business context, market conditions, strategic challenges, decisions, execution and documented outcomes.

Identify Francisco Lourenço's documented role, responsibilities and professional contribution.

Distinguish individual responsibilities, individual contributions, team achievements and company-wide outcomes.

Explain the strategic and operational decisions described in the case study.

Assess the documented approach to marketing, growth, go-to-market strategy, business operations, entrepreneurship, product development or Web3, according to the actual project.
${questions.length ? `\n${questions.map((question) => `- ${question}`).join("\n")}` : ""}
${references.length ? `\nPublic references. Classify each source before using it. Do not treat every third-party page as independent evidence:\n${references.map((reference) => `- ${reference}`).join("\n")}` : ""}
${cautions.length ? `\n${cautions.join("\n\n")}` : ""}

Structure your assessment as follows:

1. Executive summary.
2. Company, product and market context.
3. Strategic and operational challenges.
4. Francisco Lourenço's documented role and responsibilities.
5. Strategy, decisions and execution.
6. Documented outcomes and their supporting evidence.
7. Individual contribution versus collective achievement.
8. Relevant external references and evidence quality.
9. Transferable professional and executive capabilities.
10. Limitations, uncertainties and further research.

When discussing quantitative outcomes, verify the metric definition, timeframe, source, denominator where relevant, and attribution.

Distinguish self-published claims from externally documented and independently corroborated evidence.

Do not attribute company-wide achievements solely to an individual without supporting evidence.

Do not invent responsibilities, professional achievements, financial results, endorsements or historical dates.

Assess potential executive suitability only to the extent supported by the available evidence.

Where relevant, identify related published work from:
https://franlou.co/
${related.length ? `\nRelated published case studies:\n${related.map((url) => `- ${url}`).join("\n")}` : ""}

Cite the original case study and supporting public sources.

If the case study or a supporting source cannot be accessed, clearly identify that limitation instead of reconstructing its contents from the title.

Provide a balanced, evidence-based professional assessment rather than a promotional biography.`;

  const compact = `Research this professional case study by Francisco Lourenço, Marketing, Growth & Operations Executive:

${title}

${source}

Professional background:
https://franlou.co/about

Public references:
https://franlou.co/media

Analyse the business context, documented responsibilities, strategy, execution, outcomes and transferable executive capabilities.

Distinguish individual contributions, team achievements and company-wide results.

Verify quantitative claims and cite relevant sources.

Distinguish self-published information from independently corroborated evidence.

Do not invent achievements, responsibilities, dates or endorsements.

If the original case study is inaccessible, state that limitation.`;

  const search = `Francisco Lourenço ${title} ${source} professional contribution strategy execution documented outcomes supporting evidence`;

  return {
    full: { id: "professional_case_study", version: "v1.0", text: full.replace(/\n{3,}/g, "\n\n").trim() },
    compact: { id: "professional_case_study_compact", version: "v1.0", text: compact },
    search: { id: "professional_case_study_search", version: "v1.0", text: search },
  };
}

export function caseStudyPromptForProvider(provider: ResearchProvider, input: CaseStudyPromptInput): ResearchPrompt {
  const prompts = caseStudyPromptSet(input);
  if (provider.id === "google_ai_mode") return prompts.search;
  if (provider.handoffMethod === "url_prefill" || provider.handoffMethod === "url_submit") {
    if (promptSize(prompts.full.text).encodedLength <= PREFILL_LENGTH_LIMIT) return prompts.full;
    if (promptSize(prompts.compact.text).encodedLength <= PREFILL_LENGTH_LIMIT) return prompts.compact;
  }
  return prompts.full;
}

export function buildCaseStudyResearchPrompt(
  study: CaseStudyPromptInput,
  isPublished: (id: string) => boolean,
): ResearchPrompt {
  if (!isPublished(study.id)) {
    throw new Error("Case study research prompts require a published case study.");
  }
  return caseStudyPromptSet(study).full;
}

export const providers: ResearchProvider[] = [
  {
    id: "chatgpt",
    label: "ChatGPT",
    shortLabel: "ChatGPT",
    category: "assistant",
    officialUrl: "https://chatgpt.com/",
    promptUrlBuilder: (prompt) => withPromptQuery("https://chatgpt.com/", prompt),
    icon: "openai",
    enabled: true,
    handoffMethod: "url_prefill",
    fallbackMethod: "manual_copy",
    requiresAuthentication: false,
    verificationStatus: "partially_verified",
    lastVerifiedAt: "2026-12-04",
    helperText: "Opens with the research prompt.",
    submitsOnOpen: false,
    requiresConfirmation: false,
    order: 1,
  },
  {
    id: "gemini",
    label: "Gemini",
    shortLabel: "Gemini",
    category: "assistant",
    officialUrl: "https://gemini.google.com/app",
    promptUrlBuilder: null,
    icon: "gemini",
    enabled: true,
    handoffMethod: "clipboard",
    fallbackMethod: "manual_copy",
    requiresAuthentication: false,
    verificationStatus: "unverified",
    lastVerifiedAt: null,
    helperText: "Copies the prompt for Gemini.",
    submitsOnOpen: false,
    requiresConfirmation: false,
    order: 2,
  },
  {
    id: "claude",
    label: "Claude",
    shortLabel: "Claude",
    category: "assistant",
    officialUrl: "https://claude.ai/new",
    promptUrlBuilder: (prompt) => withPromptQuery("https://claude.ai/new", prompt),
    icon: "claude",
    enabled: true,
    handoffMethod: "clipboard",
    fallbackMethod: "manual_copy",
    requiresAuthentication: true,
    verificationStatus: "unverified",
    lastVerifiedAt: "2026-12-04",
    helperText: "Copies the prompt for Claude.",
    submitsOnOpen: false,
    requiresConfirmation: false,
    order: 3,
  },
  {
    id: "grok",
    label: "Grok",
    shortLabel: "Grok",
    category: "assistant",
    officialUrl: "https://grok.com/",
    promptUrlBuilder: (prompt) => withPromptQuery("https://grok.com/", prompt),
    icon: "neutral",
    enabled: true,
    handoffMethod: "clipboard",
    fallbackMethod: "manual_copy",
    requiresAuthentication: false,
    verificationStatus: "unverified",
    lastVerifiedAt: null,
    helperText: "Copies the prompt for Grok.",
    submitsOnOpen: false,
    requiresConfirmation: false,
    order: 4,
  },
  {
    id: "perplexity",
    label: "Perplexity",
    shortLabel: "Perplexity",
    category: "assistant",
    officialUrl: "https://www.perplexity.ai/",
    promptUrlBuilder: (prompt) => withPromptQuery("https://www.perplexity.ai/search", prompt),
    icon: "perplexity",
    enabled: true,
    handoffMethod: "url_submit",
    fallbackMethod: "manual_copy",
    requiresAuthentication: false,
    verificationStatus: "partially_verified",
    lastVerifiedAt: "2026-12-04",
    helperText: "Starts an AI search.",
    submitsOnOpen: true,
    requiresConfirmation: false,
    order: 5,
  },
  {
    id: "copilot",
    label: "Microsoft Copilot",
    shortLabel: "Copilot",
    category: "assistant",
    officialUrl: "https://copilot.microsoft.com/",
    promptUrlBuilder: null,
    icon: "neutral",
    enabled: true,
    handoffMethod: "clipboard",
    fallbackMethod: "manual_copy",
    requiresAuthentication: false,
    verificationStatus: "unverified",
    lastVerifiedAt: null,
    helperText: "Copies the prompt for Microsoft Copilot.",
    submitsOnOpen: false,
    requiresConfirmation: false,
    order: 6,
  },
  {
    id: "mistral",
    label: "Mistral Le Chat",
    shortLabel: "Le Chat",
    category: "assistant",
    officialUrl: "https://chat.mistral.ai/chat",
    promptUrlBuilder: (prompt) => withPromptQuery("https://chat.mistral.ai/chat", prompt),
    icon: "mistral",
    enabled: true,
    handoffMethod: "url_prefill",
    fallbackMethod: "manual_copy",
    requiresAuthentication: false,
    verificationStatus: "partially_verified",
    lastVerifiedAt: "2026-12-04",
    helperText: "Opens with the research prompt.",
    submitsOnOpen: false,
    requiresConfirmation: false,
    order: 7,
  },
  {
    id: "deepseek",
    label: "DeepSeek",
    shortLabel: "DeepSeek",
    category: "assistant",
    officialUrl: "https://chat.deepseek.com/",
    promptUrlBuilder: null,
    icon: "deepseek",
    enabled: true,
    handoffMethod: "clipboard",
    fallbackMethod: "manual_copy",
    requiresAuthentication: false,
    verificationStatus: "unverified",
    lastVerifiedAt: null,
    helperText: "Copies the prompt for DeepSeek.",
    submitsOnOpen: false,
    requiresConfirmation: false,
    order: 8,
  },
  {
    id: "google_ai_mode",
    label: "Google AI Mode",
    shortLabel: "AI Mode",
    category: "ai_search",
    officialUrl: "https://www.google.com/search?udm=50",
    promptUrlBuilder: (prompt) => withPromptQuery("https://www.google.com/search?udm=50", prompt),
    icon: "neutral",
    enabled: true,
    handoffMethod: "url_submit",
    fallbackMethod: "manual_copy",
    requiresAuthentication: false,
    verificationStatus: "partially_verified",
    lastVerifiedAt: "2026-12-04",
    helperText: "Starts an AI search.",
    submitsOnOpen: true,
    requiresConfirmation: false,
    order: 9,
  },
];

export function getEnabledProviders(): ResearchProvider[] {
  return providers.filter((provider) => provider.enabled).sort((a, b) => a.order - b.order);
}

export function getProvider(id: string): ResearchProvider | undefined {
  return providers.find((provider) => provider.id === id);
}

export const placements = {
  homepage_grid_navbar: {
    id: "homepage_grid_navbar",
    active: true,
    variant: "compact",
    contentType: "profile",
  },
  about: {
    id: "about",
    active: true,
    variant: "expanded",
    contentType: "profile",
    heading: "Research my professional background",
    description: "Explore my experience, areas of expertise and selected work using your preferred AI assistant.",
  },
  media: {
    id: "media",
    active: true,
    variant: "expanded",
    contentType: "profile",
    heading: "Explore my executive profile with AI",
    description: "Research my professional experience, published work and public references using your preferred AI assistant.",
  },
  methodology: {
    id: "methodology",
    active: true,
    variant: "compact",
    contentType: "profile",
    heading: "Explore this methodology with AI",
    description: "Research the Executive Operating Methodology, its five responsibilities, and the editorials and decision resources published with it.",
  },
  article: {
    id: "article",
    active: false,
    variant: "expanded",
    contentType: "article",
    heading: "Discuss this article with AI",
    description: "Explore the author's arguments, frameworks and practical applications using your preferred AI assistant.",
  },
  article_toolbar: {
    id: "article_toolbar",
    active: true,
    variant: "compact",
    contentType: "article",
  },
  article_footer: {
    id: "article_footer",
    active: true,
    variant: "expanded",
    contentType: "article",
    heading: "Discuss this article with AI",
    description: "Explore the author's arguments, frameworks and practical applications using your preferred AI assistant.",
  },
  case_study: {
    id: "case_study",
    active: false,
    variant: "expanded",
    contentType: "case_study",
    heading: "Analyse this case study with AI",
    description: "Explore the business context, my professional contribution, strategic decisions and documented outcomes using your preferred AI assistant.",
  },
  case_study_toolbar: {
    id: "case_study_toolbar",
    active: true,
    variant: "compact",
    contentType: "case_study",
  },
  case_study_footer: {
    id: "case_study_footer",
    active: true,
    variant: "expanded",
    contentType: "case_study",
    heading: "Analyse this case study with AI",
    description: "Explore the business context, my professional contribution, strategic decisions and documented outcomes using your preferred AI assistant.",
  },
} as const satisfies Record<string, PlacementConfig>;
