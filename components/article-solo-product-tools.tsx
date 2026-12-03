"use client";

import { useId, useMemo, useState } from "react";
import {
  calculateAttention,
  calculateRelativeRevenueSensitivity,
  calculateSoloProductSustainability,
  describeBreakEven,
  describeSustainability,
  formatEuro,
  formatHours,
  formatPercent,
  validateSoloProductSustainabilityInputs,
  type InputField,
} from "@/lib/solo-product-model";

const moneyDefaults: Record<InputField, string> = {
  monthlyCashReceipts: "400",
  variablePaymentRatePercent: "8",
  fixedMonthlyOperatingPayments: "50",
  monthlyFounderOperatingHours: "12",
  founderHourlyEconomicValue: "40",
  availableMonthlyFounderHours: "20",
};

function Field({
  id,
  label,
  hint,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  hint?: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block text-sm" htmlFor={id}>
      <span className="font-medium text-zinc-900 dark:text-zinc-50">{label}</span>
      {hint ? <span className="mt-1 block text-xs text-zinc-500">{hint}</span> : null}
      <input
        id={id}
        inputMode="decimal"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full rounded border border-zinc-300 bg-white px-2 py-1.5 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
      />
      {error ? <span className="mt-1 block text-xs text-red-700 dark:text-red-400">{error}</span> : null}
    </label>
  );
}

