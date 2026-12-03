"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import {
  BUSINESS_CONDITIONS,
  CURRENT_FOCUSES,
  METHODOLOGY_ENTRIES,
  OPERATING_DOMAINS,
  articleHref,
  generateExecutiveDecisionReadingBrief,
  getDecisionFinderResult,
  getMethodologyDomain,
  resourceHref,
} from "@/lib/methodology";

const INITIAL_CONDITION = BUSINESS_CONDITIONS[0];
const INITIAL_FOCUS = CURRENT_FOCUSES[0];

type SelectOption = { value: string; label: string; group?: string };

function SiteSelect({
  id,
  value,
  onChange,
  options,
  placeholder,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const selected = options.find((option) => option.value === value);

  useEffect(() => {
    if (!open) return;
    function closeOnOutside(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setActiveIndex(-1);
      }
    }
    document.addEventListener("mousedown", closeOnOutside);
    return () => document.removeEventListener("mousedown", closeOnOutside);
  }, [open]);

  useEffect(() => {
    if (activeIndex < 0 || !open) return;
    rootRef.current?.querySelector<HTMLElement>(`[data-option-index="${activeIndex}"]`)?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  function choose(next: string) {
    onChange(next);
    setOpen(false);
    setActiveIndex(-1);
    buttonRef.current?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) => (index < options.length - 1 ? index + 1 : 0));
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) => (index > 0 ? index - 1 : options.length - 1));
      return;
    }
    if (event.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
      return;
    }
    if ((event.key === "Enter" || event.key === " ") && open && activeIndex >= 0) {
      event.preventDefault();
      choose(options[activeIndex].value);
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen((current) => !current);
    }
  }

  return (
    <div className="relative mt-1" ref={rootRef}>
      <button
        ref={buttonRef}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-activedescendant={open && activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={onKeyDown}
        className="flex h-10 w-full items-center rounded-md border border-zinc-300 bg-white px-3 pr-9 text-left text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 dark:border-zinc-700 dark:bg-zinc-950"
      >
        <span id={`${id}-value`} className={`truncate ${selected ? "text-zinc-900 dark:text-zinc-50" : "text-zinc-400 dark:text-zinc-500"}`}>
          {selected?.label ?? placeholder}
        </span>
      </button>
      <ChevronDown className={`pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      {open ? (
        <ul
          id={listId}
          role="listbox"
          aria-labelledby={id}
          className="mt-1 max-h-72 w-full overflow-auto rounded-md border border-zinc-300 bg-white py-1 text-sm shadow-lg dark:border-zinc-700 dark:bg-zinc-950"
        >
          {options.map((option, index) => {
            const showGroup = option.group && option.group !== options[index - 1]?.group;
            const active = index === activeIndex;
            const chosen = option.value === value;
            return (
              <li key={`${option.group ?? ""}-${option.value}`} role="presentation">
                {showGroup ? <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">{option.group}</p> : null}
                <button
                  id={`${listId}-${index}`}
                  type="button"
                  role="option"
                  aria-selected={chosen}
                  data-option-index={index}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => choose(option.value)}
                  className={`w-full px-3 py-2 text-left text-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-green-500 dark:text-zinc-50 ${active || chosen ? "bg-zinc-100 dark:bg-zinc-800" : ""}`}
                >
                  {option.label}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

const CHALLENGE_OPTIONS: SelectOption[] = OPERATING_DOMAINS.flatMap((domain) =>
  METHODOLOGY_ENTRIES.filter((entry) => entry.domainId === domain.id).map((entry) => ({
    value: entry.editorialId,
    label: entry.challenge,
    group: domain.name,
  })),
);

export function ExecutiveDecisionFinder() {
  const [challengeId, setChallengeId] = useState("");
  const [condition, setCondition] = useState<string>(INITIAL_CONDITION);
  const [focus, setFocus] = useState<string>(INITIAL_FOCUS);
  const [notes, setNotes] = useState("");
  const [preview, setPreview] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");

  const result = getDecisionFinderResult(challengeId);
  const brief = result
    ? generateExecutiveDecisionReadingBrief({
        challengeId,
        businessCondition: condition,
        currentFocus: focus,
        additionalContext: notes,
      })
    : null;
  const contextRecorded = condition !== INITIAL_CONDITION || focus !== INITIAL_FOCUS || notes.trim().length > 0;

  function reset() {
    setChallengeId("");
    setCondition(INITIAL_CONDITION);
    setFocus(INITIAL_FOCUS);
    setNotes("");
    setPreview(false);
    setCopyStatus("");
  }

  async function copyBrief() {
    if (!brief) return;
    try {
      await navigator.clipboard.writeText(brief);
      setCopyStatus("Copied.");
      setPreview(true);
    } catch {
      setCopyStatus("Copying is not available in this browser. Select the reading brief and copy it manually.");
      setPreview(true);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <label id="business-challenge-label" htmlFor="business-challenge" className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
          Business challenge
        </label>
        <SiteSelect
          id="business-challenge"
          value={challengeId}
          placeholder="Select a business challenge"
          options={CHALLENGE_OPTIONS}
          onChange={(next) => {
            setChallengeId(next);
            setCopyStatus("");
          }}
        />
      </div>

      <details className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
        <summary className="cursor-pointer text-sm font-semibold text-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 dark:text-zinc-50">Optional context for the reading brief</summary>
        <div className="mt-4 space-y-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">Do not enter confidential information.</p>
          <div>
            <label id="business-condition-label" htmlFor="business-condition" className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Business condition</label>
            <SiteSelect
              id="business-condition"
              value={condition}
              options={BUSINESS_CONDITIONS.map((item) => ({ value: item, label: item }))}
              onChange={setCondition}
            />
          </div>
          <div>
            <label id="current-focus-label" htmlFor="current-focus" className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Current focus</label>
            <SiteSelect
              id="current-focus"
              value={focus}
              options={CURRENT_FOCUSES.map((item) => ({ value: item, label: item }))}
              onChange={setFocus}
            />
          </div>
          <div>
            <label htmlFor="additional-context" className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Additional context</label>
            <textarea
              id="additional-context"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              rows={4}
              placeholder="Record non-confidential context for your reading brief."
              className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
            />
          </div>
        </div>
      </details>

      {contextRecorded ? (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Your additional selections are recorded in the reading brief. They do not automatically change or validate the suggested methodology.
        </p>
      ) : null}

      {!challengeId ? (
        <p className="text-sm text-zinc-700 dark:text-zinc-300">
          Select a business challenge to identify a relevant operating domain, methodology and supporting editorial.
        </p>
      ) : result ? (
        <div className="space-y-3 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800" aria-live="polite">
          <p className="text-sm"><span className="font-semibold">Operating domain. </span>{getMethodologyDomain(result.domainId).name}</p>
          <p className="text-sm"><span className="font-semibold">Starting framework. </span>{result.name}</p>
          <p className="text-sm leading-relaxed">{result.reason}</p>
          <p className="text-sm"><span className="font-semibold">Principal question. </span>{result.finderQuestion}</p>
          <p className="text-sm">
            <span className="font-semibold">Complementary methodology. </span>
            {resourceHref(result.complementary) ? (
              <Link href={resourceHref(result.complementary) as string} className="underline decoration-zinc-300 underline-offset-2">{result.complementary.name}</Link>
            ) : result.complementary.name}
          </p>
          <p className="text-sm">
            <span className="font-semibold">Supporting editorial. </span>
            <Link href={articleHref(result)} className="underline decoration-zinc-300 underline-offset-2">{result.articleTitle}</Link>
          </p>
          {result.interactiveResources.length > 0 ? (
            <ul className="space-y-1 text-sm">
              {result.interactiveResources.map((item) => {
                const href = resourceHref(item);
                return href ? (
                  <li key={href}><Link href={href} className="underline decoration-zinc-300 underline-offset-2">{item.name}</Link></li>
                ) : null;
              })}
            </ul>
          ) : null}
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{result.limitation}</p>
        </div>
      ) : (
        <p role="status" className="text-sm text-zinc-700 dark:text-zinc-300">That business challenge is not part of this methodology.</p>
      )}

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setPreview(true)} disabled={!brief} className="rounded-md border border-zinc-300 px-3 py-2 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 dark:border-zinc-700">
          Preview Reading Brief
        </button>
        <button type="button" onClick={copyBrief} disabled={!brief} className="rounded-md border border-zinc-300 px-3 py-2 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 dark:border-zinc-700">
          Copy Reading Brief
        </button>
        <button type="button" onClick={reset} className="rounded-md border border-zinc-300 px-3 py-2 text-xs font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 dark:border-zinc-700">
          Reset Finder
        </button>
      </div>
      {copyStatus ? <p role="status" className="text-sm text-zinc-700 dark:text-zinc-300">{copyStatus}</p> : null}
      {preview && brief ? (
        <textarea readOnly value={brief} rows={18} aria-label="Executive Decision Reading Brief" className="w-full rounded-md border border-zinc-300 bg-white p-3 font-mono text-xs text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200" />
      ) : null}
    </div>
  );
}
