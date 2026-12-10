import type { PlatformTag, RoleId } from './portfolio';

export type ContractModeId = 'remote' | 'full-time' | 'part-time' | 'contract';

export interface EmployerTargetProfile {
  slug: string;
  name: string;
  sector: string;
  recommendedRoleId: RoleId;
  defaultExpFilter: 'All' | PlatformTag;
  defaultExpandedJobId: string;
  defaultGateTab: 'playwright' | 'guards';
  accentColor: string;
  backdropSrc: string;
  videoSrc?: string;
  focusLine: string;
  whyFitBullets: [string, string, string];
  outreachHook: string;
  isPreset: boolean;
}

export const CONTRACT_MODE_LABELS: Record<ContractModeId, string> = {
  remote: 'Open to Remote · Part-Time / Contract Now · Full-Time Apr 2027 (EET)',
  'full-time': 'Remote Full-Time · EU / EET (UTC+2)',
  'part-time': 'Remote Part-Time · EU / EET (UTC+2)',
  contract: 'Project-Based / Contract · Remote EU / EET',
};

export const EMPLOYER_PRESETS: EmployerTargetProfile[] = [
  {
    slug: 'sdet-web',
    name: 'Web & Playwright QA',
    sector: 'Browser Automation, Data Guards & AI/AR Web',
    recommendedRoleId: 'sdet',
    defaultExpFilter: 'All',
    defaultExpandedJobId: 'tencent',
    defaultGateTab: 'playwright',
    accentColor: '#34D399',
    backdropSrc: './art/role-sdet.jpg',
    videoSrc: './art/verification-shield.mp4',
    focusLine:
      'Playwright E2E/soak suites, Python compile-time data guards, and cross-browser exploratory QA.',
    whyFitBullets: [
      'Built 9 Playwright browser, offline PWA & multi-client soak suites gating deploys.',
      'Solo-built quizazo.app (8,000+ fact-checked records validated via Python exit-1 guards).',
      'Senior QA on Tencent AI-gen / AR web workflows + Scopely tooling saving ~8h/day per team.',
    ],
    outreachHook:
      'Cluj-based Senior QA / SDET — 6 yrs across EA, Scopely Monopoly GO!, Tencent AI/AR web QA, and Playwright automation.',
    isPreset: true,
  },
  {
    slug: 'aaa-games',
    name: 'AAA & Console QA',
    sector: 'PC, Nintendo Switch & Gen 4/5 Certification',
    recommendedRoleId: 'game-qa',
    defaultExpFilter: 'Consoles G4/G5',
    defaultExpandedJobId: 'ea',
    defaultGateTab: 'playwright',
    accentColor: '#E06C44',
    backdropSrc: './art/role-game-qa.jpg',
    videoSrc: './art/role-game-qa.mp4',
    focusLine:
      'AAA milestone verification, Unreal network-degradation testing, and console compliance.',
    whyFitBullets: [
      '3.5 yrs AAA live-service QA at EA (Battlefield 2042, FIFA 23, FC 24, EURO 24 DLC, FC 25).',
      'Tested PC, Switch, Mobile & Gen 4/5 consoles plus Senior AAA QA at Tencent.',
      'Isolated client-server desyncs and memory leaks under extreme packet loss.',
    ],
    outreachHook:
      'Senior Game QA Engineer — 4 yrs Console TCR/TRC certification + Senior AAA verification (Scopely & Tencent).',
    isPreset: true,
  },
  {
    slug: 'liveops-mobile',
    name: 'Mobile Live-Ops QA',
    sector: 'High-Cadence Events, Risk Alerts & Tooling',
    recommendedRoleId: 'liveops-ops',
    defaultExpFilter: 'iOS / Android',
    defaultExpandedJobId: 'scopely-snoopgame',
    defaultGateTab: 'playwright',
    accentColor: '#F59E0B',
    backdropSrc: './art/role-perf.jpg',
    focusLine:
      'High-cadence mobile live-ops quality, defect-clustering alerts, and QA dashboards.',
    whyFitBullets: [
      'Managed release QA for ~50 Monopoly GO! live events/month as embedded team scaled 6 → 20+.',
      'Built Python/JS Live Events Manager saving 4h/day per lead and ~8h/day per team.',
      'B.Sc. MIS (SQL, Power BI) · fluent English C2 · remote EU/EET availability.',
    ],
    outreachHook:
      'Senior Mobile Live-Ops QA (Scopely Monopoly GO!) — built internal workflow tooling saving ~8h/day per team.',
    isPreset: true,
  },
  {
    slug: 'devex-infra',
    name: 'QA Tooling & DevEx',
    sector: 'Internal Dashboards, CI Gates & Linux Ops',
    recommendedRoleId: 'devex-tools',
    defaultExpFilter: 'All',
    defaultExpandedJobId: 'scopely-snoopgame',
    defaultGateTab: 'guards',
    accentColor: '#38BDF8',
    backdropSrc: './art/role-devex.jpg',
    focusLine:
      'Autonomous QA & internal tooling engineer shipping Playwright suites, Python guards, and Linux ops.',
    whyFitBullets: [
      'Built 9 Playwright browser/network soak suites + Python compile guards (8,000+ rows, exit 1).',
      'Saved 4h/day lead coordination & ~8h/day per team with internal Python/JS workflow telemetry.',
      'Self-hosted quizazo.app on Ubuntu 26.04 LTS + Caddy + Tailscale with atomic staging-to-prod rollback.',
    ],
    outreachHook:
      'Autonomous SDET & Tool Builder (EU/EET) — Playwright automation, Python verification scripts, and ~9 web apps built.',
    isPreset: true,
  },
];

