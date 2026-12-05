import type { VisualKind } from '../components/ProjectVisual';

export type PlatformTag =
  | 'Performance'
  | 'Windows'
  | 'Linux'
  | 'Consoles G4/G5'
  | 'iOS / Android'
  | 'Web & AI/AR';

export interface ExperienceItem {
  id: string;
  period: string;
  contractNote?: string;
  company: string;
  location: string;
  title: string;
  summary: string;
  platforms: PlatformTag[];
  beforeAfter?: {
    before: string;
    built: string;
    outcome: string;
  };
  highlights: string[];
  titles?: string[];
}

export type ProjectCategory = 'All' | 'Product' | 'QA & Tooling' | 'Automation & Infra';

export type ProjectStatus = 'SHIPPED · LIVE' | 'INTERNAL PROD' | 'ACTIVE HOMELAB';

export interface ProjectDeepDive {
  problemStatement: string;
  architectureNotes: string[];
  qaStrategy: string[];
  impactNotes: string[];
  gallery: {
    caption: string;
    visual: VisualKind;
  }[];
}

export interface BuiltProject {
  id: string;
  name: string;
  category: Exclude<ProjectCategory, 'All'>;
  status: ProjectStatus;
  kind: string;
  period: string;
  summary: string;
  details: string[];
  stack: string[];
  metrics?: string;
  url?: string;
  repoUrl?: string;
  reportUrl?: string;
  availabilityNote?: string;
  thumbnail: VisualKind;
  deepDive: ProjectDeepDive;
}

export type RoleId =
  | 'game-qa'
  | 'sdet'
  | 'game-dev'
  | 'app-builder'
  | 'devex-tools'
  | 'liveops-ops';

export interface RoleLens {
  id: RoleId;
  index: string;
  track: 'QUALITY & AUTOMATION' | 'BUILD, GAMES & OPS';
  shortLabel: string;
  title: string;
  subtitle: string;
  welcomePitch: string;
  proofPoints: [string, string, string];
  artworkSrc: string;
  artworkFallbackSrc?: string;
  videoSrc?: string;
  bio: string;
  defaultExpFilter: 'All' | PlatformTag;
  defaultExpandedJobId: string;
  projectOrder: string[];
  skillCategoryOrder: SkillEvidence['category'][];
  defaultGateTab: 'playwright' | 'guards';
  ndaOfferItems: string[];
  cvSummaryFocus: string;
}

export interface ProofTarget {
  type: 'project' | 'experience';
  id: string;
}

export interface SkillEvidence {
  id: string;
  name: string;
  category: 'QA & Verification' | 'Code & Automation' | 'Systems & Infra' | 'AI-First Workflow';
  classification: 'Commercial' | 'Production Build' | 'Experimentation';
  derivedFrom: string;
  proofTarget: ProofTarget;
}

export interface PlatformMasteryItem {
  id: string;
  label: string;
  filterTag: PlatformTag;
  tooltipTitle: string;
  tooltipDetail: string;
}

