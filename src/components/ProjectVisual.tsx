import { CheckCircle2, GitBranch, Layers, Server } from 'lucide-react';

type SchematicVariant =
  | 'quizazo-arch'
  | 'quizazo-qa'
  | 'liveops-flow'
  | 'homelab-topo'
  | 'streampulse-arch';

export type VisualKind =
  | { type: 'image'; src: string; alt: string }
  | {
      type: 'schematic';
      variant: SchematicVariant;
      title: string;
    };

export function ProjectVisual({
  visual,
  className = '',
}: {
  visual: VisualKind;
  className?: string;
}) {
  if (visual.type === 'image') {
    return (
      <img
        src={visual.src}
        alt={visual.alt}
        className={`aspect-video w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      role="region"
      aria-label={visual.title}
      className={`w-full bg-[#0D1017] p-4 sm:p-5 ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-[#1E2533] pb-3 font-mono-quiet text-xs font-medium text-[#E6EAF2]">
        <Layers className="h-3.5 w-3.5 shrink-0 text-[#E06C44]" />
        <span>{visual.title}</span>
      </div>

      {visual.variant === 'quizazo-arch' && (
        <div className="mt-4 space-y-3 font-mono-quiet text-xs">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-[#1E2533] bg-[#0A0C10] p-3">
              <div className="text-[10px] text-[#E06C44]">01 // BUILD &amp; VERIFY</div>
              <div className="mt-1 font-semibold text-[#E6EAF2]">build.py + verify_facts.py</div>
              <div className="mt-1 text-[11px] text-[#9BA6B8]">
                8,000+ rows · 0 dupes · exit 1 on dev leak
              </div>
            </div>
            <div className="rounded-lg border border-[#1E2533] bg-[#0A0C10] p-3">
              <div className="text-[10px] text-[#34D399]">02 // OFFLINE PWA</div>
              <div className="mt-1 font-semibold text-[#E6EAF2]">CacheStorage (qz-q)</div>
              <div className="mt-1 text-[11px] text-[#9BA6B8]">
                Content-hashed shards · &lt;250 KB gzip
              </div>
            </div>
            <div className="rounded-lg border border-[#1E2533] bg-[#0A0C10] p-3">
              <div className="text-[10px] text-[#9BA6B8]">03 // EDGE + SEO</div>
              <div className="mt-1 font-semibold text-[#E6EAF2]">Caddy · Tailscale Funnel</div>
              <div className="mt-1 text-[11px] text-[#9BA6B8]">
                seo_pages.py · /llms.txt · Cloudflare
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-[#1E2533] bg-[#0A0C10] p-3">
            <div className="text-[10px] text-[#8D99AE]">RUNTIME &amp; DISTRIBUTION</div>
            <div className="mt-1 text-[#E6EAF2]">
              7+ Modes (Trivia · Higher/Lower · Spot Kick · Online Rooms TV + 8 Phone Controllers)
            </div>
            <div className="mt-1 text-[11px] text-[#34D399]">
              Shipped in 2 weeks · ~1.5k visitors · 410 tracked RUM sessions across 8+ countries
            </div>
          </div>
        </div>
      )}

      {visual.variant === 'quizazo-qa' && (
        <div className="mt-4 grid gap-2.5 font-mono-quiet text-xs sm:grid-cols-2">
          {[
            ['smoke.js', 'Screens × Viewports (375px & 1440px)'],
            ['qa-ui-full.js', 'Full Navigation, Timers & Score Loops'],
            ['qa-visual.js', 'Layout Bounds & Zero Horizontal Overflow'],
            ['qa-room-soak.js', '8-Player Board/Controller Room Soak'],
            ['qa-online-modes.js', 'Host Broadcast & Reconnect Sync'],
            ['qa-offline-pwa.js', 'Service Worker CacheStorage Offline Gate'],
          ].map(([name, desc]) => (
            <div
              key={name}
              className="flex items-start gap-2.5 rounded-lg border border-[#1E2533] bg-[#0A0C10] p-3"
            >
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#34D399]" />
              <div>
                <div className="font-semibold text-[#E6EAF2]">{name}</div>
                <div className="mt-0.5 text-[11px] text-[#9BA6B8]">{desc}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {visual.variant === 'liveops-flow' && (
        <div className="mt-4 grid gap-3 font-mono-quiet text-xs sm:grid-cols-3">
          <div className="rounded-lg border border-[#1E2533] bg-[#0A0C10] p-3.5">
            <div className="text-[10px] text-[#8D99AE]">BEFORE</div>
            <div className="mt-1.5 font-semibold text-[#E6EAF2]">Manual Spreadsheets</div>
            <ul className="mt-2 space-y-1 text-[11px] text-[#9BA6B8]">
              <li>5+ events / week (~50/mo)</li>
              <li>Team scaling 6 -&gt; 20+</li>
              <li className="text-[#E06C44]">High lead triage drag</li>
            </ul>
          </div>

          <div className="rounded-lg border border-[#E06C44]/50 bg-[#0A0C10] p-3.5">
            <div className="text-[10px] text-[#E06C44]">TOOLING BUILT</div>
            <div className="mt-1.5 font-semibold text-[#E6EAF2]">Live Events Manager</div>
            <ul className="mt-2 space-y-1 text-[11px] text-[#9BA6B8]">
              <li>Python + JS dashboards</li>
              <li>Semi-automated validation</li>
              <li>Historical risk alerts</li>
            </ul>
          </div>

          <div className="rounded-lg border border-[#34D399]/50 bg-[#0A0C10] p-3.5">
            <div className="text-[10px] text-[#34D399]">OUTCOME</div>
            <div className="mt-1.5 text-sm font-semibold text-[#E6EAF2]">~8h / day saved</div>
            <div className="text-[11px] text-[#9BA6B8]">per embedded QA team</div>
            <div className="mt-2 text-sm font-semibold text-[#E6EAF2]">4h / day saved</div>
            <div className="text-[11px] text-[#9BA6B8]">across 3–4 leads daily</div>
          </div>
        </div>
      )}

      {visual.variant === 'homelab-topo' && (
        <div className="mt-4 space-y-3 font-mono-quiet text-xs">
          <div className="flex items-center gap-2 rounded-lg border border-[#1E2533] bg-[#0A0C10] p-3">
            <Server className="h-4 w-4 shrink-0 text-[#34D399]" />
            <div>
              <div className="text-[10px] text-[#34D399]">HOST STACK</div>
              <div className="text-[#E6EAF2]">
                Ubuntu 26.04 LTS · Caddy + Tailscale Funnel · Bare-Metal Linux Host
              </div>
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {[
              ['Atomic Release Switcher', 'Staging verification -> Prod symlink + instant rollback'],
              ['Unified CLI Web UI', 'Browser control plane for headless tools'],
              ['systemd Timers', 'Scheduled verification & background jobs'],
              ['Cloudflare Edge', 'SSL termination, caching & RUM telemetry'],
            ].map(([title, sub]) => (
              <div key={title} className="rounded-lg border border-[#1E2533] bg-[#0A0C10] p-3">
                <div className="flex items-center gap-1.5 font-semibold text-[#E6EAF2]">
                  <GitBranch className="h-3 w-3 text-[#E06C44]" />
                  <span>{title}</span>
                </div>
                <div className="mt-1 text-[11px] text-[#9BA6B8]">{sub}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {visual.variant === 'streampulse-arch' && (
        <div className="mt-4 space-y-3 font-mono-quiet text-xs">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-[#1E2533] bg-[#0A0C10] p-3">
              <div className="text-[10px] text-[#E06C44]">01 // WEB &amp; iPHONE PWA</div>
              <div className="mt-1 font-semibold text-[#E6EAF2]">React 19 + hls.js / mpegts</div>
              <div className="mt-1 text-[11px] text-[#9BA6B8]">
                Workbox offline PWA · 14,000+ channels · EPG grid
              </div>
            </div>
            <div className="rounded-lg border border-[#1E2533] bg-[#0A0C10] p-3">
              <div className="text-[10px] text-[#34D399]">02 // ZERO-TRANSCODE PROXY</div>
              <div className="mt-1 font-semibold text-[#E6EAF2]">Fastify 5 + FFmpeg</div>
              <div className="mt-1 text-[11px] text-[#9BA6B8]">
                -c:v copy -c:a aac · SSRF guard · 401/403 token refresh
              </div>
            </div>
            <div className="rounded-lg border border-[#1E2533] bg-[#0A0C10] p-3">
              <div className="text-[10px] text-[#60A5FA]">03 // ANDROID &amp; GOOGLE TV</div>
              <div className="mt-1 font-semibold text-[#E6EAF2]">Kotlin + Media3 / libVLC</div>
              <div className="mt-1 text-[11px] text-[#9BA6B8]">
                Compose TV/Mobile · FrameRate match · HDMI AC-3/DTS
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-[#1E2533] bg-[#0A0C10] p-3">
            <div className="text-[10px] text-[#8D99AE]">TESTING &amp; PACKAGING</div>
            <div className="mt-1 text-[#E6EAF2]">
              Unified ProviderAdapter contract · 4 Kotlin unit test suites (Audio, FPS cadence,
              Reconnect, Mock)
            </div>
            <div className="mt-1 text-[11px] text-[#34D399]">
              Alpine Docker Compose + static PWA + GitHub Actions Android APK workflow
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