function sanitizeTargetName(raw: string): string {
  return raw
    .replace(/[<>{}[\]]/g, '')
    .trim()
    .slice(0, 48);
}

function formatSlugTitle(slug: string): string {
  const cleaned = sanitizeTargetName(slug).replace(/[-_]+/g, ' ');
  if (!cleaned) return '';
  if (/[A-Z]/.test(cleaned)) return cleaned;
  return cleaned.replace(/\b\w/g, (ch) => ch.toUpperCase());
}

const ACCENT_CYCLE: {
  roleId: RoleId;
  accent: string;
  backdrop: string;
  filter: 'All' | PlatformTag;
  gateTab: 'playwright' | 'guards';
}[] = [
  {
    roleId: 'sdet',
    accent: '#34D399',
    backdrop: './art/role-sdet.jpg',
    filter: 'All',
    gateTab: 'playwright',
  },
  {
    roleId: 'game-qa',
    accent: '#E06C44',
    backdrop: './art/role-game-qa.jpg',
    filter: 'All',
    gateTab: 'playwright',
  },
  {
    roleId: 'devex-tools',
    accent: '#38BDF8',
    backdrop: './art/role-devex.jpg',
    filter: 'All',
    gateTab: 'guards',
  },
  {
    roleId: 'liveops-ops',
    accent: '#F59E0B',
    backdrop: './art/role-perf.jpg',
    filter: 'iOS / Android',
    gateTab: 'playwright',
  },
];

export function resolveEmployerTarget(
  rawTarget: string | null | undefined,
  explicitRoleId?: RoleId | null,
): EmployerTargetProfile | null {
  if (!rawTarget) return null;
  const cleaned = sanitizeTargetName(rawTarget);
  if (!cleaned) return null;

  const normalized = cleaned.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const preset = EMPLOYER_PRESETS.find(
    (p) => p.slug === normalized || p.name.toLowerCase() === cleaned.toLowerCase(),
  );
  if (preset) {
    return explicitRoleId ? { ...preset, recommendedRoleId: explicitRoleId } : preset;
  }

  // Dynamic fallback influenced by generic domain keywords & deterministic character hash
  const lower = cleaned.toLowerCase();
  let configIdx = 0;
  if (/game|studio|console|aaa|entertainment/.test(lower)) {
    configIdx = 1;
  } else if (/bet|sport|odds|liveops|mobile|casual/.test(lower)) {
    configIdx = 3;
  } else if (/cloud|dev|ops|saas|tool|ai|tech|labs|web/.test(lower)) {
    configIdx = 2;
  } else {
    let hash = 0;
    for (let i = 0; i < cleaned.length; i++) {
      hash = (hash * 31 + cleaned.charCodeAt(i)) >>> 0;
    }
    configIdx = hash % ACCENT_CYCLE.length;
  }

  const picked = ACCENT_CYCLE[configIdx];
  const displayName = formatSlugTitle(cleaned);
  const roleId = explicitRoleId ?? picked.roleId;

  return {
    slug: normalized || 'custom',
    name: displayName,
    sector: 'Tailored Candidate View',
    recommendedRoleId: roleId,
    defaultExpFilter: picked.filter,
    defaultExpandedJobId: roleId === 'liveops-ops' ? 'scopely-snoopgame' : 'tencent',
    defaultGateTab: picked.gateTab,
    accentColor: picked.accent,
    backdropSrc: picked.backdrop,
    focusLine: `6 years of hands-on QA, automation, and internal tooling curated for ${displayName}.`,
    whyFitBullets: [
      '6 years shipping AAA & live-ops games (EA, Snoopgame, Scopely Senior QA, Tencent Senior QA).',
      'Built 9 Playwright browser/soak suites and Python/JS workflows saving ~8h/day per team.',
      'Solo-shipped quizazo.app (~1.5k visitors, 8,000+ fact-checked records) + ~9 web apps & PoCs.',
    ],
    outreachHook: `Tailored portfolio prepared for ${displayName} — Remote EU/EET, Full-Time / Part-Time / Project-Based.`,
    isPreset: false,
  };
}

export function resolveContractMode(rawMode: string | null | undefined): ContractModeId {
  if (rawMode === 'full-time' || rawMode === 'part-time' || rawMode === 'contract') {
    return rawMode;
  }
  return 'remote';
}
