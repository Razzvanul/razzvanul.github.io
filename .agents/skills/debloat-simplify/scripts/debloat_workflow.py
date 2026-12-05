import json

REPO = r"C:\Users\MyPC\.gemini\antigravity\scratch\razvan-portfolio"

AUDIT_SCHEMA = {
    "type": "object",
    "properties": {
        "area": {"type": "string"},
        "findings": {
            "type": "array",
            "items": {"type": "string"},
        },
        "concrete_actions": {
            "type": "array",
            "items": {"type": "string"},
        },
    },
    "required": ["area", "findings", "concrete_actions"],
}

IMPLEMENT_SCHEMA = {
    "type": "object",
    "properties": {
        "files_modified": {"type": "array", "items": {"type": "string"}},
        "files_deleted": {"type": "array", "items": {"type": "string"}},
        "copy_reductions": {"type": "string"},
        "ui_simplifications": {"type": "string"},
        "build_passed": {"type": "boolean"},
    },
    "required": [
        "files_modified",
        "files_deleted",
        "copy_reductions",
        "ui_simplifications",
        "build_passed",
    ],
}

phase("Phase 1: Parallel De-Bloat Audits")

auditors = [
    {
        "role": "Copy & Tone Auditor",
        "prompt": (
            f"Read `{REPO}\\src\\data\\portfolio.ts` and inspect every text string.\n"
            "Goal: Flag all AI-bloated, robotic, or repetitive prose while preserving 100% of real facts, dates, companies, and numbers.\n"
            "Look for:\n"
            "- AI buzzwords/phrases ('Deterministic', 'orchestration', 'fragmented', 'end-to-end verification gates', 'structured exploratory', 'actionable', 'streamlining').\n"
            "- Repetitive triple summaries across ROLE_LENSES (welcomePitch vs bio vs cvSummaryFocus repeating the exact same sentence 3 times).\n"
            "- Over-wordy project descriptions and highlights that can be cut by 40-50% into crisp, direct human English.\n"
            "Return concise file-and-line findings and concrete rewrite guidelines. Do NOT edit files."
        ),
    },
    {
        "role": "UI Chrome & Whisper Auditor",
        "prompt": (
            f"Read `{REPO}\\src\\components\\WelcomeGateway.tsx`, `{REPO}\\src\\designs\\TwoColumnTrack.tsx`, "
            f"`{REPO}\\src\\components\\NdaDossierBlock.tsx`, `{REPO}\\src\\components\\ProjectDrawer.tsx`, and `{REPO}\\src\\components\\CvModal.tsx`.\n"
            "Goal: Identify unnecessary visual clutter, helper micro-hints ('Hover briefly to peek', 'Hover for stack detail · Click to filter experience', "
            "'Hover a skill for context · Click any skill to jump to proof', 'Every view shares the same...'), redundant badges, and bloated UI chrome that can be stripped cleanly.\n"
            "Also note what must stay untouched functionally (role routing ?role=, tooltips, platform filters, skill proof jump, ProjectDrawer tabs/gallery, CvModal download/print, QA Inspect, ambient open-category backgrounds).\n"
            "Return concise findings and concrete UI cut list. Do NOT edit files."
        ),
    },
    {
        "role": "Dead Files & Asset Hygiene Auditor",
        "prompt": (
            f"Inspect `{REPO}` root files (`SITE_REVIEW_BUNDLE.md`, `SITE_REVIEW_BUNDLE.txt`, `SITE_REVIEW_COMPACT.txt`), "
            f"`{REPO}\\src\\`, `{REPO}\\public\\`, and `{REPO}\\src\\index.css`.\n"
            "Identify stale dump files, dead/unreferenced exports/helpers, duplicate CSS rules, or leftover clutter safe to delete.\n"
            "Do NOT flag files in `public/art/` that are used by `portfolio.ts` or components. Do NOT edit files."
        ),
    },
]

audits = await parallel(
    auditors,
    lambda item: agent(
        item["prompt"],
        schema=AUDIT_SCHEMA,
        role=item["role"],
        model="flash",
    ),
)

