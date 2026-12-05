"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ContactModal } from "@/components/contact-modal";
import { PhonePageActions } from "@/components/story-toolbar";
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
        <article className="min-w-0 flex-1 lg:overflow-y-auto">
          <PhonePageActions placement="media" shareTitle="Media Kit & Speaker Profile" />
          <div className="sticky top-0 z-20 hidden bg-zinc-50/85 px-6 pb-4 pt-6 backdrop-blur-md dark:bg-zinc-950/85 md:block lg:px-8 lg:pt-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/90 px-3 py-2 text-xs text-zinc-900 shadow-lg backdrop-blur-sm transition-all hover:bg-white dark:border-zinc-700/50 dark:bg-zinc-900/90 dark:text-zinc-50 dark:hover:bg-zinc-900"
            >
              <ArrowLeft className="h-3 w-3" />
              Back
            </Link>
          </div>
          <div className="px-6 pb-6 pt-[calc(4.25rem+env(safe-area-inset-top))] md:pt-0 lg:px-8 lg:pb-8">{children}</div>
        </article>
      </main>
      <ContactModal isOpen={open} onClose={() => setOpen(false)} />
    </MediaContactContext.Provider>
  );
}