export const PORTFOLIO_DATA = {
  identity: {
    name: 'Razvan Butoiu',
    handle: 'razzvanul',
    title: 'Senior Dev QA Engineer',
    subtitle: 'Automation, Performance & Tooling',
    fullRoleTitle: 'Senior Dev QA Engineer — Automation, Performance & Tooling',
    bio: 'Six years across AAA titles, Mobile Live-Ops, and shipped web products—spanning Performance Testing, Windows, Linux (Ubuntu 26.04 LTS), official Gen 4 & Gen 5 Consoles (4 years in earlier roles), and iOS/Android, paired with Playwright automation and Python/JS tooling.',
    verificationStatement:
      'Deterministic Playwright E2E/soak gates, Python compile-time verification pipelines (8,000+ validated entries, exit 1 on duplicate or dev-marker leak), and structured exploratory QA across AI-generated and AR web workflows.',
    verificationDetails: [
      'Deterministic Release Gates: Every production build passes 9 Playwright UI, visual-bounds, offline PWA, and multi-client room soak suites across 375×812 and 1440×900 before promotion.',
      'AI-Gen & AR Web QA (Tencent): Structured exploratory web testing on an AI-generated / Augmented Reality application, isolating DOM, rendering, latency, and camera/AR flow edge cases.',
      'Compile-Time Content Guards: Python verification scripts (verify_facts.py, fact_dupes.py) enforce schema integrity and abort builds with exit code 1 if duplicates or internal dev markers leak.',
      'Cross-OS & Local LLM Environment: Verified across Windows 11, macOS (M4), Ubuntu 26.04 LTS, and Linux Mint, plus local Ollama inference testing (Qwen, Llama, Mistral, Gemma).',
    ],
    location: 'Cluj-Napoca, Romania (EU)',
    email: 'butoiurazvan@gmail.com',
    githubUrl: 'https://github.com/razzvanul',
    linkedinUrl: null as string | null,
    languages: 'Romanian (Native) · English (C2 across all skills)',
    education: {
      degree: 'B.Sc. Management Information Systems (MIS) — Grade 8.5 / 10',
      school: 'Transilvania University of Brașov',
      period: '2020 – 2023',
    },
  },

  platformMastery: [
    {
      id: 'plat-perf',
      label: 'Performance & Soak',
      filterTag: 'Performance',
      tooltipTitle: 'Filter roles: Performance & Stress',
      tooltipDetail:
        'Memory leak isolation, concurrency stress, extreme packet loss/latency simulation, and multiplayer soak runs.',
    },
    {
      id: 'plat-win',
      label: 'Windows',
      filterTag: 'Windows',
      tooltipTitle: 'Filter roles: Windows PC Builds',
      tooltipDetail:
        'AAA PC builds, Hardware Sanity matrices, Unreal Engine debugging, and Playwright browser verification.',
    },
    {
      id: 'plat-linux',
      label: 'Linux (Ubuntu 26.04 LTS)',
      filterTag: 'Linux',
      tooltipTitle: 'Filter roles: Linux & Scripting',
      tooltipDetail:
        'Self-hosted Caddy + Tailscale infrastructure, systemd timers, Python/Bash pipelines, and headless CLI automation.',
    },
    {
      id: 'plat-consoles',
      label: 'Consoles (Switch · G4/G5)',
      filterTag: 'Consoles G4/G5',
      tooltipTitle: 'Filter roles: Console & Switch QA',
      tooltipDetail:
        'Nintendo Switch, PlayStation 4/5 & Xbox One/Series X|S certification, TCR/TRC compliance, concurrency, and hardware sanity (2021–2025).',
    },
    {
      id: 'plat-mobile',
      label: 'iOS & Android',
      filterTag: 'iOS / Android',
      tooltipTitle: 'Filter roles: Mobile Live-Ops',
      tooltipDetail:
        'High-cadence Monopoly GO! Live-Ops (~50 events/mo), iOS/Android compatibility, and mobile PWA QA.',
    },
    {
      id: 'plat-web',
      label: 'Playwright & Web AI/AR',
      filterTag: 'Web & AI/AR',
      tooltipTitle: 'Filter roles: Web & AI/AR QA',
      tooltipDetail:
        '9 automated Playwright E2E/visual/soak suites plus exploratory QA on AI-generated & AR web applications.',
    },
  ] satisfies PlatformMasteryItem[],

  featuredProject: {
    id: 'quizazo',
    name: 'Quizazo',
    status: 'SHIPPED · LIVE' as ProjectStatus,
    url: 'https://quizazo.app',
    domain: 'quizazo.app',
    tagline:
      'Retro pixel football quiz & multiplayer party game—built, verified, and self-hosted end-to-end.',
    description:
      'Built and shipped in 2 weeks with zero external backend under a strict <250 KB gzip budget. Combines 7+ game modes (including Online Rooms with a TV board and up to 8 phone controllers), offline Cache Storage sharding for 8,000+ questions, a Python deterministic build/fact-check/SEO pipeline, and 9 Playwright release-gate suites.',
    image: './quizazo-og.png',
    iconImage: './quizazo-icon.png',
    engineeringStats: [
      {
        label: 'Ship Velocity',
        value: '2 weeks',
        detail: 'Zero-dependency vanilla JS/CSS + Python build & SEO pipeline to live production.',
      },
      {
        label: 'Verified Bank',
        value: '8,000+',
        detail: 'Fact-checked questions compiled into offline Cache Storage shards (0 dupes enforced).',
      },
      {
        label: 'Audience (43d)',
        value: '~1.5k / 410 RUM',
        detail:
          '~1.5k organic visitors, 410 tracked Cloudflare RUM sessions across 8+ countries (RO, US, GB, CA, NL, KR, FI, IN), 64.7k edge requests.',
      },
    ],
    deepDive: {
      problemStatement:
        'Shipped from zero to production in 2 weeks: a zero-login browser football quiz & party game that runs offline on phones, supports multi-phone room play on a shared TV board, and enforces strict automated QA and data-verification gates.',
      architectureNotes: [
        'Zero external runtime framework: modular vanilla JS/CSS compiled via Python (build.py, content.py, seo_pages.py) within a strict 250 KB gzip budget (currently 241 KB).',
        'Content-hashed trivia shards (q/tT-P.HASH.json) cached via Service Worker / Cache Storage (qz-q) for offline phone play.',
        'Online Rooms turn any laptop/TV into a shared board while up to 8 phones connect as controllers.',
        'Programmatic SEO module generates static landing pages, sitemap.xml, and /llms.txt; served behind Caddy + Tailscale Funnel with atomic pp rollback.',
      ],
      qaStrategy: [
        '9 Playwright suites validate screen × viewport matrices (375×812 & 1440×900), layout bounds, LocalStorage persistence, offline PWA caching, and multi-client room soak stability.',
        'Compile-time guards (verify_facts.py, fact_dupes.py, bank_audit.py) fail with exit code 1 on duplicate rows, schema errors, or leaked dev/GM markers.',
      ],
      impactNotes: [
        'Reached ~1.5k organic visitors and 410 tracked Cloudflare RUM sessions across 8+ countries (64.7k total edge requests over 43 days: Oct 23 – Dec 5, 2026).',
        'Zero manual copy-paste between question source data, static SEO artifacts, and production releases.',
      ],
      gallery: [
        {
          caption: 'Quizazo — Official OpenGraph & Retro Pixel Identity (quizazo.app)',
          visual: {
            type: 'image',
            src: './quizazo-og.png',
            alt: 'Quizazo live browser game banner',
          },
        },
        {
          caption: 'System Architecture — Python Build Pipeline, Offline PWA & Edge Hosting',
          visual: {
            type: 'schematic',
            variant: 'quizazo-arch',
            title: 'QUIZAZO.APP // END-TO-END SYSTEM & PIPELINE ARCHITECTURE',
          },
        },
        {
          caption: 'Automated Playwright QA & Multiplayer Room Soak Matrix',
          visual: {
            type: 'schematic',
            variant: 'quizazo-qa',
            title: 'QUIZAZO // 9 PLAYWRIGHT QA & SOAK SUITES',
          },
        },
      ],
    } satisfies ProjectDeepDive,
  },

  builtProjects: ([
    {
      id: 'quizazo-qa-suite',
      name: 'Playwright Web, Network & Soak QA Suite',
      category: 'QA & Tooling',
      status: 'SHIPPED · LIVE',
      kind: 'Playwright · E2E, Visual, Offline PWA & Multiplayer Soak',
      period: '2026',
      summary:
        '9 automated Node/Playwright suites gating Quizazo releases across mobile/desktop viewports, offline CacheStorage behavior, visual bounds, and 8-player room synchronization.',
      details: [
        'smoke.js & qa-ui-full.js: deterministic cross-screen and cross-viewport regression passes.',
        'qa-online-modes.js, qa-room-soak.js & qa-rooms-friends.js: multi-page board/controller soak and reconnect testing.',
        'qa-visual.js, qa-end-overlay.js & qa-offline-pwa.js: layout overflow guards, overlay resets, and offline shard verification.',
      ],
      stack: ['Playwright', 'Node.js', 'Visual Regression', 'Soak Testing'],
      metrics: '9 automated suites · hard release gate before pp deploy',
      availabilityNote:
        'Private production repo — code walkthrough & Playwright HTML trace reports available upon recruiter / technical interview request.',
      thumbnail: {
        type: 'schematic',
        variant: 'quizazo-qa',
        title: 'PLAYWRIGHT // 9 RELEASE GATE SUITES',
      },
      deepDive: {
        problemStatement:
          'Frequent updates to a multi-mode browser app with phone/TV layouts and networked rooms risked silent UI regressions, offline cache misses, and state desyncs.',
        architectureNotes: [
          'Built a zero-fluff Node + Playwright harness serving compiled builds over local HTTP with strict exit-code gating.',
          'Split suites by concern: smoke, full UI walkthrough, visual layout bounds, LocalStorage persistence, offline PWA, and long-running room soak.',
        ],
        qaStrategy: [
          'Validates mobile (375×812) and desktop (1440×900) viewports across every screen transition.',
          'Multi-page room soak scripts simulate host board + concurrent phone controllers joining, answering, and recovering from dropped connections.',
        ],
        impactNotes: [
          'Acts as a hard pre-release gate before promoting builds via the pp release switcher.',
          'Full Playwright suite walkthrough and trace reports shared during technical interviews.',
        ],
        gallery: [
          {
            caption: '9 Playwright QA & Multiplayer Soak Scripts',
            visual: {
              type: 'schematic',
              variant: 'quizazo-qa',
              title: 'QUIZAZO // PLAYWRIGHT QA SUITE ARCHITECTURE',
            },
          },
          {
            caption: 'Target Production Build (quizazo.app)',
            visual: {
              type: 'image',
              src: './quizazo-og.png',
              alt: 'Quizazo game banner',
            },
          },
        ],
      },
    },
    {
      id: 'live-events-manager',
      name: 'Live Events Manager & QA Telemetry',
      category: 'QA & Tooling',
      status: 'INTERNAL PROD',
      kind: 'Internal Tooling · Scopely / Monopoly GO!',
      period: '2025 – 2026',
      summary:
        'Custom Python and JavaScript workflow dashboards, semi-automated validation checks, and build-instability alerts built for a scaling 6 → 20+ embedded Live-Ops QA team.',
      details: [
        'Replaced manual spreadsheets and fragmented test evidence across 5+ live events/week (~50/month).',
        'Real-time workflow telemetry surfacing stalled runs and historical defect-clustering risk signals before live push.',
        'Adopted daily by 3–4 leads, saving 4h/day in lead coordination and ~8h/day per team.',
      ],
      stack: ['Python', 'JavaScript', 'Telemetry', 'Live-Ops QA'],
      metrics: '~50 events/mo · 4h/day lead & ~8h/day per team saved',
      availabilityNote:
        'NDA-scoped Scopely / Monopoly GO! internal tooling — sanitized architecture diagrams & workflow walkthrough available upon technical interview.',
      thumbnail: {
        type: 'schematic',
        variant: 'liveops-flow',
        title: 'LIVE-OPS // BEFORE → AFTER WORKFLOW',
      },
      deepDive: {
        problemStatement:
          'As the embedded QA team scaled rapidly from 6 to 20+ engineers on Monopoly GO!, manual spreadsheets and ad-hoc test evidence could not keep up with 5+ live events/week (~50/month).',
        architectureNotes: [
          'Engineered the Live Events Manager workflow backed by Python/JS dashboards tracking defects end-to-end and visualizing live team throughput.',
          'Added semi-automated event validation checks and real-time run status visibility for leads.',
        ],
        qaStrategy: [
          'Added build-instability alerts based on historical regression and defect-clustering signals during high-cadence Live-Ops pushes.',
          'Standardized evidence capture across every weekly event cycle.',
        ],
        impactNotes: [
          'Adopted daily by 3–4 leads, saving 4 hours/day in lead coordination overhead.',
          'Saved ~8 hours/day per team across test run orchestration and evidence tracking.',
        ],
        gallery: [
          {
            caption: 'Before → After Workflow Impact (Monopoly GO! Embedded QA)',
            visual: {
              type: 'schematic',
              variant: 'liveops-flow',
              title: 'MONOPOLY GO! // LIVE EVENTS MANAGER FLOW',
            },
          },
        ],
      },
    },
    {
      id: 'homelab-cli-hub',
      name: 'Self-Hosted Linux Stack & Atomic Release Ops',
      category: 'Automation & Infra',
      status: 'ACTIVE HOMELAB',
      kind: 'Ubuntu 26.04 LTS · Caddy, Tailscale Funnel, systemd & CLI Gateway',
      period: 'Ongoing',
      summary:
        'Ubuntu 26.04 LTS production host on a Lenovo ThinkCentre M700 running Caddy + Tailscale Funnel, an atomic symlink release switcher (staging :8081 → prod :8080), unified CLI web gateway, and systemd timers.',
      details: [
        'Atomic release switcher (pp add / stage / use / rollback) validating static builds on LAN staging (:8081) prior to instant production promotion (:8080).',
        'Zero-VM-cost edge delivery via Caddy reverse proxy and Tailscale Funnel behind Cloudflare.',
        'Unified browser gateway wrapping headless CLI utilities alongside automated systemd background timers.',
      ],
      stack: ['Ubuntu 26.04 LTS', 'Caddy', 'Tailscale Funnel', 'systemd', 'Bash'],
      metrics: 'Lenovo M700 · Staging (:8081) → Prod (:8080) atomic rollback',
      thumbnail: {
        type: 'schematic',
        variant: 'homelab-topo',
        title: 'INFRA // UBUNTU 26.04 LTS · CADDY & ATOMIC DEPLOY',
      },
      deepDive: {
        problemStatement:
          'Needed deterministic, zero-downtime self-hosting for production web builds with instant rollback and scheduled background automation without cloud VM overhead.',
        architectureNotes: [
          'Runs Ubuntu 26.04 LTS on a dedicated Lenovo M700 serving production builds behind Caddy and Tailscale Funnel.',
          'Custom unified browser control plane wraps headless CLI utilities and systemd timers cleanly.',
        ],
        qaStrategy: [
          'LAN staging lane (:8081) validates compiled builds before atomic symlink promotion to production (:8080).',
          'Single-command pp rollback reverts immediately to the previous verified snapshot if an anomaly occurs.',
        ],
        impactNotes: [
          'Serves live production traffic for quizazo.app with deterministic staging and rollback.',
        ],
        gallery: [
          {
            caption: 'Ubuntu 26.04 LTS Self-Hosted & Atomic Release Topology',
            visual: {
              type: 'schematic',
              variant: 'homelab-topo',
              title: 'UBUNTU 26.04 LTS // SELF-HOSTED ARCHITECTURE',
            },
          },
        ],
      },
    },
  ] as BuiltProject[]),

  skillEvidence: [
    {
      id: 'sk-consoles',
      name: 'Official Gen 4 & Gen 5 Console QA & TCR/TRC (4 Years)',
      category: 'QA & Verification',
      classification: 'Commercial',
      derivedFrom: 'PS4/PS5 & Xbox One/Series X|S certification at EA (2021–2024) & Snoopgame (2024–2025)',
      proofTarget: { type: 'experience', id: 'ea' },
    },
    {
      id: 'sk-playwright',
      name: 'Playwright Web, Visual & Multiplayer Soak Automation',
      category: 'QA & Verification',
      classification: 'Production Build',
      derivedFrom: '9 automated UI, layout-bounds, offline PWA & room-soak suites gating Quizazo',
      proofTarget: { type: 'project', id: 'quizazo-qa-suite' },
    },
    {
      id: 'sk-liveops',
      name: 'Live-Ops QA & Build-Instability Alerting',
      category: 'QA & Verification',
      classification: 'Commercial',
      derivedFrom: 'Monopoly GO! (~50 events/mo, 6 → 20+ scaling) & Live Events Manager',
      proofTarget: { type: 'project', id: 'live-events-manager' },
    },
    {
      id: 'sk-perf',
      name: 'Performance, Memory Leaks & Network Degradation',
      category: 'QA & Verification',
      classification: 'Commercial',
      derivedFrom: 'Unreal extraction shooter packet-loss/latency reconciliation, memory leaks & concurrency',
      proofTarget: { type: 'experience', id: 'snoopgame-cross' },
    },
    {
      id: 'sk-aiar-qa',
      name: 'Manual & Exploratory AI/AR Web QA',
      category: 'QA & Verification',
      classification: 'Commercial',
      derivedFrom: 'Tencent engagement testing AI-generated / Augmented Reality game-industry web workflows',
      proofTarget: { type: 'experience', id: 'tencent' },
    },
    {
      id: 'sk-python',
      name: 'Python Compilers, Dashboards & Data Verification',
      category: 'Code & Automation',
      classification: 'Commercial',
      derivedFrom: 'Monopoly GO! QA dashboards, Quizazo build/fact-check pipelines & Pentalog SQL/Python',
      proofTarget: { type: 'project', id: 'quizazo' },
    },
    {
      id: 'sk-js',
      name: 'JavaScript, HTML5, CSS & SQL / BI',
      category: 'Code & Automation',
      classification: 'Production Build',
      derivedFrom: 'Zero-dependency Quizazo browser game, CacheStorage PWA, plus MIS SQL / Power BI / Access',
      proofTarget: { type: 'project', id: 'quizazo' },
    },
    {
      id: 'sk-linux',
      name: 'Linux (Ubuntu 26.04 LTS), Caddy, Tailscale & systemd',
      category: 'Systems & Infra',
      classification: 'Production Build',
      derivedFrom: 'Self-hosted web delivery, atomic pp release switcher (:8081 -> :8080) & systemd timers',
      proofTarget: { type: 'project', id: 'homelab-cli-hub' },
    },
    {
      id: 'sk-cloudflare',
      name: 'Cloudflare Edge Caching & RUM Analytics',
      category: 'Systems & Infra',
      classification: 'Production Build',
      derivedFrom: 'Live delivery & edge analytics for quizazo.app across 8+ countries',
      proofTarget: { type: 'project', id: 'quizazo' },
    },
    {
      id: 'sk-ollama',
      name: 'Local LLM Inference & Prompt Evaluation (Ollama)',
      category: 'AI-First Workflow',
      classification: 'Experimentation',
      derivedFrom: 'Local inference evaluation (Qwen, Llama, Mistral, Gemma) on 16GB VRAM & 24GB unified RAM',
      proofTarget: { type: 'project', id: 'quizazo' },
    },
  ] satisfies SkillEvidence[],

  experience: ([
    {
      id: 'tencent',
      period: 'Sep 2026 – Mar 2027',
      contractNote: '6-mo Contract · Letter of Recommendation & references available upon request',
      company: 'Tencent',
      location: 'Remote',
      title: 'Senior / Technical Game & Web QA Engineer',
      summary:
        'Release-focused QA across two major AAA titles alongside structured exploratory web testing for an AI-generated / Augmented Reality game-industry web application.',
      platforms: ['Performance', 'Windows', 'Web & AI/AR'],
      highlights: [
        'Executed cross-milestone defect isolation, regression verification, and performance checks across 2 major AAA productions under strict NDA milestones.',
        'Conducted manual and exploratory web QA on an AI-generated / AR web application, isolating cross-browser DOM, rendering, latency, and camera/AR flow edge cases.',
        'Concluded the 6-month engagement with a formal Letter of Recommendation and verified stakeholder references.',
      ],
      titles: ['2 Major AAA Titles', 'AI-Gen / AR Game-Industry Web App'],
    },
    {
      id: 'scopely-snoopgame',
      period: 'Aug 2025 – Aug 2026',
      company: 'Snoopgame · Embedded QA for Scopely',
      location: 'Remote, Romania',
      title: 'Middle QA Engineer (Mobile Live-Ops)',
      summary:
        'Lead-recognized top QA contributor on Monopoly GO! (iOS & Android), scaling internal QA workflows as the embedded team grew from 6 to 20+ engineers.',
      platforms: ['iOS / Android', 'Performance', 'Windows'],
      beforeAfter: {
        before:
          'Manual spreadsheets and fragmented test evidence could not keep up with 5+ weekly live events (~50/month).',
        built:
          'Live Events Manager workflow, semi-automated checks, Python/JS dashboards, and historical defect-clustering alerts.',
        outcome:
          'Adopted daily by 3–4 leads, saving 4h/day at lead level and ~8h/day per team.',
      },
      highlights: [
        'Built Live Events Manager and Python/JS telemetry dashboards across ~50 live events/month, saving 4h/day in lead coordination and ~8h/day per team.',
        'Implemented semi-automated event validation checks and build-instability alerts based on historical regression and defect-clustering signals.',
      ],
      titles: ['Monopoly GO!'],
    },
    {
      id: 'snoopgame-cross',
      period: 'Sep 2024 – Aug 2025',
      contractNote:
        'Same Snoopgame contract prior to dedicated Scopely / Monopoly GO! embedded assignment',
      company: 'Snoopgame',
      location: 'Remote, Romania',
      title: 'QA Engineer (PC, Switch, Mobile & Consoles)',
      summary:
        'Cross-platform QA across PC, Nintendo Switch, Mobile (iOS/Android), and Gen 4 & Gen 5 consoles—covering varied genres, team scales (AAA, AA, indie), and network-degradation triage.',
      platforms: ['Performance', 'Windows', 'Consoles G4/G5', 'iOS / Android'],
      beforeAfter: {
        before:
          'Fragmented multi-platform coverage across different studios and hard-to-reproduce client-server desyncs and memory leaks.',
        built:
          'Standardized QA matrices across PC, Switch, Mobile, and consoles, onboarding playbooks, extreme network degradation runs, and Hardware Sanity passes.',
        outcome:
          'Faster QA onboarding across diverse titles and direct stakeholder root-cause reproduction on an Unreal Engine AAA shooter.',
      },
      highlights: [
        'Tested diverse PC, Nintendo Switch, mobile (iOS/Android), and console builds of varying sizes and genres before moving to the embedded Scopely Monopoly GO! team under the same Snoopgame contract.',
        'Simulated extreme packet loss and high latency to verify client-server reconciliation and isolate memory leaks with external stakeholders.',
        'Executed Hardware Sanity and performance stress passes across PC, Nintendo Switch, iOS/Android, and Gen 4/5 Consoles.',
      ],
      titles: [
        'Unreal Extraction Shooter (AAA)',
        'Multi-Platform PC / Nintendo Switch / Mobile Titles (AA & Indie)',
      ],
    },
    {
      id: 'ea',
      period: 'Mar 2021 – Aug 2024',
      company: 'Electronic Arts',
      location: 'Remote, Romania',
      title: 'QA Tester / Analyst',
      summary:
        '3.5 years of official Gen 4 & Gen 5 console QA, Build Verification Testing (BVT), multiplayer concurrency, and TCR/TRC certification across AAA GaaS titles.',
      platforms: ['Consoles G4/G5', 'Performance', 'Windows'],
      highlights: [
        'Executed daily BVT and exploratory testing on Battlefield 2042, isolating critical gameplay logic and rendering defects.',
        'Managed cross-platform regression, Concurrency Testing, and official PlayStation/Xbox Gen 4 & Gen 5 TCR/TRC certification across FIFA 23, FC 24, EURO 24 DLC, and FC 25.',
        'Streamlined Jira and TestRail workflows for tracking multiplayer network desyncs and telemetry anomalies.',
      ],
      titles: ['Battlefield 2042', 'FIFA 23', 'FC 24', 'EURO 24 DLC', 'FC 25'],
    },
    {
      id: 'pentalog',
      period: 'Feb 2021 – Jul 2021',
      contractNote: 'Part-time / Academic Internship (overlapping EA)',
      company: 'Pentalog',
      location: 'Brașov, Romania',
      title: 'Data Analysis Intern',
      summary: 'Relational database integrity and automated Python/SQL internal reporting.',
      platforms: ['Windows', 'Linux'],
      highlights: [
        'Queried relational datasets with SQL and built Python data-sorting scripts alongside Microsoft Access & Power BI reporting workflows.',
      ],
    },
  ] as ExperienceItem[]),
};

