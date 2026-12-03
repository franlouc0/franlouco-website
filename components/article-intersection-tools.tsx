"use client";

import { useMemo, useState } from "react";
import { formatEuro } from "@/lib/net-capacity";
import { computeAbsorption, computeSegment, formatCount, formatMonths, formatRatio } from "@/lib/commercial-ops";

const DIMENSIONS = [
  { id: "promise", title: "Market promise", question: "Does our commercial proposition accurately reflect what customers can receive?", action: "Review positioning, availability claims and customer expectations." },
  { id: "demand", title: "Demand profile", question: "Do we understand the requirements of the customer segments we intend to attract?", action: "Investigate customer requirements, implementation needs and segment fit." },
  { id: "product", title: "Product readiness", question: "Can the product reliably deliver the intended outcome for those customers?", action: "Verify essential workflows, technical dependencies and customer activation." },
  { id: "delivery", title: "Delivery capacity", question: "Can the organisation support the expected customer volume without unacceptable service deterioration?", action: "Assess onboarding, implementation, technical infrastructure and support capacity." },
  { id: "economics", title: "Commercial economics", question: "Do we have sufficient evidence about the costs and commercial contribution of serving these customers?", action: "Review acquisition, delivery costs, retention and financial requirements." },
  { id: "feedback", title: "Feedback and adaptation", question: "Do actual customer experiences inform both marketing and operational decisions?", action: "Connect customer feedback, adoption evidence and operational observations." },
] as const;

const STATUSES = ["Established", "Partially established", "Not established", "Not assessed"] as const;
type Status = (typeof STATUSES)[number];
const LEVELS = ["Not yet established", "Limited", "Stronger"] as const;
type Level = (typeof LEVELS)[number];

const INITIAL: Record<string, Status> = Object.fromEntries(DIMENSIONS.map((item) => [item.id, "Not assessed"]));

function unresolved(status: Status) {
  return status !== "Established";
}

function needsAction(status: Status) {
  return status === "Partially established" || status === "Not established";
}

function conditionFor(demand: Level, capacity: Level) {
  if (demand === "Not yet established" || capacity === "Not yet established") return "Further assessment required";
  if (demand === "Limited" && capacity === "Limited") return "Focused validation";
  if (demand === "Stronger" && capacity === "Limited") return "Capacity development";
  if (demand === "Limited" && capacity === "Stronger") return "Commercial activation";
  return "Evaluate controlled expansion";
}

