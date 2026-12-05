"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { IconChevronDown, IconSparkles } from "@tabler/icons-react";
import {
  caseStudyPromptForProvider,
  caseStudyPromptSet,
  editorialPromptForProvider,
  editorialPromptSet,
  getEnabledProviders,
  methodologyPromptForHandoff,
  placements,
  promptForHandoff,
  type CaseStudyPromptInput,
  type EditorialPromptInput,
  type PlacementId,
  type ResearchPrompt,
  type ResearchProvider,
} from "@/lib/ask-ai";
import { trackAskAi, trackAskAiImpression } from "@/lib/ask-ai-analytics";

const marks: Record<string, string> = {
  chatgpt: "/ask-ai/openai.svg",
  gemini: "/ask-ai/googlegemini.svg",
  claude: "/ask-ai/claude.svg",
  grok: "/ask-ai/grok.svg",
  perplexity: "/ask-ai/perplexity.svg",
  copilot: "/ask-ai/microsoft-copilot.svg",
  mistral: "/ask-ai/mistralai.svg",
  deepseek: "/ask-ai/deepseek.svg",
  google_ai_mode: "/ask-ai/google.svg",
};

function ProviderMark({ provider }: { provider: ResearchProvider }) {
  const src = marks[provider.id];
  if (!src) {
    return (
      <span
        aria-hidden="true"
        className="flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border border-zinc-300 text-[9px] font-semibold text-zinc-500 dark:border-zinc-600 dark:text-zinc-400"
      >
        {provider.shortLabel.slice(0, 1)}
      </span>
    );
  }
  return (
    // Local brand SVGs. next/image rejects these without extra SVG configuration.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" width={16} height={16} className="h-4 w-4 shrink-0 dark:invert" />
  );
}

