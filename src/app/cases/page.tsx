import { cases } from "@/lib/mockData";
import CaseCard from "@/components/CaseCard";
import Disclaimer from "@/components/Disclaimer";

export default function CasesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-2xl font-bold text-white">Case Library</h1>
          <span className="text-xs bg-zinc-900 border border-zinc-800 text-zinc-400 px-3 py-1 rounded-full font-medium">
            {cases.length} cases
          </span>
        </div>
        <p className="text-sm text-zinc-500 mb-4">
          Deep-dive case cockpits for special situations — growth capital, restructuring, and liability management exercises.
          Each case includes a capital structure map, stakeholder analysis, stress dashboard, and IC simulator.
        </p>
        <Disclaimer />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cases.map((c) => (
          <CaseCard key={c.id} c={c} />
        ))}
      </div>
    </div>
  );
}
