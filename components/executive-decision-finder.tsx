"use client";

import { useState } from "react";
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
        <label htmlFor="business-challenge" className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
          Business challenge
        </label>
        <select
          id="business-challenge"
          value={challengeId}
          onChange={(event) => {
            setChallengeId(event.target.value);
            setCopyStatus("");
          }}
          className="mt-1 h-10 w-full rounded-md border border-zinc-300 bg-white px-3 text-sm text-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
        >
          <option value="">Select a business challenge</option>
          {OPERATING_DOMAINS.map((domain) => (
            <optgroup key={domain.id} label={domain.name}>
              {METHODOLOGY_ENTRIES.filter((entry) => entry.domainId === domain.id).map((entry) => (
                <option key={entry.editorialId} value={entry.editorialId}>
                  {entry.challenge}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      <details className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
        <summary className="cursor-pointer text-sm font-semibold text-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 dark:text-zinc-50">Optional context for the reading brief</summary>
        <div className="mt-4 space-y-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">Do not enter confidential information.</p>
          <div>
            <label htmlFor="business-condition" className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Business condition</label>
            <select id="business-condition" value={condition} onChange={(event) => setCondition(event.target.value)} className="mt-1 h-10 w-full rounded-md border border-zinc-300 bg-white px-3 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 dark:border-zinc-700 dark:bg-zinc-950">
              {BUSINESS_CONDITIONS.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="current-focus" className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Current focus</label>
            <select id="current-focus" value={focus} onChange={(event) => setFocus(event.target.value)} className="mt-1 h-10 w-full rounded-md border border-zinc-300 bg-white px-3 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 dark:border-zinc-700 dark:bg-zinc-950">
              {CURRENT_FOCUSES.map((item) => <option key={item}>{item}</option>)}
            </select>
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
