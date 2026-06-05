import { buildAiBrief } from '../src/ai-brief-builder.mjs';
import { generateHypothesisCandidates } from '../src/hypothesis-engine.mjs';
import { loadLongitudinalSignals, matchSignalsToReport } from '../src/longitudinal-signals.mjs';
import { loadReportCorpus } from '../src/report-corpus.mjs';

const corpus = loadReportCorpus();
const rawSignals = loadLongitudinalSignals();
const candidates = generateHypothesisCandidates(corpus, (report) => matchSignalsToReport(report, rawSignals));
const brief = buildAiBrief(candidates);

console.log(JSON.stringify({
  reportsAnalyzed: corpus.length,
  syntheticSignalRows: rawSignals.length,
  generatedAt: new Date().toISOString(),
  brief,
}, null, 2));
