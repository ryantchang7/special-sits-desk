"use client";

import { useState } from "react";
import type { SpecialSituationCase } from "@/lib/mockData";

interface Props {
  c: SpecialSituationCase;
}

interface PersonaDef {
  name: string;
  role: string;
  avatar: string;
  accentClass: string;
  studyTopic: string;
  questions: (c: SpecialSituationCase) => [string, string, string];
}

const personas: PersonaDef[] = [
  {
    name: "Credit Skeptic",
    role: "Managing Director, Credit",
    avatar: "CS",
    accentClass: "border-l-red-500",
    studyTopic: "Recovery analysis and downside scenario modeling",
    questions: (c) => [
      `Walk me through your bear case for ${c.company}. What does EBITDA look like in a downside scenario, and what do we recover?`,
      `Which covenants protect our position here, and which specific scenario trips them first?`,
      `How do we exit this position if the thesis deteriorates — how liquid is it and what's our path out?`,
    ],
  },
  {
    name: "Structuring Partner",
    role: "Partner, Structuring",
    avatar: "SP",
    accentClass: "border-l-blue-500",
    studyTopic: "Capital structure documentation and intercreditor mechanics",
    questions: (c) => [
      `Walk me through the mechanics of the ${c.situationType} — what are the key documents and what rights do we have?`,
      `How do the intercreditor dynamics work? Who can block us and in what scenarios?`,
      `What conversion or optionality features are you proposing, and how do they maximize our flexibility post-closing?`,
    ],
  },
  {
    name: "Value Creation Partner",
    role: "Partner, Value Creation",
    avatar: "VC",
    accentClass: "border-l-emerald-500",
    studyTopic: "Operational improvement thesis and management assessment",
    questions: (c) => [
      `What's the operational improvement thesis for ${c.company} and how do we stress-test management's ability to execute it?`,
      `Which two or three operational levers will determine whether this thesis works or doesn't?`,
      `How do we establish governance and meaningful influence over strategic decisions post-investment?`,
    ],
  },
  {
    name: "Risk Partner",
    role: "Partner, Risk & Compliance",
    avatar: "RP",
    accentClass: "border-l-amber-500",
    studyTopic: "Macro stress testing and portfolio correlation analysis",
    questions: (c) => [
      `What single macro scenario could invalidate the ${c.situationType} thesis here — and how do we underwrite it?`,
      `How does this position correlate to our existing book? Are we adding meaningful sector or factor concentration?`,
      `Have we stress-tested the capital structure under a severe recessionary scenario? Walk me through what happens.`,
    ],
  },
];

const TOTAL_Q = 12;

type DrillState = "idle" | "active" | "scored";

