import Link from "next/link";
import Disclaimer from "@/components/Disclaimer";

const steps = [
  { n: "01", title: "Scan Radar",         desc: "Review daily public signals — distress filings, restructuring updates, growth capital needs." },
  { n: "02", title: "Open a Case",         desc: "Deep-dive into a real situation: capital stack, stakeholders, stress signals, and structure ideas." },
  { n: "03", title: "Compare Analogs",     desc: "Match the situation to 30+ historical deals across four decades and multiple asset classes." },
  { n: "04", title: "Map Structure",       desc: "Visualize the capital structure from senior secured to equity and understand who is where." },
  { n: "05", title: "Write Memo",          desc: "Draft a structured 11-section analyst memo. Saved locally in your browser." },
  { n: "06", title: "Run IC Drill",        desc: "Get grilled by four IC personas. Score yourself. Identify your weakest area." },
  { n: "07", title: "Track Progress",      desc: "Dashboard shows your completion across cases and surfaces the areas you keep skipping." },
];

const cases = [
  { title: "Lincoln Financial × Bain",   type: "Strategic Preferred Equity",       score: 10 },
  { title: "WeWork",                     type: "Chapter 11 Restructuring",          score: 7  },
  { title: "Carvana",                    type: "Out-of-Court Liability Management", score: 8  },
  { title: "Hertz",                      type: "COVID Chapter 11 / ABS",            score: 7  },
  { title: "Duravent",                   type: "Growth Capital",                    score: 9  },
  { title: "Power Home Remodeling",      type: "Growth Capital",                    score: 9  },
];

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      {/* Hero */}
      <div className="max-w-3xl mb-14">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-500 border border-zinc-800 bg-zinc-900 px-3 py-1.5 rounded-full mb-6">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
          Educational · Public Data Only · No Investment Advice
        </div>

        <h1 className="text-5xl font-bold text-white tracking-tight leading-tight mb-4">
          Special Sits Desk
        </h1>
        <p className="text-xl text-zinc-400 leading-relaxed mb-8">
          A visual analyst cockpit for learning special situations through live-style signals,
          historical analogs, memo reps, and IC drills.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 bg-white text-zinc-900 px-6 py-3 rounded-lg text-sm font-semibold hover:bg-slate-200 transition-colors"
          >
            Open Dashboard →
          </Link>
          <Link
            href="/cases"
            className="inline-flex items-center gap-2 border border-zinc-700 text-zinc-300 px-6 py-3 rounded-lg text-sm font-medium hover:bg-zinc-900 hover:text-white transition-colors"
          >
            Browse Cases
          </Link>
          <Link
            href="/radar"
            className="inline-flex items-center gap-2 border border-zinc-700 text-zinc-300 px-6 py-3 rounded-lg text-sm font-medium hover:bg-zinc-900 hover:text-white transition-colors"
          >
            Market Radar
          </Link>
        </div>
      </div>

      {/* How It Works */}
      <div className="mb-14">
        <div className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-6">How It Works</div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {steps.map((step, i) => (
            <div key={step.n} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-4 left-full w-3 h-px bg-zinc-800 z-10" />
              )}
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-3 h-full">
                <div className="text-xs font-mono text-zinc-600 mb-1.5">{step.n}</div>
                <div className="text-xs font-semibold text-white mb-1 leading-tight">{step.title}</div>
                <div className="text-xs text-zinc-500 leading-relaxed">{step.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cases preview */}
      <div className="mb-14">
        <div className="flex items-center justify-between mb-5">
          <div className="text-xs font-semibold text-zinc-500 uppercase tracking-widest">Cases in the Library</div>
          <Link href="/cases" className="text-xs text-blue-400 hover:text-blue-300 transition-colors">View all →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {cases.map((c) => (
            <div key={c.title} className="bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-medium text-white">{c.title}</div>
                <div className="text-xs text-zinc-500 mt-0.5">{c.type}</div>
              </div>
              <div className="text-xs font-semibold text-emerald-400 shrink-0">
                {c.score}/10
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Three-column features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-14">
        {[
          {
            icon: "📡",
            title: "Market Radar",
            desc: "10 mock daily signals with priority and Bain relevance scores. Covers distress, LMEs, growth capital, and Chapter 11.",
            href: "/radar",
          },
          {
            icon: "🕰️",
            title: "Historical Analogs",
            desc: "30+ deals from the 1960s to 2023 — Buffett crisis preferreds, LBOs, NPLs, European distress, and Bain deals. Filterable by decade, structure, and asset class.",
            href: "/analogs",
          },
          {
            icon: "🎯",
            title: "IC Simulator",
            desc: "Four personas (Credit Skeptic, Structuring Partner, Value Creation, Risk) each ask 3 hard questions. Score yourself and find your weakest area.",
            href: "/cases",
          },
        ].map((f) => (
          <Link key={f.title} href={f.href} className="group block">
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-600 transition-colors h-full">
              <div className="text-2xl mb-3">{f.icon}</div>
              <div className="font-semibold text-white text-sm mb-2 group-hover:text-blue-300 transition-colors">{f.title}</div>
              <p className="text-xs text-zinc-500 leading-relaxed">{f.desc}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Disclaimer section */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mb-6">
        <h2 className="font-semibold text-white text-sm mb-2">Built for Learning. Not Investment Advice.</h2>
        <p className="text-sm text-zinc-400 leading-relaxed mb-3">
          Special Sits Desk is an educational tool built to practice special situations analysis using
          publicly available information and mock data. It does not provide investment advice, legal
          advice, tax advice, or trading recommendations. It does not reflect Bain Capital&apos;s internal
          processes, proprietary data, or investment decisions. All case data is for educational
          simulation only. Nothing on this site should be interpreted as a recommendation to buy,
          sell, or hold any security.
        </p>
        <p className="text-xs text-zinc-600">
          All memo and progress data is stored locally in your browser. Nothing is sent to a server.
        </p>
      </div>

      <Disclaimer />
    </div>
  );
}
