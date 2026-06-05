# Lua Labs Open Research

Lua Labs Open Research is a public, non-diagnostic bibliography and research-map repository for women's hormonal health.

This repository is maintained by Lua Care as an open research surface for:

- reproducible literature maps across microbiome, stress, thyroid, ovarian and metabolic hormone pathways;
- transparent source trails for public Lua Labs research notes;
- community review of papers, DOI/PMID metadata and research-line taxonomy;
- safer collaboration without exposing Lua Care product code, private datasets, internal prompts, user data, admin tooling or proprietary scoring logic.

## What Is Included

- `research/reports/`: public versions of Lua Labs reports with frontmatter, topic scope and bibliography.
- `src/research-lines.ts`: the public taxonomy of research lines and completed subtopics.
- `scripts/validate-reports.mjs`: local validation for frontmatter and bibliography coverage.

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
```

## Contributing

The most useful contributions are:

- corrections to DOI, PMID, PMCID or citation metadata;
- papers we missed, especially LATAM cohorts and women's-health studies;
- reproducibility improvements to report validation;
- issues that identify overclaiming or unclear medical boundaries.

See `CONTRIBUTING.md`.

## License

Code is MIT licensed. Research text and bibliographic curation are licensed under CC BY 4.0 unless a file states otherwise.
