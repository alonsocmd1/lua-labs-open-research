# Lua Labs Open Research

Lua Labs Open Research is the public, privacy-safe version of Lua Care's AI-assisted research automation for women's hormonal health.

Lua Labs is not just a folder of reports. It is a maintained workflow that uses code and AI to:

- map scientific papers across microbiome, stress, thyroid, ovarian and metabolic hormone pathways;
- cross papers with longitudinal signal shapes from women using Lua Care, such as hormonal phase, food pattern and symptom clusters;
- generate research hypotheses that can become better product features, safer public education and future clinical questions;
- validate public artifacts before publication so the repository stays reproducible, non-diagnostic and free of secrets.

This repository is intentionally open because we want the research trail and maintenance logic to be reviewable. The private Lua Care app, user data, internal scoring formulas and operational credentials are not included.

## What Is Included

- `research/reports/`: public versions of Lua Labs reports with frontmatter, topic scope and bibliography.
- `src/research-lines.ts`: the public taxonomy of research lines and completed subtopics.
- `src/*.mjs`: a safe demo of the Lua Labs automation pipeline: report ingestion, longitudinal-signal matching, hypothesis scoring and AI brief construction.
- `scripts/validate-reports.mjs`: local validation for frontmatter and bibliography coverage.
- `scripts/run-lua-labs-demo.mjs`: executable demo of the AI workflow using public reports and synthetic signal rows.
- `docs/AI-WORKFLOW.md`: how Codex and OpenAI API credits fit into the maintenance and research workflow.

## What Is Intentionally Excluded

- private Lua Care application code;
- internal hypotheses, score formulas, feature architecture and product-roadmap logic;
- user data, analytics data, Supabase/Stripe/Resend/OpenAI credentials and operational secrets;
- any clinical recommendation, diagnosis, prescription or treatment protocol.

## Medical Boundary

Lua Labs is educational research infrastructure. It does not diagnose, prescribe, treat or replace professional medical care. Every report should be read as a literature map, not as medical advice.

## Quick Start

```bash
npm install
npm run validate
npm run stats
npm run demo
```

`npm run demo` analyzes the public report corpus, crosses it with synthetic longitudinal signal examples and prints a structured AI brief. It does not call external APIs and does not include user records.

## Why Codex For OSS

Lua Labs needs continuous code maintenance, not one-time text generation. Codex can help us maintain validators, refactor the research pipeline, add regression tests, identify unsafe public artifacts and convert repeated agent behavior into reusable open scripts.

OpenAI API credits would support structured extraction from papers, contradiction checks, mechanism tagging, hypothesis generation and Spanish public briefs for LATAM users while preserving a strict non-diagnostic medical boundary.

## Contributing

The most useful contributions are:

- corrections to DOI, PMID, PMCID or citation metadata;
- papers we missed, especially LATAM cohorts and women's-health studies;
- reproducibility improvements to report validation;
- issues that identify overclaiming or unclear medical boundaries.

See `CONTRIBUTING.md`.

## License

Code is MIT licensed. Research text and bibliographic curation are licensed under CC BY 4.0 unless a file states otherwise.
