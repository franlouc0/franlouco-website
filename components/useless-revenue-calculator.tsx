"use client";

import { useState } from "react";

const PRICE = 0.99;
const MAX = 50;

function money(value: number) {
  return value.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

export function UselessRevenueCalculator() {
  const [spots, setSpots] = useState(MAX);
  const weekly = spots * PRICE;
  const monthly = (weekly * 52) / 12;
  const annual = weekly * 52;

  return (
    <div className="mt-6 rounded-lg border border-orange-400/40 bg-zinc-950 p-4 text-zinc-100 sm:p-5">
      <p className="text-sm font-semibold text-white">How much money can a useless product make?</p>
      <label className="mt-4 block text-xs text-zinc-400" htmlFor="paying-spots">
        Paying advertising spots: {spots} of {MAX}
      </label>
      <input
        id="paying-spots"
        type="range"
        min={0}
        max={MAX}
        value={spots}
        onChange={(event) => setSpots(Number(event.target.value))}
        className="mt-2 w-full accent-orange-400"
      />
      <div className="mt-3 grid grid-cols-10 gap-1" aria-hidden="true">
        {Array.from({ length: MAX }, (_, index) => (
          <span
            key={index}
            className={`h-2 rounded-sm ${index < spots ? "bg-orange-400" : "bg-zinc-700"}`}
          />
        ))}
      </div>
      <dl className="mt-4 grid gap-3 sm:grid-cols-3">
        <div>
          <dt className="text-[11px] uppercase tracking-wide text-zinc-500">Weekly</dt>
          <dd className="text-lg font-semibold text-white">{money(weekly)}</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-wide text-zinc-500">Average month</dt>
          <dd className="text-lg font-semibold text-white">{money(monthly)}</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-wide text-zinc-500">Year</dt>
          <dd className="text-lg font-semibold text-white">{money(annual)}</dd>
        </div>
      </dl>
      <p className="mt-4 text-xs leading-relaxed text-zinc-400">
        Illustrative base-subscription scenario. Assumes continuously paying placements. Excludes processing fees, taxes, cancellations, complimentary placements, prepaid purchases, upgrades and infrastructure costs.
      </p>
    </div>
  );
}
