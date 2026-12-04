"use client";

type AskAiEvent =
  | "ask_ai_impression"
  | "ask_ai_menu_open"
  | "ask_ai_prompt_preview"
  | "ask_ai_click"
  | "ask_ai_prompt_copy"
  | "ask_ai_copy_error";

type AskAiParams = Record<string, string>;

const seen = new Set<string>();

function pagePath(): string {
  if (typeof window === "undefined") return "";
  return window.location.pathname;
}

/** Sends an event only when the existing gtag function is already on the page. */
export function trackAskAi(name: AskAiEvent, params: AskAiParams) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  const payload: AskAiParams = { ...params };
  if (!payload.page_path) payload.page_path = pagePath();
  window.gtag("event", name, payload);
}

/** One impression per placement for this page load. */
export function trackAskAiImpression(placement: string, variant: string, extra: AskAiParams = {}) {
  const key = `impression:${placement}:${extra.work_id ?? extra.article_id ?? "profile"}`;
  if (seen.has(key)) return;
  seen.add(key);
  trackAskAi("ask_ai_impression", {
    placement,
    content_type: extra.content_type ?? "profile",
    prompt_id: extra.prompt_id ?? "executive_profile",
    prompt_version: extra.prompt_version ?? "v1.1",
    component_variant: variant,
    ...extra,
  });
}
