import { notFound } from "next/navigation";
import Link from "next/link";
import { cases, historicalAnalogs } from "@/lib/mockData";
import { findAnalogMatches } from "@/lib/analogMatcher";
import Disclaimer from "@/components/Disclaimer";
import CapitalStack from "@/components/CapitalStack";
import StakeholderMap from "@/components/StakeholderMap";
import StressDashboard from "@/components/StressDashboard";
import ICSimulator from "@/components/ICSimulator";
import MemoEditor from "@/components/MemoEditor";
import StudyTracker from "@/components/StudyTracker";

interface Props {
  params: Promise<{ caseId: string }>;
}

export default async function CaseCockpitPage({ params }: Props) {
  const { caseId } = await params;
  const c = cases.find((x) => x.id === caseId);
  if (!c) notFound();

  const analogMatches = findAnalogMatches(c, historicalAnalogs);

  const diffBadge =
    c.difficulty === "Advanced" ? "bg-red-900 text-red-300 border-red-800" :
    c.difficulty === "Intermediate" ? "bg-amber-900 text-amber-300 border-amber-800" :
    "bg-emerald-900 text-emerald-300 border-emerald-800";

  const statusBadge =
    c.status === "Closed" ? "bg-zinc-800 text-zinc-400 border-zinc-700" :
    c.status === "Active" ? "bg-emerald-900 text-emerald-300 border-emerald-800" :
    "bg-blue-900 text-blue-300 border-blue-800";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-xs text-zinc-600 mb-3">
          <Link href="/cases" className="hover:text-zinc-400 transition-colors">Cases</Link>
          <span>/</span>
          <span className="text-zinc-400">{c.title}</span>
        </div>
        <div className="flex items-start justify-between gap-4 flex-wrap mb-4">
          <div>
            <h1 className="text-2xl font-bold text-white mb-2">{c.title}</h1>
            <div className="flex flex-wrap gap-2 items-center">
              {c.ticker && (
                <span className="font-mono text-sm text-zinc-500 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">{c.ticker}</span>
              )}
              <span className="text-xs bg-violet-950 text-violet-300 border border-violet-800 px-2 py-0.5 rounded-full">{c.situationType}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium border ${statusBadge}`}>{c.status}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium border ${diffBadge}`}>{c.difficulty}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-zinc-600 mb-1">Bain Relevance</div>
            <div className="text-3xl font-bold text-white">
              {c.bainRelevanceScore}<span className="text-base font-normal text-zinc-600">/10</span>
            </div>
          </div>
        </div>
        <Disclaimer />
      </div>

      {/* Panels */}
      <div className="space-y-5">

        {/* Study Tracker */}
        <Panel id="◎" title="Study Tracker">
          <StudyTracker caseId={c.id} />
        </Panel>

        {/* A. Situation Summary */}
        <Panel id="A" title="Situation Summary">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 space-y-4">
              <div>
                <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wide mb-1.5">Main Question</div>
                <p className="text-sm text-slate-100 leading-relaxed font-medium">{c.mainQuestion}</p>
              </div>
              <div>
                <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wide mb-1.5">Why It Matters</div>
                <p className="text-sm text-zinc-300 leading-relaxed">{c.whyItMatters}</p>
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wide mb-2">What to Understand</div>
              <ul className="space-y-2">
                {c.whatToUnderstand.map((item, i) => (
                  <li key={i} className="flex gap-2 text-xs text-zinc-400">
                    <span className="text-zinc-700 shrink-0 mt-0.5">→</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Panel>

        {/* B. Timeline */}
        <Panel id="B" title="Timeline">
          <div className="space-y-0">
            {c.timeline.map((event, i) => (
              <div key={i} className="flex gap-4 pb-5">
                <div className="flex flex-col items-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-300 shrink-0 mt-1" />
                  {i < c.timeline.length - 1 && <div className="w-px bg-zinc-800 flex-1 mt-1.5" />}
                </div>
                <div className="flex-1">
                  <span className="text-xs font-mono font-semibold text-zinc-500">{event.date}</span>
                  <div className="text-sm font-medium text-white mt-0.5 mb-0.5">{event.event}</div>
                  <div className="text-xs text-zinc-400 leading-relaxed">{event.whyItMatters}</div>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        {/* C. Capital Structure */}
        <Panel id="C" title="Capital Structure">
          <p className="text-xs text-zinc-500 mb-4">
            Instruments ordered by priority — highest to lowest. Senior instruments have first claim in any enforcement or liquidation.
          </p>
          <CapitalStack items={c.capitalStack} />
        </Panel>

        {/* D. Stakeholder Map */}
        <Panel id="D" title="Stakeholder Map">
          <StakeholderMap stakeholders={c.stakeholders} />
        </Panel>

        {/* E. Stress & Opportunity Dashboard */}
        <Panel id="E" title="Stress & Opportunity Dashboard">
          <StressDashboard signals={c.stressSignals} />
        </Panel>

        {/* F. Historical Analogs */}
        <Panel id="F" title="Historical Analogs">
          <p className="text-xs text-zinc-500 mb-4">
            Top matched analogs based on situation type, asset class, capital need, and complexity overlap.
          </p>
          {analogMatches.length === 0 ? (
            <p className="text-sm text-zinc-500">No strong matches found.</p>
          ) : (
            <div className="space-y-4">
              {analogMatches.map((match, i) => (
                <div key={match.analog.id} className="border border-zinc-800 rounded-xl p-4 bg-zinc-950">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-zinc-600">#{i + 1}</span>
                        <span className="font-semibold text-white text-sm">{match.analog.title}</span>
                      </div>
                      <div className="text-xs text-zinc-500 mt-0.5">
                        {match.analog.company} · {match.analog.year} · {match.analog.assetClass}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-xs text-zinc-600">Relevance</div>
                      <div className="font-bold text-white">{match.relevanceScore}<span className="text-xs font-normal text-zinc-600">/100</span></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3 text-xs">
                    <div>
                      <div className="font-semibold text-emerald-400 mb-1">Similarities</div>
                      <ul className="space-y-0.5">{match.similarities.map((s, j) => <li key={j} className="text-zinc-400">· {s}</li>)}</ul>
                    </div>
                    <div>
                      <div className="font-semibold text-red-400 mb-1">Differences</div>
                      <ul className="space-y-0.5">
                        {match.differences.map((d, j) => <li key={j} className="text-zinc-400">· {d}</li>)}
                        {match.differences.length === 0 && <li className="text-zinc-600 italic">High similarity</li>}
                      </ul>
                    </div>
                    <div>
                      <div className="font-semibold text-blue-400 mb-1">Key Lesson</div>
                      <p className="text-zinc-400 leading-relaxed">{match.analog.keyLesson.slice(0, 130)}…</p>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-zinc-600 uppercase tracking-wide mb-1.5">Questions to Compare</div>
                    <ul className="space-y-1">
                      {match.questionsToCompare.slice(0, 3).map((q, j) => (
                        <li key={j} className="text-xs text-zinc-400 flex gap-2">
                          <span className="text-zinc-700 shrink-0">Q{j + 1}.</span>
                          <span className="leading-relaxed">{q}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Panel>

        {/* G. Structure Ideas */}
        <Panel id="G" title="Structure Ideas">
          <div className="space-y-4">
            {c.structureIdeas.map((idea, i) => (
              <div key={i} className="border border-zinc-800 rounded-xl p-5 bg-zinc-950">
                <h3 className="font-semibold text-white text-sm mb-3">{idea.name}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
                  <div>
                    <div className="font-semibold text-zinc-500 uppercase tracking-wide mb-1.5">Why It Fits</div>
                    <p className="text-zinc-300 leading-relaxed">{idea.whyItFits}</p>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="font-semibold text-emerald-400 mb-0.5">Downside Protection</div>
                      <p className="text-zinc-400">{idea.downsideProtection}</p>
                    </div>
                    <div>
                      <div className="font-semibold text-blue-400 mb-0.5">Upside Participation</div>
                      <p className="text-zinc-400">{idea.upsideParticipation}</p>
                    </div>
                    <div>
                      <div className="font-semibold text-red-400 mb-0.5">Key Risks</div>
                      <p className="text-zinc-400">{idea.keyRisks}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        {/* H. Memo Editor */}
        <Panel id="H" title="My Memo">
          <MemoEditor caseId={c.id} caseTitle={c.title} />
        </Panel>

        {/* I. IC Simulator */}
        <Panel id="I" title="IC Simulator">
          <ICSimulator c={c} />
        </Panel>

      </div>
    </div>
  );
}

function Panel({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
      <div className="bg-zinc-950 border-b border-zinc-800 px-5 py-3 flex items-center gap-3">
        <span className="text-xs font-mono text-zinc-600">{id}</span>
        <h2 className="font-semibold text-white text-sm">{title}</h2>
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}
