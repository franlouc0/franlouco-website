"use client";

import { useMemo, useState } from "react";

const PRODUCT = [
  { id: "problem", label: "Meaningful customer problem", question: "Potential customers recognise a meaningful problem." },
  { id: "pay", label: "Willingness to use or pay", question: "Intended customers have demonstrated willingness to use or pay for the product." },
  { id: "value", label: "Continued customer value", question: "There is evidence that customers receive continued or repeat value appropriate to the product." },
] as const;

const DISTRIBUTION = [
  { id: "access", label: "Defined customer access", question: "We can identify and reach a defined customer segment." },
  { id: "repeat", label: "Repeated acquisition activity", question: "Our acquisition mechanism has produced relevant customer activity more than once." },
  { id: "economics", label: "Commercial acquisition economics", question: "We have evidence that acquisition effort and costs may be commercially sustainable." },
] as const;

const QUESTIONS = [...PRODUCT, ...DISTRIBUTION];
const STATUSES = ["Supporting evidence available", "Partial or uncertain evidence", "Evidence not established", "Not assessed"] as const;
type Status = (typeof STATUSES)[number];
const LEVELS = ["Limited", "Stronger", "Not yet established"] as const;
type Level = (typeof LEVELS)[number];

const INITIAL: Record<string, Status> = Object.fromEntries(QUESTIONS.map((item) => [item.id, "Not assessed"]));

function conditionFor(product: Level, distribution: Level) {
  if (product === "Not yet established" || distribution === "Not yet established") {
    return {
      title: "Further assessment required",
      detail: "Establish the current strength of product and distribution evidence before selecting an operating condition.",
    };
  }
  if (product === "Limited" && distribution === "Limited") {
    return {
      title: "Market learning",
      detail: "Investigate customer problems, test the proposition and establish plausible customer access before committing substantial additional resources.",
    };
  }
  if (product === "Limited" && distribution === "Stronger") {
    return {
      title: "Product validation",
      detail: "Use existing customer access to investigate utility, willingness to pay and continued product value.",
    };
  }
  if (product === "Stronger" && distribution === "Limited") {
    return {
      title: "Distribution testing",
      detail: "Focus on reaching suitable customers repeatedly. Prioritise appropriate commercial experiments over unnecessary development work.",
    };
  }
  return {
    title: "Evaluate expansion",
    detail: "Assess evidence quality, retention, acquisition economics and operational capacity before increasing investment.",
  };
}

function gapsFor(items: readonly { id: string; label: string }[], answers: Record<string, Status>, level: Level) {
  const open = items.filter((item) => answers[item.id] !== "Supporting evidence available");
  return level === "Stronger" && open.length > 0;
}

function summaryFor(answers: Record<string, Status>, product: Level, distribution: Level) {
  const line = (item: { label: string; id: string }, index: number) => `${index + 1}. ${item.label}: ${answers[item.id]}`;
  const condition = conditionFor(product, distribution);
  const gaps = QUESTIONS.filter((item) => answers[item.id] !== "Supporting evidence available");
  const levelLabel = (level: Level) => (level === "Not yet established" ? "Not established" : level);
  return [
    "# Build-Distribution Assessment",
    "",
    "## Product evidence",
    "",
    ...PRODUCT.map(line),
    "",
    "Product evidence classification:",
    "",
    levelLabel(product),
    "",
    "## Distribution evidence",
    "",
    ...DISTRIBUTION.map(line),
    "",
    "Distribution evidence classification:",
    "",
    levelLabel(distribution),
    "",
    "## Preliminary operating condition",
    "",
    condition.title,
    "",
    "## Evidence gaps",
    "",
    gaps.length ? gaps.map((item) => `- ${item.label}: ${answers[item.id]}`).join("\n") : "- None",
    "",
    "## Proposed next investigation",
    "",
    condition.detail,
    "",
    "This is an illustrative self-assessment. It does not establish product-market fit, commercial sustainability or approval to increase investment.",
  ].join("\n");
}

