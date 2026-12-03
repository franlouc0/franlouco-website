"use client";

import { useState } from "react";
import { FIVE_QUESTION_TEMPLATE } from "@/lib/methodology";

export function ExecutiveDecisionReviewCopy() {
  const [status, setStatus] = useState("");

  async function copyTemplate() {
    try {
      await navigator.clipboard.writeText(FIVE_QUESTION_TEMPLATE);
      setStatus("Copied.");
    } catch {
      setStatus("Copying is not available in this browser. Select the working template and copy it manually.");
    }
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={copyTemplate}
        className="rounded-md border border-zinc-300 px-3 py-2 text-xs font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 dark:border-zinc-700"
      >
        Copy working template
      </button>
      {status ? <p role="status" className="mt-3 text-sm text-zinc-700 dark:text-zinc-300">{status}</p> : null}
    </div>
  );
}