export function SoloProductSustainabilityCalculator() {
  const base = useId();
  const [raw, setRaw] = useState(moneyDefaults);
  const [notice, setNotice] = useState("");
  const validation = validateSoloProductSustainabilityInputs(raw);
  const result = validation.input ? calculateSoloProductSustainability(validation.input) : null;
  const relative = validation.input ? calculateRelativeRevenueSensitivity(validation.input) : null;
  const errorFor = (field: InputField) => validation.errors.find((error) => error.field === field)?.message;

  return (
    <section className="my-8 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800 sm:p-6" aria-labelledby={`${base}-title`}>
      <h3 id={`${base}-title`} className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Is your solo product economically sustainable?</h3>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Examine the relationship between monthly customer receipts, operating payments, founder time and available operating capacity. This does not decide whether to continue.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Field id={`${base}-r`} label="Monthly customer cash receipts (€)" value={raw.monthlyCashReceipts} error={errorFor("monthlyCashReceipts")} onChange={(value) => setRaw({ ...raw, monthlyCashReceipts: value })} />
        <Field id={`${base}-v`} label="Variable operating payment rate (%)" hint="Enter proportional payment and direct delivery costs. Do not count the same costs again under fixed operating payments." value={raw.variablePaymentRatePercent} error={errorFor("variablePaymentRatePercent")} onChange={(value) => setRaw({ ...raw, variablePaymentRatePercent: value })} />
        <Field id={`${base}-f`} label="Fixed monthly operating payments (€)" value={raw.fixedMonthlyOperatingPayments} error={errorFor("fixedMonthlyOperatingPayments")} onChange={(value) => setRaw({ ...raw, fixedMonthlyOperatingPayments: value })} />
        <Field id={`${base}-h`} label="Founder operating hours per month" value={raw.monthlyFounderOperatingHours} error={errorFor("monthlyFounderOperatingHours")} onChange={(value) => setRaw({ ...raw, monthlyFounderOperatingHours: value })} />
        <Field id={`${base}-w`} label="Illustrative economic value per founder hour (€)" hint="This is an economic assumption, not necessarily a cash payment or salary. Do not value time here that is already included in the cash payments." value={raw.founderHourlyEconomicValue} error={errorFor("founderHourlyEconomicValue")} onChange={(value) => setRaw({ ...raw, founderHourlyEconomicValue: value })} />
        <Field id={`${base}-b`} label="Available founder hours per month" value={raw.availableMonthlyFounderHours} error={errorFor("availableMonthlyFounderHours")} onChange={(value) => setRaw({ ...raw, availableMonthlyFounderHours: value })} />
      </div>
      <div className="mt-4" aria-live="polite">
        {result ? (
          <div className="space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
            <ul className="grid gap-2 sm:grid-cols-2">
              <li>Receipts: {formatEuro(validation.input!.monthlyCashReceipts)}</li>
              <li>Variable operating payments: {formatEuro(result.variableOperatingPayments)}</li>
              <li>Fixed operating payments: {formatEuro(validation.input!.fixedMonthlyOperatingPayments)}</li>
              <li>Total entered cash operating payments: {formatEuro(result.totalCashOperatingPayments)}</li>
              <li className="rounded border border-green-700/40 p-2">Cash operating contribution: {formatEuro(result.cashOperatingContribution)}</li>
              <li className="rounded border border-dashed border-amber-600 p-2">Illustrative founder time value: {formatEuro(result.illustrativeFounderTimeValue)}. Not a cash payment.</li>
              <li className="rounded border border-dashed border-amber-600 p-2">Time-adjusted economic contribution: {formatEuro(result.timeAdjustedEconomicContribution)}</li>
              <li>Available hours: {formatHours(validation.input!.availableMonthlyFounderHours)}</li>
              <li>Required hours: {formatHours(validation.input!.monthlyFounderOperatingHours)}</li>
              <li>{result.capacity.deficitHours > 0 ? `Capacity deficit: ${formatHours(result.capacity.deficitHours)}` : `Remaining capacity: ${formatHours(result.capacity.remainingHours)}`}</li>
              <li>{result.capacity.utilisationPercent === null ? "Capacity utilisation is not calculated when available hours are zero." : `Capacity utilisation: ${formatPercent(result.capacity.utilisationPercent)}`}</li>
              <li>Cash operating break-even: {describeBreakEven(result.cashBreakEven, "cash")}</li>
              <li>Time-adjusted break-even: {describeBreakEven(result.timeAdjustedBreakEven, "time")}</li>
              {result.cashContributionPerFounderHour !== null ? <li>Cash operating contribution per entered founder hour: {formatEuro(result.cashContributionPerFounderHour)}. Not a salary.</li> : null}
              {result.additionalReceiptsToTimeAdjustedThreshold !== null ? <li>Illustrative additional receipts to the time-adjusted threshold: {formatEuro(result.additionalReceiptsToTimeAdjustedThreshold)}. Not a sales target.</li> : null}
            </ul>
            <p>{describeSustainability(result)}</p>
            {relative ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left">
                  <caption className="mb-2 text-left text-xs text-zinc-500">Relative receipt scenarios. Not forecasts.</caption>
                  <thead>
                    <tr>
                      <th className="pr-3">Share</th>
                      <th className="pr-3">Receipts</th>
                      <th className="pr-3">Cash</th>
                      <th>Time-adjusted</th>
                    </tr>
                  </thead>
                  <tbody>
                    {relative.map((row) => (
                      <tr key={row.share} className="border-t border-zinc-200 dark:border-zinc-800">
                        <th className="pr-3" scope="row">{formatPercent(row.share * 100)}</th>
                        <td className="pr-3">{formatEuro(row.monthlyCashReceipts)}</td>
                        <td className="pr-3">{formatEuro(row.cashOperatingContribution)}</td>
                        <td>{formatEuro(row.timeAdjustedEconomicContribution)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p>Enter positive monthly receipts to compare relative revenue scenarios.</p>
            )}
          </div>
        ) : (
          <p className="text-sm text-zinc-600 dark:text-zinc-400">Enter valid monthly assumptions to see a result. Invalid values are not replaced with the defaults.</p>
        )}
      </div>
      <p className="mt-3 text-xs text-zinc-500">{notice}</p>
      <button
        type="button"
        className="mt-2 rounded border border-zinc-300 px-3 py-1.5 text-sm dark:border-zinc-700"
        onClick={() => {
          setRaw(moneyDefaults);
          setNotice("Calculator reset. The assessment and attention planner are unchanged.");
        }}
      >
        Reset calculator
      </button>
      <p className="mt-3 text-xs text-zinc-500">Nothing entered here is stored or sent. Refunds should be netted once, either in receipts or in payments, not both. Collected tax is not ordinary contribution. This is not profit, tax, valuation or a recommendation.</p>
    </section>
  );
}

const attentionDefaults = { available: "10", protect: "2", learn: "3", acquire: "3", improve: "1", decide: "1" };

export function FounderAttentionPlanner() {
  const base = useId();
  const [raw, setRaw] = useState(attentionDefaults);
  const parsed = (Object.keys(raw) as Array<keyof typeof raw>).map((key) => {
    const trimmed = raw[key].trim();
    if (trimmed === "") return { key, error: "Enter a number.", value: null as number | null };
    if (!/^\d+(\.\d+)?$/.test(trimmed)) return { key, error: "Use zero or a positive number.", value: null };
    return { key, error: "", value: Number(trimmed) };
  });
  const valid = parsed.every((item) => item.value !== null);
  const result = valid
    ? calculateAttention({
        available: parsed[0].value!,
        protect: parsed[1].value!,
        learn: parsed[2].value!,
        acquire: parsed[3].value!,
        improve: parsed[4].value!,
        decide: parsed[5].value!,
      })
    : null;
  const labels = [
    ["available", "Available weekly founder hours"],
    ["protect", "Protect"],
    ["learn", "Learn"],
    ["acquire", "Acquire"],
    ["improve", "Improve"],
    ["decide", "Decide"],
  ] as const;

  return (
    <section className="my-8 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800 sm:p-6" aria-labelledby={`${base}-title`}>
      <h3 id={`${base}-title`} className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">How are you allocating your available founder attention?</h3>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Examine how your available weekly hours are distributed across the operating responsibilities of an independent product.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {labels.map(([key, label], index) => (
          <Field key={key} id={`${base}-${key}`} label={label} value={raw[key]} error={parsed[index].error} onChange={(value) => setRaw({ ...raw, [key]: value })} />
        ))}
      </div>
      <div className="mt-4 text-sm text-zinc-700 dark:text-zinc-300" aria-live="polite">
        {result ? (
          <>
            <p>Available: {formatHours(parsed[0].value!)}. Allocated: {formatHours(result.allocated)}.</p>
            <p>
              {result.remaining > 0
                ? `Unallocated capacity: ${formatHours(result.remaining)}.`
                : result.remaining === 0
                  ? "All entered capacity is allocated. Unexpected operating requirements may require changes."
                  : `Overallocated by ${formatHours(result.deficit)}. This is not remaining capacity.`}
            </p>
            <p>
              {parsed[0].value === 0 && result.allocated === 0
                ? "No available or allocated hours entered."
                : result.utilisation === null
                  ? "Utilisation is not calculated when available hours are zero."
                  : `Utilisation of entered capacity: ${formatPercent(result.utilisation)}.`}
            </p>
            <ul className="mt-2 space-y-1">
              {labels.slice(1).map(([key, label], index) => {
                const hours = parsed[index + 1].value!;
                const ofAvailable = parsed[0].value! > 0 ? formatPercent((hours / parsed[0].value!) * 100) : "not calculated";
                const ofAllocated = result.allocated > 0 ? formatPercent((hours / result.allocated) * 100) : "not calculated";
                return <li key={key}>{label}: {formatHours(hours)}. {ofAvailable} of available capacity. {ofAllocated} of allocated time.</li>;
              })}
            </ul>
          </>
        ) : (
          <p>Enter the hours to see the allocation. Empty values are not treated as zero.</p>
        )}
      </div>
      <button type="button" className="mt-4 rounded border border-zinc-300 px-3 py-1.5 text-sm dark:border-zinc-700" onClick={() => setRaw(attentionDefaults)}>Reset allocation</button>
      <p className="mt-3 text-xs text-zinc-500">Descriptive planning resource. No allocation pattern is automatically recommended. Weekly hours are not converted into the monthly calculator.</p>
    </section>
  );
}

