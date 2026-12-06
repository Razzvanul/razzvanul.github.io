# Reusable QA Showcase PDF Template (`scripts/qa-reports/`)

This folder provides a reusable HTML-to-PDF QA dossier template designed to produce print-ready A4 verification showcase reports from structured JSON audit telemetry.

## Files
- `template.html`: Print-ready A4 showcase layout with KPI telemetry cards, verification matrix table, viewport results, and advisory boundaries.
- `generate_qa_pdfs.py`: Generic renderer converting any JSON report spec (compatible with `template.html` tokens) into clean `.pdf` files via Chromium/Edge headless printing.

## Usage
```bash
python scripts/qa-reports/generate_qa_pdfs.py --input path/to/reports.json --out-dir public/reports
```

Only observed tool outputs should populate `checks`, `kpis`, and `viewports`. Any check not runnable in the host environment (such as missing JDK/Gradle on a desktop host) must use `SKIP` / `NOT RUN LOCALLY` rather than an inferred pass.
