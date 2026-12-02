"use client";

import { useMemo, useState } from "react";
import { computeNetCapacity, formatEuro, formatHours, formatPercent } from "@/lib/net-capacity";

const CAPABILITIES = [
  {
    id: "context",
    title: "Context and knowledge",
    question: "Do approved AI workflows use maintained, reliable business and customer context?",
    action: "Establish reliable information sources, ownership, access controls and maintenance requirements.",
  },
  {
    id: "intelligence",
    title: "Intelligence and interpretation",
    question: "Does the team have a repeatable way to verify and interpret AI-assisted research?",
    action: "Define source verification, evidence classification and review practices.",
  },
  {
    id: "decision",
    title: "Decision and prioritisation",
    question: "Are decision authority, commercial priorities and human accountability clearly defined?",
    action: "Establish explicit decision rights and criteria for organisational commitments.",
  },
  {
    id: "production",
    title: "Production and implementation",
    question: "Do AI-assisted deliverables meet defined quality and implementation requirements?",
    action: "Develop repeatable workflows, output standards and appropriate specialist review.",
  },
  {
    id: "governance",
    title: "Coordination and governance",
    question: "Are permissions, data handling, automation limits and responsibilities documented?",
    action: "Define approved environments, access controls, review points and intervention mechanisms.",
  },
  {
    id: "learning",
    title: "Measurement and organisational learning",
    question: "Does the organisation use verified outcomes to improve subsequent decisions?",
    action: "Connect experiment results, commercial evidence and decision records.",
  },
] as const;

const STATUSES = ["Established", "Developing or partially established", "Not established", "Not assessed"] as const;
type Status = (typeof STATUSES)[number];

const INITIAL: Record<string, Status> = Object.fromEntries(CAPABILITIES.map((item) => [item.id, "Not assessed"]));

const GOVERNANCE_WARNING =
  "Review governance, permissions and information handling before expanding AI autonomy or connecting automated workflows to consequential business activities.";

function needsAction(status: Status) {
  return status === "Developing or partially established" || status === "Not established";
}

function buildSummary(answers: Record<string, Status>) {
  const counts = {
    established: CAPABILITIES.filter((item) => answers[item.id] === "Established").length,
    developing: CAPABILITIES.filter((item) => answers[item.id] === "Developing or partially established").length,
    missing: CAPABILITIES.filter((item) => answers[item.id] === "Not established").length,
    open: CAPABILITIES.filter((item) => answers[item.id] === "Not assessed").length,
  };
  const governance = answers.governance;
  const governanceOpen = governance !== "Established";
  const lines = [
    "# AI-Assisted Growth Capability Assessment",
    "",
    ...CAPABILITIES.flatMap((item) => {
      const status = answers[item.id];
      const block = [`## ${item.title}`, "", "Status:", "", status, ""];
      if (needsAction(status)) {
        block.push("Potential next action:", "", item.action, "");
      }
      return block;
    }),
    "## Assessment summary",
    "",
    "Established capabilities:",
    "",
    String(counts.established),
    "",
    "Developing capabilities:",
    "",
    String(counts.developing),
    "",
    "Capabilities not established:",
    "",
    String(counts.missing),
    "",
    "Unassessed capabilities:",
    "",
    String(counts.open),
    "",
    "## Important unresolved considerations",
    "",
  ];
  if (governanceOpen) lines.push(GOVERNANCE_WARNING, "");
  CAPABILITIES.filter((item) => needsAction(answers[item.id])).forEach((item) => {
    lines.push(`${item.title}: ${item.action}`, "");
  });
  if (!governanceOpen && counts.developing === 0 && counts.missing === 0 && counts.open === 0) {
    lines.push(
      "All six capabilities have been reported as established. Review the underlying evidence, operating risks and business outcomes before expanding automation.",
      "",
    );
  }
  lines.push(
    "This qualitative assessment identifies potential capability gaps. It does not provide a validated maturity score or approval to automate consequential activities.",
  );
  return { counts, governanceOpen, markdown: lines.join("\n") };
}

