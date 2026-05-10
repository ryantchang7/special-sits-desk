import type { HistoricalAnalog } from "@/lib/mockData";

interface Props {
  analog: HistoricalAnalog;
}

export default function AnalogCard({ analog }: Props) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-600 transition-colors">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <h3 className="font-semibold text-white text-sm leading-tight">{analog.title}</h3>
          <div className="text-xs text-zinc-500 mt-0.5">{analog.company} · {analog.year} · {analog.geography}</div>
        </div>
        <div className="flex flex-col items-end gap-1 shrink-0">
          <span className="text-xs bg-zinc-800 text-zinc-300 border border-zinc-700 px-2 py-0.5 rounded font-medium">{analog.decade}</span>
          <span className="text-xs bg-blue-950 text-blue-300 border border-blue-800 px-2 py-0.5 rounded font-medium">{analog.assetClass}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-3">
        <span className="text-xs bg-violet-950 text-violet-300 border border-violet-800 px-2 py-0.5 rounded-full">
          {analog.situationFamily}
        </span>
        <span className="text-xs bg-zinc-800 text-zinc-300 border border-zinc-700 px-2 py-0.5 rounded-full">
          {analog.structureUsed}
        </span>
      </div>

      <div className="space-y-2 text-xs">
        <div>
          <span className="font-medium text-zinc-400">Investor: </span>
          <span className="text-zinc-300">{analog.sponsorInvestor}</span>
        </div>
        <div>
          <span className="font-medium text-zinc-400">Capital Need: </span>
          <span className="text-zinc-300">{analog.capitalNeed}</span>
        </div>
        <div>
          <span className="font-medium text-zinc-400">Complexity: </span>
          <span className="text-zinc-300">{analog.complexitySource}</span>
        </div>
        <div>
          <span className="font-medium text-zinc-400">Outcome: </span>
          <span className="text-zinc-300">{analog.outcomeSummary}</span>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-zinc-800">
        <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wide mb-1">Key Lesson</div>
        <p className="text-xs text-zinc-300 leading-relaxed">{analog.keyLesson}</p>
      </div>
    </div>
  );
}
