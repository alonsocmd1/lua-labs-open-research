# Lua Labs AI Workflow

Lua Labs is the research engine behind Lua Care. The public repository exposes a safe version of the workflow: scientific reports, research-line metadata, validators and a demo pipeline that shows how literature maps become product hypotheses.

## What The Autonomous System Does

1. Ingests new papers and existing Lua Labs reports.
2. Extracts mechanisms, cohorts, biomarkers, DOI/PMID/PMCID references and clinical boundaries.
3. Crosses that literature map with longitudinal signal shapes from Lua Care: hormonal phase, food pattern, symptom cluster and direction of change.
4. Scores candidate hypotheses by evidence density, signal fit and novelty.
5. Produces a research brief for the product/content team.
6. Validates that public artifacts keep medical boundaries and do not expose secrets or user data.

The sample data in this repository is synthetic and privacy-safe. It shows the structure of the workflow without publishing private application code, user records, internal scoring formulas or operational secrets.

## Where Codex Fits

Codex is useful because this is not a one-off paper summary task. It is a maintained codebase and research workflow:

- keep validators current as the report schema evolves;
- add regression tests for bibliography, safety and frontmatter checks;
- refactor data models when Lua Labs adds new research lines;
- turn repeated research-agent behavior into reusable scripts;
- review changes before publishing public research artifacts;
- automate maintenance issues such as broken DOI links, duplicate reports and missing medical disclaimers.

## Where OpenAI API Credits Fit

API credits would support the AI layer around the open workflow:

- structured extraction from scientific papers;
- contradiction checks across papers;
- mechanism and biomarker tagging;
- hypothesis generation and falsification prompts;
- Spanish public briefs for LATAM users;
- safe summarization that preserves non-diagnostic medical boundaries.

The goal is to build open, reviewable infrastructure for AI-assisted women's hormonal health research, not to publish private Lua Care application internals.
