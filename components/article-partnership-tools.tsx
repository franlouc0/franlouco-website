"use client";

import { useMemo, useState } from "react";
import {
  ALTERNATIVE_LABEL,
  CONDITION_LABEL,
  CONTRIBUTION_LABEL,
  DECISION_LABEL,
  PARTNERSHIP_DIMENSIONS,
  STATUS_LABEL,
  calculatePartnershipAssessmentCoverage,
  emptyPartnershipAssessment,
  generatePartnershipStrategyBrief,
  getPartnershipAssessmentSummary,
  getPartnershipAssessmentWarnings,
  isPartnershipAssessmentDirty,
  type AlternativeApproach,
  type PartnershipAssessmentState,
  type PartnershipContributionForm,
  type PartnershipDecision,
  type PartnershipDimensionId,
  type PartnershipStatus,
  type RelationshipCondition,
} from "@/lib/partnership-assessment";
import {
  DEFAULT_PARTNERSHIP_INPUTS,
  calculatePartnershipContribution,
  calculatePartnershipSensitivity,
  contributionAt,
  thresholdLabel,
  validatePartnershipContributionInputs,
  type PartnershipInputs,
} from "@/lib/partnership-contribution";

const field = "mt-1 w-full rounded-md border border-zinc-300 bg-white p-2 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

function euros(value: number) {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 2 }).format(value);
}

function readNumber(raw: string): number | null {
  if (raw.trim() === "") return null;
  const value = Number(raw);
  return Number.isFinite(value) ? value : null;
}

const EMPTY_FIELDS: Record<keyof PartnershipInputs, string> = {
  assessmentMonths: "12",
  incrementalCustomers: "40",
  revenuePerCustomer: "1200",
  directCostPerCustomer: "350",
  partnerRevenueSharePercent: "15",
  implementationAndOperatingExpenditure: "12000",
  supportedAvoidedExpenditure: "0",
};

