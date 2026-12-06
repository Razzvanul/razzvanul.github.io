import { useId, useState } from 'react';
import { ArrowUpRight, CheckCircle2, FileCheck2, ShieldAlert, Terminal } from 'lucide-react';
import { QA_SHOWCASE_REPORTS } from '../data/portfolio';
import { RELEASE_GATE_DATA } from '../data/releaseGate';

type GateTab = 'playwright' | 'guards';

export function QaReleaseGate({ defaultTab = 'playwright' }: { defaultTab?: GateTab }) {
  const [activeTab, setActiveTab] = useState<GateTab>(defaultTab);
  const [guardId, setGuardId] = useState<'fail' | 'pass'>('fail');
  const baseId = useId();

  const activeGuard =
    RELEASE_GATE_DATA.buildGuards.find((g) => g.id === guardId) ?? RELEASE_GATE_DATA.buildGuards[0];

  return (
    <div className="overflow-hidden rounded-xl border border-[#1E2533] bg-[#11151D]">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E2533] px-4 py-3">
        <div className="flex items-center gap-2 font-mono-quiet text-xs text-[#E6EAF2]">
          <Terminal className="h-3.5 w-3.5 text-[#E06C44]" />
          <span>RELEASE GATE // {RELEASE_GATE_DATA.target}</span>
        </div>
        <span className="rounded border border-[#34D399]/30 bg-[#34D399]/10 px-2 py-0.5 font-mono-quiet text-[11px] font-medium text-[#34D399]">
          9/9 SUITES PASS · {RELEASE_GATE_DATA.budget}
        </span>
      </div>

      {/* Pipeline & Tabs */}
      <div className="border-b border-[#1E2533] bg-[#0D1017] px-4 py-3">
        <p className="font-mono-quiet text-[11px] leading-relaxed text-[#8D99AE]">
          {RELEASE_GATE_DATA.pipeline}
        </p>

        <div
          role="tablist"
          aria-label="Release gate inspection views"
          className="mt-3 flex flex-wrap gap-1.5"
        >
          <button
            id={`${baseId}-tab-playwright`}
            type="button"
            role="tab"
            aria-selected={activeTab === 'playwright'}
            aria-controls={`${baseId}-panel-playwright`}
            onClick={() => setActiveTab('playwright')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44] ${
              activeTab === 'playwright'
                ? 'bg-[#E06C44] font-semibold text-[#0A0C10]'
                : 'border border-[#1E2533] bg-[#11151D] text-[#9BA6B8] hover:border-[#2F3B52] hover:text-[#E6EAF2]'
            }`}
          >
            Playwright Gate (9 Suites)
          </button>
          <button
            id={`${baseId}-tab-guards`}
            type="button"
            role="tab"
            aria-selected={activeTab === 'guards'}
            aria-controls={`${baseId}-panel-guards`}
            onClick={() => setActiveTab('guards')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44] ${
              activeTab === 'guards'
                ? 'bg-[#E06C44] font-semibold text-[#0A0C10]'
                : 'border border-[#1E2533] bg-[#11151D] text-[#9BA6B8] hover:border-[#2F3B52] hover:text-[#E6EAF2]'
            }`}
          >
            Build Guards (verify_facts.py)
          </button>
        </div>
      </div>

      {/* Tab Panels */}
      {activeTab === 'playwright' ? (
        <div
          id={`${baseId}-panel-playwright`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-playwright`}
          className="divide-y divide-[#1E2533]"
        >
          {RELEASE_GATE_DATA.suites.map((suite) => (
            <div
              key={suite.file}
              className="grid gap-1.5 px-4 py-3 text-xs sm:grid-cols-[155px_1fr_auto] sm:items-center sm:gap-4"
            >
              <div className="font-mono-quiet font-medium text-[#E6EAF2]">{suite.file}</div>
              <div className="min-w-0 space-y-0.5">
                <div className="text-[#9BA6B8]">{suite.scope}</div>
                <div className="font-mono-quiet text-[11px] text-[#8D99AE]">
                  {suite.viewports} · {suite.assertions}
                </div>
              </div>
              <div className="justify-self-start sm:justify-self-end">
                <span className="inline-flex items-center gap-1 rounded border border-[#34D399]/30 bg-[#34D399]/10 px-2 py-0.5 font-mono-quiet text-[10px] font-medium text-[#34D399]">
                  <CheckCircle2 className="h-3 w-3" />
                  {suite.status}
                </span>
              </div>
            </div>
          ))}

          <div className="bg-[#0D1017] px-4 py-3 text-xs text-[#8D99AE]">
            {RELEASE_GATE_DATA.availabilityNote}
          </div>
        </div>
      ) : (
        <div
          id={`${baseId}-panel-guards`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-guards`}
          className="space-y-3 p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {RELEASE_GATE_DATA.buildGuards.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => setGuardId(sample.id)}
                  className={`rounded-md px-2.5 py-1 font-mono-quiet text-[11px] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44] ${
                    guardId === sample.id
                      ? 'border border-[#2F3B52] bg-[#181E29] font-medium text-[#E6EAF2]'
                      : 'border border-[#1E2533] text-[#8D99AE] hover:text-[#E6EAF2]'
                  }`}
                >
                  {sample.label}
                </button>
              ))}
            </div>

            <span
              className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono-quiet text-[11px] font-medium ${
                activeGuard.exitCode === 0
                  ? 'border-[#34D399]/30 bg-[#34D399]/10 text-[#34D399]'
                  : 'border-[#E06C44]/40 bg-[#E06C44]/10 text-[#E06C44]'
              }`}
            >
              {activeGuard.exitCode === 0 ? (
                <CheckCircle2 className="h-3 w-3" />
              ) : (
                <ShieldAlert className="h-3 w-3" />
              )}
              {activeGuard.statusLabel}
            </span>
          </div>

          <div className="overflow-x-auto rounded-lg border border-[#1E2533] bg-[#0A0C10] p-3.5 font-mono-quiet text-xs leading-relaxed">
            <div className="text-[#8D99AE]">$ {activeGuard.command}</div>
            <div className="mt-2 space-y-1">
              {activeGuard.logs.map((line) => (
                <div
                  key={line}
                  className={
                    line.includes('ERROR:') || line.includes('ABORTED:')
                      ? 'text-[#E06C44]'
                      : line.includes('Ready') || line.includes('0 duplicate')
                        ? 'text-[#34D399]'
                        : 'text-[#9BA6B8]'
                  }
                >
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Showcase QA Reports Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1E2533] bg-[#0D1017] px-4 py-2.5 text-[11px]">
        <span className="font-mono-quiet text-[#8D99AE]">QA Showcase Reports (PDF):</span>
        <div className="flex flex-wrap items-center gap-2">
          {QA_SHOWCASE_REPORTS.map((rep) => (
            <a
              key={rep.id}
              href={rep.pdfPath}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded border border-[#1E2533] bg-[#11151D] px-2 py-0.5 font-mono-quiet text-[#9BA6B8] transition hover:border-[#34D399]/60 hover:text-[#34D399]"
            >
              <FileCheck2 className="h-3 w-3 text-[#34D399]" />
              {rep.projectTitle.split(' ')[0]}
              <ArrowUpRight className="h-2.5 w-2.5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