export function ReadinessAssessment() {
  const [answers, setAnswers] = useState<Record<string, Status>>(INITIAL);
  const [demand, setDemand] = useState<Level>("Not yet established");
  const [capacity, setCapacity] = useState<Level>("Not yet established");
  const [notice, setNotice] = useState("");
  const [fallback, setFallback] = useState("");
  const counts = useMemo(() => ({
    established: DIMENSIONS.filter((item) => answers[item.id] === "Established").length,
    partial: DIMENSIONS.filter((item) => answers[item.id] === "Partially established").length,
    missing: DIMENSIONS.filter((item) => answers[item.id] === "Not established").length,
    open: DIMENSIONS.filter((item) => answers[item.id] === "Not assessed").length,
  }), [answers]);
  const condition = conditionFor(demand, capacity);
  const productWarning = capacity === "Stronger" && unresolved(answers.product);
  const deliveryWarning = capacity === "Stronger" && unresolved(answers.delivery);
  const economicsWarning = unresolved(answers.economics);
  const promiseWarning = unresolved(answers.promise);
  const answered = DIMENSIONS.length - counts.open;

  const markdown = useMemo(() => {
    const lines = ["# Commercial-Operational Readiness Assessment", "", "## Business conditions", ""];
    DIMENSIONS.forEach((item) => {
      lines.push(`### ${item.title}`, "", `Status: ${answers[item.id]}`, "");
      if (needsAction(answers[item.id])) lines.push(`Potential next action: ${item.action}`, "");
    });
    lines.push(
      "## Demand-Capacity Matrix",
      "",
      `Demand evidence: ${demand}`,
      "",
      `Delivery capacity: ${capacity}`,
      "",
      `Preliminary operating condition: ${condition}`,
      "",
      "## Unresolved conditions",
      "",
    );
    if (promiseWarning) lines.push("Market promise remains unresolved. Review the difference between commercial expectations and what customers can currently receive.", "");
    if (productWarning) lines.push("Product readiness remains unresolved. Review the requirements of the intended customer segment before acting on the selected capacity classification.", "");
    if (deliveryWarning) lines.push("Available delivery capacity has not been sufficiently established through the assessment. Review the underlying evidence before accepting additional commitments.", "");
    if (economicsWarning) lines.push("Commercial economics requires further assessment. Stronger demand and delivery capacity do not independently establish financial sustainability.", "");
    DIMENSIONS.filter((item) => needsAction(answers[item.id])).forEach((item) => lines.push(`${item.title}: ${item.action}`, ""));
    if (!promiseWarning && !productWarning && !deliveryWarning && !economicsWarning && counts.open === 0 && counts.missing === 0 && counts.partial === 0) {
      lines.push("No unresolved dimension was reported. This is still not approval to scale.", "");
    }
    lines.push(
      "## Important limitations",
      "",
      "This qualitative assessment does not establish approval to scale. Review financial resources, customer economics, delivery requirements, risks and mandatory obligations before making consequential commitments.",
    );
    return lines.join("\n");
  }, [answers, capacity, condition, counts, deliveryWarning, demand, economicsWarning, productWarning, promiseWarning]);

  async function copySummary() {
    setNotice("");
    setFallback("");
    try {
      await navigator.clipboard.writeText(markdown);
      setNotice("Readiness assessment copied.");
    } catch {
      setFallback(markdown);
      setNotice("Clipboard copy failed. Select the summary below.");
    }
  }

  function reset() {
    setAnswers(INITIAL);
    setDemand("Not yet established");
    setCapacity("Not yet established");
    setNotice("");
    setFallback("");
  }

  return (
    <section className="my-8 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/40 sm:p-6" aria-labelledby="readiness-title">
      <h3 id="readiness-title" className="text-base font-semibold text-zinc-900 dark:text-zinc-50">Is your business ready to support more demand?</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">Assess the relationship between the commercial proposition and current operating capabilities, using evidence you already have. The counts are not a readiness score. Answers stay in the browser.</p>
      <p className="mt-4 text-sm text-zinc-700 dark:text-zinc-300" aria-live="polite">{answered} of 6 dimensions assessed.</p>
      <div className="mt-4 space-y-4">
        {DIMENSIONS.map((item, index) => (
          <fieldset key={item.id} className="rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950">
            <legend className="px-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">{index + 1}. {item.title}</legend>
            <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">{item.question}</p>
            <div className="flex flex-col gap-2">
              {STATUSES.map((status) => (
                <label key={status} className="flex cursor-pointer items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <input type="radio" className="mt-1" name={`readiness-${item.id}`} value={status} checked={answers[item.id] === status} onChange={() => setAnswers((current) => ({ ...current, [item.id]: status }))} />
                  <span>{status}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <LevelField legend="Demand evidence" name="readiness-demand" hint="Consider relevant customer behaviour, purchasing commitments and repeatable commercial activity. General interest is not purchasing demand." value={demand} onChange={setDemand} />
        <LevelField legend="Delivery capacity" name="readiness-capacity" hint="Consider the intended customer segment and the proposed level of additional demand." value={capacity} onChange={setCapacity} />
      </div>
      <div className="mt-4 rounded-md border border-zinc-200 bg-white p-3 text-sm text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300" aria-live="polite">
        <p>Established: {counts.established}. Partially established: {counts.partial}. Not established: {counts.missing}. Unassessed: {counts.open}.</p>
        <p className="mt-3">Demand evidence: {demand}. Delivery capacity: {capacity}.</p>
        <p className="mt-3 font-semibold text-zinc-900 dark:text-zinc-50">Preliminary operating condition: {condition}</p>
        <p className="mt-2">This classification is the one you selected. Unresolved evidence below does not replace it, and it is not approval to launch, hire or increase expenditure. Legal, contractual, security and technical requirements can still stop an initiative.</p>
        {promiseWarning ? <p className="mt-3 border-l-2 border-orange-400 pl-3">Market promise remains unresolved. Review the difference between commercial expectations and what customers can currently receive.</p> : null}
        {productWarning ? <p className="mt-3 border-l-2 border-orange-400 pl-3">Product readiness remains unresolved. Review the requirements of the intended customer segment before acting on the selected capacity classification.</p> : null}
        {deliveryWarning ? <p className="mt-3 border-l-2 border-orange-400 pl-3">Available delivery capacity has not been sufficiently established through the assessment. Review the underlying evidence before accepting additional commitments.</p> : null}
        {economicsWarning ? <p className="mt-3 border-l-2 border-orange-400 pl-3">Commercial economics requires further assessment. Stronger demand and delivery capacity do not independently establish financial sustainability.</p> : null}
        {DIMENSIONS.filter((item) => needsAction(answers[item.id])).map((item) => (
          <p key={item.id} className="mt-3">{item.title}: {item.action}</p>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={copySummary} className="h-9 rounded-md border border-zinc-900 bg-zinc-900 px-3 text-xs font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-900">Copy readiness assessment</button>
        <button type="button" onClick={reset} className="h-9 rounded-md border border-zinc-300 px-3 text-xs font-semibold text-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 dark:border-zinc-700 dark:text-zinc-300">Reset assessment</button>
      </div>
      {notice ? <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300" role="status">{notice}</p> : null}
      {fallback ? (
        <div className="mt-3">
          <label htmlFor="readiness-fallback" className="mb-2 block text-sm text-zinc-600 dark:text-zinc-400">Copying to the clipboard was not available. Select the summary below.</label>
          <textarea id="readiness-fallback" readOnly value={fallback} rows={16} className="w-full rounded-md border border-zinc-300 bg-white p-3 text-xs text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200" />
        </div>
      ) : null}
    </section>
  );
}

function LevelField({ legend, name, hint, value, onChange }: { legend: string; name: string; hint: string; value: Level; onChange: (level: Level) => void }) {
  return (
    <fieldset className="rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950">
      <legend className="px-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">{legend}</legend>
      <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">{hint}</p>
      <div className="flex flex-col gap-2">
        {LEVELS.map((level) => (
          <label key={level} className="flex cursor-pointer items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
            <input type="radio" className="mt-1" name={name} value={level} checked={value === level} onChange={() => onChange(level)} />
            <span>{level}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const ABSORPTION_DEFAULTS = { opportunities: "100", conversion: "25", effort: "6", available: "100", backlog: "5" };

export function GrowthAbsorptionCalculator() {
  const [values, setValues] = useState(ABSORPTION_DEFAULTS);
  const opportunities = parseWhole(values.opportunities);
  const conversion = parseRange(values.conversion, 0, 100);
  const effort = parsePositive(values.effort);
  const available = parseNonNegative(values.available);
  const backlog = parseWhole(values.backlog);
  const valid = opportunities !== null && conversion !== null && effort !== null && available !== null && backlog !== null;
  const computation = valid ? computeAbsorption({ opportunities, conversionPercent: conversion, hoursPerCustomer: effort, availableHours: available, backlog }) : null;
  const result = computation && computation.ok ? computation : null;
  const scale = result ? Math.max(result.requiredHours, available ?? 0, 1) : 1;

  return (
    <section className="my-8 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/40 sm:p-6" aria-labelledby="absorption-title">
      <h3 id="absorption-title" className="text-base font-semibold text-zinc-900 dark:text-zinc-50">Can your operations support your growth?</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">Estimate whether expected customer acquisition fits the onboarding hours you have. This is an illustrative workload, not a prediction, and the numbers stay in the browser.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <NumberField id="abs-opportunities" label="Qualified commercial opportunities per month" hint="Whole number, 0 or greater. Suggested range 0 to 500." value={values.opportunities} onChange={(value) => setValues((current) => ({ ...current, opportunities: value }))} />
        <NumberField id="abs-conversion" label="Expected opportunity-to-customer conversion, percent" hint="From 0 to 100. General interest is not a conversion." value={values.conversion} onChange={(value) => setValues((current) => ({ ...current, conversion: value }))} />
        <NumberField id="abs-effort" label="Average onboarding effort per new customer, hours" hint="Must be greater than zero. Suggested range 0.5 to 30." value={values.effort} onChange={(value) => setValues((current) => ({ ...current, effort: value }))} />
        <NumberField id="abs-available" label="Available monthly onboarding capacity, hours" hint="Hours left after other commitments. Suggested range 0 to 500." value={values.available} onChange={(value) => setValues((current) => ({ ...current, available: value }))} />
        <NumberField id="abs-backlog" label="Existing customers awaiting onboarding" hint="Whole number. If some onboarding is already done, this simple model can overstate the remaining work." value={values.backlog} onChange={(value) => setValues((current) => ({ ...current, backlog: value }))} />
      </div>
      <button type="button" onClick={() => setValues(ABSORPTION_DEFAULTS)} className="mt-4 h-9 rounded-md border border-zinc-300 px-3 text-xs font-semibold text-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 dark:border-zinc-700 dark:text-zinc-300">Reset assumptions</button>
      {!valid || !result || available === null ? (
        <p className="mt-4 text-sm text-zinc-700 dark:text-zinc-300" role="status">{computation && !computation.ok ? computation.message : "Enter a valid number in every field. Opportunities and backlog must be whole numbers. Conversion must be from 0 to 100. Onboarding effort must be greater than zero, so the capacity is never divided by zero."}</p>
      ) : (
        <div className="mt-4 space-y-4" aria-live="polite">
          <dl className="grid gap-2 text-sm text-zinc-800 sm:grid-cols-2 dark:text-zinc-200">
            <Stat label="Expected new customers" value={formatCount(result.expectedNew)} />
            <Stat label="Existing backlog" value={formatCount(backlog)} />
            <Stat label="Total expected workload" value={`${formatCount(result.totalCustomers)} customer-equivalents`} />
            <Stat label="Required onboarding hours" value={`${formatCount(result.requiredHours)} hours`} />
            <Stat label="Available onboarding hours" value={`${formatCount(available)} hours`} />
            <Stat label="Complete customer onboarding capacity" value={formatCount(result.completeCapacity)} />
            <Stat label={result.shortfall > 0 ? "Estimated onboarding capacity shortfall" : "Estimated remaining onboarding capacity"} value={`${formatCount(result.shortfall > 0 ? result.shortfall : result.remaining)} hours`} />
            <Stat label="Workload relative to available capacity" value={formatRatio(result.ratioPercent)} />
            {result.shortfall > 0 ? <Stat label="Outstanding workload equivalents" value={formatCount(result.outstandingEquivalents)} /> : null}
            <Stat label="Estimated customers not fully onboarded" value={formatCount(result.notFullyOnboarded)} />
          </dl>
          <WorkloadBars required={result.requiredHours} available={available} scale={scale} />
          {result.requiredHours === 0 ? <p className="text-sm text-zinc-700 dark:text-zinc-300">There is no expected onboarding workload under these assumptions. That is not evidence of successful growth.</p> : null}
          {result.shortfall > 0 ? <p className="text-sm text-zinc-700 dark:text-zinc-300">Expected onboarding workload exceeds the available capacity under these assumptions. Review onboarding efficiency, customer complexity, acquisition scope and available delivery resources. This is not a recommendation to hire. Fractional customer figures are expected workload, not confirmed people. Customers not fully onboarded counts only complete onboardings. Outstanding equivalents include the partial hours that remain.</p> : null}
          {result.remaining > 0 && result.requiredHours > 0 ? <p className="text-sm text-zinc-700 dark:text-zinc-300">The expected onboarding workload fits the available hours under these assumptions. That does not mean the business is ready to scale.</p> : null}
          {result.requiredHours > 0 && result.shortfall === 0 && result.remaining === 0 ? <p className="text-sm text-zinc-700 dark:text-zinc-300">No estimated spare onboarding capacity. The model includes no extra contingency unless you already removed it from the available hours.</p> : null}
        </div>
      )}
      <p className="mt-4 text-xs leading-relaxed text-zinc-500">Illustrative workload estimate. Assumes consistent onboarding effort and that expected customers require onboarding within the selected month. Excludes ongoing support, customer complexity differences, technical capacity, cash requirements and other operating constraints, including sales-cycle timing, scheduling, staff changes, retention and contractual requirements. Full utilisation is not automatically appropriate.</p>
    </section>
  );
}

function WorkloadBars({ required, available, scale }: { required: number; available: number; scale: number }) {
  const excess = Math.max(required - available, 0);
  const within = Math.max(required - excess, 0);
  return (
    <div className="space-y-3">
      <div>
        <p className="text-sm text-zinc-800 dark:text-zinc-200">Required onboarding workload: {formatCount(required)} hours</p>
        <div className="mt-2 flex h-8 overflow-hidden rounded bg-zinc-200 dark:bg-zinc-800">
          {within > 0 ? <div className="h-8 bg-sky-400" style={{ width: `${(within / scale) * 100}%` }} /> : null}
          {excess > 0 ? <div className="h-8 bg-orange-300" style={{ width: `${(excess / scale) * 100}%` }} /> : null}
        </div>
      </div>
      <div>
        <p className="text-sm text-zinc-800 dark:text-zinc-200">Available onboarding capacity: {formatCount(available)} hours</p>
        <div className="mt-2 h-8 rounded bg-zinc-200 dark:bg-zinc-800">
          <div className="h-8 rounded bg-sky-700" style={{ width: `${(available / scale) * 100}%` }} />
        </div>
      </div>
    </div>
  );
}

const SEGMENT_DEFAULTS = {
  aRevenue: "500", aCosts: "300", aCac: "1200", aOnboarding: "0",
  bRevenue: "200", bCosts: "50", bCac: "300", bOnboarding: "0",
};

export function SegmentEconomicsCalculator() {
  const [values, setValues] = useState(SEGMENT_DEFAULTS);
  const fields = ["aRevenue", "aCosts", "aCac", "aOnboarding", "bRevenue", "bCosts", "bCac", "bOnboarding"] as const;
  const parsed = fields.map((field) => parseNonNegative(values[field]));
  const valid = parsed.every((value) => value !== null);
  const rawA = valid ? computeSegment({ revenue: parsed[0] as number, directCosts: parsed[1] as number, acquisitionCost: parsed[2] as number, onboardingCost: parsed[3] as number }) : null;
  const rawB = valid ? computeSegment({ revenue: parsed[4] as number, directCosts: parsed[5] as number, acquisitionCost: parsed[6] as number, onboardingCost: parsed[7] as number }) : null;
  const segmentA = rawA && rawA.ok ? rawA : null;
  const segmentB = rawB && rawB.ok ? rawB : null;

  return (
    <section className="my-8 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/40 sm:p-6" aria-labelledby="segment-title">
      <h3 id="segment-title" className="text-base font-semibold text-zinc-900 dark:text-zinc-50">Which customer segment makes more commercial sense?</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">Compare simplified monthly economics for two hypothetical segments. The defaults are illustrations, not employer results, and neither segment is declared the winner.</p>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <SegmentFields prefix="A" values={values} onChange={setValues} />
        <SegmentFields prefix="B" values={values} onChange={setValues} />
      </div>
      <button type="button" onClick={() => setValues(SEGMENT_DEFAULTS)} className="mt-4 h-9 rounded-md border border-zinc-300 px-3 text-xs font-semibold text-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 dark:border-zinc-700 dark:text-zinc-300">Reset assumptions</button>
      {!valid || !segmentA || !segmentB ? (
        <p className="mt-4 text-sm text-zinc-700 dark:text-zinc-300" role="status">{rawA && !rawA.ok ? rawA.message : rawB && !rawB.ok ? rawB.message : "Enter a number of zero or greater in every field."}</p>
      ) : (
        <div className="mt-4 grid gap-3 lg:grid-cols-2" aria-live="polite">
          <SegmentResult name="Segment A" result={segmentA} />
          <SegmentResult name="Segment B" result={segmentB} />
        </div>
      )}
      <p className="mt-4 text-sm text-zinc-700 dark:text-zinc-300">A larger monthly contribution and a shorter payback answer different questions. Retention, cash, complexity and strategy can reverse either comparison.</p>
      <p className="mt-2 text-xs leading-relaxed text-zinc-500">Illustrative calculations assuming constant monthly revenue and direct costs. Excludes churn, financing, taxation and fixed overhead. One-time onboarding cost is separate from acquisition cost, and the combined recovery is not labelled as acquisition-cost payback. This is not customer lifetime value, profit, cash flow or a recommendation.</p>
    </section>
  );
}

function SegmentFields({ prefix, values, onChange }: { prefix: "A" | "B"; values: typeof SEGMENT_DEFAULTS; onChange: (value: typeof SEGMENT_DEFAULTS) => void }) {
  const key = prefix.toLowerCase() as "a" | "b";
  return (
    <fieldset className="rounded-md border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950">
      <legend className="px-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">Segment {prefix}</legend>
      <div className="mt-2 space-y-3">
        <NumberField id={`${key}-revenue`} label="Monthly revenue per customer, euros" hint="Hypothetical." value={values[`${key}Revenue`]} onChange={(value) => onChange({ ...values, [`${key}Revenue`]: value })} />
        <NumberField id={`${key}-costs`} label="Direct monthly delivery and support costs, euros" hint="Hypothetical." value={values[`${key}Costs`]} onChange={(value) => onChange({ ...values, [`${key}Costs`]: value })} />
        <NumberField id={`${key}-cac`} label="Acquisition cost per customer, euros" hint="Do not also include this in onboarding." value={values[`${key}Cac`]} onChange={(value) => onChange({ ...values, [`${key}Cac`]: value })} />
        <NumberField id={`${key}-onboarding`} label="Optional one-time onboarding cost, euros" hint="Default zero. Kept separate from acquisition cost." value={values[`${key}Onboarding`]} onChange={(value) => onChange({ ...values, [`${key}Onboarding`]: value })} />
      </div>
    </fieldset>
  );
}

function SegmentResult({ name, result }: { name: string; result: Extract<ReturnType<typeof computeSegment>, { ok: true }> }) {
  return (
    <div className="rounded-md border border-zinc-200 bg-white p-3 text-sm text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200">
      <p className="font-semibold text-zinc-900 dark:text-zinc-50">{name}</p>
      <p className="mt-2">Monthly contribution: {formatEuro(result.contribution)}</p>
      <p>Contribution margin: {formatRatio(result.marginPercent)}</p>
      <p>Simplified acquisition cost payback: {formatMonths(result.paybackMonths)}</p>
      <p>Combined acquisition and onboarding cost recovery: {formatMonths(result.combinedMonths)}</p>
      {result.contribution <= 0 ? <p className="mt-2">Acquisition expenditure cannot be recovered through positive monthly contribution under these assumptions.</p> : null}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd className="font-semibold">{value}</dd>
    </div>
  );
}

function NumberField({ id, label, hint, value, onChange }: { id: string; label: string; hint: string; value: string; onChange: (value: string) => void }) {
  return (
    <label htmlFor={id} className="block text-sm text-zinc-800 dark:text-zinc-200">
      {label}
      <input id={id} type="number" inputMode="decimal" step="any" value={value} onChange={(event) => onChange(event.target.value)} className="mt-1 h-10 w-full rounded-md border border-zinc-300 bg-white px-3 text-sm text-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50" />
      <span className="mt-1 block text-xs text-zinc-500">{hint}</span>
    </label>
  );
}

function parseNonNegative(raw: string): number | null {
  if (raw.trim() === "") return null;
  const value = Number(raw);
  if (!Number.isFinite(value) || value < 0) return null;
  return value;
}

function parseWhole(raw: string): number | null {
  const value = parseNonNegative(raw);
  if (value === null || !Number.isInteger(value)) return null;
  return value;
}

function parsePositive(raw: string): number | null {
  const value = parseNonNegative(raw);
  if (value === null || value <= 0) return null;
  return value;
}

function parseRange(raw: string, min: number, max: number): number | null {
  const value = parseNonNegative(raw);
  if (value === null || value < min || value > max) return null;
  return value;
}
