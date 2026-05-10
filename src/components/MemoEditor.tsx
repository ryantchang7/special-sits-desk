"use client";

import { useState, useEffect, useRef } from "react";
import { memoKey } from "@/lib/tracker";

const SECTIONS = [
  { key: "situation",          title: "1. Situation",           placeholder: "What is happening and why does it matter now?" },
  { key: "business",           title: "2. Business Overview",   placeholder: "What does the company do, competitive position, unit economics?" },
  { key: "capitalNeed",        title: "3. Capital Need",        placeholder: "How much capital, for what purpose, and by when?" },
  { key: "capitalStructure",   title: "4. Capital Structure",   placeholder: "Describe the stack from senior to junior — amounts, maturities, security." },
  { key: "stakeholders",       title: "5. Stakeholders",        placeholder: "Key parties, what they want, what leverage they have." },
  { key: "proposedStructure",  title: "6. Proposed Structure",  placeholder: "What capital solution are you proposing? Why does it fit?" },
  { key: "downsideProtection", title: "7. Downside Protection", placeholder: "How are we protected in a bad scenario? What is our recovery?" },
  { key: "upsideParticipation",title: "8. Upside Participation",placeholder: "How do we participate in the upside? Conversion, warrants, equity kicker?" },
  { key: "keyRisks",           title: "9. Key Risks",           placeholder: "Top 3–5 risks that could cause us to lose money." },
  { key: "openQuestions",      title: "10. Open Questions",     placeholder: "What do we still need to answer before proceeding?" },
  { key: "whatILearned",       title: "11. What I Learned",     placeholder: "Key concepts, frameworks, or insights from this case." },
] as const;

type SectionKey = (typeof SECTIONS)[number]["key"];
type MemoData = Partial<Record<SectionKey, string>>;

interface Props {
  caseId: string;
  caseTitle: string;
}

type SaveStatus = "idle" | "saved";
type EditorState = { mounted: boolean; data: MemoData };

export default function MemoEditor({ caseId, caseTitle }: Props) {
  const key = memoKey(caseId);
  const [{ mounted, data }, setEditorState] = useState<EditorState>({ mounted: false, data: {} });
  const [status, setStatus] = useState<SaveStatus>("idle");
  const [copied, setCopied] = useState(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let stored: MemoData = {};
    try {
      const raw = localStorage.getItem(key);
      if (raw) stored = JSON.parse(raw);
    } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEditorState({ mounted: true, data: stored });
  }, [key]);

  function persist(newData: MemoData) {
    try {
      localStorage.setItem(key, JSON.stringify(newData));
      setStatus("saved");
      if (saveTimer.current) clearTimeout(saveTimer.current);
      saveTimer.current = setTimeout(() => setStatus("idle"), 2500);
    } catch {}
  }

  function handleChange(sectionKey: SectionKey, value: string) {
    const updated = { ...data, [sectionKey]: value };
    setEditorState({ mounted: true, data: updated });
    persist(updated);
  }

  function handleClear() {
    if (!confirm("Clear this entire memo? This cannot be undone.")) return;
    setEditorState({ mounted: true, data: {} });
    try { localStorage.removeItem(key); } catch {}
    setStatus("idle");
  }

  function handleCopy() {
    const body = SECTIONS.map((s) => `## ${s.title}\n\n${data[s.key]?.trim() || "(empty)"}`).join("\n\n---\n\n");
    const full = `# ${caseTitle} — Analyst Memo\n\n${body}\n\n---\nEducational use only. No investment advice.`;
    navigator.clipboard.writeText(full).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  }

  const hasContent = Object.values(data).some((v) => v && v.trim().length > 0);

  if (!mounted) {
    return <div className="h-32 flex items-center justify-center text-zinc-600 text-sm">Loading memo…</div>;
  }

  return (
    <div>
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-5">
        <div className="text-xs">
          {status === "saved" ? (
            <span className="text-emerald-400 font-medium">✓ Saved locally</span>
          ) : hasContent ? (
            <span className="text-zinc-600">Auto-saves as you type</span>
          ) : (
            <span className="text-zinc-600">Type to start your memo — saves automatically</span>
          )}
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            disabled={!hasContent}
            className="text-xs bg-zinc-800 border border-zinc-700 text-zinc-300 px-3 py-1.5 rounded-lg hover:bg-zinc-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {copied ? "✓ Copied!" : "Copy Full Memo"}
          </button>
          <button
            onClick={handleClear}
            disabled={!hasContent}
            className="text-xs bg-red-950 border border-red-800 text-red-300 px-3 py-1.5 rounded-lg hover:bg-red-900 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Clear Memo
          </button>
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-3">
        {SECTIONS.map((section) => (
          <div key={section.key} className="bg-zinc-950 border border-zinc-800 rounded-lg overflow-hidden">
            <div className="bg-zinc-900 border-b border-zinc-800 px-4 py-2">
              <span className="text-xs font-semibold text-zinc-300">{section.title}</span>
            </div>
            <textarea
              value={data[section.key] ?? ""}
              onChange={(e) => handleChange(section.key, e.target.value)}
              placeholder={section.placeholder}
              rows={3}
              className="w-full bg-zinc-950 px-4 py-3 text-sm text-slate-100 placeholder-zinc-700 focus:outline-none resize-y min-h-[80px] leading-relaxed"
            />
          </div>
        ))}
      </div>

      {/* Bottom save indicator */}
      <div className="mt-4 text-xs text-zinc-600 text-center">
        All changes saved to your browser only. Nothing leaves your device.
      </div>
    </div>
  );
}