export function DistributionAssessment() {
  const [answers, setAnswers] = useState<Record<string, Status>>(INITIAL);
  const [product, setProduct] = useState<Level>("Not yet established");
  const [distribution, setDistribution] = useState<Level>("Not yet established");
  const [notice, setNotice] = useState("");
  const [fallback, setFallback] = useState("");

  const answered = QUESTIONS.filter((item) => answers[item.id] !== "Not assessed").length;
  const condition = conditionFor(product, distribution);
  const productConflict = gapsFor(PRODUCT, answers, product);
  const distributionConflict = gapsFor(DISTRIBUTION, answers, distribution);
  const open = useMemo(
    () => QUESTIONS.filter((item) => answers[item.id] === "Not assessed" || answers[item.id] === "Partial or uncertain evidence" || answers[item.id] === "Evidence not established"),
    [answers]
  );

  async function copySummary() {
    const text = summaryFor(answers, product, distribution);
    try {
      await navigator.clipboard.writeText(text);
      setFallback("");
      setNotice("Assessment summary copied.");
    } catch {
      setNotice("");
      setFallback(text);
    }
  }

  function reset() {
    setAnswers(INITIAL);
    setProduct("Not yet established");
    setDistribution("Not yet established");
    setNotice("");
    setFallback("");
  }

  function setAnswer(id: string, status: Status) {
    setAnswers((current) => ({ ...current, [id]: status }));
    setNotice("");
  }

  return (
    <section className="my-8 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50 sm:p-6" aria-labelledby="distribution-assessment-title">
      <h3 id="distribution-assessment-title" className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
        Where should your startup invest next?
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        Assess the available evidence about your product and distribution. Base the answers on observations rather than expectations. Nothing is stored or sent. A matrix condition is not approval to expand the business.
      </p>
      <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400" aria-live="polite">
        {answered} of 6 questions assessed. Unanswered questions stay out of the result until you classify each dimension yourself.
      </p>
      <div className="mt-4 space-y-5">
        <fieldset className="space-y-4">
          <legend className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Product evidence</legend>
          {PRODUCT.map((item, index) => (
            <Question key={item.id} index={index + 1} item={item} value={answers[item.id]} onChange={setAnswer} />
          ))}
          <LevelField legend="Product evidence classification" name="product-level" value={product} onChange={setProduct} />
        </fieldset>
        <fieldset className="space-y-4">
          <legend className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Distribution evidence</legend>
          {DISTRIBUTION.map((item, index) => (
            <Question key={item.id} index={index + 1} item={item} value={answers[item.id]} onChange={setAnswer} />
          ))}
          <LevelField legend="Distribution evidence classification" name="distribution-level" value={distribution} onChange={setDistribution} />
        </fieldset>
      </div>
      <div className="mt-6 grid gap-2 sm:grid-cols-2" aria-hidden="true">
        {["Product validation", "Evaluate expansion", "Market learning", "Distribution testing"].map((title) => (
          <p key={title} className={`rounded-md border px-3 py-2 text-xs ${condition.title === title ? "border-green-400 bg-green-400/10 font-semibold text-zinc-900 dark:text-zinc-50" : "border-zinc-200 text-zinc-500 dark:border-zinc-700"}`}>
            {title}
          </p>
        ))}
      </div>
      <div className="mt-4 rounded-md border border-zinc-200 bg-white p-3 text-sm text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300" aria-live="polite">
        <p className="font-semibold text-zinc-900 dark:text-zinc-50">Current matrix condition: {condition.title}</p>
        <p className="mt-1">{condition.detail}</p>
        {productConflict ? (
          <p className="mt-3">The product classification is stronger than some of the product answers. Unanswered, partial or unsupported questions still need review. The classification has not been overridden.</p>
        ) : null}
        {distributionConflict ? (
          <p className="mt-3">The distribution classification is stronger than some of the distribution answers. Unanswered, partial or unsupported questions still need review. The classification has not been overridden.</p>
        ) : null}
        <p className="mt-3 font-semibold text-zinc-900 dark:text-zinc-50">Unanswered or uncertain evidence</p>
        {open.length ? (
          <ul className="mt-1 space-y-1">
            {open.map((item) => (
              <li key={item.id}>{item.label}: {answers[item.id]}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-1">None recorded. This is not approval to increase investment.</p>
        )}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={copySummary} className="h-9 rounded-md border border-zinc-900 bg-zinc-900 px-3 text-xs font-semibold text-white dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-900">
          Copy assessment summary
        </button>
        <button type="button" onClick={reset} className="h-9 rounded-md border border-zinc-300 px-3 text-xs font-semibold text-zinc-700 dark:border-zinc-700 dark:text-zinc-300">
          Reset assessment
        </button>
      </div>
      {notice ? <p className="mt-3 text-sm text-green-700 dark:text-green-400" role="status">{notice}</p> : null}
      {fallback ? (
        <div className="mt-3">
          <p className="mb-2 text-sm text-zinc-600 dark:text-zinc-400">Copying to the clipboard was not available. The summary is below so you can select it.</p>
          <textarea readOnly value={fallback} rows={16} className="w-full rounded-md border border-zinc-300 bg-white p-3 text-xs text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200" />
        </div>
      ) : null}
    </section>
  );
}

function Question({
  index,
  item,
  value,
  onChange,
}: {
  index: number;
  item: { id: string; label: string; question: string };
  value: Status;
  onChange: (id: string, status: Status) => void;
}) {
  return (
    <fieldset className="rounded-md border border-zinc-200 p-3 dark:border-zinc-700">
      <legend className="px-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">{index}. {item.label}</legend>
      <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">{item.question}</p>
      <div className="flex flex-col gap-2">
        {STATUSES.map((status) => (
          <label key={status} className="flex cursor-pointer items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
            <input type="radio" name={`distribution-${item.id}`} value={status} checked={value === status} onChange={() => onChange(item.id, status)} />
            <span>{status}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function LevelField({
  legend,
  name,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  value: Level;
  onChange: (level: Level) => void;
}) {
  return (
    <fieldset className="rounded-md border border-zinc-200 p-3 dark:border-zinc-700">
      <legend className="px-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-3">
        {LEVELS.map((level) => (
          <label key={level} className="flex cursor-pointer items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
            <input type="radio" name={name} value={level} checked={value === level} onChange={() => onChange(level)} />
            <span>{level}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