const objectives = [
  ["undetermined", "Not determined"],
  ["learning", "Learning and experimentation"],
  ["technical", "Technical capability development"],
  ["validation", "Commercial validation"],
  ["income", "Supplementary income"],
  ["sustainable", "Sustainable independent business"],
  ["larger", "Build a larger business"],
  ["mixed", "Other or mixed objectives"],
] as const;

const conditions = [
  ["unspecified", "Not specified"],
  ["concept", "Concept or hypothesis"],
  ["prototype", "Working prototype"],
  ["public", "Publicly available product"],
  ["paying", "Initial paying customers"],
  ["repeat", "Repeat purchasing or recurring receipts"],
  ["operating", "Continuing commercial operation"],
  ["maintenance", "Limited maintenance"],
  ["suspended", "Temporarily suspended"],
  ["discontinued", "Discontinued or transferred"],
] as const;

const obligationOptions = [
  ["undetermined", "Not yet determined"],
  ["none", "No existing customer obligations identified"],
  ["identified", "Existing customer obligations identified"],
  ["arranged", "Transition arrangements already established"],
] as const;

const states = [
  ["unassessed", "Not assessed"],
  ["supported", "Sufficiently supported"],
  ["partial", "Partly supported"],
  ["unresolved", "Important unresolved issue"],
] as const;

