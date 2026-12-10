import type { VisualKind } from '../components/ProjectVisual';

export type PlatformTag =
  | 'Performance'
  | 'Windows'
  | 'Linux'
  | 'Consoles G4/G5'
  | 'iOS / Android'
  | 'Web & AI/AR';

interface ExperienceItem {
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

type ProjectStatus = 'LIVE PROJECT' | 'EMPLOYER WORK' | 'HOMELAB' | 'MULTI-PLATFORM';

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

interface BuiltProject {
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
  qaReportPdf?: string;
  availabilityNote?: string;
  deepDive: ProjectDeepDive;
}

export interface QaReportCard {
  id: string;
  projectTitle: string;
  targetLabel: string;
  badge: string;
  summary: string;
  pdfPath: string;
  projectId?: string;
  recommendedRoleId: RoleId;
  externalUrl?: string;
  demoLabel?: string;
}

export const QA_SHOWCASE_REPORTS: QaReportCard[] = [
  {
    id: 'portfolio-qa',
    projectTitle: 'Portfolio Site & QA Engine',
    targetLabel: 'razzvanul.github.io',
    badge: 'SELF-VERIFIED',
    summary:
      'TypeScript/Vite build, privacy/secrets scan, JSON-LD check, Desktop & Mobile viewport QA + reusable PDF template.',
    pdfPath: './reports/razvan-portfolio-qa-report.pdf',
    recommendedRoleId: 'sdet',
    externalUrl: 'https://razzvanul.github.io',
  },
  {
    id: 'quizazo-qa',
    projectTitle: 'Quizazo Football PWA',
    targetLabel: 'quizazo.app · v11.8.3',
    badge: 'LIVE PROJECT',
    summary:
      '8,821 trivia rows verified (0 problems), 208 KiB gzip, security headers, 8 offline shards & 5-screen responsive QA.',
    pdfPath: './reports/quizazo-qa-report.pdf',
    projectId: 'quizazo',
    recommendedRoleId: 'sdet',
    externalUrl: 'https://quizazo.app',
    demoLabel: 'Demo 01:15',
  },
  {
    id: 'streampulse-qa',
    projectTitle: 'StreamPulse IPTV Suite',
    targetLabel: 'v0.1.0 · 4 Clients',
    badge: 'MULTI-PLATFORM',
    summary:
      '3-workspace tsc pass, 19/19 Vitest (FFmpeg transmux & 402 refresh), 13,977 mock channels & Desktop/Mobile PWA QA.',
    pdfPath: './reports/streampulse-qa-report.pdf',
    projectId: 'streampulse',
    recommendedRoleId: 'app-builder',
  },
];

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
  track: 'QA & AUTOMATION ROLES' | 'ENGINEERING & LIVE-OPS ROLES';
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

interface PlatformMasteryItem {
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
    fullRoleTitle: 'Senior QA Engineer & SDET — Automation, Games & Internal Tooling',
    bio: 'I’m a hands-on QA engineer and tool builder with 6 years across AAA console/PC games (EA, Tencent), mobile live-ops (Scopely Monopoly GO!), and shipped web apps (quizazo.app). I write Playwright E2E/soak suites, Python/JS internal dashboards, and reliable Linux release scripts.',
    verificationStatement:
      'Before I ship any build, I run automated Playwright E2E/soak suites, strict Python compile checks, and hands-on exploratory testing.',
    verificationDetails: [
      'Playwright Release Checks: I run 9 suites testing UI, layout overflow, offline PWA caching, and 8-player rooms at 375×812 and 1440×900.',
      'AI-Gen & AR Web QA (Tencent): I ran exploratory testing on an AI/AR web app—isolating DOM, rendering, latency, and camera flow bugs.',
      'Compile-Time Guards: My verify_facts.py and fact_dupes.py scripts validate 8,000+ rows and abort builds (exit 1) on duplicates or leaked dev markers.',
      'Cross-OS & Local LLMs: I test across Windows 11, macOS (M4), Ubuntu 26.04 LTS, and Linux Mint, and run local Ollama evaluations (Qwen, Llama, Mistral, Gemma).',
    ],
    location: 'Cluj-Napoca, Romania (EU / EET · UTC+2) · Remote · Part-Time / Contract Now · Full-Time Apr 2027',
    availability: 'Open to Remote · Part-Time / Project-Based Now · Full-Time from Apr 2027',
    email: 'butoiurazvan@gmail.com',
    githubUrl: 'https://github.com/razzvanul',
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
      tooltipTitle: 'Filter experience: Performance & Stress',
      tooltipDetail:
        'Memory leak isolation, concurrency stress, extreme packet loss/latency simulation, and multiplayer soak runs.',
    },
    {
      id: 'plat-win',
      label: 'Windows',
      filterTag: 'Windows',
      tooltipTitle: 'Filter experience: Windows PC Builds',
      tooltipDetail:
        'AAA PC builds, Hardware Sanity matrices, Unreal Engine debugging, and Playwright browser verification.',
    },
    {
      id: 'plat-linux',
      label: 'Linux (Ubuntu 26.04 LTS)',
      filterTag: 'Linux',
      tooltipTitle: 'Filter experience: Linux & Scripting',
      tooltipDetail:
        'Self-hosted Caddy + Tailscale infrastructure, systemd timers, Python/Bash pipelines, and headless CLI automation.',
    },
    {
      id: 'plat-consoles',
      label: 'Consoles (Switch · G4/G5)',
      filterTag: 'Consoles G4/G5',
      tooltipTitle: 'Filter experience: Console & Switch QA',
      tooltipDetail:
        'Nintendo Switch, PlayStation 4/5 & Xbox One/Series X|S certification, TCR/TRC compliance, concurrency, and hardware sanity (2021–2025).',
    },
    {
      id: 'plat-mobile',
      label: 'iOS & Android',
      filterTag: 'iOS / Android',
      tooltipTitle: 'Filter experience: Mobile Live-Ops',
      tooltipDetail:
        'Monopoly GO! live-ops (~50 events/mo), iOS/Android compatibility, and mobile PWA QA.',
    },
    {
      id: 'plat-web',
      label: 'Playwright & Web AI/AR',
      filterTag: 'Web & AI/AR',
      tooltipTitle: 'Filter experience: Web & AI/AR QA',
      tooltipDetail:
        '9 automated Playwright E2E/visual/soak suites plus exploratory QA on AI-generated & AR web applications.',
    },
  ] satisfies PlatformMasteryItem[],

  featuredProject: {
    id: 'quizazo',
    name: 'Quizazo',
    status: 'LIVE PROJECT' as ProjectStatus,
    url: 'https://quizazo.app',
    qaReportPdf: './reports/quizazo-qa-report.pdf',
    domain: 'quizazo.app',
    tagline: 'Retro pixel football quiz & multiplayer party game—built and self-hosted solo.',
    description:
      'I built quizazo.app solo in 2 weeks with zero external backend (<250 KB gzip). It includes 7+ modes (TV board + up to 8 phone controllers), offline CacheStorage shards for 8,000+ questions, Python build/fact-check/SEO scripts, and 9 Playwright suites.',
    metricsSummary: '2 weeks solo · <250 KB gzip · 8,000+ questions · ~1.5k visitors / 410 RUM',
    image: './quizazo-og.png',
    engineeringStats: [
      {
        label: 'Build Time',
        value: '2 weeks solo',
        detail: 'Zero-dependency vanilla JS/CSS + Python build & SEO pipeline I shipped to live production.',
      },
      {
        label: 'Question Bank',
        value: '8,000+ checked',
        detail: 'Fact-checked questions compiled into offline Cache Storage shards (0 dupes enforced).',
      },
      {
        label: 'Live Usage (43d)',
        value: '~1.5k visitors · 410 RUM',
        detail:
          '~1.5k organic visitors, 410 tracked Cloudflare RUM sessions across 8+ countries (RO, US, GB, CA, NL, KR, FI, IN), 64.7k edge requests.',
      },
    ],
    deepDive: {
      problemStatement:
        'I wanted a zero-login football quiz & party game that works offline on phones, syncs TV + phone rooms, and catches data or UI regressions before I deploy.',
      architectureNotes: [
        'Modular vanilla JS/CSS compiled via Python (build.py, content.py, seo_pages.py) within a <250 KB gzip budget.',
        'Content-hashed trivia shards (q/tT-P.HASH.json) cached via Service Worker / Cache Storage (qz-q) for offline play.',
        'Online Rooms connect up to 8 phone controllers to a shared laptop/TV board.',
        'Generates static SEO landing pages, sitemap.xml, and /llms.txt; served behind Caddy + Tailscale Funnel with atomic staging-to-production rollback.',
      ],
      qaStrategy: [
        '9 Playwright suites check 375×812 and 1440×900 viewports, layout bounds, LocalStorage persistence, offline PWA shards, and multi-client room soak.',
        'Compile checks (verify_facts.py, fact_dupes.py, bank_audit.py) exit with code 1 on duplicate rows, schema errors, or leaked dev/GM markers.',
      ],
      impactNotes: [
        'Reached ~1.5k organic visitors and 410 tracked Cloudflare RUM sessions across 8+ countries (64.7k edge requests over Oct 23 – Dec 5, 2026).',
        'Automated data compilation and SEO generation eliminate manual edits between question banks and live releases.',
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
            title: 'QUIZAZO.APP // SYSTEM & PIPELINE ARCHITECTURE',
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
      status: 'LIVE PROJECT',
      kind: 'Playwright · E2E, Visual, Offline PWA & Multiplayer Soak',
      period: '2026',
      qaReportPdf: './reports/quizazo-qa-report.pdf',
      summary:
        'I built 9 automated Node/Playwright suites checking Quizazo releases across mobile/desktop viewports, offline CacheStorage, visual bounds, and 8-player room sync.',
      details: [
        'smoke.js & qa-ui-full.js: full screen and viewport regression passes.',
        'qa-online-modes.js, qa-room-soak.js & qa-rooms-friends.js: multi-page board/controller soak and reconnect tests.',
        'qa-visual.js, qa-end-overlay.js & qa-offline-pwa.js: overflow checks, overlay resets, and offline shard verification.',
      ],
      stack: ['Playwright', 'Node.js', 'Visual Regression', 'Soak Testing'],
      metrics: '9 automated suites · blocks production deploy on failure',
      availabilityNote:
        'Private repo — happy to walk through the code and Playwright HTML trace reports in an interview.',
      deepDive: {
        problemStatement:
          'Fast updates across phone/TV layouts and networked rooms risked silent UI breaks, missed offline shards, and room state desyncs.',
        architectureNotes: [
          'Node + Playwright runner serves compiled builds over local HTTP and aborts promotion on any non-zero exit.',
          'Suites are split by layer: smoke, full UI walkthrough, bounding-box overflow, LocalStorage persistence, offline PWA, and multi-client soak.',
        ],
        qaStrategy: [
          'Runs every screen transition at 375×812 (mobile) and 1440×900 (desktop).',
          'Soak scripts drive a host board alongside concurrent phone pages joining, answering, and recovering from dropped connections.',
        ],
        impactNotes: [
          'Blocks broken builds before promotion to production via my atomic staging-to-production switcher.',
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
      status: 'EMPLOYER WORK',
      kind: 'Internal Tooling · Scopely / Monopoly GO!',
      period: '2025 – 2026',
      summary:
        'I built Python and JS workflow dashboards, semi-automated validation checks, and regression alerts as my embedded Monopoly GO! QA team scaled from 6 to 20+ engineers.',
      details: [
        'Replaced manual spreadsheets across 5+ live events/week (~50/month).',
        'Flagged stalled runs and recurring regression areas before live push.',
        'Used daily by 3–4 leads; saved 4h/day per lead and ~8h/day per team.',
      ],
      stack: ['Python', 'JavaScript', 'Telemetry', 'Live-Ops QA'],
      metrics: '~50 events/mo · 4h/day lead & ~8h/day per team saved',
      availabilityNote:
        'Built during my embedded Scopely / Monopoly GO! role (under NDA) — I can walk through sanitized architecture diagrams and design decisions in an interview.',
      deepDive: {
        problemStatement:
          'Manual spreadsheets broke down when my embedded team on Monopoly GO! grew from 6 to 20+ QA engineers shipping 5+ weekly events (~50/month). I built Python/JS dashboards and semi-automated checks that saved ~4h/day for leads and ~8h/day for my team.',
        architectureNotes: [
          'Built Python/JS dashboards tracking event defects, test coverage, and live team throughput in one place.',
          'Added semi-automated event validation checks and live run status views for leads.',
        ],
        qaStrategy: [
          'Added build-instability alerts driven by historical regression and defect clustering across weekly releases.',
          'Standardized evidence capture across every weekly event cycle.',
        ],
        impactNotes: [
          'Cut 4 hours/day of lead coordination overhead across 3–4 leads and ~8 hours/day per team in test tracking.',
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
      name: 'Personal Linux Server & Staging Script (Homelab)',
      category: 'Automation & Infra',
      status: 'HOMELAB',
      kind: 'Ubuntu 26.04 LTS · Caddy, Tailscale Funnel, systemd & CLI Gateway',
      period: 'Ongoing',
      summary:
        'I run an Ubuntu 26.04 LTS server on dedicated homelab hardware with Caddy + Tailscale Funnel, an atomic symlink release switcher (staging → prod), CLI web gateway, and systemd timers.',
      details: [
        'Atomic switcher verifies static builds on LAN staging before switching the production symlink.',
        'Serves static apps via Caddy and Tailscale Funnel behind Cloudflare with zero cloud VM cost.',
        'Unified browser control plane wraps headless CLI tools and systemd background jobs.',
      ],
      stack: ['Ubuntu 26.04 LTS', 'Caddy', 'Tailscale Funnel', 'systemd', 'Bash'],
      metrics: 'Ubuntu 26.04 LTS · Staging → Prod instant atomic rollback',
      deepDive: {
        problemStatement:
          'I wanted zero-downtime staging and instant rollback for my own web projects without paying for cloud VMs.',
        architectureNotes: [
          'Runs Ubuntu 26.04 LTS on a dedicated low-power node behind Caddy reverse proxy and Tailscale Funnel.',
          'Browser control plane wraps headless CLI utilities and systemd timers.',
        ],
        qaStrategy: [
          'LAN staging validates compiled builds before atomic symlink promotion to production.',
          'Single-command rollback reverts immediately to the previous verified snapshot if a regression slips through.',
        ],
        impactNotes: [
          'Serves live production traffic for quizazo.app with instant staging and rollback.',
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
    {
      id: 'streampulse',
      name: 'StreamPulse — Multi-Platform IPTV Suite',
      category: 'Product',
      status: 'MULTI-PLATFORM',
      kind: 'React 19 PWA · Fastify Proxy + FFmpeg · Kotlin Android & Google TV',
      period: '2026',
      qaReportPdf: './reports/streampulse-qa-report.pdf',
      summary:
        'I built a multi-platform IPTV suite across Desktop Web, iPhone Safari PWA, Android Phone, and Google TV sharing a single ProviderAdapter contract.',
      details: [
        'Web & iPhone PWA: React 19 + TS, hls.js + mpegts.js + native Safari HLS, Workbox SW, Web Audio compressor/gain, VOD scrub timeline, EPG grid, and 14,000+ channel support.',
        'Fastify 5 + TS BFF proxy: SSRF-guarded HLS manifest rewriter, 401/402/403 token refresh, M3U/XMLTV parsing, and FFmpeg video passthrough + AAC audio transmux (-c:v copy -c:a aac).',
        'Kotlin multi-module Android & Google TV app: Jetpack Compose (TV D-pad & Mobile PiP), Media3 + auto libVLC fallback, frame-rate cadence matching, HDMI surround detection, and 4 Kotlin unit test suites.',
      ],
      stack: ['React 19 / TS', 'Fastify 5', 'FFmpeg', 'Kotlin Compose', 'Media3 / libVLC', 'Docker'],
      metrics: '4 clients (Web · iOS PWA · Android · Google TV) · Kotlin + TS · Docker ready',
      availabilityNote:
        'Personal engineering build (v0.1.0, Docker + Android APK CI) — happy to walk through the TypeScript proxy and Kotlin multi-module player architecture in an interview.',
      deepDive: {
        problemStatement:
          'Raw IPTV playlists mix MPEG-TS, AC-3/E-AC-3 audio, CORS limits, and varying frame rates across browsers, iPhones, and TV hardware. I built one unified stack that plays cleanly on every screen without heavy video re-encoding.',
        architectureNotes: [
          'Shared ProviderAdapter interface across TypeScript (packages/shared + Fastify proxy) and Kotlin (:core:provider + M3U/XMLTV adapters).',
          'Fastify proxy handles SSRF-guarded HLS rewriting, automatic auth refresh, and FFmpeg video copy + AAC audio transmux.',
          'Multi-module Android project (:app, :core:model, :core:provider, :core:player, :core:data, :feature:tv, :feature:mobile) with Room + DataStore persistence and Alpine Docker deployment.',
        ],
        qaStrategy: [
          'Automated Kotlin unit tests for AudioCapabilityResolver, FrameRateMatcher, ReconnectPolicy, and MockProviderAdapter.',
          'Media3 primary player with per-channel automatic fallback to libVLC on malformed streams, resetting back to Media3 on zap.',
        ],
        impactNotes: [
          'Delivers unified playback across 4 form factors (Web, iPhone PWA, Android Phone, Google TV) with zero external storage permissions and Docker packaging.',
        ],
        gallery: [
          {
            caption: 'StreamPulse Multi-Platform System Architecture',
            visual: {
              type: 'schematic',
              variant: 'streampulse-arch',
              title: 'STREAMPULSE v0.1.0 // WEB PWA · FASTIFY PROXY · ANDROID TV',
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
      derivedFrom: '9 automated UI, layout-bounds, offline PWA & room-soak suites for Quizazo',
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
      name: 'TypeScript, React 19, Kotlin, HTML5 & SQL / BI',
      category: 'Code & Automation',
      classification: 'Production Build',
      derivedFrom: 'StreamPulse (TS/Fastify/Kotlin Compose), Quizazo (vanilla JS PWA), plus MIS SQL / Power BI',
      proofTarget: { type: 'project', id: 'quizazo' },
    },
    {
      id: 'sk-linux',
      name: 'Linux (Ubuntu 26.04 LTS), Caddy, Tailscale & systemd',
      category: 'Systems & Infra',
      classification: 'Production Build',
      derivedFrom: 'Self-hosted web delivery, atomic staging-to-production symlink switcher & systemd timers',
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
      contractNote:
        'Active 6-mo Contract (through Mar 2027) · Manager references available on request',
      company: 'Tencent',
      location: 'Remote',
      title: 'Senior Game & Web QA Engineer',
      summary:
        'Release QA across 2 AAA titles and exploratory web testing on an AI-generated / AR game-industry web app.',
      platforms: ['Performance', 'Windows', 'Web & AI/AR'],
      highlights: [
        'Isolating bugs, running milestone regressions, and checking performance across 2 AAA titles under active NDA milestones.',
        'Testing an AI-generated / AR web app manually, catching cross-browser DOM, rendering, latency, and camera/AR flow edge cases.',
        'Active 6-month Senior QA contract running through March 2027; open to upcoming transitions, part-time, or project-based collaboration.',
      ],
      titles: ['2 Major AAA Titles', 'AI-Gen / AR Game-Industry Web App'],
    },
    {
      id: 'scopely-snoopgame',
      period: 'Aug 2025 – Aug 2026',
      company: 'Snoopgame · Embedded QA for Scopely',
      location: 'Remote, Romania',
      title: 'Senior QA Engineer (Mobile Live-Ops)',
      summary:
        'Promoted to Senior QA on Monopoly GO! (iOS & Android), scaling internal QA workflows as the embedded team grew from 6 to 20+.',
      platforms: ['iOS / Android', 'Performance', 'Windows'],
      beforeAfter: {
        before: 'Manual spreadsheets could not keep up with 5+ weekly live events (~50/month).',
        built: 'Live Events Manager, semi-automated checks, Python/JS dashboards, and regression alerts.',
        outcome: 'Used daily by 3–4 leads; saved 4h/day for leads and ~8h/day per team.',
      },
      highlights: [
        'Built Live Events Manager and Python/JS dashboards covering ~50 events/month, saving 4h/day for leads and ~8h/day per team.',
        'Added semi-automated event validation and instability alerts from past regression clusters.',
      ],
      titles: ['Monopoly GO!'],
    },
    {
      id: 'snoopgame-cross',
      period: 'Sep 2024 – Aug 2025',
      contractNote: 'Same Snoopgame contract prior to dedicated Scopely / Monopoly GO! assignment',
      company: 'Snoopgame',
      location: 'Remote, Romania',
      title: 'QA Engineer (PC, Switch, Mobile & Consoles)',
      summary:
        'Cross-platform QA across PC, Nintendo Switch, iOS/Android, and Gen 4/5 consoles—covering AAA, AA, and indie builds plus network-degradation triage.',
      platforms: ['Performance', 'Windows', 'Consoles G4/G5', 'iOS / Android'],
      beforeAfter: {
        before: 'Uneven platform coverage across studios and hard-to-repro client-server desyncs and memory leaks.',
        built: 'Standardized QA matrices, onboarding playbooks, extreme network degradation runs, and Hardware Sanity passes.',
        outcome: 'Faster onboarding across titles and direct root-cause reproduction on an Unreal AAA shooter.',
      },
      highlights: [
        'Tested PC, Nintendo Switch, iOS/Android, and console builds across multiple studios before moving to Scopely Monopoly GO! under the same contract.',
        'Simulated extreme packet loss and high latency to verify client-server reconciliation and isolate memory leaks on an Unreal extraction shooter.',
        'Ran Hardware Sanity and stress passes across PC, Switch, iOS/Android, and Gen 4/5 Consoles.',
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
        '3.5 years of official Gen 4 & Gen 5 console QA, Build Verification Testing (BVT), concurrency, and TCR/TRC certification across AAA GaaS titles.',
      platforms: ['Consoles G4/G5', 'Performance', 'Windows'],
      highlights: [
        'Ran daily BVT and exploratory testing on Battlefield 2042, isolating gameplay logic and rendering bugs.',
        'Handled cross-platform regression, Concurrency Testing, and PlayStation/Xbox Gen 4 & Gen 5 TCR/TRC certification on FIFA 23, FC 24, EURO 24 DLC, and FC 25.',
        'Cleaned up Jira and TestRail tracking for multiplayer network desyncs and telemetry issues.',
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
      summary: 'Relational database checks and Python/SQL internal reporting.',
      platforms: ['Windows', 'Linux'],
      highlights: [
        'Queried relational datasets with SQL and wrote Python data-sorting scripts alongside Microsoft Access & Power BI reports.',
      ],
    },
  ] as ExperienceItem[]),
};

export const ROLE_LENSES: RoleLens[] = [
  {
    id: 'game-qa',
    index: '01',
    track: 'QA & AUTOMATION ROLES',
    shortLabel: 'Game QA',
    title: 'Senior Game QA Engineer',
    subtitle: 'AAA Consoles (PS/Xbox/Switch), Net-Degrade & Perf',
    welcomePitch: 'I bring 4 years of Gen 4/5 console TCR/TRC, Unreal packet-loss triage, and AAA release QA.',
    proofPoints: ['4 yrs Gen 4 & 5 Consoles', 'Tencent · EA · Snoopgame', 'Net-Degrade & Memory Leaks'],
    artworkSrc: './art/role-game-qa.jpg',
    artworkFallbackSrc: './art/bg-plexus.jpg',
    videoSrc: './art/role-game-qa.mp4',
    bio: 'I tested Battlefield 2042, FIFA/FC titles, an Unreal extraction shooter, and 2 AAA Tencent titles across PC, Switch, mobile, and official PlayStation/Xbox devkits.',
    defaultExpFilter: 'All',
    defaultExpandedJobId: 'tencent',
    projectOrder: ['quizazo-qa-suite', 'live-events-manager', 'streampulse', 'homelab-cli-hub'],
    skillCategoryOrder: ['QA & Verification', 'Code & Automation', 'Systems & Infra', 'AI-First Workflow'],
    defaultGateTab: 'playwright',
    ndaOfferItems: [
      'Sanitized cross-platform test plans & TCR/TRC pre-submission checklists',
      'Client-server packet-loss & memory-leak reproduction walkthroughs',
      'Manager references & Senior QA milestone walkthroughs (EA / Snoopgame / Tencent)',
    ],
    cvSummaryFocus:
      'I’m a Senior Game QA Engineer with 6 years across AAA PC/Console/Mobile titles, official PlayStation/Xbox TCR/TRC certification, network degradation, and memory-leak isolation.',
  },
  {
    id: 'sdet',
    index: '02',
    track: 'QA & AUTOMATION ROLES',
    shortLabel: 'SDET / Web QA',
    title: 'Senior SDET & QA Automation Engineer',
    subtitle: 'Playwright E2E, Python Data Checks & AI/AR Web',
    welcomePitch: 'I write Playwright E2E/soak suites, Python exit-1 build checks, and exploratory tests for AI/AR web apps.',
    proofPoints: ['9 Playwright Suites', 'Python Build Guards (exit 1)', 'AI/AR Web App QA'],
    artworkSrc: './art/role-sdet.jpg',
    artworkFallbackSrc: './art/bg-shield.jpg',
    videoSrc: './art/verification-shield.mp4',
    bio: 'I built automated browser and data checks that block broken Quizazo releases before deploy, and led exploratory QA on Tencent’s AI-generated and AR web workflows.',
    defaultExpFilter: 'All',
    defaultExpandedJobId: 'tencent',
    projectOrder: ['quizazo-qa-suite', 'live-events-manager', 'streampulse', 'homelab-cli-hub'],
    skillCategoryOrder: ['QA & Verification', 'Code & Automation', 'AI-First Workflow', 'Systems & Infra'],
    defaultGateTab: 'playwright',
    ndaOfferItems: [
      'Live Playwright HTML trace & 8-player room soak walkthrough (Quizazo)',
      'Python compile-time schema & duplicate verification walkthrough',
      'Exploratory bug-isolation patterns for AI/AR web workflows & Tencent reference',
    ],
    cvSummaryFocus:
      'I’m a Senior SDET & QA Automation Engineer building Playwright UI/soak suites, strict Python data-verification pipelines, and exploratory coverage for AI/AR web apps.',
  },
  {
    id: 'game-dev',
    index: '03',
    track: 'ENGINEERING & LIVE-OPS ROLES',
    shortLabel: 'HTML5 Game Dev',
    title: 'HTML5 / Web Game Developer',
    subtitle: 'Lightweight Browser Games, Room Sync & PWAs',
    welcomePitch: 'I solo-built and shipped quizazo.app in 2 weeks: 7+ modes, 8-phone room sync, <250 KB gzip.',
    proofPoints: ['quizazo.app (Shipped 2 wks)', '<250 KB Gzip Vanilla JS', '8-Phone Room Sync'],
    artworkSrc: './art/role-game-dev.jpg',
    artworkFallbackSrc: './quizazo-og.png',
    bio: 'I pair 6 years of AAA game-loop QA instincts with fast, zero-backend HTML5 builds—shipping offline CacheStorage trivia shards and shared-TV multiplayer rooms.',
    defaultExpFilter: 'All',
    defaultExpandedJobId: 'snoopgame-cross',
    projectOrder: ['quizazo-qa-suite', 'streampulse', 'homelab-cli-hub', 'live-events-manager'],
    skillCategoryOrder: ['Code & Automation', 'QA & Verification', 'Systems & Infra', 'AI-First Workflow'],
    defaultGateTab: 'guards',
    ndaOfferItems: [
      'Quizazo architecture & 8-player room state-sync walkthrough',
      'Content-hashed trivia sharding & CacheStorage offline demo',
      'Playwright multiplayer soak harness review',
    ],
    cvSummaryFocus:
      'I’m an HTML5 / Web Game Developer shipping lightweight zero-backend browser games (<250 KB gzip, offline PWA, multi-device rooms) backed by 6 years in AAA production QA.',
  },
  {
    id: 'app-builder',
    index: '04',
    track: 'ENGINEERING & LIVE-OPS ROLES',
    shortLabel: 'Frontend / Web Dev',
    title: 'Web App Developer & Prototyper',
    subtitle: 'React/TS, Vanilla JS, Internal Tools & Prototypes',
    welcomePitch: 'I’ve shipped ~9 web apps and internal prototypes, including quizazo.app (~1.5k visitors).',
    proofPoints: ['~9 Web Apps & PoCs', 'Public + Internal Tools', 'quizazo.app (~1.5k Visits)'],
    artworkSrc: './art/role-app-builder.jpg',
    artworkFallbackSrc: './art/bg-nodes-flow.jpg',
    bio: 'I design and ship practical browser apps—from public products and internal QA dashboards to rapid prototypes—using React/TypeScript, vanilla JS, Python, and Cloudflare.',
    defaultExpFilter: 'All',
    defaultExpandedJobId: 'scopely-snoopgame',
    projectOrder: ['streampulse', 'quizazo-qa-suite', 'live-events-manager', 'homelab-cli-hub'],
    skillCategoryOrder: ['Code & Automation', 'Systems & Infra', 'QA & Verification', 'AI-First Workflow'],
    defaultGateTab: 'guards',
    ndaOfferItems: [
      'Sanitized walkthroughs of NDA web apps, internal tools & prototype architectures',
      'StreamPulse multi-platform suite (Fastify + React PWA + Kotlin TV/Mobile) code walkthrough',
      '2-week quizazo.app shipping & Cloudflare telemetry breakdown',
    ],
    cvSummaryFocus:
      'I’m a Web App Developer & Prototyper with ~9 web apps and prototypes shipped across public launches (quizazo.app), internal QA dashboards, and NDA team projects.',
  },
  {
    id: 'devex-tools',
    index: '05',
    track: 'ENGINEERING & LIVE-OPS ROLES',
    shortLabel: 'QA Tooling / DevEx',
    title: 'QA Tooling & Release Engineer',
    subtitle: 'Internal Dashboards, CI Checks & Linux Deploys',
    welcomePitch: 'I built tooling that saved 4h/day per lead on Monopoly GO! and automated my own Linux staging rollbacks.',
    proofPoints: ['-4h/day Lead · -8h/day Team', 'Atomic Rollback', 'Ubuntu 26.04 + Caddy'],
    artworkSrc: './art/role-devex.jpg',
    artworkFallbackSrc: './art/card-python-validator.jpg',
    bio: 'I remove manual bottlenecks for my team using Python/JS QA telemetry, strict compile checks, and clean Linux staging-to-production release scripts.',
    defaultExpFilter: 'All',
    defaultExpandedJobId: 'scopely-snoopgame',
    projectOrder: ['live-events-manager', 'homelab-cli-hub', 'streampulse', 'quizazo-qa-suite'],
    skillCategoryOrder: ['Systems & Infra', 'Code & Automation', 'QA & Verification', 'AI-First Workflow'],
    defaultGateTab: 'guards',
    ndaOfferItems: [
      'Sanitized Live Events Manager architecture & bottleneck metrics walkthrough',
      'Atomic symlink deployment (staging -> prod) demo',
      'Python compile-time verification guard walkthrough',
    ],
    cvSummaryFocus:
      'I’m a QA Tooling & Release Engineer building Python/JS QA dashboards, automated release checks, and atomic Linux deployment pipelines.',
  },
  {
    id: 'liveops-ops',
    index: '06',
    track: 'ENGINEERING & LIVE-OPS ROLES',
    shortLabel: 'Live-Ops QA',
    title: 'Live-Ops QA & Release Coordinator',
    subtitle: 'Weekly Event QA, Risk Alerts & SQL/BI',
    welcomePitch: 'I helped keep ~50 Monopoly GO! events/month on track as my embedded QA team scaled from 6 to 20+.',
    proofPoints: ['~50 Live Events / Month', '6 → 20+ Team Scale', 'MIS · SQL · Power BI'],
    artworkSrc: './art/role-perf.jpg',
    artworkFallbackSrc: './art/bg-radar-triage.jpg',
    bio: 'I combine a B.Sc. in Management Information Systems (SQL, Power BI, Access) with hands-on mobile live-ops delivery, replacing messy spreadsheets for my team with clear event tracking and regression alerts.',
    defaultExpFilter: 'All',
    defaultExpandedJobId: 'scopely-snoopgame',
    projectOrder: ['live-events-manager', 'quizazo-qa-suite', 'streampulse', 'homelab-cli-hub'],
    skillCategoryOrder: ['QA & Verification', 'Code & Automation', 'Systems & Infra', 'AI-First Workflow'],
    defaultGateTab: 'playwright',
    ndaOfferItems: [
      'Sanitized Live Events Manager workflow & historical clustering alert design',
      'Weekly live-event checklist & evidence-tracking model',
      'Scopely / Snoopgame team-scaling walkthrough & manager references',
    ],
    cvSummaryFocus:
      'I’m a Live-Ops QA & Release Coordinator with proven mobile live-event execution (~50 events/mo), Python/JS workflow dashboards, and SQL/BI foundations.',
  },
];

export function getRoleLens(id: string | null): RoleLens | null {
  if (!id) return null;
  return ROLE_LENSES.find((r) => r.id === id) ?? null;
}

export function buildAtsPlainTextCv(
  lens?: RoleLens | null,
  targetName?: string | null,
): string {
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
    `${identity.name.toUpperCase()} — ${roleLine}${targetName ? ` [Prepared for ${targetName}]` : ''}`,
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
    'PROJECTS & INTERNAL TOOLING',
    `${featuredProject.name} (${featuredProject.url})`,
    `- ${featuredProject.description}`,
    `- Metrics: ${featuredProject.metricsSummary} across 8+ countries (64.7k edge requests / 43 days).`,
    ...orderedProjects.map(
      (proj) => `- ${proj.name} [${proj.status}]: ${proj.summary}${proj.metrics ? ` (${proj.metrics})` : ''}`,
    ),
    '',
    'CORE SKILLS & PROOF',
    ...skillEvidence.map(
      (s) => `- ${s.name} [${s.category} · ${s.classification}]: ${s.derivedFrom}`,
    ),
    ...(lens
      ? ['', `INTERVIEW WALKTHROUGHS AVAILABLE (${lens.shortLabel})`, ...lens.ndaOfferItems.map((x) => `- ${x}`)]
      : []),
    '',
    'EDUCATION & LANGUAGES',
    `- ${identity.education.degree}, ${identity.education.school} (${identity.education.period})`,
    `- ${identity.languages}`,
  ].join('\n');
}
