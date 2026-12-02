"use client";

import { useMemo, useState } from "react";

const QUESTIONS = [
  { id: "problem", label: "Problem", question: "Is there a clearly defined customer or business problem?" },
  { id: "evidence", label: "Evidence", question: "Is there relevant evidence that the problem matters?" },
  { id: "outcome", label: "Outcome", question: "Is the intended improvement clearly defined?" },
  { id: "alternatives", label: "Alternatives", question: "Have smaller or simpler interventions been considered?" },
  { id: "commitment", label: "Total commitment", question: "Are the implementation and ongoing ownership requirements understood?" },
  { id: "fit", label: "Strategic fit", question: "Does the capability support the current product direction?" },
  { id: "review", label: "Review criteria", question: "Can its contribution be evaluated after implementation?" },
] as const;

const STATUSES = ["Yes", "Uncertain", "No", "Not assessed"] as const;
type Status = (typeof STATUSES)[number];

const EVIDENCE = ["Limited", "Stronger", "Not yet established"] as const;
const COMMITMENT = ["Limited and relatively reversible", "Substantial or difficult to reverse", "Not yet established"] as const;
type Evidence = (typeof EVIDENCE)[number];
type Commitment = (typeof COMMITMENT)[number];

const INITIAL: Record<string, Status> = Object.fromEntries(QUESTIONS.map((item) => [item.id, "Not assessed"]));

function conditionFor(evidence: Evidence, commitment: Commitment) {
  if (evidence === "Not yet established" || commitment === "Not yet established") {
    return {
      title: "Further assessment required",
      detail: "Establish the strength of intervention evidence and the scale of continuing commitment before selecting an investment condition.",
    };
  }
  if (evidence === "Limited" && commitment.startsWith("Limited")) {
    return {
      title: "Experiment",
      detail: "Consider a limited experiment to investigate the opportunity before accepting a permanent product commitment.",
    };
  }
  if (evidence === "Stronger" && commitment.startsWith("Limited")) {
    return {
      title: "Build selectively",
      detail: "The proposed intervention may deserve implementation, subject to the remaining considerations, business priorities and material risks.",
    };
  }
  if (evidence === "Limited") {
    return {
      title: "Validate first",
      detail: "Investigate customer requirements and test alternatives before accepting a substantial continuing commitment.",
    };
  }
  return {
    title: "Evaluate strategic investment",
    detail: "Assess the wider business case, technical dependencies, resources and long-term ownership requirements before proceeding.",
  };
}

function summaryFor(name: string, answers: Record<string, Status>, evidence: Evidence, commitment: Commitment) {
  const lines = QUESTIONS.map((item, index) => `${index + 1}. ${item.label}: ${answers[item.id]}`);
  const review = QUESTIONS.filter((item) => answers[item.id] === "Uncertain" || answers[item.id] === "No");
  const missing = QUESTIONS.filter((item) => answers[item.id] === "Not assessed");
  const condition = conditionFor(evidence, commitment);
  const list = (items: readonly { label: string }[], empty: string) =>
    items.length ? items.map((item) => `- ${item.label}`).join("\n") : `- ${empty}`;
  return [
    "# Feature Decision Record",
    "",
    `Proposed capability:`,
    "",
    name.trim() || "Not specified",
    "",
    "## Assessment",
    "",
    ...lines,
    "",
    "## Investment considerations",
    "",
    `Supporting evidence for the proposed intervention: ${evidence === "Not yet established" ? "Not established" : evidence}`,
    "",
    `Continuing feature commitment: ${commitment === "Not yet established" ? "Not established" : commitment.startsWith("Limited") ? "Limited" : "Substantial"}`,
    "",
    `Preliminary investment condition: ${condition.title}`,
    "",
    "## Considerations requiring further review",
    "",
    list(review, "None"),
    "",
    "## Information still required",
    "",
    list(missing, "None"),
    "",
    "## Additional decision record fields",
    "",
    "Target users:",
    "",
    "[To be completed]",
    "",
    "Supporting evidence and source:",
    "",
    "[To be completed]",
    "",
    "Intended outcome:",
    "",
    "[To be completed]",
    "",
    "Alternatives considered:",
    "",
    "[To be completed]",
    "",
    "Accountable owner:",
    "",
    "[To be completed]",
    "",
    "Evaluation criteria:",
    "",
    "[To be completed]",
    "",
    "Review point:",
    "",
    "[To be completed]",
    "",
    "Final decision and reasoning:",
    "",
    "[To be completed]",
    "",
    "This is an illustrative qualitative assessment. Review mandatory requirements, evidence, risks, dependencies and wider business priorities before committing resources.",
  ].join("\n");
}