export const ROLE_LENSES: RoleLens[] = [
  {
    id: 'game-qa',
    index: '01',
    track: 'QUALITY & AUTOMATION',
    shortLabel: 'Game QA',
    title: 'Senior Technical Game QA Engineer',
    subtitle: 'AAA Consoles (Gen 4/5), Unreal Net-Degrade & Performance',
    welcomePitch:
      'Six years shipping AAA console and PC titles at Electronic Arts, Snoopgame, and Tencent—covering TCR/TRC certification, extreme network degradation, and memory leak isolation.',
    proofPoints: ['4 yrs Gen 4 & 5 Consoles', 'Tencent · EA · Snoopgame', 'Net-Degrade & Memory Leaks'],
    artworkSrc: './art/role-game-qa.jpg',
    artworkFallbackSrc: './art/bg-plexus.jpg',
    videoSrc: './art/role-game-qa.mp4',
    bio: 'Six years across AAA console, PC, and mobile productions—combining 4 years of official Gen 4 & Gen 5 TCR/TRC certification with Unreal Engine network-degradation testing, memory leak hunting, and Tencent milestone verification.',
    defaultExpFilter: 'Consoles G4/G5',
    defaultExpandedJobId: 'tencent',
    projectOrder: ['quizazo-qa-suite', 'live-events-manager', 'homelab-cli-hub'],
    skillCategoryOrder: ['QA & Verification', 'Code & Automation', 'Systems & Infra', 'AI-First Workflow'],
    defaultGateTab: 'playwright',
    ndaOfferItems: [
      'Sanitized cross-platform test plans & TCR/TRC pre-submission checklists',
      'Client-server packet-loss & memory-leak reproduction walkthroughs',
      'Tencent Letter of Recommendation & stakeholder references',
    ],
    cvSummaryFocus:
      'Senior Technical Game QA Engineer specializing in AAA milestone readiness, official PlayStation/Xbox Gen 4 & Gen 5 TCR/TRC compliance, client-server network degradation, and performance stress testing.',
  },
  {
    id: 'sdet',
    index: '02',
    track: 'QUALITY & AUTOMATION',
    shortLabel: 'SDET & Automation',
    title: 'Senior SDET & Web Automation Engineer',
    subtitle: 'Playwright Suites, Python Compile Guards & AI/AR Web QA',
    welcomePitch:
      'Automated browser and network verification engineered end-to-end: 9 Playwright E2E/visual/soak suites gating production releases plus exploratory QA on AI-generated & AR web apps.',
    proofPoints: ['9 Playwright Suites', 'Python Build Guards (exit 1)', 'AI/AR Web App QA'],
    artworkSrc: './art/role-sdet.jpg',
    artworkFallbackSrc: './art/bg-shield.jpg',
    videoSrc: './art/verification-shield.mp4',
    bio: 'Six years of QA engineering evolved into Playwright E2E/visual/soak automation, deterministic Python compile-time guards, and structured exploratory testing for AI-generated and Augmented Reality web applications.',
    defaultExpFilter: 'Web & AI/AR',
    defaultExpandedJobId: 'tencent',
    projectOrder: ['quizazo-qa-suite', 'live-events-manager', 'homelab-cli-hub'],
    skillCategoryOrder: ['QA & Verification', 'Code & Automation', 'AI-First Workflow', 'Systems & Infra'],
    defaultGateTab: 'playwright',
    ndaOfferItems: [
      'Live Playwright HTML trace & 8-player room soak walkthrough (Quizazo)',
      'Python compile-time schema & duplicate verification walkthrough',
      'Exploratory bug-isolation patterns for AI/AR web workflows',
    ],
    cvSummaryFocus:
      'Senior SDET & Web Automation Engineer building Playwright release gates, deterministic Python validation pipelines, and exploratory QA coverage for complex browser and AI/AR apps.',
  },
  {
    id: 'game-dev',
    index: '03',
    track: 'BUILD, GAMES & OPS',
    shortLabel: 'Web Game Dev',
    title: 'Web / HTML5 Game Developer & Prototyper',
    subtitle: 'Zero-Dependency Browser Games, Room Sync & Offline PWAs',
    welcomePitch:
      'Shipped quizazo.app from zero to live in 2 weeks: 7+ game modes, shared TV board + 8 phone controllers, 8,000+ fact-checked trivia rows, and <250 KB gzip vanilla JS.',
    proofPoints: ['quizazo.app (Shipped 2 wks)', '<250 KB Gzip Vanilla JS', '8-Phone Room Sync'],
    artworkSrc: './art/role-game-dev.jpg',
    artworkFallbackSrc: './quizazo-og.png',
    bio: 'Web game builder backed by 6 years inside AAA game production—designing and shipping deterministic, zero-backend HTML5 games with offline PWA caching, multi-device room play, and full Playwright soak coverage.',
    defaultExpFilter: 'All',
    defaultExpandedJobId: 'snoopgame-cross',
    projectOrder: ['quizazo-qa-suite', 'homelab-cli-hub', 'live-events-manager'],
    skillCategoryOrder: ['Code & Automation', 'QA & Verification', 'Systems & Infra', 'AI-First Workflow'],
    defaultGateTab: 'guards',
    ndaOfferItems: [
      'Quizazo architecture & 8-player room state-sync walkthrough',
      'Content-hashed trivia sharding & CacheStorage offline demo',
      'Playwright multiplayer soak harness review',
    ],
    cvSummaryFocus:
      'Web / HTML5 Game Developer combining 6 years of AAA game-loop QA intuition with fast end-to-end browser game engineering (<250 KB gzip, offline PWA, multi-device rooms).',
  },
  {
    id: 'app-builder',
    index: '04',
    track: 'BUILD, GAMES & OPS',
    shortLabel: 'Web Apps & PoCs',
    title: 'Web App Developer & Practical Prototyper',
    subtitle: '~9 Web Apps, Proofs of Concept & NDA Tools',
    welcomePitch:
      'Built ~9 web applications and functional proofs of concept across public releases, internal tooling, and NDA engagements—including quizazo.app (~1.5k visitors, 410 RUM sessions across 8+ countries).',
    proofPoints: ['~9 Web Apps & PoCs', 'Public + NDA Workflows', 'quizazo.app (~1.5k Visits)'],
    artworkSrc: './art/role-app-builder.jpg',
    artworkFallbackSrc: './art/bg-nodes-flow.jpg',
    bio: 'Web developer and builder across ~9 projects—spanning public browser products, internal QA tooling, and NDA-bound proofs of concept—pairing React/TypeScript and vanilla JS with Python pipelines and self-hosted Caddy + Cloudflare delivery.',
    defaultExpFilter: 'All',
    defaultExpandedJobId: 'scopely-snoopgame',
    projectOrder: ['quizazo-qa-suite', 'live-events-manager', 'homelab-cli-hub'],
    skillCategoryOrder: ['Code & Automation', 'Systems & Infra', 'QA & Verification', 'AI-First Workflow'],
    defaultGateTab: 'guards',
    ndaOfferItems: [
      'Sanitized walkthroughs of NDA web apps, client tools & PoC architectures',
      'End-to-end 2-week quizazo.app shipping & Cloudflare telemetry breakdown',
      'Sanitized Live Events Manager Python/JS dashboard & programmatic SEO review',
    ],
    cvSummaryFocus:
      'Web App Developer & Prototyper with ~9 web apps and proofs of concept built across public launches (quizazo.app), internal QA telemetry tools, and NDA engagements.',
  },
  {
    id: 'devex-tools',
    index: '05',
    track: 'BUILD, GAMES & OPS',
    shortLabel: 'DevEx & Release',
    title: 'Internal Tools & Release Engineer (DevEx)',
    subtitle: 'QA Telemetry Dashboards, Compile Guards & Atomic Linux Deploys',
    welcomePitch:
      'Eliminated 4h/day of lead coordination and ~8h/day per team on Monopoly GO! with Python/JS telemetry, plus built atomic staging→prod Linux release switching (pp) with instant rollback.',
    proofPoints: ['-4h/day Lead · -8h/day Team', 'Atomic pp Rollback', 'Ubuntu 26.04 + Caddy'],
    artworkSrc: './art/role-devex.jpg',
    artworkFallbackSrc: './art/card-python-validator.jpg',
    bio: 'Developer Experience and Release Engineer focused on removing manual bottlenecks: Python/JS QA telemetry dashboards, compile-time build guards, and self-hosted Ubuntu 26.04 LTS + Caddy + Tailscale atomic release pipelines.',
    defaultExpFilter: 'Performance',
    defaultExpandedJobId: 'scopely-snoopgame',
    projectOrder: ['live-events-manager', 'homelab-cli-hub', 'quizazo-qa-suite'],
    skillCategoryOrder: ['Systems & Infra', 'Code & Automation', 'QA & Verification', 'AI-First Workflow'],
    defaultGateTab: 'guards',
    ndaOfferItems: [
      'Sanitized Live Events Manager architecture & bottleneck metrics walkthrough',
      'Atomic symlink deployment (pp staging :8081 -> prod :8080) demo',
      'Python compile-time verification guard walkthrough',
    ],
    cvSummaryFocus:
      'Internal Tools & Release Engineer (DevEx) building Python/JS telemetry workflows, strict CI/compile release guards, and deterministic Linux deployment pipelines.',
  },
  {
    id: 'liveops-ops',
    index: '06',
    track: 'BUILD, GAMES & OPS',
    shortLabel: 'Live-Ops Specialist',
    title: 'Technical Live-Ops & Game Ops Specialist',
    subtitle: 'High-Cadence Event Orchestration, Risk Signals & SQL/BI',
    welcomePitch:
      'Managed release quality across 5+ live events/week (~50/month) for Monopoly GO! as the embedded team scaled 6 → 20+, pairing MIS SQL/Power BI foundations with predictive instability alerts.',
    proofPoints: ['~50 Live Events / Month', '6 → 20+ Team Scale', 'MIS · SQL · Power BI'],
    artworkSrc: './art/role-perf.jpg',
    artworkFallbackSrc: './art/bg-radar-triage.jpg',
    bio: 'Technical Live-Ops specialist grounded in B.Sc. Management Information Systems (SQL, Power BI, Access) and high-cadence mobile GaaS delivery—turning fragmented weekly event pushes into predictable, telemetry-backed pipelines.',
    defaultExpFilter: 'iOS / Android',
    defaultExpandedJobId: 'scopely-snoopgame',
    projectOrder: ['live-events-manager', 'quizazo-qa-suite', 'homelab-cli-hub'],
    skillCategoryOrder: ['QA & Verification', 'Code & Automation', 'Systems & Infra', 'AI-First Workflow'],
    defaultGateTab: 'playwright',
    ndaOfferItems: [
      'Sanitized Live Events Manager workflow & historical clustering alert design',
      'High-cadence weekly event checklist & evidence-tracking model',
      'Scopely / Snoopgame team-scaling lessons & references',
    ],
    cvSummaryFocus:
      'Technical Live-Ops & Game Ops Specialist with proven high-cadence mobile live-event execution (~50 events/mo), Python/JS workflow telemetry, and MIS SQL/BI analytical foundations.',
  },
];

