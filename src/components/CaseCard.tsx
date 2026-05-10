import Link from "next/link";
import type { SpecialSituationCase } from "@/lib/mockData";
import ScoreBadge from "./ScoreBadge";

interface Props {
  c: SpecialSituationCase;
}

const difficultyColor: Record<string, string> = {
  Beginner: "bg-emerald-900 text-emerald-300 border border-emerald-800",
  Intermediate: "bg-amber-900 text-amber-300 border border-amber-800",
  Advanced: "bg-red-900 text-red-300 border border-red-800",
};

const statusColor: Record<string, string> = {
  Active: "bg-emerald-900 text-emerald-300 border border-emerald-800",
  Monitoring: "bg-blue-900 text-blue-300 border border-blue-800",
  Closed: "bg-zinc-800 text-zinc-400 border border-zinc-700",
};

export default function CaseCard({ c }: Props) {
  return (
    <Link href={`/cases/${c.id}`} className="block group">
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-600 transition-colors h-full">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <h3 className="font-semibold text-white text-sm leading-tight group-hover:text-blue-300 transition-colors">
              {c.title}
            </h3>
            {c.ticker && (
              <span className="text-xs font-mono text-zinc-500 mt-0.5 block">{c.ticker}</span>
            )}
          </div>
          <ScoreBadge score={c.bainRelevanceScore} label="Bain" size="sm" />
        </div>

        <div className="flex flex-wrap gap-1.5 mb-3">
          <span className="text-xs bg-violet-950 text-violet-300 border border-violet-800 px-2 py-0.5 rounded-full">
            {c.situationType}
          </span>
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${difficultyColor[c.difficulty]}`}>
            {c.difficulty}
          </span>
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColor[c.status]}`}>
            {c.status}
          </span>
        </div>

        <p className="text-xs text-zinc-400 leading-relaxed">{c.summary}</p>

        <div className="mt-3 text-xs text-blue-400 font-medium group-hover:text-blue-300 transition-colors">
          Open Case Cockpit →
        </div>
      </div>
    </Link>
  );
}
