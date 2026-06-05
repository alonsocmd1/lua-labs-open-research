import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const reportsDir = path.join(root, 'research', 'reports');
const requiredFields = ['title', 'date', 'line', 'lineTitle', 'subtopic', 'subtopicTitle', 'classification', 'slug'];

function parseFrontmatter(raw, file) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) throw new Error(`${file}: missing frontmatter`);

  const data = {};
  for (const line of match[1].split('\n')) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim().replace(/^"|"$/g, '');
    data[key] = value;
  }
  return data;
}

function validateReport(file) {
  const fullPath = path.join(reportsDir, file);
  const raw = fs.readFileSync(fullPath, 'utf8');
  const data = parseFrontmatter(raw, file);
  const errors = [];

  for (const field of requiredFields) {
    if (!data[field]) errors.push(`missing ${field}`);
  }

  if (!/^20\d{2}-\d{2}-\d{2}$/.test(data.date || '')) {
    errors.push('date must be YYYY-MM-DD');
  }

  const doiCount = (raw.match(/\bDOI:\s*\[?10\./gi) || []).length;
  const pmidCount = (raw.match(/\bPMID\b/gi) || []).length;
  const pmcCount = (raw.match(/\bPMC\d+/gi) || []).length;

  if (doiCount + pmidCount + pmcCount < 1) {
    errors.push('bibliography should include at least 1 DOI/PMID/PMCID reference');
  }

  const forbidden = [
    /SUPABASE/i,
    /STRIPE/i,
    /RESEND/i,
    /OPENAI_API_KEY/i,
    /ANTHROPIC_API_KEY/i,
    /service_role/i,
    /sb_secret/i,
    /ADMIN_PASSWORD/i,
    /process\.env/i,
  ];
  for (const pattern of forbidden) {
    if (pattern.test(raw)) errors.push(`contains forbidden pattern ${pattern}`);
  }

  return { file, data, doiCount, pmidCount, pmcCount, errors };
}

const files = fs.readdirSync(reportsDir).filter((f) => f.endsWith('.md')).sort();
const results = files.map(validateReport);
const failures = results.filter((r) => r.errors.length);

if (process.argv.includes('--stats')) {
  const references = results.reduce((acc, r) => acc + r.doiCount + r.pmidCount + r.pmcCount, 0);
  const lines = new Set(results.map((r) => r.data.line));
  console.log(JSON.stringify({
    reports: results.length,
    researchLines: lines.size,
    references,
    files: results.map((r) => r.file),
  }, null, 2));
}

if (failures.length) {
  for (const failure of failures) {
    console.error(`${failure.file}: ${failure.errors.join(', ')}`);
  }
  process.exit(1);
}

console.log(`Validated ${results.length} reports.`);
