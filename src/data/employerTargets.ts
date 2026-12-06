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
    slug: 'sportradar',
    name: 'Sportradar',
    sector: 'Real-Time Sports Data & Web QA',
    recommendedRoleId: 'sdet',
    defaultExpFilter: 'All',
    defaultExpandedJobId: 'scopely-snoopgame',
    defaultGateTab: 'playwright',
    accentColor: '#34D399',
    backdropSrc: './art/bg-radar-triage.jpg',
    focusLine:
      'Real-time client-server data integrity, Playwright E2E/soak suites, and football domain depth.',
    whyFitBullets: [
      'Built 9 Playwright E2E, visual & multi-client soak suites gating production deploys.',
      'Extreme packet-loss, latency & client-server reconciliation QA on live multiplayer titles.',
      'Solo-built quizazo.app (8,000+ fact-checked football records validated via Python guards).',
    ],
    outreachHook:
      '6 yrs QA & SDET (EA, Tencent, Scopely Monopoly GO!) + Playwright E2E/soak suites & 8,000+ row sports data validation.',
    isPreset: true,
  },
  {
    slug: 'superbet',
    name: 'Superbet',
    sector: 'High-Traffic Sportsbook, Web & Mobile QA',
    recommendedRoleId: 'sdet',
    defaultExpFilter: 'iOS / Android',
    defaultExpandedJobId: 'scopely-snoopgame',
    defaultGateTab: 'playwright',
    accentColor: '#E06C44',
    backdropSrc: './art/role-sdet.jpg',
    videoSrc: './art/verification-shield.mp4',
    focusLine:
      'High-concurrency iOS/Android & Playwright automation with proven telemetry workflow tooling.',
    whyFitBullets: [
      'Scopely Monopoly GO! (~50 live events/mo): built Python/JS checks saving ~8h/day per team.',
      '9 Playwright suites verifying mobile (375×812), desktop (1440×900), and offline storage.',
      'Strong football domain product instinct (shipped quizazo.app to ~1.5k visitors across 8+ countries).',
    ],
    outreachHook:
      'Cluj-based Senior QA / SDET — 6 yrs across Scopely Mobile Live-Ops, Tencent AI/AR web QA, and Playwright automation.',
    isPreset: true,
  },
  {
    slug: 'amber',
    name: 'Amber Studio',
    sector: 'Multi-Platform Game QA & Co-Dev',
    recommendedRoleId: 'game-qa',
    defaultExpFilter: 'Consoles G4/G5',
    defaultExpandedJobId: 'snoopgame-cross',
    defaultGateTab: 'playwright',
    accentColor: '#E06C44',
    backdropSrc: './art/role-game-qa.jpg',
    videoSrc: './art/role-game-qa.mp4',
    focusLine:
      'Hands-on multi-studio QA across PC, Nintendo Switch, iOS/Android, and Gen 4/5 consoles.',
    whyFitBullets: [
      'Tested varied AAA, AA & indie builds across PC, Nintendo Switch, Mobile, and Gen 4/5 consoles.',
      '3.5 years at EA covering BVT, concurrency, and official Sony/Microsoft TCR/TRC certification.',
      'Promoted to Senior QA on Monopoly GO! and built dashboards used daily across a 6 → 20+ scaling team.',
    ],
    outreachHook:
      '6 yrs Senior QA & Multi-Platform QA across PC, Nintendo Switch, PS4/PS5, Xbox & Mobile (EA, Scopely, Tencent).',
    isPreset: true,
  },
  {
    slug: 'ubisoft',
    name: 'Ubisoft',
    sector: 'AAA PC & Console Certification QA',
    recommendedRoleId: 'game-qa',
    defaultExpFilter: 'All',
    defaultExpandedJobId: 'ea',
    defaultGateTab: 'playwright',
    accentColor: '#60A5FA',
    backdropSrc: './art/role-game-qa.jpg',
    videoSrc: './art/role-game-qa.mp4',
    focusLine:
      'AAA milestone verification, Unreal Engine network-degradation testing, and console compliance.',
    whyFitBullets: [
      '3.5 yrs AAA live-service QA at EA (Battlefield 2042, FIFA 23, FC 24, EURO 24 DLC, FC 25).',
      'Senior Game & Web QA Engineer on active 6-mo Tencent contract (2 AAA titles + AI/AR web QA).',
      'Isolated client-server desyncs and memory leaks under extreme packet loss with external engineers.',
    ],
    outreachHook:
      'Senior Game QA Engineer — 4 yrs Console TCR/TRC certification + Senior AAA verification (Scopely & Tencent).',
    isPreset: true,
  },
  {
    slug: 'gameloft',
    name: 'Gameloft',
    sector: 'Cluj / Remote Cross-Platform & Live-Ops',
    recommendedRoleId: 'liveops-ops',
    defaultExpFilter: 'iOS / Android',
    defaultExpandedJobId: 'scopely-snoopgame',
    defaultGateTab: 'playwright',
    accentColor: '#F59E0B',
    backdropSrc: './art/role-perf.jpg',
    focusLine:
      'High-cadence mobile & Switch live-ops quality, defect-clustering alerts, and QA tooling.',
    whyFitBullets: [
      'Managed release QA for ~50 Monopoly GO! live events/month as embedded team scaled 6 → 20+.',
      'Tested iOS, Android, Nintendo Switch & PC multiplatform games across varied team sizes.',
      'Cluj-Napoca based, fluent English C2, ready for remote, hybrid, or project-based collaboration.',
    ],
    outreachHook:
      'Cluj-based Senior QA (Scopely Monopoly GO! Live-Ops + Switch/Mobile/PC) — built internal tools saving ~8h/day per team.',
    isPreset: true,
  },
  {
    slug: 'remote-sdet',
    name: 'Remote SaaS & Web Teams',
    sector: 'Playwright Automation, Python Tooling & Infra',
    recommendedRoleId: 'devex-tools',
    defaultExpFilter: 'All',
    defaultExpandedJobId: 'tencent',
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
  // Preserve explicit mixed-case company names (e.g. "RiotGames" or "Superbet"), capitalize lowercase slugs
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

  // Dynamic fallback influenced by target name keywords & deterministic character hash
  const lower = cleaned.toLowerCase();
  let configIdx = 0;
  if (/game|studio|riot|valve|sony|nintendo|xbox|activision|blizzard|epic|cdpr|larian/.test(lower)) {
    configIdx = 1;
  } else if (/bet|sport|odds|data|live|mobile|playtika|zynga|king|supercell|miniclip/.test(lower)) {
    configIdx = 3;
  } else if (/cloud|dev|ops|saas|tool|ai|tech|labs|vercel|linear|checkly/.test(lower)) {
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
