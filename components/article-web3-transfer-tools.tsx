"use client";

import { useMemo, useState } from "react";
import {
  BUSINESS_MODEL_LABEL,
  DECISION_LABEL,
  DIMENSIONS,
  INCENTIVE_LABEL,
  OBJECTIVE_LABEL,
  STATUS_LABEL,
  assessmentCounts,
  assessmentCoverage,
  emptyAssessmentInput,
  generateCrossIndustryApplicationBrief,
  getCrossIndustryAssessmentWarnings,
  type AssessmentInput,
  type BusinessModel,
  type DimensionId,
  type DimensionStatus,
  type IncentiveArrangement,
  type PrincipalObjective,
  type RecordedDecision,
} from "@/lib/cross-industry-marketing-assessment";

const fieldClass = "mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50";

function Choice<T extends string>({ name, value, options, onChange }: { name: string; value: T; options: [T, string][]; onChange: (value: T) => void }) {
  return (
    <div className="mt-2 space-y-2">
      {options.map(([id, label]) => (
        <label key={id} className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
          <input className="mt-1" type="radio" name={name} value={id} checked={value === id} onChange={() => onChange(id)} />
          <span>{label}</span>
        </label>
      ))}
    </div>
  );
}

export function CrossIndustryMarketingApplicabilityAssessment() {
  const [input, setInput] = useState<AssessmentInput>(emptyAssessmentInput);
  const [open, setOpen] = useState(0);
  const [notice, setNotice] = useState("");
  const [fallback, setFallback] = useState("");
  const [preview, setPreview] = useState(false);
  const brief = useMemo(() => generateCrossIndustryApplicationBrief(input), [input]);
  const warnings = getCrossIndustryAssessmentWarnings(input);
  const coverage = assessmentCoverage(input.statuses);
  const counts = assessmentCounts(input.statuses);

  function patch(partial: Partial<AssessmentInput>) {
    setInput((current) => ({ ...current, ...partial }));
  }

  function setStatus(id: DimensionId, status: DimensionStatus) {
    setInput((current) => ({ ...current, statuses: { ...current.statuses, [id]: status } }));
  }

  function setNote(id: DimensionId, note: string) {
    setInput((current) => ({ ...current, notes: { ...current.notes, [id]: note } }));
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      setNotice("Copied.");
      setFallback("");
    } catch {
      setNotice("Copying was not available. The brief is selected below.");
      setFallback(brief);
    }
  }

  return (
    <section className="my-8 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50 sm:p-6" aria-labelledby="cross-industry-assessment-title">
      <h3 id="cross-industry-assessment-title" className="text-base font-semibold text-zinc-900 dark:text-zinc-50">Is this marketing practice appropriate for your business?</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">Evaluate a proposed community, participation or ecosystem-oriented marketing initiative against its intended behaviour, participant value, business model and operating requirements. Nothing entered here is stored or sent. The result is not a score and it does not predict commercial success.</p>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <label className="block text-sm font-semibold text-zinc-900 dark:text-zinc-50">Business model
          <select className={fieldClass} value={input.businessModel} onChange={(event) => patch({ businessModel: event.target.value as BusinessModel })}>
            {Object.entries(BUSINESS_MODEL_LABEL).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold text-zinc-900 dark:text-zinc-50">Incentive arrangement
          <select className={fieldClass} value={input.incentive} onChange={(event) => patch({ incentive: event.target.value as IncentiveArrangement })}>
            {Object.entries(INCENTIVE_LABEL).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold text-zinc-900 dark:text-zinc-50 md:col-span-2">Principal objective
          <select className={fieldClass} value={input.objective} onChange={(event) => patch({ objective: event.target.value as PrincipalObjective })}>
            {Object.entries(OBJECTIVE_LABEL).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold text-zinc-900 dark:text-zinc-50">Proposed marketing initiative
          <input className={fieldClass} value={input.initiative} placeholder="e.g. Customer contribution programme or developer education initiative." onChange={(event) => patch({ initiative: event.target.value })} />
        </label>
        <label className="block text-sm font-semibold text-zinc-900 dark:text-zinc-50">Intended participant group
          <input className={fieldClass} value={input.participants} placeholder="e.g. Existing customers, technical users or commercial partners." onChange={(event) => patch({ participants: event.target.value })} />
        </label>
        <label className="block text-sm font-semibold text-zinc-900 dark:text-zinc-50">Intended behaviour
          <input className={fieldClass} value={input.behaviour} placeholder="What should participants be able or willing to do?" onChange={(event) => patch({ behaviour: event.target.value })} />
        </label>
        <label className="block text-sm font-semibold text-zinc-900 dark:text-zinc-50">Proposed participant value
          <input className={fieldClass} value={input.participantValue} placeholder="Why would participation be useful to them?" onChange={(event) => patch({ participantValue: event.target.value })} />
        </label>
      </div>

      <div className="mt-6 space-y-3">
        {DIMENSIONS.map((item, index) => (
          <details key={item.id} className="rounded-md border border-zinc-200 bg-white px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950" open={open === index} onToggle={(event) => { if ((event.target as HTMLDetailsElement).open) setOpen(index); }}>
            <summary className="cursor-pointer text-sm font-semibold text-zinc-900 dark:text-zinc-50">{index + 1}. {item.label}</summary>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{item.question}</p>
            <Choice name={`dim-${item.id}`} value={input.statuses[item.id]} onChange={(value) => setStatus(item.id, value)} options={(Object.entries(STATUS_LABEL) as [DimensionStatus, string][])} />
            <label className="mt-3 block text-sm font-semibold text-zinc-900 dark:text-zinc-50">Notes
              <textarea className={`${fieldClass} min-h-20`} value={input.notes[item.id]} onChange={(event) => setNote(item.id, event.target.value)} />
            </label>
            <div className="mt-3 flex gap-3 text-sm">
              <button type="button" className="font-semibold underline" disabled={index === 0} onClick={() => setOpen(index - 1)}>Previous</button>
              <button type="button" className="font-semibold underline" disabled={index === DIMENSIONS.length - 1} onClick={() => setOpen(index + 1)}>Next</button>
            </div>
          </details>
        ))}
      </div>

      <div className="mt-6 rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950" aria-live="polite">
        <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{coverage} of seven dimensions reviewed.</p>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Supported {counts.supported}. Partly supported {counts.partial}. Unresolved {counts.unresolved}. Not assessed {counts.unassessed}.</p>
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Recorded decision</legend>
        <Choice name="e07-decision" value={input.decision} onChange={(decision) => patch({ decision })} options={(Object.entries(DECISION_LABEL) as [RecordedDecision, string][])} />
      </fieldset>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {[
          ["Decision rationale", "rationale", input.rationale],
          ["Accountable owner", "owner", input.owner],
          ["Required operating resources", "resources", input.resources],
          ["Proposed learning objective", "learning", input.learning],
          ["Observable evidence", "evidence", input.evidence],
          ["Review condition", "review", input.review],
        ].map(([label, key, value]) => (
          <label key={key} className="block text-sm font-semibold text-zinc-900 dark:text-zinc-50">{label}
            <input className={fieldClass} value={value} onChange={(event) => patch({ [key]: event.target.value })} />
          </label>
        ))}
        <label className="block text-sm font-semibold text-zinc-900 dark:text-zinc-50 md:col-span-2">Unresolved considerations
          <textarea className={`${fieldClass} min-h-20`} value={input.unresolvedNotes} onChange={(event) => patch({ unresolvedNotes: event.target.value })} />
        </label>
      </div>

      {warnings.length ? (
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
          {warnings.map((warning) => <li key={warning}>{warning}</li>)}
        </ul>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className="rounded-md border border-zinc-300 px-3 py-2 text-sm font-semibold dark:border-zinc-700" onClick={copyBrief}>Copy Application Brief</button>
        <button type="button" className="rounded-md border border-zinc-300 px-3 py-2 text-sm font-semibold dark:border-zinc-700" onClick={() => setPreview((current) => !current)}>{preview ? "Hide application brief" : "Preview Application Brief"}</button>
        <button type="button" className="rounded-md border border-zinc-300 px-3 py-2 text-sm font-semibold dark:border-zinc-700" onClick={() => { setInput(emptyAssessmentInput()); setNotice(""); setFallback(""); setPreview(false); setOpen(0); }}>Reset assessment</button>
      </div>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400" role="status">{notice}</p>
      {fallback ? <textarea readOnly value={fallback} className={`${fieldClass} min-h-40 font-mono text-xs`} aria-label="Selectable copy of the application brief" /> : null}
      {preview ? <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-md border border-zinc-200 bg-white p-3 text-xs text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200">{brief}</pre> : null}
    </section>
  );
}
