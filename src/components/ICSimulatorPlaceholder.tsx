import type { SpecialSituationCase } from "@/lib/mockData";

interface Props {
  c: SpecialSituationCase;
}

interface Persona {
  name: string;
  role: string;
  focus: string;
  avatar: string;
  color: string;
  questions: (c: SpecialSituationCase) => string[];
}

const personas: Persona[] = [
  {
    name: "Credit Skeptic",
    role: "Managing Director, Credit",
    focus: "Downside scenarios, recovery analysis, covenant protection",
    avatar: "CS",
    color: "bg-red-100 text-red-800 border-red-200",
    questions: (c) => [
      `What's your bear case EBITDA for ${c.company}, and what does that imply for our recovery?`,
      `Walk me through the waterfall — what do we get back in a downside scenario?`,
      `What covenants protect us, and which scenarios trip them?`,
      `How do we exit this position if things deteriorate?`,
      `What are the three things that could cause us to lose money here?`,
    ],
  },
  {
    name: "Structuring Partner",
    role: "Partner, Structuring",
    focus: "Deal mechanics, documentation, intercreditor dynamics",
    avatar: "SP",
    color: "bg-blue-100 text-blue-800 border-blue-200",
    questions: (c) => [
      `What intercreditor agreements are in place, and how do they affect our enforcement rights?`,
      `How is the ${c.situationType} structured — walk me through the key documents?`,
      `What does the information rights package look like post-closing?`,
      `Are there any change of control provisions that could affect our position?`,
      `How do we structure the conversion mechanics to maximize optionality?`,
    ],
  },
  {
    name: "Value Creation Partner",
    role: "Partner, Value Creation",
    focus: "Operational improvements, thesis execution, management alignment",
    avatar: "VC",
    color: "bg-emerald-100 text-emerald-800 border-emerald-200",
    questions: (c) => [
      `What's the operational improvement thesis, and how confident are we in management's ability to execute?`,
      `How does ${c.company}'s management team compare to what we've seen in similar situations?`,
      `What are the two or three key operational levers that will determine whether this thesis works?`,
      `How do we get a board seat, and what's our governance plan?`,
      `What's the 100-day plan post-closing?`,
    ],
  },
  {
    name: "Risk Partner",
    role: "Partner, Risk & Compliance",
    focus: "Macro risk, regulatory exposure, tail scenarios",
    avatar: "RP",
    color: "bg-amber-100 text-amber-800 border-amber-200",
    questions: (c) => [
      `What macro scenarios could invalidate this thesis entirely?`,
      `Are there any regulatory risks — ${c.situationType} situations can attract regulatory scrutiny?`,
      `How correlated is this to our existing book? Do we have sector concentration risk?`,
      `What's the liquidity profile — how long could we be stuck in this position?`,
      `Have we stress-tested the capital structure under a severe recessionary scenario?`,
    ],
  },
];

export default function ICSimulatorPlaceholder({ c }: Props) {
  return (
    <div>
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-4">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">IC Simulator</span>
          <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">Mock · No AI</span>
        </div>
        <p className="text-xs text-slate-500">
          Practice fielding hard questions from four investment committee personas. AI-powered live Q&A coming in v1.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {personas.map((persona) => (
          <div key={persona.name} className={`border rounded-xl p-4 ${persona.color}`}>
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm border ${persona.color}`}>
                {persona.avatar}
              </div>
              <div>
                <div className="font-semibold text-sm">{persona.name}</div>
                <div className="text-xs opacity-70">{persona.role}</div>
              </div>
            </div>
            <div className="text-xs opacity-70 mb-3 italic">&ldquo;{persona.focus}&rdquo;</div>
            <div className="space-y-2">
              {persona.questions(c).map((q, i) => (
                <div key={i} className="flex gap-2 text-xs">
                  <span className="font-bold shrink-0 mt-0.5">{i + 1}.</span>
                  <span className="leading-relaxed">{q}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
