"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { MEDIA_KIT_VERSION } from "@/lib/media-kit";
import { trackMediaEvent } from "@/lib/media-analytics";

let mediaViewSent = false;

export const MediaContactContext = createContext<(() => void) | null>(null);

export function MediaEnquiryButton() {
  const open = useContext(MediaContactContext);
  return (
    <button
      type="button"
      onClick={() => open?.()}
      className="rounded-md bg-green-400 px-3 py-2 text-sm font-semibold text-zinc-950"
    >
      Get in touch
    </button>
  );
}

export function MediaKitViewEvent() {
  useEffect(() => {
    if (mediaViewSent) return;
    mediaViewSent = true;
    trackMediaEvent("media_kit_view", { page_path: "/media", content_version: MEDIA_KIT_VERSION });
  }, []);
  return null;
}

export function CopyTextButton({
  text,
  idleLabel,
  bioType,
}: {
  text: string;
  idleLabel: string;
  bioType?: string;
}) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
      if (bioType) {
        trackMediaEvent("bio_copy", { bio_type: bioType, page_path: "/media" });
      }
      window.setTimeout(() => setState("idle"), 2000);
    } catch {
      setState("failed");
    }
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={copy}
        className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm text-zinc-800 hover:border-green-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400 dark:border-zinc-700 dark:text-zinc-100"
      >
        {state === "copied" ? "Copied" : idleLabel}
      </button>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400" aria-live="polite">
        {state === "copied"
          ? "Copied."
          : state === "failed"
            ? "Copying was not available. Select the text below instead."
            : ""}
      </p>
    </div>
  );
}

export function TrackedExternalLink({
  href,
  children,
  publisherSlug,
  referenceType,
}: {
  href: string;
  children: React.ReactNode;
  publisherSlug: string;
  referenceType: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-green-700 underline decoration-green-400 underline-offset-2 dark:text-green-400"
      onClick={() =>
        trackMediaEvent("media_reference_click", {
          reference_type: referenceType,
          publisher_slug: publisherSlug,
          page_path: "/media",
        })
      }
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

const pdfActionClass =
  "inline-flex min-h-11 items-center justify-center rounded-md border border-zinc-300 px-3 py-2 text-sm font-semibold text-zinc-900 hover:border-green-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400 dark:border-zinc-700 dark:text-zinc-50";

export function PdfResourceActions({
  href,
  filename,
  resourceId,
  orientation,
  contentVersion,
}: {
  href: string;
  filename: string;
  resourceId: string;
  orientation: string;
  contentVersion: string;
}) {
  const params = {
    page_path: "/media",
    resource_id: resourceId,
    file_format: "pdf",
    orientation,
    content_version: contentVersion,
  };

  return (
    <div className="mt-4 flex flex-wrap gap-2">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={pdfActionClass}
        onClick={() => trackMediaEvent("media_pdf_view_click", params)}
      >
        View PDF
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      <a
        href={href}
        download={filename}
        className={pdfActionClass}
        onClick={() => trackMediaEvent("media_pdf_download", params)}
      >
        Download PDF
      </a>
    </div>
  );
}

export function TrackedProfileLink({ href, label, contactType }: { href: string; label: string; contactType: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-green-700 underline decoration-green-400 underline-offset-2 dark:text-green-400"
      onClick={() => trackMediaEvent("media_contact_click", { contact_type: contactType, page_path: "/media" })}
    >
      {label}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
