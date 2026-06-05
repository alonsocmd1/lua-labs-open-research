import fs from 'node:fs';
import path from 'node:path';

export function loadLongitudinalSignals(root = process.cwd()) {
  const file = path.join(root, 'data', 'sample-longitudinal-signals.json');
  const payload = JSON.parse(fs.readFileSync(file, 'utf8'));
  return payload.signals;
}

export function matchSignalsToReport(report, signals) {
  const searchable = [
    report.title,
    report.lineTitle,
    report.subtopic,
    ...report.mechanisms,
  ]
    .join(' ')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  return signals
    .map((signal) => {
      const terms = [
        signal.cohort,
        signal.hormonalStage,
        signal.foodPattern,
        ...signal.symptomCluster,
      ]
        .join(' ')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((term) => term.length >= 4);

      const overlap = terms.filter((term) => searchable.includes(term));
      return {
        ...signal,
        overlap,
        matchScore: Math.min(1, overlap.length / 3) * signal.confidence,
      };
    })
    .filter((signal) => signal.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore);
}
