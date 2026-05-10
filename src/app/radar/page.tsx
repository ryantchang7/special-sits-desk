import { marketSignals } from "@/lib/mockData";
import MarketSignalCard from "@/components/MarketSignalCard";
import Disclaimer from "@/components/Disclaimer";

export default function RadarPage() {
  const sorted = [...marketSignals].sort((a, b) => b.priorityScore - a.priorityScore);
  const highPriority = sorted.filter((s) => s.priorityScore >= 8);
  const watchList = sorted.filter((s) => s.priorityScore < 8);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">Market Radar</h1>
        <p className="text-sm text-zinc-400 max-w-2xl mb-1">
          Mock radar of public special situations signals — distress filings, restructuring updates,
          growth capital needs, and liability management exercises.
        </p>
        <p className="text-xs text-zinc-600 mb-4">
          In a future version this will connect to SEC filings and market sources. All signals are currently mock data for educational use.
        </p>
        <Disclaimer />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {[
          { label: "Total Signals",      value: marketSignals.length },
          { label: "High Priority (8+)", value: highPriority.length },
          { label: "Bain Relevant (8+)", value: marketSignals.filter((s) => s.bainRelevanceScore >= 8).length },
          { label: "Linked to Cases",    value: marketSignals.filter((s) => s.caseId).length },
        ].map((stat) => (
          <div key={stat.label} className="bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3">
            <div className="text-2xl font-bold text-white">{stat.value}</div>
            <div className="text-xs text-zinc-500 mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* High Priority */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-2 bg-red-400 rounded-full" />
          <h2 className="font-semibold text-white text-sm">High Priority</h2>
          <span className="text-xs text-zinc-600">Score 8+</span>
          <span className="ml-auto text-xs bg-red-950 text-red-300 border border-red-800 px-2 py-0.5 rounded-full">{highPriority.length} signals</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {highPriority.map((signal) => (
            <MarketSignalCard key={signal.id} signal={signal} />
          ))}
        </div>
      </div>

      {/* Watch List */}
      {watchList.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 bg-amber-400 rounded-full" />
            <h2 className="font-semibold text-white text-sm">Watch List</h2>
            <span className="text-xs text-zinc-600">Score &lt;8</span>
            <span className="ml-auto text-xs bg-amber-950 text-amber-300 border border-amber-800 px-2 py-0.5 rounded-full">{watchList.length} signals</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {watchList.map((signal) => (
              <MarketSignalCard key={signal.id} signal={signal} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