export function GrowthCapabilityAssessment() {
  const [answers, setAnswers] = useState<Record<string, Status>>(INITIAL);
  const [notice, setNotice] = useState("");
  const [fallback, setFallback] = useState("");
  const summary = useMemo(() => buildSummary(answers), [answers]);
  const answered = CAPABILITIES.length - summary.counts.open;
  const allEstablished = summary.counts.established === CAPABILITIES.length;

  function reset() {
    setAnswers(INITIAL);
    setNotice("");
    setFallback("");
  }

  async function copySummary() {
    setNotice("");
    setFallback("");
    try {
      await navigator.clipboard.writeText(summary.markdown);
      setNotice("Assessment summary copied.");
    } catch {
      setFallback(summary.markdown);
      setNotice("Clipboard copy failed. Select the summary below.");
    }
  }

  return (
    <section className="my-8 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/40 sm:p-6" aria-labelledby="growth-assessment-title">
      <h3 id="growth-assessment-title" className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
        How capable is your AI-assisted growth function?
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        Review the six organisational capabilities using evidence from your current working processes. The responses count gaps. They are not a maturity score, and they are not stored or sent anywhere.
      </p>
      <p className="mt-4 text-sm text-zinc-700 dark:text-zinc-300" aria-live="polite">
        {answered} of 6 capabilities assessed.
        {answered === 0 ? " Review each capability to identify potential organisational gaps." : ""}
      </p>
      <div className="mt-4 space-y-4">
        {CAPABILITIES.map((item, index) => (
          <fieldset key={item.id} className="rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950">
            <legend className="px-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">{index + 1}. {item.title}</legend>
            <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">{item.question}</p>
            <div className="flex flex-col gap-2">
              {STATUSES.map((status) => (
                <label key={status} className="flex cursor-pointer items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <input
                    type="radio"
                    name={`growth-capability-${item.id}`}
                    value={status}
                    checked={answers[item.id] === status}
                    onChange={() => setAnswers((current) => ({ ...current, [item.id]: status }))}
                    className="mt-1"
                  />
                  <span>{status}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="mt-4 rounded-md border border-zinc-200 bg-white p-3 text-sm text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300" aria-live="polite">
        <p>Established: {summary.counts.established}. Developing: {summary.counts.developing}. Not established: {summary.counts.missing}. Unassessed: {summary.counts.open}.</p>
        {summary.governanceOpen ? (
          <p className="mt-3 border-l-2 border-orange-400 pl-3 font-medium text-zinc-900 dark:text-zinc-50">{GOVERNANCE_WARNING}</p>
        ) : null}
        {CAPABILITIES.filter((item) => needsAction(answers[item.id])).map((item) => (
          <p key={item.id} className="mt-3">{item.title}: {item.action}</p>
        ))}
        {allEstablished ? (
          <p className="mt-3">All six capabilities have been reported as established. Review the underlying evidence, operating risks and business outcomes before expanding automation.</p>
        ) : null}
        {answered === 0 ? <p className="mt-3">No organisational classification is shown until you assess a capability.</p> : null}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={copySummary} className="h-9 rounded-md border border-zinc-900 bg-zinc-900 px-3 text-xs font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-900">
          Copy capability assessment
        </button>
        <button type="button" onClick={reset} className="h-9 rounded-md border border-zinc-300 px-3 text-xs font-semibold text-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 dark:border-zinc-700 dark:text-zinc-300">
          Reset assessment
        </button>
      </div>
      {notice ? <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300" role="status">{notice}</p> : null}
      {fallback ? (
        <div className="mt-3">
          <label htmlFor="growth-assessment-fallback" className="mb-2 block text-sm text-zinc-600 dark:text-zinc-400">
            Copying to the clipboard was not available. Select the summary below.
          </label>
          <textarea id="growth-assessment-fallback" readOnly value={fallback} rows={16} className="w-full rounded-md border border-zinc-300 bg-white p-3 text-xs text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200" />
        </div>
      ) : null}
    </section>
  );
}

const DEFAULTS = {
  baseline: "12",
  production: "5",
  verification: "2",
  coordination: "1",
  maintenance: "0",
  repetitions: "4",
  hourlyValue: "50",
};

const FIELDS = [
  ["baseline", "Original workflow effort, hours per run", "Include the complete existing process. Suggested range 0 to 40."],
  ["production", "Revised AI-assisted production, hours per run", "Suggested range 0 to 40."],
  ["verification", "Revised human verification, hours per run", "Include correction. Suggested range 0 to 20."],
  ["coordination", "Revised coordination and handover, hours per run", "Suggested range 0 to 20."],
  ["maintenance", "Allocated workflow maintenance, hours per run", "The share of recurring maintenance for one run. Suggested range 0 to 20."],
  ["repetitions", "Workflow repetitions per month", "Suggested range 1 to 30."],
  ["hourlyValue", "Estimated hourly labour value, euros", "A valuation of time, not a cash saving. Suggested range 0 to 200."],
] as const;

type FieldId = (typeof FIELDS)[number][0];

export function NetCapacityCalculator() {
  const [values, setValues] = useState<Record<FieldId, string>>(DEFAULTS);
  const parsed = FIELDS.map(([id]) => {
    const raw = values[id].trim();
    if (raw === "") return null;
    const number = Number(raw);
    if (!Number.isFinite(number) || number < 0) return null;
    return number;
  });
  const valid = parsed.every((value) => value !== null);
  const result = valid
    ? computeNetCapacity({
        baseline: parsed[0] as number,
        production: parsed[1] as number,
        verification: parsed[2] as number,
        coordination: parsed[3] as number,
        maintenance: parsed[4] as number,
        repetitions: parsed[5] as number,
        hourlyValue: parsed[6] as number,
      })
    : null;
  const negative = result ? result.netPerRun < 0 : false;
  const scale = result ? Math.max(result.revised, parsed[0] as number, 1) : 1;

  return (
    <section className="my-8 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/40 sm:p-6" aria-labelledby="capacity-calculator-title">
      <h3 id="capacity-calculator-title" className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
        How much capacity does AI actually recover?
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        Compare the complete effort of a recurring workflow before and after AI assistance. The results are illustrative estimates from the numbers you enter. This is not a measure of actual productivity, and it is not a financial return.
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {FIELDS.map(([id, label, hint]) => (
          <label key={id} className="block text-sm text-zinc-800 dark:text-zinc-200">
            {label}
            <input
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              value={values[id]}
              onChange={(event) => setValues((current) => ({ ...current, [id]: event.target.value }))}
              className="mt-1 h-10 w-full rounded-md border border-zinc-300 bg-white px-3 text-sm text-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
            />
            <span className="mt-1 block text-xs text-zinc-500">{hint}</span>
          </label>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setValues(DEFAULTS)}
        className="mt-4 h-9 rounded-md border border-zinc-300 px-3 text-xs font-semibold text-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 dark:border-zinc-700 dark:text-zinc-300"
      >
        Reset assumptions
      </button>
      {!valid ? (
        <p className="mt-4 text-sm text-zinc-700 dark:text-zinc-300" role="status">Enter a number of zero or greater in every field. Negative and empty values are not used.</p>
      ) : result ? (
        <div className="mt-4 space-y-4" aria-live="polite">
          <div>
            <p className="text-sm text-zinc-800 dark:text-zinc-200">Original effort per run: {formatHours(parsed[0] as number)}</p>
            <div className="mt-2 h-8 rounded bg-zinc-200 dark:bg-zinc-800">
              <div className="h-8 rounded bg-zinc-500" style={{ width: `${((parsed[0] as number) / scale) * 100}%` }} />
            </div>
          </div>
          <div>
            <p className="text-sm text-zinc-800 dark:text-zinc-200">Revised effort per run: {formatHours(result.revised)}</p>
            <div className="mt-2 flex h-8 overflow-hidden rounded bg-zinc-200 dark:bg-zinc-800">
              {[
                ["Production", parsed[1] as number, "bg-green-400"],
                ["Verification", parsed[2] as number, "bg-orange-300"],
                ["Coordination", parsed[3] as number, "bg-zinc-400"],
                ["Maintenance", parsed[4] as number, "bg-zinc-600"],
              ].map(([label, hours, className]) =>
                (hours as number) > 0 ? (
                  <div key={label as string} className={`h-8 ${className as string}`} style={{ width: `${((hours as number) / scale) * 100}%` }} title={`${label}: ${formatHours(hours as number)}`} />
                ) : null,
              )}
            </div>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              <li>Production {formatHours(parsed[1] as number)}</li>
              <li>Verification {formatHours(parsed[2] as number)}</li>
              <li>Coordination {formatHours(parsed[3] as number)}</li>
              <li>Maintenance {formatHours(parsed[4] as number)}</li>
            </ul>
          </div>
          <dl className="grid gap-2 text-sm text-zinc-800 sm:grid-cols-2 dark:text-zinc-200">
            <div>
              <dt>{negative ? "Additional effort per run" : "Net capacity recovered per run"}</dt>
              <dd className="font-semibold">{formatHours(result.netPerRun)}</dd>
            </div>
            <div>
              <dt>Relative effort reduction</dt>
              <dd className="font-semibold">{formatPercent(result.relativePercent)}</dd>
            </div>
            <div>
              <dt>{negative ? "Additional monthly capacity required" : "Monthly capacity recovered"}</dt>
              <dd className="font-semibold">{formatHours(result.monthlyHours)}</dd>
            </div>
            <div>
              <dt>Estimated monthly capacity value</dt>
              <dd className="font-semibold">{formatEuro(result.monthlyValue)}</dd>
            </div>
          </dl>
          {negative ? (
            <p className="text-sm text-zinc-700 dark:text-zinc-300">Under these assumptions, the AI-assisted workflow requires more effort than the original process.</p>
          ) : null}
        </div>
      ) : null}
      <p className="mt-4 text-xs leading-relaxed text-zinc-500">
        These results are hypothetical estimates. Recovered labour capacity is not necessarily a cash saving. Outputs must meet comparable quality requirements. Software fees, initial setup costs and other financial effects are excluded. The excluded items include API expenditure, training, infrastructure, different labour rates, the cost of errors, changing frequency, learning curves, opportunity costs, commercial outcomes and financial return.
      </p>
    </section>
  );
}
