"use client";

import { useMemo, useState } from "react";

const DIMENSIONS = [
  {
    id: "market",
    label: "Market and customer",
    question: "Do we have reliable evidence of who needs our product and why?",
  },
  {
    id: "product",
    label: "Product value",
    question: "Can intended customers successfully experience the promised value?",
  },
  {
    id: "positioning",
    label: "Positioning",
    question: "Do we understand why customers choose us over relevant alternatives?",
  },
  {
    id: "commercial",
    label: "Commercial model",
    question: "Do we understand our revenue model and the economics of delivering the product?",
  },
  {
    id: "distribution",
    label: "Distribution",
    question: "Can we repeatedly reach suitable potential customers?",
  },
  {
    id: "retention",
    label: "Activation and retention",
    question: "Do we have evidence that customers receive and continue receiving meaningful value?",
  },
  {
    id: "operations",
    label: "Operations",
    question: "Can our organisation reliably execute its current strategic priorities?",
  },
  {
    id: "measurement",
    label: "Measurement",
    question: "Can we evaluate outcomes using sufficiently reliable business information?",
  },
] as const;

const STATUSES = [
  "Supporting evidence available",
  "Further evidence required",
  "Material concern identified",
  "Not assessed",
] as const;

type Status = (typeof STATUSES)[number];

const INITIAL: Record<string, Status> = Object.fromEntries(
  DIMENSIONS.map((dimension) => [dimension.id, "Not assessed"])
);

function summaryFor(answers: Record<string, Status>) {
  const lines = DIMENSIONS.map(
    (dimension, index) => `${index + 1}. ${dimension.label}: ${answers[dimension.id]}`
  );
  const concerns = DIMENSIONS.filter((dimension) => answers[dimension.id] === "Material concern identified");
  const gaps = DIMENSIONS.filter((dimension) => answers[dimension.id] === "Further evidence required");
  const concernLines = concerns.length ? concerns.map((dimension) => `- ${dimension.label}`).join("\n") : "- None selected";
  const gapLines = gaps.length ? gaps.map((dimension) => `- ${dimension.label}`).join("\n") : "- None selected";
  return [
    "# Initial Business Audit",
    "",
    "Business assessment dimensions:",
    "",
    ...lines,
    "",
    "Areas requiring investigation:",
    "",
    concernLines,
    "",
    "Evidence gaps:",
    "",
    gapLines,
    "",
    "This is an illustrative qualitative self-assessment. Review the supporting evidence, business impact, dependencies and urgency before committing resources.",
  ].join("\n");
}

export function AuditAssessment() {
  const [answers, setAnswers] = useState<Record<string, Status>>(INITIAL);
  const [notice, setNotice] = useState("");
  const [fallback, setFallback] = useState("");

  const counts = useMemo(() => {
    const values = Object.values(answers);
    return {
      assessed: values.filter((status) => status !== "Not assessed").length,
      supporting: values.filter((status) => status === "Supporting evidence available").length,
      further: values.filter((status) => status === "Further evidence required").length,
      concerns: values.filter((status) => status === "Material concern identified").length,
    };
  }, [answers]);

  const concerns = DIMENSIONS.filter((dimension) => answers[dimension.id] === "Material concern identified");
  const gaps = DIMENSIONS.filter((dimension) => answers[dimension.id] === "Further evidence required");

  async function copySummary() {
    const text = summaryFor(answers);
    try {
      await navigator.clipboard.writeText(text);
      setFallback("");
      setNotice("Summary copied.");
    } catch {
      setNotice("");
      setFallback(text);
    }
  }

  function reset() {
    setAnswers(INITIAL);
    setNotice("");
    setFallback("");
  }

  return (
    <section className="my-8 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50 sm:p-6" aria-labelledby="audit-assessment-title">
      <h3 id="audit-assessment-title" className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
        Assess your technology business
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        Review each business dimension using the evidence currently available. Nothing is stored, sent or scored. A single material concern may outweigh several otherwise healthy dimensions.
      </p>
      <div className="mt-6 space-y-5">
        {DIMENSIONS.map((dimension, index) => (
          <fieldset key={dimension.id} className="rounded-md border border-zinc-200 p-3 dark:border-zinc-700">
            <legend className="px-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              {index + 1}. {dimension.label}
            </legend>
            <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">{dimension.question}</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {STATUSES.map((status) => (
                <label key={status} className="flex cursor-pointer items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <input
                    type="radio"
                    name={`audit-${dimension.id}`}
                    value={status}
                    checked={answers[dimension.id] === status}
                    onChange={() => {
                      setAnswers((current) => ({ ...current, [dimension.id]: status }));
                      setNotice("");
                    }}
                    className="mt-1"
                  />
                  <span>{status}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-4" aria-live="polite">
        {[
          ["Assessed", counts.assessed],
          ["Supporting evidence", counts.supporting],
          ["Further evidence", counts.further],
          ["Material concerns", counts.concerns],
        ].map(([label, value]) => (
          <p key={label} className="rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950">
            <span className="block text-[11px] font-semibold uppercase tracking-wide text-zinc-500">{label}</span>
            <span className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{value}</span>
          </p>
        ))}
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Areas requiring investigation</p>
          <ul className="mt-2 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
            {concerns.length ? concerns.map((dimension) => <li key={dimension.id}>{dimension.label}</li>) : <li>None selected</li>}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Evidence gaps</p>
          <ul className="mt-2 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
            {gaps.length ? gaps.map((dimension) => <li key={dimension.id}>{dimension.label}</li>) : <li>None selected</li>}
          </ul>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={copySummary}
          className="h-9 rounded-md border border-zinc-900 bg-zinc-900 px-3 text-xs font-semibold text-white dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-900"
        >
          Copy assessment summary
        </button>
        <button
          type="button"
          onClick={reset}
          className="h-9 rounded-md border border-zinc-300 px-3 text-xs font-semibold text-zinc-700 dark:border-zinc-700 dark:text-zinc-300"
        >
          Reset assessment
        </button>
      </div>
      {notice ? (
        <p className="mt-3 text-sm text-green-700 dark:text-green-400" role="status">
          {notice}
        </p>
      ) : null}
      {fallback ? (
        <div className="mt-3">
          <p className="mb-2 text-sm text-zinc-600 dark:text-zinc-400">
            Copying to the clipboard was not available. The summary is below so you can select it.
          </p>
          <textarea readOnly value={fallback} rows={12} className="w-full rounded-md border border-zinc-300 bg-white p-3 text-xs text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200" />
        </div>
      ) : null}
    </section>
  );
}
