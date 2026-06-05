import fs from 'node:fs';
import path from 'node:path';

const FRONTMATTER_RE = /^---\n([\s\S]*?)\n---\n/;

function parseFrontmatter(raw, file) {
  const match = raw.match(FRONTMATTER_RE);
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

export function loadReportCorpus(root = process.cwd()) {
  const reportsDir = path.join(root, 'research', 'reports');
  const files = fs.readdirSync(reportsDir).filter((file) => file.endsWith('.md')).sort();

  return files.map((file) => {
    const fullPath = path.join(reportsDir, file);
    const raw = fs.readFileSync(fullPath, 'utf8');
    const frontmatter = parseFrontmatter(raw, file);

    return {
      file,
      title: frontmatter.title,
      date: frontmatter.date,
      line: frontmatter.line,
      lineTitle: frontmatter.lineTitle,
      subtopic: frontmatter.subtopic,
      classification: frontmatter.classification,
      referenceCount:
        (raw.match(/\bDOI:\s*\[?10\./gi) || []).length +
        (raw.match(/\bPMID\b/gi) || []).length +
        (raw.match(/\bPMC\d+/gi) || []).length,
      mechanisms: extractMechanismHints(raw),
    };
  });
}

function extractMechanismHints(raw) {
  const hints = [
    'microbioma',
    'estroboloma',
    'progesterona',
    'cortisol',
    'CRH',
    'TSH',
    'tiroides',
    'insulina',
    'SOP',
    'perimenopausia',
    'butirato',
    'inflamacion',
  ];

  const normalized = raw.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  return hints.filter((hint) => normalized.includes(hint.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()));
}
