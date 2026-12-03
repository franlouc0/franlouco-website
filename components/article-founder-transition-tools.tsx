"use client";

import { useMemo, useState } from "react";
import {
  DIMENSIONS,
  DECISION_LABEL,
  STATUS_LABEL,
  assessmentCounts,
  assessmentCoverage,
  classifyFounderDecisionConsequence,
  generateFounderOperatorResponsibilityBrief,
  generateResponsibilityTransferWorkingAgreement,
  getFounderOperatorAssessmentWarnings,
  initialNotes,
  initialStatuses,
  type AssessmentInput,
  type CommitmentsCondition,
  type DimensionStatus,
  type Exposure,
  type OperatingCondition,
  type OwnershipArrangement,
  type RecordedDecision,
  type Reversal,
} from "@/lib/founder-transition-assessment";

const fieldClass = "mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50";

function CopyBlock({
  label,
  onCopy,
  notice,
  fallback,
}: {
  label: string;
  onCopy: () => void;
  notice: string;
  fallback: string;
}) {
  return (
    <div className="mt-4">
      <button type="button" onClick={onCopy} className="rounded-md border border-zinc-300 px-3 py-2 text-sm font-semibold text-zinc-900 hover:bg-white dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-950">
        {label}
      </button>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400" role="status">{notice}</p>
      {fallback ? (
        <textarea readOnly value={fallback} className={`${fieldClass} min-h-40 font-mono text-xs`} aria-label="Selectable copy of the document" />
      ) : null}
    </div>
  );
}

export function FounderDecisionConsequenceReview() {
  const [reversal, setReversal] = useState<Reversal>("unknown");
  const [exposure, setExposure] = useState<Exposure>("unknown");
  const result = classifyFounderDecisionConsequence(reversal, exposure);

  return (
    <section className="my-8 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50 sm:p-6" aria-labelledby="decision-review-title">
      <h3 id="decision-review-title" className="text-base font-semibold text-zinc-900 dark:text-zinc-50">How much consideration does this decision require?</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        Examine the difficulty of reversing a proposed business decision and the organisational commitments it may affect. Nothing entered here is stored or sent. This review identifies considerations, not implementation approval.
      </p>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <fieldset>
          <legend className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Difficulty of reversing the decision</legend>
          <Select value={reversal} onChange={(value) => setReversal(value as Reversal)} options={[["unknown", "Not yet understood"], ["easy", "Relatively easy to reverse"], ["hard", "Difficult or costly to reverse"]]} name="reversal" />
        </fieldset>
        <fieldset>
          <legend className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Organisational commitment exposure</legend>
          <Select value={exposure} onChange={(value) => setExposure(value as Exposure)} options={[["unknown", "Not yet understood"], ["limited", "Limited organisational exposure"], ["substantial", "Substantial organisational exposure"]]} name="exposure" />
        </fieldset>
      </div>
      <div className="mt-4 rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950" aria-live="polite">
        <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{result.title}</p>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{result.detail}</p>
      </div>
      <button type="button" onClick={() => { setReversal("unknown"); setExposure("unknown"); }} className="mt-4 text-sm font-semibold text-zinc-700 underline dark:text-zinc-300">
        Reset review
      </button>
    </section>
  );
}

function Select({ value, onChange, options, name }: { value: string; onChange: (value: string) => void; options: string[][]; name: string }) {
  return (
    <div className="mt-2 space-y-2">
      {options.map(([id, label]) => (
        <label key={id} className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
          <input type="radio" name={name} value={id} checked={value === id} onChange={() => onChange(id)} />
          {label}
        </label>
      ))}
    </div>
  );
}

const emptyInput = (): AssessmentInput => ({
  businessContext: "",
  operatingCondition: "unspecified",
  principalObjective: "",
  responsibility: "",
  currentOwner: "",
  ownership: "undetermined",
  commitments: "",
  commitmentsCondition: "unknown",
  statuses: initialStatuses(),
  notes: initialNotes(),
  decision: "undecided",
  rationale: "",
  proposedOwner: "",
  mandate: "",
  resources: "",
  evidence: "",
  reviewCondition: "",
  transition: "",
});

