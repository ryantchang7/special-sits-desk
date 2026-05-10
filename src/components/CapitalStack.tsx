import type { CapitalStackItem } from "@/lib/mockData";

interface Props {
  items: CapitalStackItem[];
}

const priorityAccents = [
  "border-l-white",
  "border-l-blue-400",
  "border-l-indigo-400",
  "border-l-violet-400",
  "border-l-purple-400",
];

export default function CapitalStack({ items }: Props) {
  const sorted = [...items].sort((a, b) => a.priority - b.priority);
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-7 gap-2 text-xs font-semibold text-zinc-500 uppercase tracking-wide px-3 pb-2 border-b border-zinc-800">
        <span className="col-span-2">Instrument</span>
        <span>Type</span>
        <span>Amount</span>
        <span>Maturity</span>
        <span>Secured</span>
        <span>Notes</span>
      </div>
      {sorted.map((item, i) => (
        <div
          key={i}
          className={`grid grid-cols-7 gap-2 items-start border-l-4 ${priorityAccents[Math.min(i, priorityAccents.length - 1)]} bg-zinc-900 rounded-r-lg p-3 text-sm`}
        >
          <div className="col-span-2">
            <div className="font-medium text-white">{item.instrument}</div>
            <div className="text-xs text-zinc-500 mt-0.5">Priority {item.priority}</div>
          </div>
          <div className="text-zinc-400 text-xs">{item.type}</div>
          <div className="font-mono text-slate-200 font-medium text-xs">{item.amount}</div>
          <div className="text-zinc-400 text-xs">{item.maturity}</div>
          <div>
            <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${
              item.secured
                ? "bg-zinc-700 text-zinc-200"
                : "bg-orange-950 text-orange-300 border border-orange-800"
            }`}>
              {item.secured ? "Secured" : "Unsecured"}
            </span>
          </div>
          <div className="text-zinc-400 text-xs leading-relaxed">{item.notes}</div>
        </div>
      ))}
    </div>
  );
}
