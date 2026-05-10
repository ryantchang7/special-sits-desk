import type { Stakeholder } from "@/lib/mockData";

interface Props {
  stakeholders: Stakeholder[];
}

export default function StakeholderMap({ stakeholders }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {stakeholders.map((s, i) => (
        <div key={i} className="border border-zinc-700 rounded-lg p-4 bg-zinc-900">
          <div className="flex items-start justify-between gap-2 mb-3">
            <div className="font-semibold text-white text-sm">{s.name}</div>
            <span className="text-xs px-2 py-0.5 rounded-full font-medium whitespace-nowrap bg-zinc-800 text-zinc-300 border border-zinc-700">
              {s.type}
            </span>
          </div>
          <div className="space-y-2 text-xs">
            <div className="flex gap-2">
              <span className="font-semibold text-emerald-400 w-16 shrink-0">Wants</span>
              <span className="text-zinc-300">{s.wants}</span>
            </div>
            <div className="flex gap-2">
              <span className="font-semibold text-red-400 w-16 shrink-0">Fears</span>
              <span className="text-zinc-300">{s.fears}</span>
            </div>
            <div className="flex gap-2">
              <span className="font-semibold text-blue-400 w-16 shrink-0">Leverage</span>
              <span className="text-zinc-300">{s.leverage}</span>
            </div>
            <div className="flex gap-2">
              <span className="font-semibold text-zinc-500 w-16 shrink-0">Behavior</span>
              <span className="text-zinc-400">{s.likelyBehavior}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
