import type { SpecialSituationCase, HistoricalAnalog } from "./mockData";

export interface AnalogMatch {
  analog: HistoricalAnalog;
  relevanceScore: number;
  similarities: string[];
  differences: string[];
  questionsToCompare: string[];
}

function normalize(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9 ]/g, "").trim();
}

function hasOverlap(a: string, b: string): boolean {
  const wordsA = new Set(normalize(a).split(" ").filter((w) => w.length > 3));
  const wordsB = normalize(b).split(" ").filter((w) => w.length > 3);
  return wordsB.some((w) => wordsA.has(w));
}

export function findAnalogMatches(
  c: SpecialSituationCase,
  analogs: HistoricalAnalog[]
): AnalogMatch[] {
  const scored = analogs.map((analog) => {
    let score = 0;
    const similarities: string[] = [];
    const differences: string[] = [];

    // Situation type overlap
    if (hasOverlap(c.situationType, analog.situationFamily)) {
      score += 30;
      similarities.push(`Both involve ${analog.situationFamily}`);
    }

    // Asset class overlap (inferred from case type)
    const caseText = `${c.title} ${c.summary} ${c.situationType}`.toLowerCase();
    const analogAsset = analog.assetClass.toLowerCase();
    if (
      (caseText.includes("insurance") && analogAsset.includes("insurance")) ||
      (caseText.includes("bank") && analogAsset.includes("bank")) ||
      (caseText.includes("real estate") && analogAsset.includes("real estate")) ||
      (caseText.includes("retail") && analogAsset.includes("retail")) ||
      (caseText.includes("auto") && analogAsset.includes("auto")) ||
      (caseText.includes("airline") && analogAsset.includes("airline")) ||
      (caseText.includes("tech") && analogAsset.includes("tech")) ||
      (caseText.includes("payments") && analogAsset.includes("payments")) ||
      (caseText.includes("fintech") && analogAsset.includes("fintech")) ||
      (caseText.includes("hospitality") && analogAsset.includes("hospitality")) ||
      (caseText.includes("industrial") && analogAsset.includes("industrial")) ||
      (caseText.includes("gaming") && analogAsset.includes("gaming")) ||
      (caseText.includes("utility") && analogAsset.includes("utility"))
    ) {
      score += 20;
      similarities.push(`Both in ${analog.assetClass} sector`);
    }

    // Structure overlap
    if (hasOverlap(c.situationType, analog.structureUsed)) {
      score += 15;
      similarities.push(`Similar structure: ${analog.structureUsed}`);
    }

    // Capital need keywords
    const capitalKeywords = ["growth", "restructuring", "preferred", "chapter 11", "liability management", "out-of-court", "preferred equity", "DIP"];
    capitalKeywords.forEach((keyword) => {
      if (
        caseText.includes(keyword) &&
        analog.capitalNeed.toLowerCase().includes(keyword)
      ) {
        score += 10;
        if (!similarities.some((s) => s.includes(keyword))) {
          similarities.push(`Similar capital need: ${keyword} financing`);
        }
      }
    });

    // Bain involvement bonus
    if (analog.sponsorInvestor.toLowerCase().includes("bain")) {
      score += 15;
      similarities.push("Bain Capital was directly involved");
    }

    // Complexity source overlap
    const complexityKeywords = ["regulatory", "legal", "operational", "stakeholder", "multi", "covenant", "intercreditor"];
    complexityKeywords.forEach((kw) => {
      const caseSummary = c.stressSignals
        .map((s) => s.description)
        .join(" ")
        .toLowerCase();
      if (analog.complexitySource.toLowerCase().includes(kw) && caseSummary.includes(kw)) {
        score += 5;
      }
    });

    // Differences
    if (analog.geography !== "US" && !caseText.includes("europe") && !caseText.includes("international")) {
      differences.push(`Geography differs: analog is ${analog.geography}, case is US-based`);
    }
    if (parseInt(analog.year.toString()) < 2015) {
      differences.push(`Analog is historical (${analog.year}); regulatory and market environment may differ`);
    }
    if (!hasOverlap(c.situationType, analog.situationFamily)) {
      differences.push(`Situation type differs: case is ${c.situationType}, analog is ${analog.situationFamily}`);
    }

    const questionsToCompare = buildQuestions(c, analog);

    return { analog, relevanceScore: Math.min(score, 100), similarities, differences, questionsToCompare };
  });

  return scored
    .filter((m) => m.relevanceScore > 0)
    .sort((a, b) => b.relevanceScore - a.relevanceScore)
    .slice(0, 5);
}

function buildQuestions(c: SpecialSituationCase, analog: HistoricalAnalog): string[] {
  return [
    `How does ${c.company}'s capital need compare to ${analog.company}'s in ${analog.year}?`,
    `What stakeholder conflicts arose in ${analog.company} that could repeat here?`,
    `How did ${analog.structureUsed} provide downside protection in the ${analog.title} situation vs. what Bain might use here?`,
    `What was the key lesson from ${analog.company} — ${analog.keyLesson.slice(0, 60)}... — and does it apply?`,
    `Did the complexity source (${analog.complexitySource}) get resolved in ${analog.company}? How?`,
  ].map((q) => q.replace(/\$\{analog\.analog\}/g, analog.title));
}
