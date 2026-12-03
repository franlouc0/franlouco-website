"use client";

import { useMemo, useState } from "react";
import {
  DECISION_LABEL,
  DIMENSIONS,
  PURPOSE_LABEL,
  STATUS_LABEL,
  assessmentCoverage,
  decisionBrief,
  emptyReadiness,
  isReadinessDirty,
  marketingContribution,
  readinessSummary,
  type AssessmentStatus,
  type DimensionId,
  type InvestmentDecision,
  type InvestmentPurpose,
  type ReadinessState,
} from "@/lib/marketing-investment";

const field = "mt-1 w-full rounded-md border border-zinc-300 bg-white p-2 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

function euros(value: number) {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 2 }).format(value);
}

export function MarketingInvestmentReadinessAssessment() {
  const [state, setState] = useState<ReadinessState>(emptyReadiness);
  const [open, setOpen] = useState<DimensionId | null>("objective");
  const [notice, setNotice] = useState("");
  const [fallback, setFallback] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);
  const summary = useMemo(() => readinessSummary(state), [state]);
  const coverage = assessmentCoverage(state);
  const markdown = useMemo(() => decisionBrief(state), [state]);

  function patch(id: DimensionId, partial: Partial<ReadinessState["entries"][DimensionId]>) {
    setState((current) => ({ ...current, entries: { ...current.entries, [id]: { ...current.entries[id], ...partial } } }));
    setNotice("");
    setFallback("");
  }

  function reset() {
    setState(emptyReadiness());
    setOpen("objective");
    setNotice("");
    setFallback("");
    setConfirmReset(false);
  }

  async function copyBrief() {
    setFallback("");
    try {
      await navigator.clipboard.writeText(markdown);
      setNotice("Marketing investment decision brief copied.");
    } catch {
      setNotice("");
      setFallback(markdown);
    }
  }

  return (
    <section className="my-8 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/40 sm:p-6" aria-labelledby="readiness-title">
      <h3 id="readiness-title" className="text-base font-semibold text-zinc-900 dark:text-zinc-50">Does your business need more marketing?</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">Examine the commercial justification for your next marketing investment and prepare a practical Marketing Investment Decision Brief.</p>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Use non-confidential information. Your entries remain within this page unless you choose to copy them. {coverage} of 6 dimensions assessed. Assessment coverage indicates how many considerations have been reviewed. It does not measure investment readiness.</p>
      <div className="mt-4 grid gap-3">
        <label className="text-sm font-semibold text-zinc-900 dark:text-zinc-50" htmlFor="mi-proposal">Proposed marketing investment<textarea id="mi-proposal" className={field} rows={2} value={state.proposal} placeholder="e.g. Increase paid acquisition expenditure to reach additional B2B customers." onChange={(event) => setState((current) => ({ ...current, proposal: event.target.value }))} /></label>
        <label className="text-sm font-semibold text-zinc-900 dark:text-zinc-50" htmlFor="mi-purpose">Investment purpose<select id="mi-purpose" className={field} value={state.purpose} onChange={(event) => setState((current) => ({ ...current, purpose: event.target.value as InvestmentPurpose }))}>{(Object.keys(PURPOSE_LABEL) as InvestmentPurpose[]).map((key) => <option key={key} value={key}>{PURPOSE_LABEL[key]}</option>)}</select></label>
        <label className="text-sm font-semibold text-zinc-900 dark:text-zinc-50" htmlFor="mi-spend">Proposed expenditure or budget limit<input id="mi-spend" className={field} value={state.expenditure} placeholder="e.g. €5,000 over 60 days." onChange={(event) => setState((current) => ({ ...current, expenditure: event.target.value }))} /></label>
        <label className="text-sm font-semibold text-zinc-900 dark:text-zinc-50" htmlFor="mi-context">Product, segment or commercial mechanism<input id="mi-context" className={field} value={state.context} placeholder="Optional. Do not enter confidential customer information." onChange={(event) => setState((current) => ({ ...current, context: event.target.value }))} /></label>
      </div>
      <div className="mt-4 space-y-3">
        {DIMENSIONS.map((item) => {
          const entry = state.entries[item.id];
          const expanded = open === item.id;
          return (
            <div key={item.id} className="rounded-md border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-950">
              <button type="button" className="flex w-full items-start justify-between gap-3 p-3 text-left" aria-expanded={expanded} onClick={() => setOpen(expanded ? null : item.id)}>
                <span>
                  <span className="block text-sm font-semibold text-zinc-900 dark:text-zinc-50">{item.title}</span>
                  <span className="mt-1 block text-xs text-zinc-500">{STATUS_LABEL[entry.status]}</span>
                </span>
                <span className="text-xs text-zinc-500">{expanded ? "Hide" : "Review"}</span>
              </button>
              {expanded ? (
                <div className="space-y-3 border-t border-zinc-200 p-3 dark:border-zinc-800">
                  <p className="text-sm text-zinc-800 dark:text-zinc-200">{item.question}</p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">{item.support}</p>
                  <label className="block text-sm text-zinc-700 dark:text-zinc-300" htmlFor={`status-${item.id}`}>Assessment<select id={`status-${item.id}`} className={field} value={entry.status} onChange={(event) => patch(item.id, { status: event.target.value as AssessmentStatus })}>{(Object.keys(STATUS_LABEL) as AssessmentStatus[]).map((key) => <option key={key} value={key}>{STATUS_LABEL[key]}</option>)}</select></label>
                  <label className="block text-sm text-zinc-700 dark:text-zinc-300" htmlFor={`notes-${item.id}`}>Supporting notes<textarea id={`notes-${item.id}`} className={field} rows={3} value={entry.notes} placeholder={item.placeholder} onChange={(event) => patch(item.id, { notes: event.target.value })} /></label>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
      <div className="mt-4 grid gap-3">
        <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Record your investment decision</p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">The assessment does not decide on your behalf.</p>
        <label className="text-sm text-zinc-700 dark:text-zinc-300" htmlFor="mi-decision">Decision<select id="mi-decision" className={field} value={state.decision} onChange={(event) => setState((current) => ({ ...current, decision: event.target.value as InvestmentDecision }))}>{(Object.keys(DECISION_LABEL) as InvestmentDecision[]).map((key) => <option key={key} value={key}>{DECISION_LABEL[key]}</option>)}</select></label>
        <label className="text-sm text-zinc-700 dark:text-zinc-300" htmlFor="mi-rationale">Decision rationale<textarea id="mi-rationale" className={field} rows={2} value={state.rationale} placeholder="Why is this the appropriate next investment?" onChange={(event) => setState((current) => ({ ...current, rationale: event.target.value }))} /></label>
        <label className="text-sm text-zinc-700 dark:text-zinc-300" htmlFor="mi-owner">Accountable decision owner<input id="mi-owner" className={field} value={state.owner} placeholder="Role or responsible function." onChange={(event) => setState((current) => ({ ...current, owner: event.target.value }))} /></label>
        <label className="text-sm text-zinc-700 dark:text-zinc-300" htmlFor="mi-review">Next review condition<input id="mi-review" className={field} value={state.review} placeholder="e.g. Review after obtaining qualified customer feedback." onChange={(event) => setState((current) => ({ ...current, review: event.target.value }))} /></label>
      </div>
      <div className="mt-4 space-y-2 text-sm text-zinc-700 dark:text-zinc-300" aria-live="polite">
        <p>Sufficiently understood: {summary.understood.length}. Partly understood: {summary.partial.length}. Important unresolved issues: {summary.material.length}. Not assessed: {summary.unreviewed.length}.</p>
        {summary.material.length ? <p>Unresolved: {summary.material.join(", ")}.</p> : null}
        {summary.warnings.map((warning) => <p key={warning}>{warning}</p>)}
        <p>This assessment does not verify the evidence and does not authorise expenditure. Financial, legal, contractual, procurement and governance requirements remain separate.</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className="rounded-md bg-zinc-900 px-3 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900" onClick={copyBrief}>Copy marketing investment decision brief</button>
        <button type="button" className="rounded-md border border-zinc-300 px-3 py-2 text-sm text-zinc-800 dark:border-zinc-700 dark:text-zinc-200" onClick={() => setFallback(fallback ? "" : markdown)}>{fallback ? "Hide decision brief" : "Preview decision brief"}</button>
        {confirmReset ? (
          <>
            <button type="button" className="rounded-md border border-zinc-300 px-3 py-2 text-sm text-zinc-800 dark:border-zinc-700 dark:text-zinc-200" onClick={reset}>Clear the assessment</button>
            <button type="button" className="rounded-md border border-zinc-300 px-3 py-2 text-sm text-zinc-800 dark:border-zinc-700 dark:text-zinc-200" onClick={() => setConfirmReset(false)}>Keep the entries</button>
          </>
        ) : (
          <button type="button" className="rounded-md border border-zinc-300 px-3 py-2 text-sm text-zinc-800 dark:border-zinc-700 dark:text-zinc-200" onClick={() => (isReadinessDirty(state) ? setConfirmReset(true) : reset())}>Reset assessment</button>
        )}
      </div>
      {notice ? <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300" role="status">{notice}</p> : null}
      {fallback ? <textarea id="marketing-brief-fallback" readOnly className={`${field} mt-3 font-mono`} rows={12} value={fallback} aria-label="Marketing investment decision brief" /> : null}
    </section>
  );
}

const DEFAULT_FIELDS = { marketing: "5000", customers: "50", revenue: "300", directCost: "160", fixed: "0", period: "12" };

function parseField(value: string): number | null {
  if (value.trim() === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function MarginalMarketingInvestmentCalculator() {
  const [fields, setFields] = useState(DEFAULT_FIELDS);
  const parsed = {
    marketing: parseField(fields.marketing),
    customers: parseField(fields.customers),
    revenue: parseField(fields.revenue),
    directCost: parseField(fields.directCost),
    fixed: parseField(fields.fixed),
    period: parseField(fields.period),
  };
  const ready = Object.values(parsed).every((value) => value !== null);
  const result = ready
    ? marketingContribution({
        marketing: parsed.marketing as number,
        customers: parsed.customers as number,
        revenue: parsed.revenue as number,
        directCost: parsed.directCost as number,
        fixed: parsed.fixed as number,
        period: parsed.period as number,
      })
    : null;

  function update(key: keyof typeof DEFAULT_FIELDS, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
  }

  const sign = result && result.ok ? (result.remaining > 0 ? "Positive modelled direct contribution under the entered assumptions." : result.remaining < 0 ? "The estimated additional customer contribution does not recover the selected investment costs." : "The modelled customer contribution equals the selected investment costs.") : "";

  return (
    <section className="my-8 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/40 sm:p-6" aria-labelledby="marginal-title">
      <h3 id="marginal-title" className="text-base font-semibold text-zinc-900 dark:text-zinc-50">Will your next marketing investment create additional contribution?</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">Estimate incremental commercial value using explicit customer, revenue and cost assumptions over a selected assessment period. The result is not an approval to invest.</p>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <fieldset className="grid gap-3">
          <legend className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Investment assumptions</legend>
          <label className="text-sm text-zinc-700 dark:text-zinc-300" htmlFor="mm-marketing">Additional marketing expenditure, euros<input id="mm-marketing" inputMode="decimal" className={field} value={fields.marketing} onChange={(event) => update("marketing", event.target.value)} /></label>
          <label className="text-sm text-zinc-700 dark:text-zinc-300" htmlFor="mm-fixed">Additional fixed expenditure, euros<input id="mm-fixed" inputMode="decimal" className={field} value={fields.fixed} onChange={(event) => update("fixed", event.target.value)} /></label>
          <label className="text-sm text-zinc-700 dark:text-zinc-300" htmlFor="mm-period">Assessment period, months<input id="mm-period" inputMode="decimal" className={field} value={fields.period} onChange={(event) => update("period", event.target.value)} /></label>
        </fieldset>
        <fieldset className="grid gap-3">
          <legend className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Customer assumptions</legend>
          <label className="text-sm text-zinc-700 dark:text-zinc-300" htmlFor="mm-customers">Expected incremental paying customers<input id="mm-customers" inputMode="decimal" className={field} value={fields.customers} onChange={(event) => update("customers", event.target.value)} /></label>
          <label className="text-sm text-zinc-700 dark:text-zinc-300" htmlFor="mm-revenue">Recognised revenue per customer, euros<input id="mm-revenue" inputMode="decimal" className={field} value={fields.revenue} onChange={(event) => update("revenue", event.target.value)} /></label>
          <label className="text-sm text-zinc-700 dark:text-zinc-300" htmlFor="mm-cost">Direct incremental cost per customer, euros<input id="mm-cost" inputMode="decimal" className={field} value={fields.directCost} onChange={(event) => update("directCost", event.target.value)} /></label>
        </fieldset>
      </div>
      <div className="mt-4 space-y-2 text-sm text-zinc-700 dark:text-zinc-300" aria-live="polite">
        {!ready || !result || !result.ok ? <p>{result && !result.ok ? result.message : "Enter a finite, non-negative value in every field before a result is shown."}</p> : (
          <>
            <p>Assessment period: {parsed.period} months. Changing the period does not recalculate the revenue or cost figures. Those figures must already refer to the period you have named.</p>
            <p>Remaining incremental contribution: {euros(result.remaining)}. {sign}</p>
            <p>Incremental revenue: {euros(result.revenueTotal)}. Direct customer-related costs: {euros(result.directTotal)}. Contribution per customer: {euros(result.contributionEach)}. Contribution before the entered investment: {euros(result.contributionBefore)}.</p>
            <p>{result.marginalAcquisition === null ? "Marginal acquisition expenditure per customer: unavailable. No incremental customers have been entered." : `Marginal acquisition expenditure per customer: ${euros(result.marginalAcquisition)}. This is marketing expenditure only, not a fully loaded acquisition cost.`}</p>
            <p>{result.wholeCustomers === null ? result.breakEvenReason : `Continuous break-even: ${result.continuousBreakEven?.toFixed(3)} customers. Minimum whole-customer requirement for non-negative contribution: ${result.wholeCustomers}.`}</p>
            <p>{result.contributionReturn === null ? "Direct contribution return on entered investment: unavailable. There is no positive entered expenditure to recover." : `Direct contribution return on entered investment: ${result.contributionReturn.toFixed(2)} percent. This is not ROAS, lifetime value, or company profit.`}</p>
            <p>Customer estimates should represent genuinely additional customers, not all customers attributed to marketing. Recognised revenue is not cash collected, and a positive result is not proof of profitability.</p>
            {result.maxMarketing < 0 ? <p>The selected customer contribution does not cover the entered non-marketing fixed expenditure. The mathematical marketing boundary is negative and is not a recommended budget.</p> : <p>Mathematical marketing-expenditure boundary under these assumptions: {euros(result.maxMarketing)}. That boundary excludes unentered costs, risk and any required margin. It is not a recommended budget.</p>}
          </>
        )}
      </div>
      <button type="button" className="mt-4 rounded-md border border-zinc-300 px-3 py-2 text-sm text-zinc-800 dark:border-zinc-700 dark:text-zinc-200" onClick={() => setFields(DEFAULT_FIELDS)}>Reset assumptions</button>
      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">Hypothetical financial model. Excludes unentered overheads, taxation, financing costs, cash timing and uncertainty. Customer estimates must represent genuinely incremental acquisition. Positive modelled contribution is not proof of profitability or approval to invest. This is not financial advice.</p>
    </section>
  );
}
