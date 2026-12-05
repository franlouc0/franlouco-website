"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Check, Share2 } from "lucide-react";
import { AskAi } from "@/components/ask-ai";
import type { PlacementId } from "@/lib/ask-ai";

const barClass =
  "fixed right-3 top-[env(safe-area-inset-top)] z-50 flex h-14 items-center gap-1.5 md:absolute md:right-auto md:top-16 md:left-6 md:z-30 md:h-auto md:max-w-[calc(100%-3rem)] md:flex-wrap md:gap-2 lg:top-8 lg:left-8";

export function StoryToolbar({ children }: { children: ReactNode }) {
  const [phone, setPhone] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const query = window.matchMedia("(max-width: 767px)");
    const apply = () => setPhone(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  const bar = <div className={barClass}>{children}</div>;
  if (phone && mounted) return createPortal(bar, document.body);
  return bar;
}

const phoneBarClass =
  "fixed right-3 top-[env(safe-area-inset-top)] z-50 flex h-14 items-center gap-1.5";

export function PhoneToolbar({ children }: { children: ReactNode }) {
  const [phone, setPhone] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const query = window.matchMedia("(max-width: 767px)");
    const apply = () => setPhone(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  if (!phone || !mounted) return null;
  return createPortal(<div className={phoneBarClass}>{children}</div>, document.body);
}

const phoneIconButton =
  "inline-flex h-9 w-9 items-center justify-center gap-2 rounded-md border border-white/20 bg-white/90 px-0 py-2 text-xs text-zinc-900 shadow-lg backdrop-blur-sm transition-all hover:bg-white dark:border-zinc-700/50 dark:bg-zinc-900/90 dark:text-zinc-50 dark:hover:bg-zinc-900";

export function PhonePageActions({ placement, shareTitle }: { placement: PlacementId; shareTitle: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: shareTitle, url });
        return;
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <PhoneToolbar>
      <button
        type="button"
        onClick={share}
        className={phoneIconButton}
        aria-label={copied ? "Link copied" : "Copy link to share"}
      >
        {copied ? <Check className="h-3 w-3" /> : <Share2 className="h-3 w-3" />}
        <span className="sr-only">{copied ? "Copied" : "Share"}</span>
      </button>
      <AskAi placement={placement} surface="hero" />
    </PhoneToolbar>
  );
}