export function getRoleLens(id: string | null): RoleLens | null {
  if (!id) return null;
  return ROLE_LENSES.find((r) => r.id === id) ?? null;
}

export function buildAtsPlainTextCv(lens?: RoleLens | null): string {
  const { identity, featuredProject, builtProjects, experience, skillEvidence } = PORTFOLIO_DATA;
  const roleLine = lens ? `${lens.title} (${lens.subtitle})` : identity.fullRoleTitle;
  const summaryBody = lens ? lens.cvSummaryFocus : identity.bio;
  const orderedProjects = lens
    ? [...builtProjects].sort((a, b) => {
        const ai = lens.projectOrder.indexOf(a.id);
        const bi = lens.projectOrder.indexOf(b.id);
        return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
      })
    : builtProjects;

  return [
    `${identity.name.toUpperCase()} — ${roleLine}`,
    `${identity.location} | ${identity.email} | GitHub: ${identity.githubUrl} | Product: ${featuredProject.url}`,
    '',
    'SUMMARY',
    summaryBody,
    identity.verificationStatement,
    '',
    'WORK EXPERIENCE',
    ...experience.flatMap((job) => [
      `${job.title} | ${job.company} | ${job.period} (${job.location})${job.contractNote ? ` — ${job.contractNote}` : ''}`,
      ...job.highlights.map((h) => `- ${h}`),
      '',
    ]),
    'FEATURED INDEPENDENT PRODUCT & BUILT SYSTEMS',
    `${featuredProject.name} (${featuredProject.url})`,
    `- ${featuredProject.description}`,
    `- Metrics: Shipped in 2 weeks, <250 KB gzip, 8,000+ fact-checked questions, ~1.5k organic visitors, 410 tracked Cloudflare RUM sessions across 8+ countries (64.7k edge requests / 43 days).`,
    ...orderedProjects.map(
      (proj) => `- ${proj.name} [${proj.status}]: ${proj.summary}${proj.metrics ? ` (${proj.metrics})` : ''}`,
    ),
    '',
    'PROJECT-BACKED TECHNICAL SKILLS',
    ...skillEvidence.map(
      (s) => `- ${s.name} [${s.category} · ${s.classification}]: ${s.derivedFrom}`,
    ),
    ...(lens
      ? ['', `AVAILABLE UPON REQUEST (${lens.shortLabel} TRACK)`, ...lens.ndaOfferItems.map((x) => `- ${x}`)]
      : []),
    '',
    'EDUCATION & LANGUAGES',
    `- ${identity.education.degree}, ${identity.education.school} (${identity.education.period})`,
    `- ${identity.languages}`,
  ].join('\n');
}
