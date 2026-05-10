import type { StressSignal } from "@/lib/mockData";

interface Props {
  signals: StressSignal[];
}

const statusConfig = {
  green: {
    dot: "bg-emerald-400",
    bg: "bg-emerald-950 border-emerald-800",
    text: "text-emerald-200",
    label: "OK",
    labelBg: "bg-emerald-900 text-emerald-300",
  },
  yellow: {
    dot: "bg-amber-400",
    bg: "bg-amber-950 border-amber-800",
    text: "text-amber-200",
    label: "Watch",
    labelBg: "bg-amber-900 text-amber-300",
  },
  red: {
    dot: "bg-red-400",
    bg: "bg-red-950 border-red-800",
    text: "text-red-200",
    label: "Risk",
    labelBg: "bg-red-900 text-red-300",
  },
};

export default function StressDashboard({ signals }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {signals.map((signal, i) => {
        const cfg = statusConfig[signal.status];
        return (
          <div key={i} className={`rounded-lg border p-4 ${cfg.bg}`}>
            <div className="flex items-center gap-2 mb-2">
              <span className={`w-2 h-2 rounded-full ${cfg.dot} shrink-0`} />
              <span className="font-semibold text-white text-sm">{signal.category}</span>
              <span className={`ml-auto text-xs font-medium px-1.5 py-0.5 rounded ${cfg.labelBg}`}>
                {cfg.label}
              </span>
            </div>
            <p className={`text-xs leading-relaxed ${cfg.text}`}>{signal.description}</p>
          </div>
        );
      })}
    </div>
  );
}