export function FounderToOperatorTransitionAssessment() {
  const [input, setInput] = useState<AssessmentInput>(emptyInput);
  const [notice, setNotice] = useState("");
  const [fallback, setFallback] = useState("");
  const [preview, setPreview] = useState(false);
  const counts = assessmentCounts(input.statuses);
  const coverage = assessmentCoverage(input.statuses);
  const warnings = useMemo(() => getFounderOperatorAssessmentWarnings(input), [input]);
  const brief = useMemo(() => generateFounderOperatorResponsibilityBrief(input), [input]);

  function patch(partial: Partial<AssessmentInput>) {
    setInput((current) => ({ ...current, ...partial }));
  }

  async function copyText(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setFallback("");
      setNotice("Copied.");
    } catch {
      setNotice("Copying is unavailable. The document is shown below so it can be selected.");
      setFallback(text);
    }
  }

  function reset() {
    const dirty = JSON.stringify(input) !== JSON.stringify(emptyInput());
    if (dirty && typeof window !== "undefined" && !window.confirm("Clear the assessment? Entered information will be removed from this page.")) return;
    setInput(emptyInput());
    setNotice("");
    setFallback("");
    setPreview(false);
  }

  return (
    <section className="my-8 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50 sm:p-6" aria-labelledby="ft-assessment-title">
      <h3 id="ft-assessment-title" className="text-base font-semibold text-zinc-900 dark:text-zinc-50">Is your operating responsibility appropriately established?</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        Evaluate a specific business responsibility, its current ownership and the conditions required for maintaining, clarifying or transferring it. The assessment examines an arrangement. It does not score a person, recommend hiring a COO, or authorise a transfer. Nothing entered here is stored or sent.
      </p>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <label className="text-sm text-zinc-700 dark:text-zinc-300">Business or organisational context
          <input className={fieldClass} value={input.businessContext} placeholder="e.g. Early-stage technology company." onChange={(event) => patch({ businessContext: event.target.value })} />
        </label>
        <label className="text-sm text-zinc-700 dark:text-zinc-300">Business responsibility under review
          <input className={fieldClass} value={input.responsibility} placeholder="e.g. Customer onboarding, commercial operations or product release decisions." onChange={(event) => patch({ responsibility: event.target.value })} />
        </label>
        <label className="text-sm text-zinc-700 dark:text-zinc-300">Current accountable owner
          <input className={fieldClass} value={input.currentOwner} placeholder="Role or responsible function." onChange={(event) => patch({ currentOwner: event.target.value })} />
        </label>
        <label className="text-sm text-zinc-700 dark:text-zinc-300">Proposed accountable owner
          <input className={fieldClass} value={input.proposedOwner} placeholder="Role or responsible function." onChange={(event) => patch({ proposedOwner: event.target.value })} />
        </label>
      </div>
      <label className="mt-4 block text-sm text-zinc-700 dark:text-zinc-300">Current operating condition
        <select className={fieldClass} value={input.operatingCondition} onChange={(event) => patch({ operatingCondition: event.target.value as OperatingCondition })}>
          <option value="unspecified">Not specified</option>
          <option value="exploration">Early product or commercial exploration</option>
          <option value="founder-led">Founder-led commercial operation</option>
          <option value="developing">Developing an operating team</option>
          <option value="established">Established functional ownership</option>
          <option value="transition">Leadership or organisational transition</option>
          <option value="mixed">Other or mixed operating condition</option>
        </select>
      </label>
      <label className="mt-4 block text-sm text-zinc-700 dark:text-zinc-300">Current ownership arrangement
        <select className={fieldClass} value={input.ownership} onChange={(event) => patch({ ownership: event.target.value as OwnershipArrangement })}>
          <option value="undetermined">Not determined</option>
          <option value="founder-dependent">Founder-dependent execution</option>
          <option value="delegation">Activity delegation</option>
          <option value="bounded">Bounded operating ownership</option>
          <option value="distributed">Distributed organisational capability</option>
          <option value="mixed">Mixed responsibility arrangement</option>
        </select>
      </label>
      <label className="mt-4 block text-sm text-zinc-700 dark:text-zinc-300">Existing customer and organisational commitments
        <textarea className={fieldClass} value={input.commitments} placeholder="What does the business already need to deliver or maintain?" onChange={(event) => patch({ commitments: event.target.value })} />
      </label>
      <label className="mt-4 block text-sm text-zinc-700 dark:text-zinc-300">Existing commitments indicator
        <select className={fieldClass} value={input.commitmentsCondition} onChange={(event) => patch({ commitmentsCondition: event.target.value as CommitmentsCondition })}>
          <option value="unknown">Not yet determined</option>
          <option value="none">No material existing commitments identified</option>
          <option value="identified">Existing commitments identified</option>
          <option value="transition">Transition arrangements already established</option>
        </select>
      </label>
      <div className="mt-6 space-y-3">
        {DIMENSIONS.map((item, index) => (
          <details key={item.id} className="rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950">
            <summary className="cursor-pointer text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              {index + 1}. {item.label}. {STATUS_LABEL[input.statuses[item.id]]}
            </summary>
            <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">{item.question}</p>
            <fieldset className="mt-3">
              <legend className="sr-only">{item.label} assessment</legend>
              <div className="flex flex-wrap gap-3">
                {(Object.keys(STATUS_LABEL) as DimensionStatus[]).map((status) => (
                  <label key={status} className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                    <input
                      type="radio"
                      name={`ft-${item.id}`}
                      checked={input.statuses[item.id] === status}
                      onChange={() => patch({ statuses: { ...input.statuses, [item.id]: status } })}
                    />
                    {STATUS_LABEL[status]}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="mt-3 block text-sm text-zinc-700 dark:text-zinc-300">Notes
              <textarea className={fieldClass} value={input.notes[item.id]} onChange={(event) => patch({ notes: { ...input.notes, [item.id]: event.target.value } })} />
            </label>
          </details>
        ))}
      </div>
      <fieldset className="mt-6">
        <legend className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Record your next operating decision</legend>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">The assessment does not decide on your behalf.</p>
        <div className="mt-3 space-y-2">
          {(Object.keys(DECISION_LABEL) as RecordedDecision[]).map((decision) => (
            <label key={decision} className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
              <input type="radio" name="ft-decision" checked={input.decision === decision} onChange={() => patch({ decision })} />
              {DECISION_LABEL[decision]}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="mt-4 block text-sm text-zinc-700 dark:text-zinc-300">Decision rationale
        <textarea className={fieldClass} value={input.rationale} placeholder="Why is this the appropriate decision?" onChange={(event) => patch({ rationale: event.target.value })} />
      </label>
      <label className="mt-4 block text-sm text-zinc-700 dark:text-zinc-300">Operating mandate and decision boundaries
        <textarea className={fieldClass} value={input.mandate} placeholder="What can the owner decide independently? What requires approval or escalation?" onChange={(event) => patch({ mandate: event.target.value })} />
      </label>
      <label className="mt-4 block text-sm text-zinc-700 dark:text-zinc-300">Resources, information and support
        <textarea className={fieldClass} value={input.resources} placeholder="What capacity, knowledge, access and external support are required?" onChange={(event) => patch({ resources: event.target.value })} />
      </label>
      <label className="mt-4 block text-sm text-zinc-700 dark:text-zinc-300">Next review condition
        <input className={fieldClass} value={input.reviewCondition} placeholder="When or under which conditions should this arrangement be reviewed?" onChange={(event) => patch({ reviewCondition: event.target.value })} />
      </label>
      <label className="mt-4 block text-sm text-zinc-700 dark:text-zinc-300">Transition and continuity arrangements
        <textarea className={fieldClass} value={input.transition} placeholder="How will existing commitments be protected during the proposed change?" onChange={(event) => patch({ transition: event.target.value })} />
      </label>
      <label className="mt-4 block text-sm text-zinc-700 dark:text-zinc-300">Observable evidence
        <textarea className={fieldClass} value={input.evidence} placeholder="What information will demonstrate whether the arrangement is functioning appropriately?" onChange={(event) => patch({ evidence: event.target.value })} />
      </label>
      <div className="mt-6 rounded-md border border-zinc-200 bg-white p-3 text-sm dark:border-zinc-700 dark:bg-zinc-950" aria-live="polite">
        <p className="font-semibold text-zinc-900 dark:text-zinc-50">{coverage} of seven dimensions reviewed.</p>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">Assessment coverage indicates how many considerations have been reviewed. It does not establish readiness to transfer responsibility.</p>
        <ul className="mt-3 space-y-1 text-zinc-700 dark:text-zinc-300">
          <li>Sufficiently supported: {counts.supported}</li>
          <li>Partly supported: {counts.partial}</li>
          <li>Important unresolved issues: {counts.unresolved}</li>
          <li>Not assessed: {counts.unassessed}</li>
        </ul>
        {warnings.length ? (
          <ul className="mt-3 list-disc space-y-1 pl-5 text-zinc-700 dark:text-zinc-300">
            {warnings.map((warning) => <li key={warning}>{warning}</li>)}
          </ul>
        ) : null}
      </div>
      <CopyBlock label="Copy Founder-to-Operator Responsibility Brief" onCopy={() => copyText(brief)} notice={notice} fallback={fallback} />
      <button type="button" onClick={() => copyText(generateResponsibilityTransferWorkingAgreement(input))} className="mt-3 block text-sm font-semibold text-zinc-700 underline dark:text-zinc-300">
        Copy Responsibility Transfer Working Agreement
      </button>
      <button type="button" onClick={() => setPreview((value) => !value)} className="mt-3 block text-sm font-semibold text-zinc-700 underline dark:text-zinc-300">
        {preview ? "Hide responsibility brief" : "Preview responsibility brief"}
      </button>
      {preview ? <pre className="mt-3 max-h-80 overflow-auto whitespace-pre-wrap rounded-md border border-zinc-200 bg-white p-3 text-xs text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300">{brief}</pre> : null}
      <button type="button" onClick={reset} className="mt-4 text-sm font-semibold text-zinc-700 underline dark:text-zinc-300">Reset assessment</button>
    </section>
  );
}
