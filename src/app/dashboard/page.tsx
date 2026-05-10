"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { cases } from "@/lib/mockData";
import { CHECKLIST, trackerKey, getProgress, type TrackerData } from "@/lib/tracker";
import Disclaimer from "@/components/Disclaimer";

interface CaseStat {
  id: string;
  title: string;
  situationType: string;
  bainRelevanceScore: number;
  pct: number;
  done: number;
  data: TrackerData;
}

const TOTAL = CHECKLIST.length;

export default function DashboardPage() {
  const [{ mounted, stats }, setState] = useState<{ mounted: boolean; stats: CaseStat[] }>({
    mounted: false,
    stats: [],
  });

  useEffect(() => {
    const loaded: CaseStat[] = cases.map((c) => {
      let data: TrackerData = {};
      try {
        const stored = localStorage.getItem(trackerKey(c.id));
        if (stored) data = JSON.parse(stored);
      } catch {}
      const done = CHECKLIST.filter((item) => data[item.key]).length;
      return {
        id: c.id,
        title: c.title,
        situationType: c.situationType,
        bainRelevanceScore: c.bainRelevanceScore,
        pct: getProgress(data),
        done,
        data,
      };
    });
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState({ mounted: true, stats: loaded });
  }, []);

  const total = cases.length;
  const started   = stats.filter((s) => s.done > 0).length;
  const completed = stats.filter((s) => s.done === TOTAL).length;
  const avgPct    = stats.length ? Math.round(stats.reduce((sum, s) => sum + s.pct, 0) / stats.length) : 0;

  const startedStats = stats.filter((s) => s.done > 0);
  const weakAreas = CHECKLIST.map((item) => ({
    label: item.label,
    missed: startedStats.filter((s) => !s.data[item.key]).length,
  }))
    .filter((a) => a.missed > 0)
    .sort((a, b) => b.missed - a.missed)
    .slice(0, 4);

  const recommended = stats
    .filter((s) => s.pct < 100)
    .sort((a, b) => b.bainRelevanceScore - a.bainRelevanceScore)[0];

  const inProgress = stats.filter((s) => s.done > 0 && s.done < TOTAL).sort((a, b) => b.pct - a.pct);
  const notStarted = stats.filter((s) => s.done === 0).sort((a, b) => b.bainRelevanceScore - a.bainRelevanceScore);
  const completedList = stats.filter((s) => s.done === TOTAL);

  const nothingStarted = mounted && started === 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white mb-1">Dashboard</h1>
        <p className="text-sm text-zinc-500 mb-4">
          Your Bain prep progress. All data is saved locally in your browser — nothing is sent anywhere.
        </p>
        <Disclaimer />
      </div>

      {/* Empty state */}
      {nothingStarted && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 mb-8 text-center">
          <div className="text-3xl mb-3">🚀</div>
          <h2 className="text-lg font-semibold text-white mb-2">Start your first case</h2>
          <p className="text-sm text-zinc-400 max-w-md mx-auto mb-5">
            Open a case cockpit, check off study items as you read, write a memo, and run an IC drill.
            Your progress will appear here.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/cases/lincoln-financial"
              className="bg-white text-zinc-900 px-5 py-2 rounded-lg text-sm font-semibold hover:bg-slate-200 transition-colors"
            >
              Start: Lincoln Financial × Bain →
            </Link>
            <Link
              href="/cases"
              className="border border-zinc-700 text-zinc-300 px-5 py-2 rounded-lg text-sm font-medium hover:bg-zinc-900 transition-colors"
            >
              Browse All Cases
            </Link>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Total Cases",    value: total,    color: "text-white" },
          { label: "Started",        value: mounted ? started   : "—", color: "text-blue-300" },
          { label: "Completed",      value: mounted ? completed : "—", color: "text-emerald-300" },
          { label: "Avg Progress",   value: mounted ? `${avgPct}%` : "—", color: "text-amber-300" },
        ].map((stat) => (
          <div key={stat.label} className="bg-zinc-900 border border-zinc-800 rounded-xl px-5 py-4">
            <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
            <div className="text-xs text-zinc-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      {mounted && started > 0 && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-white">Overall Progress</span>
            <span className="text-sm text-zinc-400">{avgPct}%</span>
          </div>
          <div className="h-2 bg-zinc-800 rounded-full overflow-hidden mb-2">
            <div
              className="h-full bg-blue-500 rounded-full transition-all"
              style={{ width: `${avgPct}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-zinc-600">
            <span>{notStarted.length} not started</span>
            <span>{inProgress.length} in progress</span>
            <span>{completedList.length} complete</span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Case list */}
        <div className="lg:col-span-2 space-y-5">
          {inProgress.length > 0 && (
            <Section title="In Progress" count={inProgress.length} accent="text-blue-400">
              {inProgress.map((s) => <CaseRow key={s.id} stat={s} />)}
            </Section>
          )}
          {notStarted.length > 0 && (
            <Section title="Not Started" count={notStarted.length} accent="text-zinc-500">
              {notStarted.map((s) => <CaseRow key={s.id} stat={s} />)}
            </Section>
          )}
          {completedList.length > 0 && (
            <Section title="Completed" count={completedList.length} accent="text-emerald-400">
              {completedList.map((s) => <CaseRow key={s.id} stat={s} />)}
            </Section>
          )}
        </div>

        {/* Insights sidebar */}
        <div className="space-y-4">

          {/* Recommended next */}
          {recommended ? (
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
              <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wide mb-3">Recommended Next</div>
              <div className="font-semibold text-white text-sm mb-1">{recommended.title}</div>
              <div className="text-xs text-zinc-500 mb-1">{recommended.situationType}</div>
              <div className="flex items-center gap-1 mb-3">
                <span className="text-xs text-zinc-600">Bain relevance:</span>
                <span className="text-xs font-semibold text-emerald-400">{recommended.bainRelevanceScore}/10</span>
              </div>
              <Link
                href={`/cases/${recommended.id}`}
                className="inline-flex items-center gap-1.5 text-xs bg-white text-zinc-900 px-3 py-1.5 rounded-lg font-semibold hover:bg-slate-200 transition-colors"
              >
                Open Case →
              </Link>
            </div>
          ) : mounted ? (
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
              <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wide mb-2">Recommended Next</div>
              <p className="text-xs text-emerald-400 font-medium">All cases completed! 🎉</p>
            </div>
          ) : null}

          {/* Weakest areas */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
            <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wide mb-3">Weakest Study Areas</div>
            {!mounted || startedStats.length === 0 ? (
              <p className="text-xs text-zinc-600">Start a case to see which steps you tend to skip.</p>
            ) : weakAreas.length === 0 ? (
              <p className="text-xs text-emerald-400">All study areas covered across your started cases.</p>
            ) : (
              <div className="space-y-3">
                {weakAreas.map((area) => (
                  <div key={area.label}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-zinc-300">{area.label}</span>
                      <span className="text-xs text-red-400">{area.missed}×</span>
                    </div>
                    <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-red-600 rounded-full"
                        style={{ width: `${(area.missed / Math.max(startedStats.length, 1)) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick links */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
            <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wide mb-3">Quick Links</div>
            <div className="space-y-1">
              {[
                { href: "/radar",   label: "Market Radar",         sub: `${10} signals` },
                { href: "/cases",   label: "Case Library",         sub: `${total} cases` },
                { href: "/analogs", label: "Historical Analogs",   sub: "30+ deals" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center justify-between py-2 border-b border-zinc-800 last:border-0 group"
                >
                  <span className="text-sm text-zinc-400 group-hover:text-white transition-colors">{link.label}</span>
                  <span className="text-xs text-zinc-600">{link.sub}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Local storage note */}
          <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
            <p className="text-xs text-zinc-600 leading-relaxed">
              📍 All progress, memos, and IC drill data are saved only in this browser.
              Clearing your browser data will reset progress. No account or sync needed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({
  title, count, accent, children,
}: {
  title: string; count: number; accent: string; children: React.ReactNode;
}) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
      <div className="bg-zinc-950 border-b border-zinc-800 px-5 py-3 flex items-center gap-2">
        <span className={`font-semibold text-sm ${accent}`}>{title}</span>
        <span className="text-xs text-zinc-600">{count} case{count !== 1 ? "s" : ""}</span>
      </div>
      <div className="divide-y divide-zinc-800">{children}</div>
    </div>
  );
}

function CaseRow({ stat }: { stat: CaseStat }) {
  return (
    <div className="px-5 py-4 flex items-center gap-4">
      <div className="flex-1 min-w-0">
        <div className="font-medium text-white text-sm truncate">{stat.title}</div>
        <div className="text-xs text-zinc-500 mt-0.5">{stat.situationType}</div>
        <div className="flex items-center gap-2 mt-2">
          <div className="w-24 h-1 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full ${stat.pct === 100 ? "bg-emerald-500" : stat.pct > 0 ? "bg-blue-500" : "bg-zinc-700"}`}
              style={{ width: `${stat.pct}%` }}
            />
          </div>
          <span className="text-xs text-zinc-600">{stat.done}/{TOTAL}</span>
        </div>
      </div>
      <div className="shrink-0 flex items-center gap-3">
        <div className="text-right hidden sm:block">
          <div className="text-xs text-zinc-600">Bain</div>
          <div className="text-sm font-semibold text-zinc-300">{stat.bainRelevanceScore}/10</div>
        </div>
        <Link
          href={`/cases/${stat.id}`}
          className="text-xs bg-zinc-800 border border-zinc-700 text-zinc-300 px-3 py-1.5 rounded-lg hover:bg-zinc-700 transition-colors whitespace-nowrap"
        >
          {stat.pct === 0 ? "Start" : stat.pct === 100 ? "Review" : "Continue"} →
        </Link>
      </div>
    </div>
  );
}
