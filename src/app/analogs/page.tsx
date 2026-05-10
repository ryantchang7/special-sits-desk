"use client";

import { useState, useMemo } from "react";
import { historicalAnalogs } from "@/lib/mockData";
import AnalogCard from "@/components/AnalogCard";
import Disclaimer from "@/components/Disclaimer";

function unique(arr: string[]): string[] {
  return Array.from(new Set(arr)).sort();
}

export default function AnalogsPage() {
  const [decade, setDecade] = useState("All");
  const [situation, setSituation] = useState("All");
  const [assetClass, setAssetClass] = useState("All");
  const [structure, setStructure] = useState("All");
  const [sponsor, setSponsor] = useState("All");

  const decades = useMemo(() => ["All", ...unique(historicalAnalogs.map((a) => a.decade))], []);
  const situations = useMemo(() => ["All", ...unique(historicalAnalogs.map((a) => a.situationFamily))], []);
  const assetClasses = useMemo(() => ["All", ...unique(historicalAnalogs.map((a) => a.assetClass))], []);
  const structures = useMemo(() => ["All", ...unique(historicalAnalogs.map((a) => a.structureUsed))], []);
  const sponsors = useMemo(() => {
    const raw = historicalAnalogs.map((a) =>
      a.sponsorInvestor.includes("/") ? a.sponsorInvestor.split("/")[0].trim() : a.sponsorInvestor
    );
    return ["All", ...unique(raw)];
  }, []);

  const filtered = useMemo(() => {
    return historicalAnalogs.filter((a) => {
      if (decade !== "All" && a.decade !== decade) return false;
      if (situation !== "All" && a.situationFamily !== situation) return false;
      if (assetClass !== "All" && a.assetClass !== assetClass) return false;
      if (structure !== "All" && a.structureUsed !== structure) return false;
      if (sponsor !== "All" && !a.sponsorInvestor.includes(sponsor)) return false;
      return true;
    });
  }, [decade, situation, assetClass, structure, sponsor]);

  const hasFilters = decade !== "All" || situation !== "All" || assetClass !== "All" || structure !== "All" || sponsor !== "All";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-2xl font-bold text-white">Historical Analog Library</h1>
          <span className="text-xs bg-zinc-900 border border-zinc-800 text-zinc-400 px-3 py-1 rounded-full font-medium">
            {historicalAnalogs.length} analogs
          </span>
        </div>
        <p className="text-sm text-zinc-400 max-w-2xl mb-1">
          Browse historical special situations to recognize recurring patterns across capital solutions,
          distress, hard assets, rescue financing, and corporate complexity.
        </p>
        <p className="text-xs text-zinc-600 mb-4">
          Filter by decade, situation type, asset class, structure, and investor. Each analog surfaces on relevant case cockpits automatically.
        </p>
        <Disclaimer />
      </div>

      {/* Filters */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-wide">Filters</h2>
          {hasFilters && (
            <button
              onClick={() => { setDecade("All"); setSituation("All"); setAssetClass("All"); setStructure("All"); setSponsor("All"); }}
              className="text-xs text-blue-400 hover:text-blue-300 font-medium transition-colors"
            >
              Clear all
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          <FilterSelect label="Decade" value={decade} onChange={setDecade} options={decades} />
          <FilterSelect label="Situation Family" value={situation} onChange={setSituation} options={situations} />
          <FilterSelect label="Asset Class" value={assetClass} onChange={setAssetClass} options={assetClasses} />
          <FilterSelect label="Structure" value={structure} onChange={setStructure} options={structures} />
          <FilterSelect label="Sponsor / Investor" value={sponsor} onChange={setSponsor} options={sponsors} />
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-sm text-zinc-400">
          {filtered.length} of {historicalAnalogs.length} analogs
        </span>
        {hasFilters && <span className="text-xs bg-blue-950 text-blue-300 border border-blue-800 px-2 py-0.5 rounded-full">Filtered</span>}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-zinc-600">
          <div className="text-4xl mb-3">🔍</div>
          <div className="text-sm">No analogs match your filters. Try clearing some.</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((analog) => (
            <AnalogCard key={analog.id} analog={analog} />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <div>
      <label className="text-xs text-zinc-500 block mb-1">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full text-xs border border-zinc-700 rounded-lg px-2.5 py-1.5 bg-zinc-800 text-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-600"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}
