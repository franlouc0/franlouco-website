"use client";

type Params = Record<string, string>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Sends a generic event only when the existing gtag function is already on the page. */
export function trackMediaEvent(name: string, params: Params) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}