const decisions = [
  ["undecided", "Not yet decided"],
  ["conclude", "Conclude the experiment"],
  ["maintain", "Maintain the product"],
  ["experiment", "Conduct another commercial experiment"],
  ["develop", "Develop the product further"],
  ["organisation", "Evaluate building an organisation"],
  ["exit", "Discontinue or transfer responsibly"],
] as const;

const dimensions = [
  ["usefulness", "Product usefulness", "Is there credible evidence that the product provides meaningful customer value?", "Describe the intended value and supporting observations."],
  ["monetisation", "Monetisation evidence", "What has actually been established concerning willingness to pay?", "Describe purchases, renewals, customer motivations and limitations."],
  ["access", "Customer access", "Does the founder understand how relevant potential customers encounter the product?", "Describe distribution mechanisms and available acquisition evidence."],
  ["financial", "Financial sustainability", "Are the financial requirements of continuing understood?", "Describe receipts, operating payments, founder time and assumptions."],
  ["capacity", "Founder capacity", "Can the founder provide the time, expertise and resources required?", "Consider available hours, competing responsibilities and interruptions."],
  ["continuity", "Operating continuity", "Can existing customer commitments be maintained appropriately?", "Describe dependencies, service obligations, recovery and support."],
  ["purpose", "Strategic purpose", "Does continuing serve the intended entrepreneurial objective?", "Describe your objective, alternatives and evidence requirements."],
] as const;

type DimensionId = (typeof dimensions)[number][0];
type Status = (typeof states)[number][0];
type Decision = (typeof decisions)[number][0];

const active = new Set<Decision>(["maintain", "experiment", "develop", "organisation"]);
const commercial = new Set(["validation", "income", "sustainable", "larger"]);

function labelOf(list: readonly (readonly [string, string])[], value: string) {
  return list.find((item) => item[0] === value)?.[1] ?? value;
}

