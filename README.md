# Razvan Butoiu — Senior QA Engineer & SDET Portfolio

Live site: **[razzvanul.github.io](https://razzvanul.github.io/)**

Role-lens portfolio and engineering showcase built with React 19, TypeScript, Tailwind CSS v4, and Vite.

## Key Features

- **Role-Specific Entry Views**: Dedicated portfolio lenses across Game QA, SDET / Web QA, HTML5 Game Dev, Frontend / Web Dev, QA Tooling / DevEx, and Live-Ops QA.
- **Tangible Work & Project Deep Dives**: Direct access from the home screen to live architectures, before/after QA metrics, and NDA-safe walkthrough summaries ([Quizazo](https://quizazo.app), StreamPulse, Live Events Manager, and Ubuntu 26.04 LTS staging infra).
- **Reusable QA Showcase PDF Reports**: A4 PDF sign-off dossiers generated from observed CLI, Playwright, and runtime checks (`scripts/qa-reports/` -> `public/reports/`):
  - [Portfolio Site & QA Gate Report](./public/reports/razvan-portfolio-qa-report.pdf)
  - [Quizazo Football PWA Report](./public/reports/quizazo-qa-report.pdf)
  - [StreamPulse Multi-Platform IPTV Report](./public/reports/streampulse-qa-report.pdf)
- **Print-Ready & ATS Plain-Text CV**: Dynamic print view and `.txt` export plus automated [`/llms.txt`](./public/llms.txt) generation synced with role data.

## Local Development & Verification

```bash
npm ci
npm run dev
npm run build
```

Generated reports can be refreshed via the HTML-to-PDF template in [`scripts/qa-reports/`](./scripts/qa-reports/README.md).
