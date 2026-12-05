---
name: debloat-simplify
description: >-
  Run a multi-agent de-bloat, anti-AI-slop, and copy/UI simplification workflow
  on the portfolio repository. Use when trimming verbose LLM prose, removing
  redundant UI clutter/whispers, deleting stale dump files, or simplifying
  oversized components while keeping all interactive flows intact.
---

# Portfolio De-Bloat & Simplification Workflow

Use this skill to remove AI-sounding verbosity, redundant UI chrome, and dead artifacts without losing real metrics, human voice, or verified interactive behavior.

## Steps

1. Run the multi-agent workflow script with `run_workflow`:
   - `ScriptPath`: `C:\Users\MyPC\.gemini\antigravity\scratch\razvan-portfolio\.agents\skills\debloat-simplify\scripts\debloat_workflow.py`
   - `Cwd`: `C:\Users\MyPC\.gemini\antigravity\scratch\razvan-portfolio`
2. Inspect the resulting git diff (`git diff --stat` and modified files).
3. Verify `npx tsc --noEmit` and `npm run build` pass with exit code 0 and check the live app in headless browser QA before committing.
