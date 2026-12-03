"use client";

import { useMemo, useState } from "react";
import {
  ACTION_LABEL,
  BUSINESS_MODELS,
  CAPABILITIES,
  COMMERCIAL_CONDITIONS,
  CONDITION_LABEL,
  REQUIREMENT_LABEL,
  assessmentCoverage,
  assessmentSummary,
  compareCapabilityCost,
  developmentBrief,
  emptyAssessment,
  isDirty,
  type AssessmentState,
  type CapabilityId,
  type Condition,
  type CostInputs,
  type ProposedAction,
  type Requirement,
} from "@/lib/growth-function";

const field = "mt-1 w-full rounded-md border border-zinc-300 bg-white p-2 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

function euros(value: number) {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 2 }).format(value);
}

export function GrowthCapabilityGapAssessment() {
  const [state, setState] = useState<AssessmentState>(emptyAssessment);
  const [open, setOpen] = useState<CapabilityId | null>("market");
  const [notice, setNotice] = useState("");
  const [fallback, setFallback] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);
  const summary = useMemo(() => assessmentSummary(state), [state]);
  const coverage = assessmentCoverage(state);
  const markdown = useMemo(() => developmentBrief(state), [state]);

  function patch(id: CapabilityId, partial: Partial<AssessmentState["entries"][CapabilityId]>) {
    setState((current) => ({ ...current, entries: { ...current.entries, [id]: { ...current.entries[id], ...partial } } }));
    setNotice("");
    setFallback("");
  }

  function reset() {
    setState(emptyAssessment());
    setOpen("market");
    setNotice("");
    setFallback("");
    setConfirmReset(false);
  }

  async function copyBrief() {
    setFallback("");
    try {
      await navigator.clipboard.writeText(markdown);
      setNotice("Growth function development brief copied.");
    } catch {
      setNotice("");
      setFallback(markdown);
    }
  }

  return (
    <section className="my-8 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/40 sm:p-6" aria-labelledby="gap-title">
      <h3 id="gap-title" className="text-base font-semibold text-zinc-900 dark:text-zinc-50">What capabilities does your growth function need?</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">Assess your current requirements, identify capability gaps and prepare a practical Growth Function Development Brief.</p>
      <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">Select the capabilities your business currently requires, assess their condition and record the development actions you consider appropriate.</p>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Use non-confidential information. Your entries remain within this page unless you choose to copy them.</p>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{coverage} of 6 capabilities assessed. Progress indicates the number of capability areas reviewed. It does not measure growth maturity.</p>

      <div className="mt-4 grid gap-3">
        <label className="text-sm font-semibold text-zinc-900 dark:text-zinc-50" htmlFor="gf-model">
          Business model
          <select id="gf-model" className={field} value={state.businessModel} onChange={(event) => setState((current) => ({ ...current, businessModel: event.target.value as AssessmentState["businessModel"] }))}>
            {BUSINESS_MODELS.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold text-zinc-900 dark:text-zinc-50" htmlFor="gf-condition">
          Commercial condition
          <select id="gf-condition" className={field} value={state.commercialCondition} onChange={(event) => setState((current) => ({ ...current, commercialCondition: event.target.value as AssessmentState["commercialCondition"] }))}>
            {COMMERCIAL_CONDITIONS.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold text-zinc-900 dark:text-zinc-50" htmlFor="gf-mandate">
          Commercial mandate
          <textarea id="gf-mandate" className={field} rows={2} value={state.mandate} placeholder="e.g. Establish a repeatable mechanism for acquiring suitable B2B customers." onChange={(event) => setState((current) => ({ ...current, mandate: event.target.value }))} />
        </label>
      </div>

      <div className="mt-4 space-y-3">
        {CAPABILITIES.map((item) => {
          const entry = state.entries[item.id];
          const expanded = open === item.id;
          return (
            <div key={item.id} className="rounded-md border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-950">
              <button type="button" className="flex w-full items-start justify-between gap-3 p-3 text-left" aria-expanded={expanded} onClick={() => setOpen(expanded ? null : item.id)}>
                <span>
                  <span className="block text-sm font-semibold text-zinc-900 dark:text-zinc-50">{item.title}</span>
                  <span className="mt-1 block text-xs text-zinc-500">{REQUIREMENT_LABEL[entry.requirement]} · {CONDITION_LABEL[entry.condition]}</span>
                </span>
                <span className="text-xs text-zinc-500">{expanded ? "Hide" : "Review"}</span>
              </button>
              {expanded ? (
                <div className="space-y-3 border-t border-zinc-200 p-3 dark:border-zinc-800">
                  <p className="text-sm text-zinc-800 dark:text-zinc-200">{item.question}</p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">{item.support}</p>
                  <label className="block text-sm text-zinc-700 dark:text-zinc-300" htmlFor={`req-${item.id}`}>
                    Commercial requirement
                    <select id={`req-${item.id}`} className={field} value={entry.requirement} onChange={(event) => patch(item.id, { requirement: event.target.value as Requirement })}>
                      {(Object.keys(REQUIREMENT_LABEL) as Requirement[]).map((key) => <option key={key} value={key}>{REQUIREMENT_LABEL[key]}</option>)}
                    </select>
                  </label>
                  <label className="block text-sm text-zinc-700 dark:text-zinc-300" htmlFor={`cond-${item.id}`}>
                    Capability condition
                    <select id={`cond-${item.id}`} className={field} value={entry.condition} onChange={(event) => patch(item.id, { condition: event.target.value as Condition })}>
                      {(Object.keys(CONDITION_LABEL) as Condition[]).map((key) => <option key={key} value={key}>{CONDITION_LABEL[key]}</option>)}
                    </select>
                  </label>
                  <label className="block text-sm text-zinc-700 dark:text-zinc-300" htmlFor={`owner-${item.id}`}>
                    Current owner or responsible function
                    <input id={`owner-${item.id}`} className={field} value={entry.owner} placeholder="e.g. Founder, product team, marketing specialist or external partner." onChange={(event) => patch(item.id, { owner: event.target.value })} />
                  </label>
                  <label className="block text-sm text-zinc-700 dark:text-zinc-300" htmlFor={`evidence-${item.id}`}>
                    Supporting evidence or observations
                    <textarea id={`evidence-${item.id}`} className={field} rows={3} value={entry.evidence} placeholder="What supports your assessment of this capability?" onChange={(event) => patch(item.id, { evidence: event.target.value })} />
                  </label>
                  <label className="block text-sm text-zinc-700 dark:text-zinc-300" htmlFor={`action-${item.id}`}>
                    Proposed development action
                    <select id={`action-${item.id}`} className={field} value={entry.action} onChange={(event) => patch(item.id, { action: event.target.value as ProposedAction })}>
                      {(Object.keys(ACTION_LABEL) as ProposedAction[]).map((key) => <option key={key} value={key}>{ACTION_LABEL[key]}</option>)}
                    </select>
                  </label>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="mt-4 space-y-2 text-sm text-zinc-700 dark:text-zinc-300" aria-live="polite">
        <p>Required capability gaps: {summary.gaps.length ? summary.gaps.join("; ") : "none identified from the entries so far"}.</p>
        <p>Required but not yet assessed: {summary.unassessed.length ? summary.unassessed.join(", ") : "none"}.</p>
        <p>Established or developing: {summary.established.length ? summary.established.join("; ") : "none recorded"}.</p>
        <p>Ownership requiring clarification: {summary.ownership.length ? summary.ownership.join(", ") : "none"}.</p>
        <p>Commercial requirements not yet determined: {summary.undetermined.length ? summary.undetermined.join(", ") : "none"}.</p>
        {summary.warnings.map((warning) => <p key={warning}>{warning}</p>)}
        <p>Recruitment, procurement, security, contractual, financial and governance requirements must be considered independently. This assessment does not authorise hiring or investment.</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className="rounded-md bg-zinc-900 px-3 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900" onClick={copyBrief}>Copy growth function development brief</button>
        <button type="button" className="rounded-md border border-zinc-300 px-3 py-2 text-sm text-zinc-800 dark:border-zinc-700 dark:text-zinc-200" onClick={() => setFallback(fallback ? "" : markdown)}>{fallback ? "Hide development brief" : "Preview development brief"}</button>
        {confirmReset ? (
          <>
            <button type="button" className="rounded-md border border-zinc-300 px-3 py-2 text-sm text-zinc-800 dark:border-zinc-700 dark:text-zinc-200" onClick={reset}>Clear the assessment</button>
            <button type="button" className="rounded-md border border-zinc-300 px-3 py-2 text-sm text-zinc-800 dark:border-zinc-700 dark:text-zinc-200" onClick={() => setConfirmReset(false)}>Keep the entries</button>
          </>
        ) : (
          <button type="button" className="rounded-md border border-zinc-300 px-3 py-2 text-sm text-zinc-800 dark:border-zinc-700 dark:text-zinc-200" onClick={() => (isDirty(state) ? setConfirmReset(true) : reset())}>Reset assessment</button>
        )}
      </div>
      {notice ? <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300" role="status">{notice}</p> : null}
      {fallback ? <textarea id="growth-brief-fallback" readOnly className={`${field} mt-3 font-mono`} rows={12} value={fallback} aria-label="Growth function development brief" /> : null}
    </section>
  );
}

const DEFAULT_FIELDS = {
  salary: "48000",
  employerRate: "25",
  otherAnnual: "3600",
  usableHours: "100",
  hourlyRate: "75",
  requiredHours: "40",
  fixedExternal: "0",
};

function parseField(value: string): number | null {
  if (value.trim() === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function GrowthCapabilityInvestmentCalculator() {
  const [fields, setFields] = useState(DEFAULT_FIELDS);
  const parsed = {
    salary: parseField(fields.salary),
    employerRate: parseField(fields.employerRate),
    otherAnnual: parseField(fields.otherAnnual),
    usableHours: parseField(fields.usableHours),
    hourlyRate: parseField(fields.hourlyRate),
    requiredHours: parseField(fields.requiredHours),
    fixedExternal: parseField(fields.fixedExternal),
  };
  const ready = Object.values(parsed).every((value) => value !== null);
  const result = ready
    ? compareCapabilityCost({
        salary: parsed.salary as number,
        employerRate: (parsed.employerRate as number) / 100,
        otherAnnual: parsed.otherAnnual as number,
        usableHours: parsed.usableHours as number,
        hourlyRate: parsed.hourlyRate as number,
        requiredHours: parsed.requiredHours as number,
        fixedExternal: parsed.fixedExternal as number,
      } satisfies CostInputs)
    : null;

  function update(key: keyof typeof DEFAULT_FIELDS, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
  }

  const scale = result && result.ok ? Math.max(result.monthlyInternal, result.monthlyExternal, 1) : 1;

  return (
    <section className="my-8 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/40 sm:p-6" aria-labelledby="cost-title">
      <h3 id="cost-title" className="text-base font-semibold text-zinc-900 dark:text-zinc-50">Compare the cost of developing a growth capability</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">Compare illustrative internal employment costs with external specialist expenditure under explicit assumptions. The lower direct cost is not a recommendation.</p>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <fieldset className="grid gap-3">
          <legend className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Internal role</legend>
          <label className="text-sm text-zinc-700 dark:text-zinc-300" htmlFor="cost-salary">Gross annual salary, euros<input id="cost-salary" inputMode="decimal" className={field} value={fields.salary} onChange={(event) => update("salary", event.target.value)} /></label>
          <label className="text-sm text-zinc-700 dark:text-zinc-300" htmlFor="cost-employer">Additional employer costs, percent<input id="cost-employer" inputMode="decimal" className={field} value={fields.employerRate} onChange={(event) => update("employerRate", event.target.value)} /></label>
          <label className="text-sm text-zinc-700 dark:text-zinc-300" htmlFor="cost-other">Other annual role costs, euros<input id="cost-other" inputMode="decimal" className={field} value={fields.otherAnnual} onChange={(event) => update("otherAnnual", event.target.value)} /></label>
          <label className="text-sm text-zinc-700 dark:text-zinc-300" htmlFor="cost-hours">Estimated usable specialist hours per month<input id="cost-hours" inputMode="decimal" className={field} value={fields.usableHours} onChange={(event) => update("usableHours", event.target.value)} /></label>
        </fieldset>
        <fieldset className="grid gap-3">
          <legend className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">External specialist support</legend>
          <label className="text-sm text-zinc-700 dark:text-zinc-300" htmlFor="cost-rate">External hourly specialist rate, euros<input id="cost-rate" inputMode="decimal" className={field} value={fields.hourlyRate} onChange={(event) => update("hourlyRate", event.target.value)} /></label>
          <label className="text-sm text-zinc-700 dark:text-zinc-300" htmlFor="cost-required">Estimated specialist hours required per month<input id="cost-required" inputMode="decimal" className={field} value={fields.requiredHours} onChange={(event) => update("requiredHours", event.target.value)} /></label>
          <label className="text-sm text-zinc-700 dark:text-zinc-300" htmlFor="cost-fixed">Optional external fixed monthly costs, euros<input id="cost-fixed" inputMode="decimal" className={field} value={fields.fixedExternal} onChange={(event) => update("fixedExternal", event.target.value)} /></label>
        </fieldset>
      </div>
      <div className="mt-4 space-y-2 text-sm text-zinc-700 dark:text-zinc-300" aria-live="polite">
        {!ready || !result || !result.ok ? <p>{result && !result.ok ? result.message : "Enter a finite, non-negative value in every field before a comparison is shown."}</p> : (
          <>
            <p>Estimated internal monthly cost: {euros(result.monthlyInternal)}. Estimated annual internal cost: {euros(result.annualInternal)}.</p>
            <p>Estimated internal cost per usable hour: {euros(result.hourlyInternal)}. External hourly rate: {euros(parsed.hourlyRate as number)}.</p>
            <p>Estimated external monthly cost: {euros(result.monthlyExternal)}.</p>
            <p>Direct monthly cost difference, internal minus external: {euros(result.difference)}. {result.difference === 0 ? "The estimated direct monthly costs are equal under the entered assumptions." : result.difference > 0 ? "External support has the lower modelled direct monthly cost." : "The internal role has the lower modelled direct monthly cost."}</p>
            <p>{result.equivalence === null ? "Direct cost equivalence point: unavailable under these inputs." : `Direct cost equivalence point: ${result.equivalence.toFixed(2)} external hours per month.`}</p>
            <p>{result.shortfall > 0 ? `Estimated internal capacity shortfall: ${result.shortfall.toLocaleString("en-GB")} hours.` : `Estimated unused internal specialist capacity: ${result.unused.toLocaleString("en-GB")} hours.`}</p>
            <p>Estimated workload relative to usable internal capacity: {result.utilisation.toFixed(0)} percent. This is a workload-to-capacity ratio, not measured productivity.</p>
            <div className="mt-2 space-y-2" aria-hidden="true">
              <div className="h-3 rounded bg-zinc-200 dark:bg-zinc-800"><div className="h-3 rounded bg-zinc-700 dark:bg-zinc-300" style={{ width: `${(result.monthlyInternal / scale) * 100}%` }} /></div>
              <div className="h-3 rounded bg-zinc-200 dark:bg-zinc-800"><div className="h-3 rounded bg-zinc-400 dark:bg-zinc-500" style={{ width: `${(result.monthlyExternal / scale) * 100}%` }} /></div>
            </div>
            <p className="text-xs text-zinc-500">The upper bar is the internal monthly cost. The lower bar is the external monthly cost. The same scale is used for both. A shorter bar is not a preferred arrangement.</p>
            {result.shortfall > 0 ? <p>The estimated requirement exceeds the internal role&apos;s usable specialist capacity. The two options do not currently provide equivalent capacity. The cost comparison is of the selected arrangements, not of one role completing work it cannot cover.</p> : null}
            {result.equivalenceExceedsCapacity ? <p>The direct cost equivalence point exceeds the stated usable capacity of the internal role. Cost equivalence may not be achievable within the modelled internal capacity.</p> : null}
            {parsed.requiredHours === 0 ? <p>External hourly expenditure is zero under these inputs. That does not show that an internal role is unjustified.</p> : null}
            {result.fixedExceedsInternal ? <p>The fixed external monthly cost already exceeds the internal monthly direct cost before any hourly work is purchased. A negative hourly equivalence point is not shown.</p> : null}
            {result.utilisation === 100 ? <p>The modelled workload uses the full stated usable capacity. That leaves no modelled contingency for other responsibilities.</p> : null}
          </>
        )}
      </div>
      <button type="button" className="mt-4 rounded-md border border-zinc-300 px-3 py-2 text-sm text-zinc-800 dark:border-zinc-700 dark:text-zinc-200" onClick={() => setFields(DEFAULT_FIELDS)}>Reset assumptions</button>
      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">Illustrative direct cost comparison. Employer costs are user-entered assumptions, not statutory rates. Excludes differences in expertise, availability, employment obligations, recruitment costs, external minimum commitments, taxation and the commercial value of unused capacity. The default 25 percent is not a Portuguese or any other jurisdiction&apos;s official rate. Actual external engagements may include minimum commitments or project fees that this model does not represent.</p>
    </section>
  );
}
