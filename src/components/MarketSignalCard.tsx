import Link from "next/link";
import type { MarketSignal } from "@/lib/mockData";
import ScoreBadge from "./ScoreBadge";

interface Props {
  signal: MarketSignal;
}

const signalTypeColors: Record<string, string> = {
  "Liability Management": "bg-red-950 text-red-300 border-red-800",
  "Bankruptcy Filing": "bg-red-950 text-red-300 border-red-700",
  "Going Concern Language": "bg-orange-950 text-orange-300 border-orange-800",
  "Restructuring Update": "bg-amber-950 text-amber-300 border-amber-800",
  "Strategic Review": "bg-blue-950 text-blue-300 border-blue-800",
  "Growth Capital": "bg-emerald-950 text-emerald-300 border-emerald-800",
  "Strategic Capital Partnership": "bg-violet-950 text-violet-300 border-violet-800",
  "Debt Amendment": "bg-orange-950 text-orange-300 border-orange-800",
  "Asset Sale": "bg-zinc-800 text-zinc-300 border-zinc-700",
  "Preferred Equity Financing": "bg-violet-950 text-violet-300 border-violet-800",
};

function getSignalColor(type: string): string {
  return signalTypeColors[type] ?? "bg-zinc-800 text-zinc-300 border-zinc-700";
}

export default function MarketSignalCard({ signal }: Props) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-600 transition-colors">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <div className="font-semibold text-white text-sm">{signal.company}</div>
          {signal.ticker !== "Private" && (
            <div className="text-xs font-mono text-zinc-500 mt-0.5">{signal.ticker}</div>
          )}
        </div>
        <div className="flex gap-2 shrink-0">
          <ScoreBadge score={signal.priorityScore} label="Priority" size="sm" />
          <ScoreBadge score={signal.bainRelevanceScore} label="Bain" size="sm" />
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-3">
        <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${getSignalColor(signal.signalType)}`}>
          {signal.signalType}
        </span>
        <span className="text-xs bg-zinc-800 text-zinc-300 border border-zinc-700 px-2 py-0.5 rounded-full">
          {signal.situationType}
        </span>
      </div>

      <p className="text-xs text-zinc-300 leading-relaxed mb-3">{signal.whyItMatters}</p>

      <div className="flex items-center justify-between">
        <div className="text-xs text-zinc-600">
          <span className="font-medium text-zinc-500">Source:</span> {signal.source}
        </div>
        {signal.caseId && (
          <Link
            href={`/cases/${signal.caseId}`}
            className="text-xs text-blue-400 hover:text-blue-300 font-medium transition-colors"
          >
            View Case →
          </Link>
        )}
      </div>
    </div>
  );
}