export default function ICSimulator({ c }: Props) {
  const [memo, setMemo] = useState("");
  const [drillState, setDrillState] = useState<DrillState>("idle");
  const [answers, setAnswers] = useState<string[]>(Array(TOTAL_Q).fill(""));
  const [scores, setScores] = useState<number[]>(Array(TOTAL_Q).fill(0));

  const allScored = scores.every((s) => s > 0);

  const personaAvgs = personas.map((_, pi) => {
    const slice = scores.slice(pi * 3, pi * 3 + 3);
    return slice.reduce((s, v) => s + v, 0) / 3;
  });
  const overallAvg = scores.reduce((s, v) => s + v, 0) / TOTAL_Q;
  const strongestIdx = personaAvgs.indexOf(Math.max(...personaAvgs));
  const weakestIdx = personaAvgs.indexOf(Math.min(...personaAvgs));

  function setAnswer(idx: number, val: string) {
    setAnswers((prev) => { const n = [...prev]; n[idx] = val; return n; });
  }
  function setScore(idx: number, val: number) {
    setScores((prev) => { const n = [...prev]; n[idx] = val; return n; });
  }
  function reset() {
    setDrillState("idle");
    setMemo("");
    setAnswers(Array(TOTAL_Q).fill(""));
    setScores(Array(TOTAL_Q).fill(0));
  }

  return (
    <div>
      {/* ── IDLE ── */}
      {drillState === "idle" && (
        <div className="space-y-5">
          <div className="bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wide">IC Drill</span>
              <span className="text-xs bg-amber-950 text-amber-300 border border-amber-800 px-2 py-0.5 rounded-full font-medium">Local only · No AI</span>
            </div>
            <p className="text-xs text-zinc-400">
              Optionally write a short thesis, then start the drill. Four IC personas will ask you three hard questions each.
              Score yourself 1–5 per answer. Your weakest area becomes your next study topic.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wide mb-2">
              Your Thesis / Memo Summary (optional)
            </label>
            <textarea
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder="Write a short memo or thesis before going to IC. What's the opportunity? What's the structure? What are the top 3 risks?"
              rows={5}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-sm text-slate-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-500 resize-none"
            />
          </div>

          <button
            onClick={() => setDrillState("active")}
            className="bg-white text-zinc-900 px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-200 transition-colors"
          >
            Start IC Drill →
          </button>
        </div>
      )}

      {/* ── ACTIVE ── */}
      {drillState === "active" && (
        <div className="space-y-6">
          {memo && (
            <div className="bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3">
              <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wide mb-1">Your Thesis</div>
              <p className="text-sm text-zinc-200 leading-relaxed">{memo}</p>
            </div>
          )}

          {personas.map((persona, pi) => {
            const qs = persona.questions(c);
            return (
              <div key={persona.name} className={`border-l-4 ${persona.accentClass} bg-zinc-900 rounded-r-xl overflow-hidden`}>
                {/* Persona header */}
                <div className="px-5 py-4 border-b border-zinc-800 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm bg-zinc-800 text-white border border-zinc-700 shrink-0">
                    {persona.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">{persona.name}</div>
                    <div className="text-xs text-zinc-500">{persona.role}</div>
                  </div>
                </div>

                {/* Questions */}
                <div className="p-5 space-y-6">
                  {qs.map((q, qi) => {
                    const idx = pi * 3 + qi;
                    return (
                      <div key={qi}>
                        <div className="flex gap-2 mb-2">
                          <span className="text-xs font-bold text-zinc-600 shrink-0 mt-0.5">Q{qi + 1}.</span>
                          <p className="text-sm text-slate-100 leading-relaxed">{q}</p>
                        </div>
                        <textarea
                          value={answers[idx]}
                          onChange={(e) => setAnswer(idx, e.target.value)}
                          placeholder="Type your answer..."
                          rows={2}
                          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-zinc-500 resize-none mb-2"
                        />
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-zinc-500">Self-score:</span>
                          <select
                            value={scores[idx]}
                            onChange={(e) => setScore(idx, parseInt(e.target.value))}
                            className="bg-zinc-800 border border-zinc-700 rounded px-2 py-1 text-xs text-zinc-200 focus:outline-none focus:ring-1 focus:ring-zinc-500"
                          >
                            <option value={0}>— Rate yourself</option>
                            <option value={1}>1 — Weak</option>
                            <option value={2}>2 — Below average</option>
                            <option value={3}>3 — Average</option>
                            <option value={4}>4 — Strong</option>
                            <option value={5}>5 — Excellent</option>
                          </select>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <div className="flex items-center gap-4">
            <button
              onClick={() => setDrillState("scored")}
              disabled={!allScored}
              className="bg-white text-zinc-900 px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-200 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              View Score Summary
            </button>
            {!allScored && (
              <p className="text-xs text-zinc-500">Score all 12 answers to see your summary.</p>
            )}
          </div>
        </div>
      )}

      {/* ── SCORED ── */}
      {drillState === "scored" && (
        <div className="space-y-6">
          {/* Score cards */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div className="bg-zinc-800 border border-zinc-600 rounded-xl p-4 text-center sm:col-span-1">
              <div className="text-3xl font-bold text-white">{overallAvg.toFixed(1)}</div>
              <div className="text-xs text-zinc-400 mt-1">Overall / 5</div>
            </div>
            {personas.map((p, i) => (
              <div
                key={p.name}
                className={`bg-zinc-900 border rounded-xl p-4 text-center ${
                  i === strongestIdx
                    ? "border-emerald-700 ring-1 ring-emerald-700"
                    : i === weakestIdx
                    ? "border-red-800 ring-1 ring-red-800"
                    : "border-zinc-800"
                }`}
              >
                <div className="text-2xl font-bold text-white">{personaAvgs[i].toFixed(1)}</div>
                <div className="text-xs text-zinc-400 mt-0.5 leading-tight">{p.name}</div>
                {i === strongestIdx && (
                  <div className="text-xs text-emerald-400 font-medium mt-1">Strongest</div>
                )}
                {i === weakestIdx && (
                  <div className="text-xs text-red-400 font-medium mt-1">Weakest</div>
                )}
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-emerald-950 border border-emerald-800 rounded-xl p-4">
              <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wide mb-1">Strongest Area</div>
              <div className="text-sm font-semibold text-white">{personas[strongestIdx].name}</div>
              <div className="text-xs text-emerald-300 mt-0.5">{personaAvgs[strongestIdx].toFixed(1)} / 5 average</div>
            </div>
            <div className="bg-red-950 border border-red-800 rounded-xl p-4">
              <div className="text-xs font-semibold text-red-400 uppercase tracking-wide mb-1">Weakest Area</div>
              <div className="text-sm font-semibold text-white">{personas[weakestIdx].name}</div>
              <div className="text-xs text-red-300 mt-0.5">{personaAvgs[weakestIdx].toFixed(1)} / 5 average</div>
            </div>
            <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-4">
              <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wide mb-1">Study Next</div>
              <div className="text-sm font-semibold text-white">{personas[weakestIdx].studyTopic}</div>
              <div className="text-xs text-zinc-500 mt-0.5">Based on {personas[weakestIdx].name} score</div>
            </div>
          </div>

          {/* Answer review */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
            <div className="px-5 py-3 border-b border-zinc-800">
              <div className="text-sm font-semibold text-white">Answer Review</div>
            </div>
            <div className="p-5 space-y-5">
              {personas.map((persona, pi) => {
                const qs = persona.questions(c);
                return (
                  <div key={persona.name}>
                    <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wide mb-2">{persona.name}</div>
                    {qs.map((q, qi) => {
                      const idx = pi * 3 + qi;
                      const scoreVal = scores[idx];
                      const scoreColor = scoreVal >= 4 ? "text-emerald-400" : scoreVal >= 3 ? "text-amber-400" : "text-red-400";
                      return (
                        <div key={qi} className="mb-3 pl-3 border-l border-zinc-700">
                          <div className="text-xs text-zinc-400 mb-0.5 leading-relaxed">{q}</div>
                          <div className="text-xs text-zinc-300 mb-0.5">{answers[idx] || <span className="text-zinc-600 italic">No answer</span>}</div>
                          <div className={`text-xs font-semibold ${scoreColor}`}>Score: {scoreVal}/5</div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => { setDrillState("active"); setAnswers(Array(TOTAL_Q).fill("")); setScores(Array(TOTAL_Q).fill(0)); }}
              className="bg-zinc-800 border border-zinc-700 text-slate-200 px-4 py-2 rounded-lg text-sm font-medium hover:bg-zinc-700 transition-colors"
            >
              Retry Drill
            </button>
            <button
              onClick={reset}
              className="text-zinc-500 px-4 py-2 text-sm hover:text-zinc-300 transition-colors"
            >
              Reset
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