export function PartnershipApplicabilityAssessment() {
  const [state, setState] = useState<PartnershipAssessmentState>(emptyPartnershipAssessment);
  const [open, setOpen] = useState<PartnershipDimensionId | null>("customer");
  const [notice, setNotice] = useState("");
  const [fallback, setFallback] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const coverage = calculatePartnershipAssessmentCoverage(state);
  const summary = useMemo(() => getPartnershipAssessmentSummary(state), [state]);
  const warnings = useMemo(() => getPartnershipAssessmentWarnings(state), [state]);
  const markdown = useMemo(() => generatePartnershipStrategyBrief(state), [state]);

  function patchEntry(id: PartnershipDimensionId, partial: Partial<PartnershipAssessmentState["entries"][PartnershipDimensionId]>) {
    setState((current) => ({ ...current, entries: { ...current.entries, [id]: { ...current.entries[id], ...partial } } }));
    setNotice("");
    setFallback("");
  }

  function reset() {
    setState(emptyPartnershipAssessment());
    setOpen("customer");
    setNotice("");
    setFallback("");
    setConfirmReset(false);
    setShowPreview(false);
  }

  async function copyBrief() {
    setFallback("");
    try {
      await navigator.clipboard.writeText(markdown);
      setNotice("Partnership Product Strategy Brief copied.");
    } catch {
      setNotice("");
      setFallback(markdown);
    }
  }

  return (
    <section className="my-8 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/40 sm:p-6" aria-labelledby="partnership-assessment-title">
      <h3 id="partnership-assessment-title" className="text-base font-semibold text-zinc-900 dark:text-zinc-50">Should this partnership become part of your product strategy?</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">Examine a proposed relationship, evaluate its intended product contribution and prepare a practical Partnership Product Strategy Brief.</p>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{coverage} of 7 dimensions reviewed. Assessment coverage indicates how many considerations have been reviewed. It does not establish commercial or technical applicability. Nothing you type is sent anywhere.</p>
      <div className="mt-4 grid gap-3">
        <label className="text-sm font-semibold text-zinc-900 dark:text-zinc-50" htmlFor="pa-relationship">Proposed relationship<textarea id="pa-relationship" className={field} rows={2} value={state.proposedRelationship} placeholder="e.g. Integration with an electronic signature provider." onChange={(event) => setState((current) => ({ ...current, proposedRelationship: event.target.value }))} /></label>
        <label className="text-sm font-semibold text-zinc-900 dark:text-zinc-50" htmlFor="pa-contribution">Principal partnership contribution<select id="pa-contribution" className={field} value={state.partnershipContribution} onChange={(event) => setState((current) => ({ ...current, partnershipContribution: event.target.value as PartnershipContributionForm }))}>{(Object.keys(CONTRIBUTION_LABEL) as PartnershipContributionForm[]).map((key) => <option key={key} value={key}>{CONTRIBUTION_LABEL[key]}</option>)}</select></label>
        <label className="text-sm font-semibold text-zinc-900 dark:text-zinc-50" htmlFor="pa-condition">Current relationship condition<select id="pa-condition" className={field} value={state.relationshipCondition} onChange={(event) => setState((current) => ({ ...current, relationshipCondition: event.target.value as RelationshipCondition }))}>{(Object.keys(CONDITION_LABEL) as RelationshipCondition[]).map((key) => <option key={key} value={key}>{CONDITION_LABEL[key]}</option>)}</select></label>
        <label className="text-sm font-semibold text-zinc-900 dark:text-zinc-50" htmlFor="pa-outcome">Intended customer outcome<textarea id="pa-outcome" className={field} rows={2} value={state.customerOutcome} placeholder="What should customers be able to achieve?" onChange={(event) => setState((current) => ({ ...current, customerOutcome: event.target.value }))} /></label>
        <label className="text-sm font-semibold text-zinc-900 dark:text-zinc-50" htmlFor="pa-gap">Existing capability gap<textarea id="pa-gap" className={field} rows={2} value={state.capabilityGap} placeholder="What currently prevents or limits that outcome?" onChange={(event) => setState((current) => ({ ...current, capabilityGap: event.target.value }))} /></label>
        <label className="text-sm font-semibold text-zinc-900 dark:text-zinc-50" htmlFor="pa-mechanism">Proposed joint mechanism<textarea id="pa-mechanism" className={field} rows={2} value={state.jointMechanism} placeholder="How would the organisations combine their capabilities?" onChange={(event) => setState((current) => ({ ...current, jointMechanism: event.target.value }))} /></label>
        <label className="text-sm font-semibold text-zinc-900 dark:text-zinc-50" htmlFor="pa-alternative">Alternative approach<select id="pa-alternative" className={field} value={state.alternativeApproach} onChange={(event) => setState((current) => ({ ...current, alternativeApproach: event.target.value as AlternativeApproach }))}>{(Object.keys(ALTERNATIVE_LABEL) as AlternativeApproach[]).map((key) => <option key={key} value={key}>{ALTERNATIVE_LABEL[key]}</option>)}</select></label>
        <label className="text-sm font-semibold text-zinc-900 dark:text-zinc-50" htmlFor="pa-alternative-notes">Comparison scenario<textarea id="pa-alternative-notes" className={field} rows={2} value={state.alternativeNotes} placeholder="Optional. Describe the alternative you are comparing. Do not enter confidential information." onChange={(event) => setState((current) => ({ ...current, alternativeNotes: event.target.value }))} /></label>
      </div>
      <div className="mt-4 space-y-3">
        {PARTNERSHIP_DIMENSIONS.map((item) => {
          const entry = state.entries[item.id];
          const expanded = open === item.id;
          return (
            <div key={item.id} className="rounded-md border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-950">
              <button type="button" className="flex w-full items-start justify-between gap-3 p-3 text-left" aria-expanded={expanded} aria-controls={`panel-${item.id}`} onClick={() => setOpen(expanded ? null : item.id)}>
                <span>
                  <span className="block text-sm font-semibold text-zinc-900 dark:text-zinc-50">{item.title}</span>
                  <span className="mt-1 block text-xs text-zinc-500">{STATUS_LABEL[entry.status]}</span>
                </span>
                <span className="text-xs text-zinc-500">{expanded ? "Hide" : "Review"}</span>
              </button>
              {expanded ? (
                <div id={`panel-${item.id}`} className="space-y-3 border-t border-zinc-200 p-3 dark:border-zinc-800">
                  <p className="text-sm text-zinc-800 dark:text-zinc-200">{item.question}</p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">{item.support}</p>
                  <label className="block text-sm text-zinc-700 dark:text-zinc-300" htmlFor={`status-${item.id}`}>Assessment<select id={`status-${item.id}`} className={field} value={entry.status} onChange={(event) => patchEntry(item.id, { status: event.target.value as PartnershipStatus })}>{(Object.keys(STATUS_LABEL) as PartnershipStatus[]).map((key) => <option key={key} value={key}>{STATUS_LABEL[key]}</option>)}</select></label>
                  <label className="block text-sm text-zinc-700 dark:text-zinc-300" htmlFor={`notes-${item.id}`}>Supporting notes<textarea id={`notes-${item.id}`} className={field} rows={3} value={entry.notes} placeholder={item.placeholder} onChange={(event) => patchEntry(item.id, { notes: event.target.value })} /></label>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
      <div className="mt-4 grid gap-2 text-sm text-zinc-700 dark:text-zinc-300" aria-live="polite">
        <p>Sufficiently supported: {summary.supported.length}. {summary.supported.join(", ") || "None."}</p>
        <p>Partly supported: {summary.partial.length}. {summary.partial.join(", ") || "None."}</p>
        <p>Important unresolved issues: {summary.unresolved.length}. {summary.unresolved.join(", ") || "None."}</p>
        <p>Not assessed: {summary.unassessed.length}. {summary.unassessed.join(", ") || "None."}</p>
      </div>
      <div className="mt-4 grid gap-3">
        <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Record your decision</p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">The assessment does not decide on your behalf. A conventional commercial relationship, an internal alternative, a deferral or a decision not to proceed are legitimate outcomes.</p>
        <label className="text-sm text-zinc-700 dark:text-zinc-300" htmlFor="pa-decision">Decision<select id="pa-decision" className={field} value={state.recordedDecision} onChange={(event) => setState((current) => ({ ...current, recordedDecision: event.target.value as PartnershipDecision }))}>{(Object.keys(DECISION_LABEL) as PartnershipDecision[]).map((key) => <option key={key} value={key}>{DECISION_LABEL[key]}</option>)}</select></label>
        <label className="text-sm text-zinc-700 dark:text-zinc-300" htmlFor="pa-rationale">Decision rationale<textarea id="pa-rationale" className={field} rows={2} value={state.decisionRationale} placeholder="Why is this the appropriate decision?" onChange={(event) => setState((current) => ({ ...current, decisionRationale: event.target.value }))} /></label>
        <label className="text-sm text-zinc-700 dark:text-zinc-300" htmlFor="pa-investigation">Proposed investigation or test<textarea id="pa-investigation" className={field} rows={2} value={state.proposedInvestigation} placeholder="Describe the scope, resource limit and intended evidence." onChange={(event) => setState((current) => ({ ...current, proposedInvestigation: event.target.value }))} /></label>
        <label className="text-sm text-zinc-700 dark:text-zinc-300" htmlFor="pa-owner">Accountable owner<input id="pa-owner" className={field} value={state.accountableOwner} placeholder="Role or responsible function." onChange={(event) => setState((current) => ({ ...current, accountableOwner: event.target.value }))} /></label>
        <label className="text-sm text-zinc-700 dark:text-zinc-300" htmlFor="pa-review">Next review condition<input id="pa-review" className={field} value={state.reviewCondition} placeholder="When or under which conditions should the relationship be reviewed?" onChange={(event) => setState((current) => ({ ...current, reviewCondition: event.target.value }))} /></label>
        <label className="text-sm text-zinc-700 dark:text-zinc-300" htmlFor="pa-exit">Recovery or exit condition<textarea id="pa-exit" className={field} rows={2} value={state.exitCondition} placeholder="What conditions would justify adapting, suspending or discontinuing the relationship?" onChange={(event) => setState((current) => ({ ...current, exitCondition: event.target.value }))} /></label>
      </div>
      {warnings.length ? (
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
          {warnings.map((warning) => <li key={warning}>{warning}</li>)}
        </ul>
      ) : null}
      <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">This assessment does not verify the underlying evidence, establish commercial or technical suitability, or authorise an agreement. Legal, financial, privacy, security and governance requirements remain separate.</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className="rounded-md bg-zinc-900 px-3 py-2 text-sm text-white dark:bg-zinc-100 dark:text-zinc-900" onClick={copyBrief}>Copy Partnership Product Strategy Brief</button>
        <button type="button" className="rounded-md border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700" onClick={() => setShowPreview((current) => !current)}>{showPreview ? "Hide strategy brief" : "Preview strategy brief"}</button>
        <button type="button" className="rounded-md border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700" onClick={() => (isPartnershipAssessmentDirty(state) ? setConfirmReset(true) : reset())}>Reset assessment</button>
      </div>
      {confirmReset ? (
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <p>Clear the assessment? The financial calculator is not affected.</p>
          <button type="button" className="underline" onClick={reset}>Clear</button>
          <button type="button" className="underline" onClick={() => setConfirmReset(false)}>Keep</button>
        </div>
      ) : null}
      <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300" aria-live="polite">{notice}</p>
      {fallback ? (
        <label className="mt-3 block text-sm text-zinc-700 dark:text-zinc-300" htmlFor="partnership-brief-fallback">Copying is unavailable. Select the brief below.
          <textarea id="partnership-brief-fallback" className={field} rows={8} readOnly value={fallback} />
        </label>
      ) : null}
      {showPreview ? <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-md border border-zinc-200 bg-white p-3 text-xs text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200">{markdown}</pre> : null}
    </section>
  );
}

export function PartnershipCommercialContributionCalculator() {
  const [raw, setRaw] = useState(EMPTY_FIELDS);
  const [scenario, setScenario] = useState("continue");
  const parsed = {
    assessmentMonths: readNumber(raw.assessmentMonths),
    incrementalCustomers: readNumber(raw.incrementalCustomers),
    revenuePerCustomer: readNumber(raw.revenuePerCustomer),
    directCostPerCustomer: readNumber(raw.directCostPerCustomer),
    partnerRevenueSharePercent: readNumber(raw.partnerRevenueSharePercent),
    implementationAndOperatingExpenditure: readNumber(raw.implementationAndOperatingExpenditure),
    supportedAvoidedExpenditure: readNumber(raw.supportedAvoidedExpenditure),
  };
  const validation = validatePartnershipContributionInputs(parsed);
  const result = validation.ok ? calculatePartnershipContribution(validation.inputs) : null;
  const sensitivity = validation.ok ? calculatePartnershipSensitivity(validation.inputs) : [];

  function setField(key: keyof PartnershipInputs, value: string) {
    setRaw((current) => ({ ...current, [key]: value }));
  }

  const issueFor = (key: keyof PartnershipInputs) => (validation.ok ? undefined : validation.issues.find((issue) => issue.field === key)?.message);

  return (
    <section className="my-8 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/40 sm:p-6" aria-labelledby="partnership-calculator-title">
      <h3 id="partnership-calculator-title" className="text-base font-semibold text-zinc-900 dark:text-zinc-50">What could this partnership contribute commercially?</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">Examine how incremental customer volume, recognised revenue, partner payments and implementation expenditure influence the direct commercial contribution of a proposed product partnership.</p>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Figures stay in this page. They are not stored or sent. Changing the comparison scenario does not change the numbers. Changing the assessment period does not rescale the amounts. The amounts must already match the period you enter.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <NumberField id="pc-months" label="Assessment period, whole months" value={raw.assessmentMonths} error={issueFor("assessmentMonths")} onChange={(value) => setField("assessmentMonths", value)} />
        <NumberField id="pc-customers" label="Expected incremental paying customers" value={raw.incrementalCustomers} error={issueFor("incrementalCustomers")} onChange={(value) => setField("incrementalCustomers", value)} />
        <NumberField id="pc-revenue" label="Recognised revenue per incremental customer, EUR" value={raw.revenuePerCustomer} error={issueFor("revenuePerCustomer")} onChange={(value) => setField("revenuePerCustomer", value)} />
        <NumberField id="pc-cost" label="Direct incremental cost per customer, EUR" value={raw.directCostPerCustomer} error={issueFor("directCostPerCustomer")} onChange={(value) => setField("directCostPerCustomer", value)} />
        <NumberField id="pc-share" label="Partner revenue share, percent" value={raw.partnerRevenueSharePercent} error={issueFor("partnerRevenueSharePercent")} onChange={(value) => setField("partnerRevenueSharePercent", value)} />
        <NumberField id="pc-fixed" label="Implementation and operating expenditure, EUR" value={raw.implementationAndOperatingExpenditure} error={issueFor("implementationAndOperatingExpenditure")} onChange={(value) => setField("implementationAndOperatingExpenditure", value)} />
        <NumberField id="pc-avoided" label="Independently supported avoided expenditure, EUR" value={raw.supportedAvoidedExpenditure} error={issueFor("supportedAvoidedExpenditure")} onChange={(value) => setField("supportedAvoidedExpenditure", value)} />
        <label className="text-sm font-semibold text-zinc-900 dark:text-zinc-50" htmlFor="pc-scenario">Comparison scenario<select id="pc-scenario" className={field} value={scenario} onChange={(event) => setScenario(event.target.value)}><option value="continue">Continue without the partnership</option><option value="build">Build internally</option><option value="buy">Purchase an alternative service</option><option value="commercial">Retain a conventional commercial arrangement</option><option value="other">Other comparison</option></select></label>
      </div>
      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">Only include expenditure that would genuinely be incurred under the selected comparison scenario and is not already reflected in another cost category. A fractional customer figure is a mathematical expectation, not a realised customer count.</p>
      {result ? <CalculatorResult months={validation.ok ? validation.inputs.assessmentMonths : 12} result={result} sensitivity={sensitivity} customers={validation.ok ? validation.inputs.incrementalCustomers : 0} inputs={validation.ok ? validation.inputs : DEFAULT_PARTNERSHIP_INPUTS} /> : <p className="mt-4 text-sm text-zinc-700 dark:text-zinc-300">Enter valid numbers to calculate. Invalid entries are not replaced with the defaults, and an empty field is not treated as zero.</p>}
      <button type="button" className="mt-4 rounded-md border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700" onClick={() => { setRaw(EMPTY_FIELDS); setScenario("continue"); }}>Reset calculator</button>
    </section>
  );
}

function NumberField({ id, label, value, error, onChange }: { id: string; label: string; value: string; error?: string; onChange: (value: string) => void }) {
  return (
    <label className="text-sm font-semibold text-zinc-900 dark:text-zinc-50" htmlFor={id}>{label}
      <input id={id} className={field} inputMode="decimal" value={value} aria-invalid={Boolean(error)} onChange={(event) => onChange(event.target.value)} />
      {error ? <span className="mt-1 block text-xs font-normal text-zinc-700 dark:text-zinc-300">{error}</span> : null}
    </label>
  );
}

function CalculatorResult({ months, result, sensitivity, customers, inputs }: { months: number; result: ReturnType<typeof calculatePartnershipContribution>; sensitivity: ReturnType<typeof calculatePartnershipSensitivity>; customers: number; inputs: PartnershipInputs }) {
  const samples = Array.from({ length: 21 }, (_, index) => {
    const volume = (index / 20) * Math.max(customers * 1.5, result.wholeCustomerThreshold ?? 0, 1);
    return { volume, contribution: contributionAt(volume, inputs) };
  });
  const minY = Math.min(...samples.map((sample) => sample.contribution), 0);
  const maxY = Math.max(...samples.map((sample) => sample.contribution), 0);
  const span = maxY - minY || 1;
  const points = samples.map((sample, index) => `${index * 16},${160 - ((sample.contribution - minY) / span) * 140}`).join(" ");
  const zeroY = 160 - ((0 - minY) / span) * 140;
  return (
    <div className="mt-4 space-y-2 text-sm text-zinc-800 dark:text-zinc-200" aria-live="polite">
      <p>Assessment period: {months} months. Remaining incremental contribution: {euros(result.remainingContribution)}.</p>
      <p>Incremental recognised revenue {euros(result.incrementalRevenue)}. Direct incremental customer costs {euros(result.directCustomerCosts)}. Partner-related payments {euros(result.partnerPayments)}.</p>
      <p>Fixed implementation and operating expenditure {euros(inputs.implementationAndOperatingExpenditure)}. Supported avoided expenditure {euros(inputs.supportedAvoidedExpenditure)}. Net fixed expenditure {euros(result.netFixedExpenditure)}.</p>
      <p>Contribution per incremental customer: {euros(result.contributionPerCustomer)}. Contribution at zero customers: {euros(result.baselineContribution)}.</p>
      <p>{thresholdLabel(result)}</p>
      <p>Positive modelled contribution does not independently establish that the partnership should proceed.</p>
      {customers <= 0 ? <p>Enter a positive customer estimate to compare relative customer volume scenarios.</p> : (
        <ul className="list-disc pl-5">
          {sensitivity.map((row) => <li key={row.multiplier}>{Math.round(row.multiplier * 100)}% of the estimate, {row.customers} customers as a mathematical expectation: {euros(row.contribution)}.</li>)}
        </ul>
      )}
      <svg viewBox="0 0 320 180" role="img" aria-label="Calculated contribution against customer volume for the current inputs" className="h-auto w-full max-w-md">
        <line x1="0" y1={zeroY} x2="320" y2={zeroY} stroke="#a1a1aa" strokeDasharray="4 4" />
        <polyline fill="none" stroke="#4ade80" strokeWidth="2" points={points} />
      </svg>
      <p className="text-zinc-600 dark:text-zinc-400">This simplified model estimates direct incremental commercial contribution under the entered assumptions. It does not represent company-level profitability, cash flow, tax obligations, financing requirements or a complete investment appraisal. It also leaves out attribution uncertainty, retention, non-linear costs, capacity, cash timing and opportunity cost.</p>
    </div>
  );
}
