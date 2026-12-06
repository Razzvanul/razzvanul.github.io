import { useEffect, useState } from 'react';
import { ArrowUpRight, FileCheck2, Link2, X } from 'lucide-react';

interface QaInspectBarProps {
  enabled: boolean;
  onClose: () => void;
  onOpenTargetBuilder?: () => void;
}

function getBreakpoint(width: number): string {
  if (width >= 1536) return '2xl';
  if (width >= 1280) return 'xl';
  if (width >= 1024) return 'lg';
  if (width >= 768) return 'md';
  if (width >= 640) return 'sm';
  return 'xs';
}

export function QaInspectBar({ enabled, onClose, onOpenTargetBuilder }: QaInspectBarProps) {
  const [viewport, setViewport] = useState({ w: 0, h: 0 });
  const [domNodes, setDomNodes] = useState(0);
  const [lcpMs, setLcpMs] = useState<string>('n/a');
  const [clsScore, setClsScore] = useState<string>('n/a');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [jsonLdValid, setJsonLdValid] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const updateLayoutMetrics = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
      setDomNodes(document.getElementsByTagName('*').length);
    };

    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReducedMotion(Boolean(motionQuery?.matches));

    const ldScript = document.querySelector('script[type="application/ld+json"]');
    let hasProfileSchema = false;
    if (ldScript?.textContent) {
      try {
        const parsed = JSON.parse(ldScript.textContent) as { '@type'?: string };
        hasProfileSchema = parsed['@type'] === 'ProfilePage';
      } catch {
        hasProfileSchema = false;
      }
    }
    setJsonLdValid(hasProfileSchema);

    updateLayoutMetrics();
    updateMotion();

    window.addEventListener('resize', updateLayoutMetrics, { passive: true });
    window.visualViewport?.addEventListener('resize', updateLayoutMetrics, { passive: true });
    motionQuery?.addEventListener?.('change', updateMotion);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => updateLayoutMetrics())
        : null;
    resizeObserver?.observe(document.documentElement);

    let lcpObserver: PerformanceObserver | null = null;
    let clsObserver: PerformanceObserver | null = null;

    if (typeof PerformanceObserver !== 'undefined') {
      try {
        lcpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const last = entries[entries.length - 1];
          if (last) {
            setLcpMs(`${Math.round(last.startTime)}ms`);
          }
        });
        lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
      } catch {
        setLcpMs('n/a');
      }

      try {
        let clsTotal = 0;
        clsObserver = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            const shift = entry as PerformanceEntry & {
              value?: number;
              hadRecentInput?: boolean;
            };
            if (!shift.hadRecentInput && typeof shift.value === 'number') {
              clsTotal += shift.value;
            }
          }
          setClsScore(clsTotal.toFixed(3));
        });
        clsObserver.observe({ type: 'layout-shift', buffered: true });
      } catch {
        setClsScore('n/a');
      }
    }

    const domTimer = window.setInterval(() => {
      updateLayoutMetrics();
    }, 500);

    return () => {
      window.removeEventListener('resize', updateLayoutMetrics);
      window.visualViewport?.removeEventListener('resize', updateLayoutMetrics);
      resizeObserver?.disconnect();
      motionQuery?.removeEventListener?.('change', updateMotion);
      lcpObserver?.disconnect();
      clsObserver?.disconnect();
      window.clearInterval(domTimer);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isLocalEnv =
    import.meta.env.DEV ||
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1';

  return (
    <aside
      aria-label="Live QA DOM and performance telemetry"
      className="no-print fixed right-4 bottom-4 left-4 z-40 mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-lg border border-[#2F3B52] bg-[#0A0C10]/95 px-3.5 py-2 font-mono-quiet text-[11px] text-[#9BA6B8] shadow-xl backdrop-blur-sm sm:left-auto"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <span className="font-semibold text-[#E06C44]">QA INSPECT</span>
        <span>
          Viewport:{' '}
          <strong className="text-[#E6EAF2]">
            {viewport.w}×{viewport.h} ({getBreakpoint(viewport.w)})
          </strong>
        </span>
        <span>
          LCP: <strong className="text-[#E6EAF2]">{lcpMs}</strong>
        </span>
        <span>
          CLS: <strong className="text-[#E6EAF2]">{clsScore}</strong>
        </span>
        <span>
          DOM: <strong className="text-[#E6EAF2]">{domNodes}</strong>
        </span>
        <span>
          Motion: <strong className="text-[#E6EAF2]">{reducedMotion ? 'reduced' : 'standard'}</strong>
        </span>
        <span>
          JSON-LD:{' '}
          <strong className={jsonLdValid ? 'text-[#34D399]' : 'text-[#E06C44]'}>
            {jsonLdValid ? 'PASS' : 'FAIL'}
          </strong>
        </span>
      </div>
      <div className="flex items-center gap-2">
        <a
          href="./reports/razvan-portfolio-qa-report.pdf"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded border border-[#34D399]/40 bg-[#11151D] px-2 py-1 text-[11px] text-[#34D399] transition hover:border-[#34D399]"
        >
          <FileCheck2 className="h-3 w-3" />
          QA Report (PDF)
          <ArrowUpRight className="h-2.5 w-2.5" />
        </a>
        {onOpenTargetBuilder && isLocalEnv && (
          <button
            type="button"
            onClick={onOpenTargetBuilder}
            className="inline-flex items-center gap-1 rounded border border-[#2F3B52] bg-[#11151D] px-2 py-1 text-[11px] text-[#E6EAF2] transition hover:border-[#E06C44] hover:text-[#E06C44]"
          >
            <Link2 className="h-3 w-3 text-[#E06C44]" />
            Target Links
          </button>
        )}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close QA Inspect bar"
          className="rounded border border-[#1E2533] p-1 text-[#8D99AE] transition hover:border-[#2F3B52] hover:text-[#E6EAF2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </aside>
  );
}
