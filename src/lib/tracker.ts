// Shared constants for study tracker — imported by both the component and dashboard

export const CHECKLIST = [
  { key: "situation",       label: "Read situation summary" },
  { key: "timeline",        label: "Reviewed timeline" },
  { key: "capitalStructure",label: "Reviewed capital structure" },
  { key: "stakeholders",    label: "Reviewed stakeholders" },
  { key: "analogs",         label: "Reviewed historical analogs" },
  { key: "memo",            label: "Drafted memo" },
  { key: "icDrill",         label: "Completed IC drill" },
  { key: "learned",         label: "Wrote what I learned" },
] as const;

export type ChecklistKey = (typeof CHECKLIST)[number]["key"];
export type TrackerData = Partial<Record<ChecklistKey, boolean>>;

export function trackerKey(caseId: string) {
  return `tracker-${caseId}`;
}

export function memoKey(caseId: string) {
  return `memo-${caseId}`;
}

export function getProgress(data: TrackerData): number {
  const done = CHECKLIST.filter((item) => data[item.key]).length;
  return Math.round((done / CHECKLIST.length) * 100);
}
