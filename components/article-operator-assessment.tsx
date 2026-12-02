"use client";

import { useMemo, useState } from "react";

const QUESTIONS = [
  {
    id: "value",
    label: "Business value",
    question: "Does the opportunity support an identifiable business objective?",
  },
  {
    id: "evidence",
    label: "Supporting evidence",
    question: "Is there sufficient evidence to justify the proposed level of commitment?",
  },
  {
    id: "capacity",
    label: "Organisational capacity",
    question: "Can the company support the work without damaging more important commitments?",
  },
  {
    id: "consequences",
    label: "Consequences",
    question: "Are the material risks and the cost of reversing the decision understood?",
  },
  {
    id: "owner",
    label: "Accountable owner",
    question: "Is someone prepared and authorised to take responsibility for the outcome?",
  },
] as const;

const STATUSES = ["Yes", "Uncertain", "No", "Not assessed"] as const;
type Status = (typeof STATUSES)[number];

const INITIAL: Record<string, Status> = Object.fromEntries(QUESTIONS.map((item) => [item.id, "Not assessed"]));

function summaryFor(answers: Record<string, Status>) {
  const lines = QUESTIONS.map((item, index) => `${index + 1}. ${item.label}: ${answers[item.id]}`);
  const review = QUESTIONS.filter((item) => answers[item.id] === "Uncertain" || answers[item.id] === "No");
  const reviewLines = review.length ? review.map((item) => `- ${item.label}: ${answers[item.id]}`).join("\n") : "- None";
  return [
    "# Operator's Decision Framework",
    "",
    ...lines,
    "",
    "Considerations requiring further review:",
    "",
    reviewLines,
    "",
    "This is an illustrative qualitative check. It is not approval to proceed, and a serious risk can outweigh otherwise positive answers.",
  ].join("\n");
}

export function OperatorAssessment() {
  const [answers, setAnswers] = useState<Record<string, Status>>(INITIAL);
  const [notice, setNotice] = useState("");
  const [fallback, setFallback] = useState("");

  const review = useMemo(
    () => QUESTIONS.filter((item) => answers[item.id] === "Uncertain" || answers[item.id] === "No" || answers[item.id] === "Not assessed"),
    [answers]
  );
  const allYes = QUESTIONS.every((item) => answers[item.id] === "Yes");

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

  return (
    <section className="my-8 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50 sm:p-6" aria-labelledby="operator-assessment-title">
      <h3 id="operator-assessment-title" className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
        Should the business commit to this opportunity?
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        Consider the five questions using the evidence you have. Nothing is stored or sent. A negative answer is not automatically equal to every other negative answer, and a serious legal, security, contractual or financial risk can outweigh the rest.
      </p>
      <div className="mt-6 space-y-5">
        {QUESTIONS.map((item, index) => (
          <fieldset key={item.id} className="rounded-md border border-zinc-200 p-3 dark:border-zinc-700">
            <legend className="px-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              {index + 1}. {item.label}
            </legend>
            <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">{item.question}</p>
            <div className="flex flex-wrap gap-3">
              {STATUSES.map((status) => (
                <label key={status} className="flex cursor-pointer items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <input
                    type="radio"
                    name={`operator-${item.id}`}
                    value={status}
                    checked={answers[item.id] === status}
                    onChange={() => {
                      setAnswers((current) => ({ ...current, [item.id]: status }));
                      setNotice("");
                    }}
                  />
                  <span>{status}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="mt-6 rounded-md border border-zinc-200 bg-white p-3 text-sm text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300" aria-live="polite">
        {allYes ? (
          <p>All five considerations appear to be addressed. The opportunity may justify commitment, subject to the quality of the underlying evidence and the consequences of the decision.</p>
        ) : (
          <div>
            <p className="font-semibold text-zinc-900 dark:text-zinc-50">Further review</p>
            <ul className="mt-2 space-y-1">
              {review.map((item) => (
                <li key={item.id}>{item.label}: {answers[item.id]}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={copySummary} className="h-9 rounded-md border border-zinc-900 bg-zinc-900 px-3 text-xs font-semibold text-white dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-900">
          Copy assessment summary
        </button>
        <button
          type="button"
          onClick={() => {
            setAnswers(INITIAL);
            setNotice("");
            setFallback("");
          }}
          className="h-9 rounded-md border border-zinc-300 px-3 text-xs font-semibold text-zinc-700 dark:border-zinc-700 dark:text-zinc-300"
        >
          Reset assessment
        </button>
      </div>
      {notice ? <p className="mt-3 text-sm text-green-700 dark:text-green-400" role="status">{notice}</p> : null}
      {fallback ? (
        <div className="mt-3">
          <p className="mb-2 text-sm text-zinc-600 dark:text-zinc-400">Copying to the clipboard was not available. The summary is below so you can select it.</p>
          <textarea readOnly value={fallback} rows={10} className="w-full rounded-md border border-zinc-300 bg-white p-3 text-xs text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200" />
        </div>
      ) : null}
    </section>
  );
}
