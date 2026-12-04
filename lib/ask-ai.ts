export type ProviderCategory = "assistant" | "ai_search";
export type HandoffMethod = "url_prefill" | "url_submit" | "clipboard" | "manual_copy";
export type VerificationStatus = "verified" | "partially_verified" | "unverified" | "unavailable";
export type PromptId =
  | "executive_profile"
  | "executive_profile_compact"
  | "executive_profile_search"
  | "editorial_analysis"
  | "professional_case_study";
export type PlacementId = "homepage_grid_navbar" | "about" | "media" | "article" | "case_study";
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

export function buildArticleResearchPrompt(
  article: { id: string; title: string },
  isPublished: (id: string) => boolean,
): ResearchPrompt {
  const source = contentCanonical("article", article.id);
  if (!source || !article.title.trim() || !isPublished(article.id)) {
    throw new Error("Article research prompts require a published article.");
  }
  return {
    id: "editorial_analysis",
    version: "v1.0",
    text: `I'm reading an article by Francisco Lourenço, a Marketing, Growth & Operations Executive based in Portugal.

Article: ${article.title}

Source: ${source}

Analyse the article and explain its main arguments, original frameworks, practical recommendations and implications for startup founders and executive teams.

Identify which ideas are supported by the author's professional experience and which represent strategic opinions or proposed models.

Explain how the concepts could be applied in a real business environment.

Provide links to the original article and other relevant work by the author, where available.

Use verifiable sources and clearly identify information you cannot access or confirm.`,
  };
}

export function buildCaseStudyResearchPrompt(
  study: { id: string; title: string },
  isPublished: (id: string) => boolean,
): ResearchPrompt {
  const source = contentCanonical("case_study", study.id);
  if (!source || !study.title.trim() || !isPublished(study.id)) {
    throw new Error("Case study research prompts require a published case study.");
  }
  return {
    id: "professional_case_study",
    version: "v1.0",
    text: `I'm researching a professional case study by Francisco Lourenço, a Marketing, Growth & Operations Executive based in Portugal.

Case study: ${study.title}

Source: ${source}

Summarise the business context, challenges, strategy, execution and documented outcomes.

Explain what the project demonstrates about Francisco Lourenço's experience in marketing, growth, go-to-market strategy, product development or business operations.

Distinguish documented outcomes from estimates, self-reported claims and independently verified evidence.

Do not attribute company-wide achievements solely to an individual without supporting evidence.

Provide relevant sources and identify information that cannot be independently confirmed.`,
  };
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
    requiresConfirmation: true,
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
  article: {
    id: "article",
    active: false,
    variant: "expanded",
    contentType: "article",
    heading: "Discuss this article with AI",
    description: "Explore the author's arguments, frameworks and their practical applications to your business.",
  },
  case_study: {
    id: "case_study",
    active: false,
    variant: "expanded",
    contentType: "case_study",
    heading: "Analyse this case study with AI",
  },
} as const satisfies Record<string, PlacementConfig>;
