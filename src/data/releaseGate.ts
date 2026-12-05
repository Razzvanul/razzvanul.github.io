export interface GateSuite {
  file: string;
  scope: string;
  viewports: string;
  assertions: string;
  status: 'PASS';
}

export interface BuildGuardSample {
  id: 'fail' | 'pass';
  label: string;
  command: string;
  exitCode: 0 | 1;
  statusLabel: string;
  logs: string[];
}

export const RELEASE_GATE_DATA = {
  target: 'quizazo.app',
  pipeline: 'build.py -> verify_facts.py -> playwright test -> pp stage (:8081) -> pp use (:8080)',
  budget: '241 KB / 250 KB gzip budget',
  availabilityNote:
    'Private production repository — full Playwright code walkthrough & HTML trace reports available upon recruiter / technical interview request.',
  suites: [
    {
      file: 'smoke.js',
      scope: 'Boot, routing & core screen integrity',
      viewports: '375×812 · 1440×900',
      assertions: 'Zero console/page errors, all 7 modes reachable',
      status: 'PASS',
    },
    {
      file: 'qa-ui-full.js',
      scope: 'End-to-end game loops & keyboard/tap flows',
      viewports: '375×812 · 1440×900',
      assertions: 'Score state, timers, mode transitions',
      status: 'PASS',
    },
    {
      file: 'qa-visual.js',
      scope: 'Bounding-box layout & overflow guard',
      viewports: '375×812 · 1440×900',
      assertions: 'Zero horizontal overflow, zero clipped CTAs',
      status: 'PASS',
    },
    {
      file: 'qa-online-modes.js',
      scope: 'Host board + controller network sync',
      viewports: '1440×900 + 375×812',
      assertions: 'Room join, round broadcast, reconnect recovery',
      status: 'PASS',
    },
    {
      file: 'qa-room-soak.js',
      scope: 'Multi-client room soak (up to 8 players)',
      viewports: 'Concurrent pages',
      assertions: 'State convergence across prolonged rounds',
      status: 'PASS',
    },
    {
      file: 'qa-rooms-friends.js',
      scope: 'Private room codes & edge disconnects',
      viewports: 'Concurrent pages',
      assertions: 'Graceful drop handling, clean room teardown',
      status: 'PASS',
    },
    {
      file: 'qa-account.js',
      scope: 'LocalStorage profile & streak persistence',
      viewports: '375×812 · 1440×900',
      assertions: 'Reload survival, schema backward compatibility',
      status: 'PASS',
    },
    {
      file: 'qa-end-overlay.js',
      scope: 'End-of-match summary & share state',
      viewports: '375×812 · 1440×900',
      assertions: 'Overlay bounds, focus & replay reset',
      status: 'PASS',
    },
    {
      file: 'qa-offline-pwa.js',
      scope: 'Service Worker & CacheStorage (qz-q) offline play',
      viewports: '375×812 (offline)',
      assertions: '8,000+ sharded questions served with network off',
      status: 'PASS',
    },
  ] satisfies GateSuite[],

  buildGuards: [
    {
      id: 'fail',
      label: 'Duplicate / Dev Leak (Blocked)',
      command: 'python3 build.py --verify --strict',
      exitCode: 1,
      statusLabel: 'EXIT 1 · BLOCKED',
      logs: [
        '[verify_facts.py] Scanning 8,142 rows across 14 topic shards...',
        '[fact_dupes.py]   ERROR: Duplicate normalized prompt hash #4f91a2 in q/ucl-04.json',
        '[build.py]        ERROR: Internal marker "GM_DEBUG_MENU" detected in bundle output',
        '[gate]            ABORTED: dist/ write cancelled. Staging promotion blocked.',
      ],
    },
    {
      id: 'pass',
      label: 'Clean Release Candidate (Passed)',
      command: 'python3 build.py --verify --strict',
      exitCode: 0,
      statusLabel: 'EXIT 0 · READY',
      logs: [
        '[verify_facts.py] 8,142 rows schema-valid · 0 duplicate prompt hashes',
        '[build.py]        0 dev/GM markers · 14 content-hashed shards written (q/tT-P.HASH.json)',
        '[seo_pages.py]    Generated static landing pages, sitemap.xml, and /llms.txt',
        '[budget]          Total bundle: 241 KB / 250 KB gzip limit · Ready for pp stage (:8081)',
      ],
    },
  ] satisfies BuildGuardSample[],
};