export function SoloProductViabilityAssessment() {
  const base = useId();
  const [product, setProduct] = useState("");
  const [objective, setObjective] = useState("undetermined");
  const [condition, setCondition] = useState("unspecified");
  const [purpose, setPurpose] = useState("");
  const [evidence, setEvidence] = useState("");
  const [uncertainty, setUncertainty] = useState("");
  const [obligations, setObligations] = useState("undetermined");
  const [notes, setNotes] = useState<Record<DimensionId, string>>({ usefulness: "", monetisation: "", access: "", financial: "", capacity: "", continuity: "", purpose: "" });
  const [status, setStatus] = useState<Record<DimensionId, Status>>({ usefulness: "unassessed", monetisation: "unassessed", access: "unassessed", financial: "unassessed", capacity: "unassessed", continuity: "unassessed", purpose: "unassessed" });
  const [open, setOpen] = useState<DimensionId | null>("usefulness");
  const [decision, setDecision] = useState<Decision>("undecided");
  const [rationale, setRationale] = useState("");
  const [activity, setActivity] = useState("");
  const [limit, setLimit] = useState("");
  const [review, setReview] = useState("");
  const [transition, setTransition] = useState("");
  const [copyState, setCopyState] = useState("");
  const [preview, setPreview] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const counts = useMemo(() => {
    const values = Object.values(status);
    return {
      supported: values.filter((item) => item === "supported").length,
      partial: values.filter((item) => item === "partial").length,
      unresolved: values.filter((item) => item === "unresolved").length,
      unassessed: values.filter((item) => item === "unassessed").length,
    };
  }, [status]);

  const assessment = useMemo(() => {
  const weak = (id: DimensionId) => status[id] !== "supported";
  const warnings: string[] = [];
  if (decision !== "undecided" && !product.trim()) warnings.push("The product or experiment has not been specified.");
  if (decision !== "undecided" && objective === "undetermined") warnings.push("Clarify the intended entrepreneurial objective.");
  if (decision !== "undecided" && condition === "unspecified") warnings.push("Record the current product condition.");
  if (decision !== "undecided" && !purpose.trim()) warnings.push("Record the original purpose of the product.");
  if (active.has(decision) && !evidence.trim()) warnings.push("Describe what has already been established and which assumptions remain unresolved.");
  if ((decision === "develop" || decision === "organisation") && weak("usefulness")) {
    warnings.push(objective === "learning" || objective === "technical"
      ? "Review whether the proposed work still serves the learning or technical purpose."
      : "Review the customer evidence supporting the proposed commitment.");
  }
  if (commercial.has(objective) && (decision === "develop" || decision === "organisation") && weak("monetisation")) {
    warnings.push("Clarify the commercial evidence supporting additional investment.");
  }
  if ((decision === "experiment" || decision === "develop" || decision === "organisation") && weak("access")) {
    warnings.push("Review the evidence concerning access to relevant customers.");
  }
  if (active.has(decision) && weak("financial")) {
    warnings.push(objective === "learning" || objective === "technical"
      ? "Review whether the time and expenditure are affordable and limited."
      : "Review the financial requirements and resource limits associated with the selected commitment.");
  }
  if (active.has(decision) && weak("capacity")) warnings.push("Review available founder capacity and competing responsibilities.");
  if ((active.has(decision) || decision === "conclude" || decision === "exit") && (["paying", "repeat", "operating"].includes(condition) || obligations === "identified") && weak("continuity")) {
    warnings.push("Review existing customer commitments and continuing operating requirements.");
  }
  if (active.has(decision) && weak("purpose")) warnings.push("Clarify how continuing supports the entrepreneurial objective.");
  if ((decision === "develop" || decision === "organisation") && counts.unresolved > 0) {
    warnings.push("Important unresolved issues remain. Explain how the proposed investment will address or accommodate them.");
  }
  if (active.has(decision) && counts.unassessed > 0) warnings.push("Some product viability considerations remain unassessed.");
  if (active.has(decision) && !activity.trim()) warnings.push("Define the next operating activity or experiment.");
  if (active.has(decision) && !limit.trim()) warnings.push("Record an appropriate time or expenditure limit.");
  if (active.has(decision) && !review.trim()) warnings.push("Record when or under which conditions the decision should be reviewed.");
  if (decision !== "undecided" && !rationale.trim()) warnings.push("The recorded decision has no supporting rationale.");
  if ((decision === "conclude" || decision === "exit") && obligations === "undetermined") {
    warnings.push("Establish whether customer, subscription, data or other continuing obligations require a responsible transition.");
  }
  if (obligations === "identified" && !transition.trim()) {
    warnings.push("Existing customer obligations have been identified. Record how they will be maintained, concluded or transferred appropriately.");
  }
  if (active.has(decision) && condition === "discontinued") {
    warnings.push("Clarify whether the proposed decision concerns restarting the product, another product or a new experiment.");
  }
  if (counts.unresolved === 0 && (counts.partial > 0 || counts.unassessed > 0)) {
    warnings.push("No important unresolved issues have been explicitly recorded. Unassessed and partly supported considerations remain relevant.");
  }

  const lines = [
      "# Solo Product Continuation Brief",
      "",
      "## Product or experiment",
      product.trim() || "Not specified",
      "",
      "## Principal entrepreneurial objective",
      labelOf(objectives, objective),
      "",
      "## Current product condition",
      labelOf(conditions, condition),
      "",
      "## Original purpose",
      purpose.trim() || "Not recorded",
      "",
      "## Established evidence",
      evidence.trim() || "Not recorded",
      "",
      "## Remaining uncertainty",
      uncertainty.trim() || "Not recorded",
      "",
      "## Existing customer obligations",
      labelOf(obligationOptions, obligations),
      "",
      "## Viability assessment",
    ];
    dimensions.forEach(([id, title], index) => {
      lines.push("", `### ${index + 1}. ${title}`, "", "Assessment:", "", labelOf(states, status[id]), "", "Supporting notes:", "", notes[id].trim() || "None recorded");
    });
    const list = (wanted: Status) => dimensions.filter(([id]) => status[id] === wanted).map(([, title]) => `- ${title}`).join("\n") || "None";
    lines.push(
      "",
      "## Recorded decision",
      labelOf(decisions, decision),
      "",
      "## Decision rationale",
      rationale.trim() || "Not recorded",
      "",
      "## Next operating activity or experiment",
      activity.trim() || "Not recorded",
      "",
      "## Time or expenditure limit",
      limit.trim() || "Not recorded",
      "",
      "## Next review condition",
      review.trim() || "Not recorded",
      "",
      "## Existing commitments and transition arrangements",
      transition.trim() || "Not recorded",
      "",
      "## Assessment coverage",
      `${7 - counts.unassessed} of seven dimensions reviewed.`,
      "",
      "## Important unresolved considerations",
      list("unresolved"),
      "",
      "## Partly supported considerations",
      list("partial"),
      "",
      "## Unassessed considerations",
      list("unassessed"),
      "",
      "## Additional warnings and reminders",
      warnings.map((item) => `- ${item}`).join("\n") || "None",
      "",
      "## Assessment limitations",
      "This qualitative working document does not establish a validated viability score, predicted commercial success or automatic authorisation to continue or discontinue a business.",
      "",
      "The appropriate decision depends on the founder's intended objective, available evidence, financial circumstances, resources and continuing obligations.",
    );
    return { brief: lines.join("\n"), warnings };
  }, [product, objective, condition, purpose, evidence, uncertainty, obligations, status, notes, decision, rationale, activity, limit, review, transition, counts]);
  const { brief, warnings } = assessment;

  const dirty = product || purpose || evidence || uncertainty || rationale || activity || limit || review || transition || objective !== "undetermined" || condition !== "unspecified" || obligations !== "undetermined" || decision !== "undecided" || Object.values(status).some((item) => item !== "unassessed") || Object.values(notes).some(Boolean);

  function reset() {
    setProduct("");
    setObjective("undetermined");
    setCondition("unspecified");
    setPurpose("");
    setEvidence("");
    setUncertainty("");
    setObligations("undetermined");
    setNotes({ usefulness: "", monetisation: "", access: "", financial: "", capacity: "", continuity: "", purpose: "" });
    setStatus({ usefulness: "unassessed", monetisation: "unassessed", access: "unassessed", financial: "unassessed", capacity: "unassessed", continuity: "unassessed", purpose: "unassessed" });
    setOpen("usefulness");
    setDecision("undecided");
    setRationale("");
    setActivity("");
    setLimit("");
    setReview("");
    setTransition("");
    setCopyState("");
    setPreview(false);
    setConfirmReset(false);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopyState("Continuation brief copied.");
    } catch {
      setCopyState("Copying was not available. Select the preview text instead.");
      setPreview(true);
    }
  }

  return (
    <section className="my-8 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800 sm:p-6" aria-labelledby={`${base}-title`}>
      <h3 id={`${base}-title`} className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Should your solo product become a continuing business?</h3>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Evaluate the commercial evidence, founder commitment and strategic purpose of your independent product, and prepare a practical Solo Product Continuation Brief. The assessment does not decide on your behalf.</p>
      <div className="mt-4 grid gap-3">
        <label className="text-sm" htmlFor={`${base}-product`}>Product or experiment
          <input id={`${base}-product`} value={product} placeholder="e.g. Independent subscription software." onChange={(event) => setProduct(event.target.value)} className="mt-1 w-full rounded border border-zinc-300 bg-white px-2 py-1.5 dark:border-zinc-700 dark:bg-zinc-950" />
        </label>
        <label className="text-sm" htmlFor={`${base}-objective`}>Principal entrepreneurial objective
          <select id={`${base}-objective`} value={objective} onChange={(event) => setObjective(event.target.value)} className="mt-1 w-full rounded border border-zinc-300 bg-white px-2 py-1.5 dark:border-zinc-700 dark:bg-zinc-950">
            {objectives.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
          </select>
        </label>
        <label className="text-sm" htmlFor={`${base}-condition`}>Current product condition
          <select id={`${base}-condition`} value={condition} onChange={(event) => setCondition(event.target.value)} className="mt-1 w-full rounded border border-zinc-300 bg-white px-2 py-1.5 dark:border-zinc-700 dark:bg-zinc-950">
            {conditions.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
          </select>
        </label>
        <label className="text-sm" htmlFor={`${base}-purpose`}>Original purpose
          <textarea id={`${base}-purpose`} value={purpose} placeholder="What was the product intended to establish?" onChange={(event) => setPurpose(event.target.value)} className="mt-1 w-full rounded border border-zinc-300 bg-white px-2 py-1.5 dark:border-zinc-700 dark:bg-zinc-950" />
        </label>
        <label className="text-sm" htmlFor={`${base}-evidence`}>Established evidence
          <textarea id={`${base}-evidence`} value={evidence} placeholder="What has actually been demonstrated?" onChange={(event) => setEvidence(event.target.value)} className="mt-1 w-full rounded border border-zinc-300 bg-white px-2 py-1.5 dark:border-zinc-700 dark:bg-zinc-950" />
        </label>
        <label className="text-sm" htmlFor={`${base}-uncertainty`}>Remaining uncertainty
          <textarea id={`${base}-uncertainty`} value={uncertainty} placeholder="Which unanswered questions materially influence the next decision?" onChange={(event) => setUncertainty(event.target.value)} className="mt-1 w-full rounded border border-zinc-300 bg-white px-2 py-1.5 dark:border-zinc-700 dark:bg-zinc-950" />
        </label>
        <label className="text-sm" htmlFor={`${base}-obligations`}>Existing customer obligations
          <select id={`${base}-obligations`} value={obligations} onChange={(event) => setObligations(event.target.value)} className="mt-1 w-full rounded border border-zinc-300 bg-white px-2 py-1.5 dark:border-zinc-700 dark:bg-zinc-950">
            {obligationOptions.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
          </select>
        </label>
      </div>
      <div className="mt-4 space-y-2">
        {dimensions.map(([id, title, question, placeholder]) => (
          <div key={id} className="rounded border border-zinc-200 dark:border-zinc-800">
            <button type="button" className="flex w-full items-center justify-between px-3 py-2 text-left text-sm font-medium" aria-expanded={open === id} aria-controls={`${base}-${id}`} onClick={() => setOpen(open === id ? null : id)}>
              {title}
              <span className="text-xs font-normal text-zinc-500">{labelOf(states, status[id])}</span>
            </button>
            {open === id ? (
              <div id={`${base}-${id}`} className="space-y-2 px-3 pb-3">
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{question}</p>
                <fieldset>
                  <legend className="text-xs text-zinc-500">Assessment state</legend>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {states.map(([value, text]) => (
                      <label key={value} className="text-sm">
                        <input type="radio" name={`${base}-${id}-state`} checked={status[id] === value} onChange={() => setStatus({ ...status, [id]: value })} /> {text}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <label className="block text-sm" htmlFor={`${base}-${id}-notes`}>Supporting notes
                  <textarea id={`${base}-${id}-notes`} value={notes[id]} placeholder={placeholder} onChange={(event) => setNotes({ ...notes, [id]: event.target.value })} className="mt-1 w-full rounded border border-zinc-300 bg-white px-2 py-1.5 dark:border-zinc-700 dark:bg-zinc-950" />
                </label>
              </div>
            ) : null}
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm">Dimensions reviewed: {7 - counts.unassessed} of seven. Sufficiently supported {counts.supported}. Partly supported {counts.partial}. Important unresolved issues {counts.unresolved}. Not assessed {counts.unassessed}.</p>
      <p className="text-xs text-zinc-500">Assessment coverage indicates how many considerations have been reviewed. It does not establish commercial viability.</p>
      <label className="mt-4 block text-sm" htmlFor={`${base}-decision`}>Record your next decision
        <span className="mt-1 block text-xs text-zinc-500">The assessment does not decide on your behalf.</span>
        <select id={`${base}-decision`} value={decision} onChange={(event) => setDecision(event.target.value as Decision)} className="mt-1 w-full rounded border border-zinc-300 bg-white px-2 py-1.5 dark:border-zinc-700 dark:bg-zinc-950">
          {decisions.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
        </select>
      </label>
      <label className="mt-3 block text-sm" htmlFor={`${base}-rationale`}>Decision rationale
        <textarea id={`${base}-rationale`} value={rationale} placeholder="Why is this the appropriate decision?" onChange={(event) => setRationale(event.target.value)} className="mt-1 w-full rounded border border-zinc-300 bg-white px-2 py-1.5 dark:border-zinc-700 dark:bg-zinc-950" />
      </label>
      <label className="mt-3 block text-sm" htmlFor={`${base}-activity`}>Next operating activity or experiment
        <textarea id={`${base}-activity`} value={activity} placeholder="What will you do next, and what should it establish?" onChange={(event) => setActivity(event.target.value)} className="mt-1 w-full rounded border border-zinc-300 bg-white px-2 py-1.5 dark:border-zinc-700 dark:bg-zinc-950" />
      </label>
      <label className="mt-3 block text-sm" htmlFor={`${base}-limit`}>Time or expenditure limit
        <input id={`${base}-limit`} value={limit} placeholder="e.g. 10 hours and €50 over the next month." onChange={(event) => setLimit(event.target.value)} className="mt-1 w-full rounded border border-zinc-300 bg-white px-2 py-1.5 dark:border-zinc-700 dark:bg-zinc-950" />
      </label>
      <label className="mt-3 block text-sm" htmlFor={`${base}-review`}>Next review condition
        <input id={`${base}-review`} value={review} placeholder="When or under which conditions should this decision be reviewed?" onChange={(event) => setReview(event.target.value)} className="mt-1 w-full rounded border border-zinc-300 bg-white px-2 py-1.5 dark:border-zinc-700 dark:bg-zinc-950" />
      </label>
      <label className="mt-3 block text-sm" htmlFor={`${base}-transition`}>Existing commitments and transition arrangements
        <textarea id={`${base}-transition`} value={transition} placeholder="Consider customers, subscriptions, data, refunds and continuing service obligations." onChange={(event) => setTransition(event.target.value)} className="mt-1 w-full rounded border border-zinc-300 bg-white px-2 py-1.5 dark:border-zinc-700 dark:bg-zinc-950" />
      </label>
      {warnings.length ? (
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-300" aria-live="polite">
          {warnings.map((warning) => <li key={warning}>{warning}</li>)}
        </ul>
      ) : null}
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className="rounded border border-zinc-300 px-3 py-1.5 text-sm dark:border-zinc-700" onClick={copy}>Copy Solo Product Continuation Brief</button>
        <button type="button" className="rounded border border-zinc-300 px-3 py-1.5 text-sm dark:border-zinc-700" onClick={() => setPreview((value) => !value)}>{preview ? "Hide continuation brief" : "Preview continuation brief"}</button>
        <button type="button" className="rounded border border-zinc-300 px-3 py-1.5 text-sm dark:border-zinc-700" onClick={() => (dirty ? setConfirmReset(true) : reset())}>{confirmReset ? "Confirm reset" : "Reset assessment"}</button>
      </div>
      <p className="mt-2 text-sm" aria-live="polite">{copyState}</p>
      {preview ? <pre className="mt-3 max-h-80 overflow-auto whitespace-pre-wrap rounded border border-zinc-200 p-3 text-xs dark:border-zinc-800">{brief}</pre> : null}
      <p className="mt-3 text-xs text-zinc-500">Entered information stays in this browser session. It is not stored, scored or sent. The recorded decision is yours. This is not legal advice and it does not authorise continuing or ending a service.</p>
    </section>
  );
}
