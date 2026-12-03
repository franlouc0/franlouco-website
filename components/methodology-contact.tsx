"use client";

import { useState } from "react";
import { ContactModal } from "@/components/contact-modal";

export function MethodologyContact() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-6">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-12 items-center gap-2 rounded-md bg-green-400 px-6 text-sm font-semibold text-zinc-900 hover:bg-green-500"
        aria-label="Open contact form to work together"
      >
        Let&apos;s work together
      </button>
      <ContactModal isOpen={open} onClose={() => setOpen(false)} />
    </div>
  );
}
