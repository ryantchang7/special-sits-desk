"use client";

import { useState, useEffect } from "react";
import { CHECKLIST, trackerKey, getProgress, type TrackerData } from "@/lib/tracker";

interface Props {
  caseId: string;
}

type State = { mounted: boolean; checked: TrackerData };

export default function StudyTracker({ caseId }: Props) {
  const key = trackerKey(caseId);
  const [{ mounted, checked }, setState] = useState<State>({ mounted: false, checked: {} });

  useEffect(() => {
    let data: TrackerData = {};
    try {
      const stored = localStorage.getItem(key);
      if (stored) data = JSON.parse(stored);
    } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState({ mounted: true, checked: data });
  }, [key]);

  function toggle(itemKey: string) {
    const updated = { ...checked, [itemKey]: !checked[itemKey as keyof TrackerData] };
    setState({ mounted: true, checked: updated });
    try { localStorage.setItem(key, JSON.stringify(updated)); } catch {}
  }

  const done = CHECKLIST.filter((item) => checked[item.key]).length;
  const total = CHECKLIST.length;
  const pct = mounted ? getProgress(checked) : 0;
  const complete = done === total && mounted;

  return (
    <div>
      {/* Progress header */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-semibold text-white">
          {mounted ? done : 0}/{total} complete
        </span>
        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-400">{pct}%</span>
          {complete && (
            <span className="text-xs bg-emerald-900 text-emerald-300 border border-emerald-700 px-2 py-0.5 rounded-full font-medium">
              ✓ Complete
            </span>
          )}
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-zinc-800 rounded-full mb-5 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${complete ? "bg-emerald-500" : "bg-blue-500"}`}
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Checklist */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {CHECKLIST.map((item) => {
          const isChecked = !!checked[item.key];
          return (
            <button
              key={item.key}
              onClick={() => toggle(item.key)}
              className="flex items-center gap-3 text-left group py-1"
            >
              <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                isChecked
                  ? "bg-emerald-600 border-emerald-600"
                  : "border-zinc-600 group-hover:border-zinc-400"
              }`}>
                {isChecked && (
                  <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <span className={`text-sm transition-colors ${
                isChecked ? "text-zinc-600 line-through" : "text-zinc-300 group-hover:text-white"
              }`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
