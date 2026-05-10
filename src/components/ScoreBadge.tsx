interface Props {
  score: number;
  label?: string;
  size?: "sm" | "md";
}

function getColor(score: number) {
  if (score >= 8) return "bg-emerald-900 text-emerald-300 border-emerald-700";
  if (score >= 5) return "bg-amber-900 text-amber-300 border-amber-700";
  return "bg-red-900 text-red-300 border-red-700";
}

export default function ScoreBadge({ score, label, size = "md" }: Props) {
  const color = getColor(score);
  const padding = size === "sm" ? "px-1.5 py-0.5 text-xs" : "px-2 py-1 text-sm";
  return (
    <span className={`inline-flex items-center gap-1 rounded border font-medium ${color} ${padding}`}>
      {label && <span className="opacity-60 text-xs">{label}</span>}
      {score}/10
    </span>
  );
}