export function FeatureAssessment() {
  const [name, setName] = useState("");
  const [answers, setAnswers] = useState<Record<string, Status>>(INITIAL);
  const [evidence, setEvidence] = useState<Evidence>("Not yet established");
  const [commitment, setCommitment] = useState<Commitment>("Not yet established");
  const [notice, setNotice] = useState("");
  const [fallback, setFallback] = useState("");

  const answered = QUESTIONS.filter((item) => answers[item.id] !== "Not assessed").length;
  const review = useMemo(
    () => QUESTIONS.filter((item) => answers[item.id] === "Uncertain" || answers[item.id] === "No" || answers[item.id] === "Not assessed"),
    [answers]
  );
  const condition = conditionFor(evidence, commitment);

  async function copyRecord() {
    const text = summaryFor(name, answers, evidence, commitment);
    try {
      await navigator.clipboard.writeText(text);
      setFallback("");
      setNotice("Feature decision record copied.");
    } catch {
      setNotice("");
      setFallback(text);
    }
  }

  function reset() {
    setName("");
    setAnswers(INITIAL);
    setEvidence("Not yet established");
    setCommitment("Not yet established");
    setNotice("");
    setFallback("");
  }

  return (
    <section className="my-8 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50 sm:p-6" aria-labelledby="feature-assessment-title">
      <h3 id="feature-assessment-title" className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
        Should you build this feature?
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        Assess a proposed product capability before making a continuing development commitment. Nothing is stored or sent. A positive matrix condition is not approval to build. Security, accessibility, legal and contractual obligations may require action independently of the assessment result.
      </p>
      <label className="mt-4 block text-sm font-semibold text-zinc-900 dark:text-zinc-50" htmlFor="feature-name">
        Proposed feature, if you want to name it
      </label>
      <input
        id="feature-name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Automated reporting module"
        className="mt-2 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
      />
      <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400" aria-live="polite">
        {answered} of 7 considerations assessed.
      </p>
      <div className="mt-4 space-y-5">
        {QUESTIONS.map((item, index) => (
          <fieldset key={item.id} className="rounded-md border border-zinc-200 p-3 dark:border-zinc-700">
            <legend className="px-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">{index + 1}. {item.label}</legend>
            <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">{item.question}</p>
            <div className="flex flex-wrap gap-3">
              {STATUSES.map((status) => (
                <label key={status} className="flex cursor-pointer items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <input
                    type="radio"
                    name={`feature-${item.id}`}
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
        <fieldset className="rounded-md border border-zinc-200 p-3 dark:border-zinc-700">
          <legend className="px-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">Evidence for the proposed intervention</legend>
          <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">How strong is the evidence that this intervention will address the intended problem? Evidence that a problem exists is not the same thing.</p>
          <div className="flex flex-wrap gap-3">
            {EVIDENCE.map((status) => (
              <label key={status} className="flex cursor-pointer items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                <input type="radio" name="feature-intervention-evidence" value={status} checked={evidence === status} onChange={() => setEvidence(status)} />
                <span>{status}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="rounded-md border border-zinc-200 p-3 dark:border-zinc-700">
          <legend className="px-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">Continuing feature commitment</legend>
          <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">Consider maintenance, customer complexity, technical dependencies, support and potential retirement, not only development time.</p>
          <div className="flex flex-col gap-2">
            {COMMITMENT.map((status) => (
              <label key={status} className="flex cursor-pointer items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                <input type="radio" name="feature-commitment-level" value={status} checked={commitment === status} onChange={() => setCommitment(status)} />
                <span>{status}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="mt-6 rounded-md border border-zinc-200 bg-white p-3 text-sm text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300" aria-live="polite">
        <p className="font-semibold text-zinc-900 dark:text-zinc-50">{condition.title}</p>
        <p className="mt-1">{condition.detail}</p>
        <p className="mt-3 font-semibold text-zinc-900 dark:text-zinc-50">Still to review</p>
        {review.length ? (
          <ul className="mt-1 space-y-1">
            {review.map((item) => (
              <li key={item.id}>{item.label}: {answers[item.id]}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-1">None. This is not approval to build.</p>
        )}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={copyRecord} className="h-9 rounded-md border border-zinc-900 bg-zinc-900 px-3 text-xs font-semibold text-white dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-900">
          Copy feature decision record
        </button>
        <button type="button" onClick={reset} className="h-9 rounded-md border border-zinc-300 px-3 text-xs font-semibold text-zinc-700 dark:border-zinc-700 dark:text-zinc-300">
          Reset assessment
        </button>
      </div>
      {notice ? <p className="mt-3 text-sm text-green-700 dark:text-green-400" role="status">{notice}</p> : null}
      {fallback ? (
        <div className="mt-3">
          <p className="mb-2 text-sm text-zinc-600 dark:text-zinc-400">Copying to the clipboard was not available. The record is below so you can select it.</p>
          <textarea readOnly value={fallback} rows={14} className="w-full rounded-md border border-zinc-300 bg-white p-3 text-xs text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200" />
        </div>
      ) : null}
    </section>
  );
}
