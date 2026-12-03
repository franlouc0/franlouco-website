"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ContactModal } from "@/components/contact-modal";
import { SiteSidebar } from "@/components/site-sidebar";
import { MediaContactContext, MediaKitViewEvent } from "@/components/media-kit-controls";
import { trackMediaEvent } from "@/lib/media-analytics";

export function MediaKitShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  function openContact() {
    trackMediaEvent("media_contact_click", { contact_type: "contact_form", page_path: "/media" });
    setOpen(true);
  }

  return (
    <MediaContactContext.Provider value={openContact}>
      <MediaKitViewEvent />
      <main className="flex min-h-screen flex-col bg-zinc-50 text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50 lg:h-screen lg:flex-row lg:overflow-hidden">
        <SiteSidebar onContact={openContact} />
        <article className="min-w-0 flex-1 overflow-y-auto px-6 pb-16 pt-6 lg:p-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
          >
            <ArrowLeft className="h-3 w-3" />
            Back
          </Link>
          {children}
        </article>
      </main>
      <ContactModal isOpen={open} onClose={() => setOpen(false)} />
    </MediaContactContext.Provider>
  );
}
