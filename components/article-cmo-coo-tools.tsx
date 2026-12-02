"use client";

import { useMemo, useState } from "react";
import {
  DECISION_LABEL,
  DIMENSIONS,
  MANDATORY_LABEL,
  STATUS_LABEL,
  type Decision,
  type DimensionId,
  type MandatoryStatus,
  type ReviewState,
  type ReviewStatus,
  decisionBrief,
  emptyReview,
  isDirty,
  reviewCounts,
  reviewWarnings,
} from "@/lib/executive-decision";

const field = "mt-1 w-full rounded-md border border-zinc-300 bg-white p-2 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

export function ExecutiveDecisionReview() {
  const [state, setState] = useState<ReviewState>(emptyReview);
  const [notice, setNotice] = useState("");
  const [fallback, setFallback] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);
  const counts = useMemo(() => reviewCounts(state), [state]);
  const warnings = useMemo(() => reviewWarnings(state), [state]);
  const markdown = useMemo(() => decisionBrief(state), [state]);

  function setStatus(id: DimensionId, status: ReviewStatus) {
    setState((current) => ({ ...current, statuses: { ...current.statuses, [id]: status } }));
    setNotice("");
    setFallback("");
  }

  function reset() {
    setState(emptyReview());
    setNotice("");
    setFallback("");
    setConfirmReset(false);
  }

  async function copyBrief() {
    setFallback("");
    try {
      await navigator.clipboard.writeText(markdown);
      setNotice("Executive decision brief copied.");
    } catch {
      setNotice("");
      setFallback(markdown);
    }
  }

  return (
    <section className="my-8 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/40 sm:p-6" aria-labelledby="decision-review-title">
      <h3 id="decision-review-title" className="text-base font-semibold text-zinc-900 dark:text-zinc-50">Should the business accept this commitment?</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">Use the Enterprise Trade-off Framework to organise the considerations behind a consequential business decision. Describe a proposed business commitment, review its implications and record the decision you consider appropriate. The page does not decide for you.</p>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Use non-confidential information. Your entries remain within this page unless you choose to copy them.</p>

      <div className="mt-4 grid gap-3">
        <label className="text-sm font-semibold text-zinc-900 dark:text-zinc-50" htmlFor="commitment-name">
          Proposed business commitment
          <input id="commitment-name" className={field} value={state.initiative} placeholder="e.g. Enter a new customer segment." onChange={(event) => setState((current) => ({ ...current, initiative: event.target.value }))} />
        </label>
        <label className="text-sm font-semibold text-zinc-900 dark:text-zinc-50" htmlFor="commitment-context">
          Business context
          <textarea id="commitment-context" className={field} rows={3} value={state.context} placeholder="Describe the relevant business objective and operating conditions." onChange={(event) => setState((current) => ({ ...current, context: event.target.value }))} />
        </label>
      </div>

      <div className="mt-4 space-y-3">
        {DIMENSIONS.map((item, index) => (
          <details key={item.id} className="rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950" open={index === 0}>
            <summary className="cursor-pointer text-sm font-semibold text-zinc-900 dark:text-zinc-50">{index + 1}. {item.title}: {STATUS_LABEL[state.statuses[item.id]]}</summary>
            <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300">{item.question}</p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{item.guidance}</p>
            <label className="mt-3 block text-sm text-zinc-700 dark:text-zinc-300" htmlFor={`note-${item.id}`}>
              Supporting considerations
              <textarea id={`note-${item.id}`} className={field} rows={3} value={state.notes[item.id]} onChange={(event) => setState((current) => ({ ...current, notes: { ...current.notes, [item.id]: event.target.value } }))} />
            </label>
            <fieldset className="mt-3">
              <legend className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Review status</legend>
              <div className="mt-2 flex flex-col gap-2">
                {(Object.keys(STATUS_LABEL) as ReviewStatus[]).map((status) => (
                  <label key={status} className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                    <input type="radio" className="mt-1" name={`status-${item.id}`} checked={state.statuses[item.id] === status} onChange={() => setStatus(item.id, status)} />
                    <span>{STATUS_LABEL[status]}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </details>
        ))}
      </div>

      <fieldset className="mt-4 rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950">
        <legend className="px-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">Mandatory requirements</legend>
        <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">Consider applicable legal, contractual, security, financial, technical and governance requirements. These statuses are reported by you. The page does not verify compliance.</p>
        <div className="flex flex-col gap-2">
          {(Object.keys(MANDATORY_LABEL) as MandatoryStatus[]).map((status) => (
            <label key={status} className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
              <input type="radio" className="mt-1" name="mandatory" checked={state.mandatory === status} onChange={() => setState((current) => ({ ...current, mandatory: status }))} />
              <span>{MANDATORY_LABEL[status]}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-4 rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950">
        <legend className="px-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">Recorded executive decision</legend>
        <div className="mt-2 flex flex-col gap-2">
          {(Object.keys(DECISION_LABEL) as Decision[]).map((decision) => (
            <label key={decision} className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
              <input type="radio" className="mt-1" name="decision" checked={state.decision === decision} onChange={() => setState((current) => ({ ...current, decision }))} />
              <span>{DECISION_LABEL[decision]}</span>
            </label>
          ))}
        </div>
        <label className="mt-3 block text-sm text-zinc-700 dark:text-zinc-300" htmlFor="decision-owner">
          Accountable decision owner
          <input id="decision-owner" className={field} value={state.owner} placeholder="Role or responsible function." onChange={(event) => setState((current) => ({ ...current, owner: event.target.value }))} />
        </label>
        <label className="mt-3 block text-sm text-zinc-700 dark:text-zinc-300" htmlFor="decision-rationale">
          Decision rationale
          <textarea id="decision-rationale" className={field} rows={3} value={state.rationale} placeholder="Explain why this decision is appropriate under the current conditions." onChange={(event) => setState((current) => ({ ...current, rationale: event.target.value }))} />
        </label>
        <label className="mt-3 block text-sm text-zinc-700 dark:text-zinc-300" htmlFor="decision-next">
          Next review condition
          <input id="decision-next" className={field} value={state.nextReview} placeholder="e.g. Reassess after receiving confirmed customer requirements." onChange={(event) => setState((current) => ({ ...current, nextReview: event.target.value }))} />
        </label>
      </fieldset>

      <div className="mt-4 rounded-md border border-zinc-200 bg-white p-3 text-sm text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300" aria-live="polite">
        <p className="font-semibold text-zinc-900 dark:text-zinc-50">Review summary</p>
        <p className="mt-2">{counts.reviewed} of 5 dimensions reviewed. {counts.understood} sufficiently understood. {counts.investigate} requiring further investigation. {counts.material} with a material unresolved issue. {counts.unreviewed} not reviewed.</p>
        <p className="mt-2">Mandatory requirements: {MANDATORY_LABEL[state.mandatory]}.</p>
        <p className="mt-2">Recorded executive decision: {DECISION_LABEL[state.decision]}.</p>
        {counts.reviewed === 0 && state.decision === "undecided" ? <p className="mt-3">Review the proposed commitment and its implications before recording a decision.</p> : null}
        {counts.understood === 5 ? <p className="mt-3">All five dimensions have been reported as sufficiently understood. The appropriate decision still depends on the underlying evidence, business priorities and applicable requirements.</p> : null}
        {warnings.map((warning) => (
          <p key={warning} className="mt-3 border-l-2 border-orange-400 pl-3">{warning}</p>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={copyBrief} className="h-9 rounded-md border border-zinc-900 bg-zinc-900 px-3 text-xs font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-900">Copy executive decision brief</button>
        <button type="button" onClick={() => (isDirty(state) ? setConfirmReset(true) : reset())} className="h-9 rounded-md border border-zinc-300 px-3 text-xs font-semibold text-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 dark:border-zinc-700 dark:text-zinc-300">Reset review</button>
      </div>
      {confirmReset ? (
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
          <p>Clear this review?</p>
          <button type="button" onClick={reset} className="h-8 rounded-md border border-zinc-900 px-2 text-xs font-semibold dark:border-zinc-50">Clear</button>
          <button type="button" onClick={() => setConfirmReset(false)} className="h-8 rounded-md border border-zinc-300 px-2 text-xs font-semibold dark:border-zinc-700">Keep</button>
        </div>
      ) : null}
      {notice ? <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300" role="status">{notice}</p> : null}
      {fallback ? (
        <div className="mt-3">
          <label htmlFor="decision-fallback" className="mb-2 block text-sm text-zinc-600 dark:text-zinc-400">Copying to the clipboard was not available. Select the brief below.</label>
          <textarea id="decision-fallback" readOnly value={fallback} rows={16} className="w-full rounded-md border border-zinc-300 bg-white p-3 text-xs text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200" />
        </div>
      ) : null}
    </section>
  );
}