for audit in audits:
    log(f"[{audit['area']}] {len(audit['concrete_actions'])} proposed cuts")

phase("Phase 2: Simplify Copy, UI Chrome & Repo Hygiene")

audit_summary = json.dumps(audits, indent=2)

result = await agent(
    (
        f"You are executing a surgical de-bloat and simplification pass on `{REPO}` based on these 3 parallel audit reports:\n\n"
        f"{audit_summary}\n\n"
        "Strict rules:\n"
        "1. **Delete stale review dumps** in root if confirmed stale (`SITE_REVIEW_BUNDLE.md`, `SITE_REVIEW_BUNDLE.txt`, `SITE_REVIEW_COMPACT.txt`). Keep `.github/`, `scripts/`, `public/`, `src/`.\n"
        "2. **De-bloat `src/data/portfolio.ts` copy (~40% tighter, plain human English)**:\n"
        "   - Replace stiff AI phrasing ('Deterministic Release Gates', 'fragmented test evidence', 'cross-milestone defect isolation', 'orchestration', 'end-to-end delivery') with crisp, grounded engineering prose (what Razvan actually built, broke, tested, shipped, and saved).\n"
        "   - Differentiate `welcomePitch` (short 1-sentence hook for the card hover peek) from `bio` and `cvSummaryFocus` instead of repeating the same sentence three times.\n"
        "   - Keep ALL factual data 100% accurate: Tencent (Sep 2026-Mar 2027, 2 AAA titles + AI/AR web app, Letter of Recommendation), Scopely Monopoly GO! (Aug 2025-Aug 2026, ~50 events/mo, 6->20+ team, Live Events Manager, 4h/day lead & ~8h/day team saved), Snoopgame cross-platform prior to Scopely (Sep 2024-Aug 2025, PC, Nintendo Switch, Mobile iOS/Android, Gen 4/5 consoles, AAA Unreal shooter + AA/indie), EA (Mar 2021-Aug 2024, Battlefield 2042, FIFA 23, FC 24, EURO 24 DLC, FC 25, 3.5 yrs BVT/concurrency/TCR/TRC), Pentalog (Feb-Jul 2021), B.Sc. MIS 8.5/10 Transilvania Univ Brasov, ~9 web apps & PoCs + quizazo.app (2 weeks, 8,000+ questions, <250KB gzip / 241KB, ~1.5k visitors, 410 RUM sessions, 9 Playwright suites, Lenovo M700 Ubuntu 26.04 LTS + Caddy + Tailscale + pp rollback).\n"
        "3. **Strip micro-clutter in `WelcomeGateway.tsx` and `TwoColumnTrack.tsx`**:\n"
        "   - Remove redundant instructional helper lines ('Hover briefly to peek · Click to enter', 'Hover for stack detail · Click to filter experience', 'Hover a skill for context · Click any skill to jump to proof', 'Every view shares the same verified history...') and repetitive filler subtitles.\n"
        "   - Keep the UI crisp, confident, and self-explanatory. Keep ALL functional hooks intact: `?role=`, delayed card hover (`aria-expanded`), tooltips with downward flip, platform pill filter + scroll, expandable `#gate` with ambient art, expandable experience cards + ambient art, expandable projects + ambient art, `#skills` categories + clickable chips + proof jump + filter reset, `ProjectDrawer` 3 tabs & gallery, `CvModal` print & `.txt` download, and `QA Inspect` bar.\n"
        "4. **Verify**: Run `npx tsc --noEmit` and `npm run build` in PowerShell (using `;`, not `&&`) inside `C:\\Users\\MyPC\\.gemini\\antigravity\\scratch\\razvan-portfolio`. Ensure exit code 0 (and `prebuild` syncs `public\\llms.txt`). Report exact files modified/deleted and build result."
    ),
    schema=IMPLEMENT_SCHEMA,
    role="De-Bloat & Simplify Implementer",
    model="inherit",
)

log(f"Modified: {result['files_modified']}")
log(f"Deleted: {result['files_deleted']}")
log(f"Build passed: {result['build_passed']}")