async function copyPrompt(text: string): Promise<boolean> {
  try {
    if (!window.isSecureContext || typeof navigator.clipboard?.writeText !== "function") return false;
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function researchPrompt(placement: PlacementId, provider?: ResearchProvider): ResearchPrompt {
  const forHandoff = placement === "methodology" ? methodologyPromptForHandoff : promptForHandoff;
  if (!provider) return forHandoff("clipboard", "profile");
  return forHandoff(provider.handoffMethod, provider.id);
}

function opensDirectly(provider: ResearchProvider): boolean {
  return Boolean(provider.promptUrlBuilder) && !provider.requiresConfirmation && (provider.handoffMethod === "url_prefill" || provider.handoffMethod === "url_submit");
}

function destinationFor(provider: ResearchProvider, prompt: ResearchPrompt): string {
  if (provider.promptUrlBuilder && (provider.handoffMethod === "url_prefill" || provider.handoffMethod === "url_submit")) {
    return provider.promptUrlBuilder(prompt.text);
  }
  return provider.officialUrl;
}

function subjectParams(article?: EditorialPromptInput, study?: CaseStudyPromptInput) {
  if (study) {
    return {
      content_type: "case_study",
      prompt_id: "professional_case_study",
      prompt_version: "v1.0",
      work_id: study.id,
      work_slug: study.id,
      ...((study.primaryPillarId ?? study.primaryPillar) ? { primary_pillar: study.primaryPillarId ?? study.primaryPillar ?? "" } : {}),
    };
  }
  if (article) {
    return {
      content_type: "article",
      prompt_id: "editorial_analysis",
      prompt_version: "v1.1",
      article_id: article.id,
      article_slug: article.id,
      ...(article.primaryPillar ? { primary_pillar: article.primaryPillar } : {}),
    };
  }
  return {
    content_type: "profile",
    prompt_id: "executive_profile",
    prompt_version: "v1.1",
  };
}

function PromptPreview({
  prompt,
  articleTitle,
  providerLabel,
  onCopy,
}: {
  prompt: ResearchPrompt;
  articleTitle?: string;
  providerLabel?: string;
  onCopy: (prompt: ResearchPrompt) => void;
}) {
  return (
    <div className="mt-3 border-t border-zinc-200 pt-3 dark:border-zinc-800">
      {articleTitle ? <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{articleTitle}</p> : null}
      <p className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
        {prompt.id} {prompt.version}
        {providerLabel ? ` · ${providerLabel}` : ""}
      </p>
      <pre className="mt-2 max-h-48 overflow-auto whitespace-pre-wrap rounded-md bg-zinc-50 p-2 text-left text-[11px] leading-relaxed text-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
        {prompt.text}
      </pre>
      <button
        type="button"
        onClick={() => onCopy(prompt)}
        className="mt-2 inline-flex h-8 items-center rounded-md border border-zinc-200 px-2.5 text-[11px] font-semibold text-zinc-700 hover:border-zinc-300 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 dark:border-zinc-700 dark:text-zinc-200 dark:hover:text-zinc-50"
      >
        Copy research prompt
      </button>
    </div>
  );
}

const choiceClass =
  "flex h-9 w-full items-center gap-2 rounded-md px-2 text-left text-xs font-medium text-zinc-800 hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 dark:text-zinc-100 dark:hover:bg-zinc-800";

function ProviderChoice({
  provider,
  onChoose,
  promptFor,
}: {
  provider: ResearchProvider;
  onChoose: (provider: ResearchProvider) => void;
  promptFor: (provider: ResearchProvider) => ResearchPrompt;
}) {
  const content = (
    <>
      <ProviderMark provider={provider} />
      <span className="min-w-0 flex-1 truncate">{provider.label}</span>
      {opensDirectly(provider) ? <span className="sr-only">Opens in a new tab</span> : null}
    </>
  );
  if (opensDirectly(provider)) {
    return (
      <a
        href={destinationFor(provider, promptFor(provider))}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onChoose(provider)}
        className={choiceClass}
      >
        {content}
      </a>
    );
  }
  return (
    <button type="button" onClick={() => onChoose(provider)} className={choiceClass}>
      {content}
    </button>
  );
}

function ProviderGroup({
  title,
  providers,
  onChoose,
  promptFor,
}: {
  title: string;
  providers: ResearchProvider[];
  onChoose: (provider: ResearchProvider) => void;
  promptFor: (provider: ResearchProvider) => ResearchPrompt;
}) {
  if (!providers.length) return null;
  return (
    <div className="mt-3">
      <p className="px-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">{title}</p>
      <ul className="mt-1 grid grid-cols-1 gap-1 min-[420px]:grid-cols-2">
        {providers.map((provider) => (
          <li key={provider.id}>
            <ProviderChoice provider={provider} onChoose={onChoose} promptFor={promptFor} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProviderPanel({
  placement,
  variant,
  article,
  study,
}: {
  placement: PlacementId;
  variant: "compact" | "expanded";
  article?: EditorialPromptInput;
  study?: CaseStudyPromptInput;
}) {
  const providers = getEnabledProviders();
  const opensWithPrompt = providers.filter((provider) => provider.handoffMethod === "url_prefill");
  const startsSearch = providers.filter((provider) => provider.handoffMethod === "url_submit");
  const copyThenPaste = providers.filter((provider) => provider.handoffMethod === "clipboard");
  const [preview, setPreview] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [manualPrompt, setManualPrompt] = useState<ResearchPrompt | null>(null);
  const [pendingProvider, setPendingProvider] = useState<ResearchProvider | null>(null);
  function activePrompt(provider?: ResearchProvider): ResearchPrompt {
    if (study) return provider ? caseStudyPromptForProvider(provider, study) : caseStudyPromptSet(study).full;
    if (article) return provider ? editorialPromptForProvider(provider, article) : editorialPromptSet(article).full;
    return researchPrompt(placement, provider);
  }

  const basePrompt = activePrompt();
  const shownPrompt = pendingProvider ? activePrompt(pendingProvider) : basePrompt;

  useEffect(() => {
    const onOther = (event: Event) => {
      const source = (event as CustomEvent<string>).detail;
      if (source !== placement) setPreview(false);
    };
    window.addEventListener("ask-ai:open", onOther);
    return () => window.removeEventListener("ask-ai:open", onOther);
  }, [placement]);

  function baseParams(prompt: ResearchPrompt, provider?: ResearchProvider) {
    return {
      placement,
      ...subjectParams(article, study),
      prompt_id: prompt.id,
      prompt_version: prompt.version,
      component_variant: variant,
      page_path: window.location.pathname,
      ...(provider
        ? {
            ai_provider: provider.id,
            provider_category: provider.category,
            handoff_method: provider.handoffMethod,
          }
        : {}),
    };
  }

  async function copyAndReport(prompt: ResearchPrompt, provider?: ResearchProvider) {
    const copied = await copyPrompt(prompt.text);
    if (copied) {
      trackAskAi("ask_ai_prompt_copy", baseParams(prompt, provider));
      setManualPrompt(null);
      setNotice(provider ? `Copied for ${provider.label}` : "Prompt copied");
      return true;
    }
    trackAskAi("ask_ai_copy_error", {
      ...baseParams(prompt, provider),
      copy_error: "clipboard_unavailable",
    });
    setManualPrompt(prompt);
    setNotice("Copy failed. Select the prompt below.");
    return false;
  }

  async function choose(provider: ResearchProvider) {
    const prompt = activePrompt(provider);
    trackAskAi("ask_ai_click", baseParams(prompt, provider));
    setPendingProvider(provider);
    if (provider.requiresConfirmation) {
      setNotice(`${provider.label} starts the search when you use Open.`);
      return;
    }
    if (opensDirectly(provider)) {
      setNotice(provider.handoffMethod === "url_submit" ? `Started in ${provider.label}` : `Opened in ${provider.label}`);
      return;
    }
    await copyAndReport(prompt, provider);
  }

  return (
    <div>
      {variant === "compact" ? (
        <>
          <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
            {study
              ? "Analyse this case study with AI"
              : article
                ? "Discuss this article with AI"
                : placements[placement].heading ?? "Explore my profile with AI"}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
            {study
              ? "Explore the business context, my contribution and the documented outcomes."
              : article
                ? "Explore the author's arguments, frameworks and practical applications."
                : placements[placement].description ?? "Research my experience, work and areas of expertise."}
          </p>
        </>
      ) : null}
      <ProviderGroup title="Opens with the prompt" providers={opensWithPrompt} onChoose={choose} promptFor={activePrompt} />
      <ProviderGroup title="Starts a search" providers={startsSearch} onChoose={choose} promptFor={activePrompt} />
      <ProviderGroup title="Copy, then paste" providers={copyThenPaste} onChoose={choose} promptFor={activePrompt} />
      <div className="mt-2 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            if (!preview) {
              window.dispatchEvent(new CustomEvent("ask-ai:open", { detail: placement }));
              trackAskAi("ask_ai_prompt_preview", baseParams(shownPrompt, pendingProvider ?? undefined));
            }
            setPreview(true);
          }}
          className="inline-flex h-8 items-center rounded-md border border-zinc-200 px-2.5 text-[11px] font-semibold text-zinc-700 hover:border-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 dark:border-zinc-700 dark:text-zinc-200"
        >
          View research prompt
        </button>
        <button
          type="button"
          onClick={() => copyAndReport(shownPrompt, pendingProvider ?? undefined)}
          className="inline-flex h-8 items-center rounded-md border border-zinc-200 px-2.5 text-[11px] font-semibold text-zinc-700 hover:border-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 dark:border-zinc-700 dark:text-zinc-200"
        >
          Copy research prompt
        </button>
      </div>
      {notice ? (
        <div className="mt-3 flex items-center gap-3 border-t border-zinc-200 pt-3 dark:border-zinc-800">
          <p role="status" className="min-w-0 flex-1 truncate text-[11px] font-medium text-zinc-700 dark:text-zinc-300">
            {notice}
          </p>
          {pendingProvider ? (
            <a
              href={destinationFor(pendingProvider, activePrompt(pendingProvider))}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${pendingProvider.label}`}
              className="shrink-0 text-[11px] font-semibold text-green-700 underline decoration-green-400 underline-offset-2 dark:text-green-400"
            >
              Open
            </a>
          ) : null}
        </div>
      ) : null}
      {manualPrompt ? (
        <textarea
          readOnly
          value={manualPrompt.text}
          rows={6}
          aria-label="Research prompt"
          className="mt-2 w-full rounded-md border border-zinc-200 bg-zinc-50 p-2 text-[11px] leading-relaxed text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200"
          onFocus={(event) => event.currentTarget.select()}
        />
      ) : null}
      {preview ? (
        <PromptPreview
          prompt={shownPrompt}
          articleTitle={study?.title ?? article?.title}
          providerLabel={pendingProvider?.label}
          onCopy={(prompt) => copyAndReport(prompt, pendingProvider ?? undefined)}
        />
      ) : null}
    </div>
  );
}

function CompactAskAi({
  placement,
  article,
  study,
  surface = "default",
}: {
  placement: PlacementId;
  article?: EditorialPromptInput;
  study?: CaseStudyPromptInput;
  surface?: "default" | "hero" | "icon" | "menu";
}) {
  const [open, setOpen] = useState(false);
  const [box, setBox] = useState<{ top: number; left: number; width: number; maxHeight?: number } | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          trackAskAiImpression(placement, "compact", subjectParams(article, study));
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [placement, article, study]);

  function place() {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const width = Math.min(360, window.innerWidth - 16);
    const left = Math.max(8, Math.min(rect.right - width, window.innerWidth - width - 8));
    if (surface === "menu") {
      const panelHeight = Math.min(480, Math.max(160, rect.top - 16));
      const top = Math.max(8, rect.top - 8 - panelHeight);
      setBox({ top, left, width, maxHeight: panelHeight });
      return;
    }
    const top = rect.bottom + 8;
    setBox({ top, left, width });
  }

  function toggle() {
    setOpen((current) => {
      const next = !current;
      if (next) {
        window.dispatchEvent(new CustomEvent("ask-ai:open", { detail: placement }));
        trackAskAi("ask_ai_menu_open", {
          placement,
          ...subjectParams(article, study),
          component_variant: "compact",
          page_path: window.location.pathname,
        });
      }
      return next;
    });
  }

  useEffect(() => {
    if (!open) return;
    place();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    const onOther = (event: Event) => {
      if ((event as CustomEvent<string>).detail !== placement) setOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (triggerRef.current?.contains(target) || panelRef.current?.contains(target)) return;
      setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", place);
    document.addEventListener("scroll", place, true);
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("ask-ai:open", onOther);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", place);
      document.removeEventListener("scroll", place, true);
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("ask-ai:open", onOther);
    };
  }, [open, placement]);

  useEffect(() => {
    if (open && box) panelRef.current?.focus();
  }, [open, box]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={toggle}
        aria-label={surface === "icon" ? "Ask AI" : undefined}
        className={
          surface === "menu"
            ? "flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm font-medium text-zinc-800 hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 dark:text-zinc-100 dark:hover:bg-zinc-800"
            : surface === "icon"
            ? `flex h-10 w-10 items-center justify-center rounded-md border bg-white text-zinc-900 transition-colors hover:border-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:border-zinc-600 ${
                open
                  ? "border-green-400"
                  : "border-zinc-200 dark:border-zinc-700"
              }`
            : surface === "hero"
            ? "inline-flex h-9 w-9 items-center justify-center gap-1.5 rounded-md border border-white/20 bg-white/90 px-0 text-[11px] font-semibold text-zinc-900 shadow-lg backdrop-blur-sm hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 dark:border-zinc-700/50 dark:bg-zinc-900/90 dark:text-zinc-50 dark:hover:bg-zinc-900 md:h-8 md:w-auto md:px-2.5"
            : `flex h-8 items-center gap-1.5 rounded-md border bg-white px-2.5 text-[11px] font-semibold text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100 ${
                open
                  ? "border-green-400 text-zinc-900 dark:text-zinc-100"
                  : "border-zinc-200 dark:border-zinc-800"
              }`
        }
      >
        <IconSparkles size={surface === "icon" ? 18 : surface === "menu" ? 18 : 14} stroke={1.75} aria-hidden="true" />
        {surface === "icon" ? null : surface === "menu" ? (
          "Ask AI"
        ) : (
          <>
            <span className={surface === "hero" ? "max-md:sr-only" : undefined}>Ask AI</span>
            <IconChevronDown size={12} stroke={1.75} aria-hidden="true" className={`${open ? "rotate-180" : ""} ${surface === "hero" ? "max-md:hidden" : ""}`} />
          </>
        )}
      </button>
      {open && box
        ? createPortal(
            <div
              ref={panelRef}
              id={panelId}
              role="dialog"
              aria-modal="false"
              aria-label={study ? `Analyse ${study.title} with AI` : article ? `Discuss ${article.title} with AI` : "Explore my profile with AI"}
              tabIndex={-1}
              style={{ top: box.top, left: box.left, width: box.width, maxHeight: box.maxHeight ? `${box.maxHeight}px` : `calc(100vh - ${box.top + 8}px)` }}
              className="fixed z-[70] overflow-auto rounded-md border border-zinc-200 bg-white p-3 text-left shadow-lg focus-visible:outline-none dark:border-zinc-800 dark:bg-zinc-900"
            >
              <ProviderPanel placement={placement} variant="compact" article={article} study={study} />
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}

function ExpandedAskAi({
  placement,
  article,
  study,
}: {
  placement: PlacementId;
  article?: EditorialPromptInput;
  study?: CaseStudyPromptInput;
}) {
  const config = placements[placement];
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          trackAskAiImpression(placement, "expanded", subjectParams(article, study));
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [placement, article, study]);

  if (!("heading" in config) || !config.heading || !("description" in config)) return null;

  return (
    <section
      ref={rootRef}
      className={placement === "media" ? "mt-14 scroll-mt-8" : "mt-10 scroll-mt-8"}
      aria-labelledby={`${placement}-ask-ai`}
    >
      <h2
        id={`${placement}-ask-ai`}
        className={
          placement === "media"
            ? "text-xl font-semibold"
            : "text-lg font-semibold text-zinc-900 dark:text-zinc-50"
        }
      >
        {config.heading}
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{config.description}</p>
      <div className="mt-4 max-w-xl rounded-md border border-zinc-200 p-3 dark:border-zinc-800">
        <ProviderPanel placement={placement} variant="expanded" article={article} study={study} />
      </div>
    </section>
  );
}

export function AskAi({
  placement,
  article,
  study,
  surface = "default",
}: {
  placement: PlacementId;
  article?: EditorialPromptInput;
  study?: CaseStudyPromptInput;
  surface?: "default" | "hero" | "icon" | "menu";
}) {
  const config = placements[placement];
  if (!config.active) return null;
  if (config.contentType === "article" && !article) return null;
  if (config.contentType === "case_study" && !study) return null;
  if (config.variant === "compact" || surface !== "default") {
    return <CompactAskAi placement={placement} article={article} study={study} surface={surface} />;
  }
  return <ExpandedAskAi placement={placement} article={article} study={study} />;
}
