export function generateHypothesisCandidates(corpus, signals) {
  return corpus
    .map((report) => {
      const matchedSignals = signals(report);
      const evidenceScore = Math.min(1, report.referenceCount / 18);
      const signalScore = matchedSignals.reduce((acc, signal) => acc + signal.matchScore, 0) / Math.max(1, matchedSignals.length);
      const noveltyScore = report.classification === 'hipotesis-nueva' ? 0.9 : 0.55;
      const priorityScore = round((evidenceScore * 0.45 + signalScore * 0.35 + noveltyScore * 0.2) * 100);

      return {
        report: report.file,
        title: report.title,
        line: report.line,
        mechanisms: report.mechanisms,
        referenceCount: report.referenceCount,
        matchedSignals: matchedSignals.slice(0, 2).map((signal) => ({
          cohort: signal.cohort,
          hormonalStage: signal.hormonalStage,
          foodPattern: signal.foodPattern,
          observedDirection: signal.observedDirection,
          matchScore: round(signal.matchScore),
        })),
        priorityScore,
        nextResearchQuestion: buildResearchQuestion(report, matchedSignals),
      };
    })
    .sort((a, b) => b.priorityScore - a.priorityScore);
}

function buildResearchQuestion(report, matchedSignals) {
  const topSignal = matchedSignals[0];
  if (!topSignal) {
    return `Que senales longitudinales deberia buscar Lua Labs para validar o falsar "${report.title}"?`;
  }

  return `En ${topSignal.cohort}, ${topSignal.foodPattern} podria modular ${report.mechanisms.slice(0, 2).join(' + ') || report.lineTitle}; validar por fase hormonal y sintomas.`;
}

function round(value) {
  return Math.round(value * 100) / 100;
}
