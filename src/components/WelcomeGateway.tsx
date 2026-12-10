import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, FileCheck2, FileText, Github, Layers, Mail, Play, Terminal } from 'lucide-react';
import {
  CONTRACT_MODE_LABELS,
  ContractModeId,
  EmployerTargetProfile,
} from '../data/employerTargets';
import {
  PORTFOLIO_DATA,
  QA_SHOWCASE_REPORTS,
  ROLE_LENSES,
  RoleId,
  RoleLens,
} from '../data/portfolio';
import { AmbientBackdrop } from './AmbientBackdrop';
import { TargetHandshakeBanner } from './TargetHandshakeBanner';
import { Tooltip } from './Tooltip';

interface WelcomeGatewayProps {
  activeTarget?: EmployerTargetProfile | null;
  contractMode?: ContractModeId;
  onClearTarget?: () => void;
  onEnterRole: (roleId: RoleId) => void;
  onOpenProject: (projectId: string, roleId?: RoleId) => void;
  onBrowseSection: (section: 'projects' | 'gate', roleId?: RoleId) => void;
  onOpenCv: () => void;
  onOpenQuizazoDemo: () => void;
  qaInspectOpen: boolean;
  onToggleQaInspect: () => void;
}

const HOVER_EXPAND_DELAY_MS = 240;

export function WelcomeGateway({
  activeTarget = null,
  contractMode = 'remote',
  onClearTarget,
  onEnterRole,
  onOpenProject,
  onBrowseSection,
  onOpenCv,
  onOpenQuizazoDemo,
  qaInspectOpen,
  onToggleQaInspect,
}: WelcomeGatewayProps) {
  const { identity } = PORTFOLIO_DATA;
  const [previewRoleId, setPreviewRoleId] = useState<RoleId | null>(null);
  const [expandedCardId, setExpandedCardId] = useState<RoleId | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const emailTimerRef = useRef<number | null>(null);
  const hoverTimerRef = useRef<number | null>(null);
  const roleButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    return () => {
      if (emailTimerRef.current !== null) window.clearTimeout(emailTimerRef.current);
      if (hoverTimerRef.current !== null) window.clearTimeout(hoverTimerRef.current);
    };
  }, []);

  const activePreview: RoleLens | null =
    ROLE_LENSES.find((r) => r.id === previewRoleId) ?? null;

  const clearHoverTimer = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const handleCardMouseEnter = (roleId: RoleId) => {
    setPreviewRoleId(roleId);
    clearHoverTimer();
    hoverTimerRef.current = window.setTimeout(() => {
      setExpandedCardId(roleId);
    }, HOVER_EXPAND_DELAY_MS);
  };

  const handleCardMouseLeave = (roleId: RoleId) => {
    clearHoverTimer();
    setPreviewRoleId((curr) => (curr === roleId ? null : curr));
    setExpandedCardId((curr) => (curr === roleId ? null : curr));
  };

  const handleCardFocus = (roleId: RoleId) => {
    clearHoverTimer();
    setPreviewRoleId(roleId);
    setExpandedCardId(roleId);
  };

  const copyEmail = async () => {
    if (!navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(identity.email);
      setCopiedEmail(true);
      setAnnouncement('Email address copied to clipboard');
      if (emailTimerRef.current !== null) window.clearTimeout(emailTimerRef.current);
      emailTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCardKeyDown = (e: React.KeyboardEvent, currentIdx: number) => {
    let targetIdx: number | null = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      targetIdx = (currentIdx + 1) % ROLE_LENSES.length;
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      targetIdx = (currentIdx - 1 + ROLE_LENSES.length) % ROLE_LENSES.length;
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const chosen = ROLE_LENSES[currentIdx];
      if (chosen) onEnterRole(chosen.id);
      return;
    }

    if (targetIdx !== null) {
      e.preventDefault();
      const nextRole = ROLE_LENSES[targetIdx];
      handleCardFocus(nextRole.id);
      roleButtonRefs.current[nextRole.id]?.focus();
    }
  };

  return (
    <div className="no-print relative flex min-h-dvh flex-col overflow-x-hidden bg-[#0A0C10] text-[#E6EAF2]">
      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>

      {/* Atmospheric Full-Stage Visual Backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <img
          src="./art/bg-plexus.jpg"
          alt=""
          className="h-full w-full object-cover opacity-[0.22]"
        />
        <AmbientBackdrop
          src={
            activePreview
              ? activePreview.artworkSrc
              : (activeTarget?.backdropSrc ?? './art/landing-pillars.jpg')
          }
          fallbackSrc="./art/landing-pillars.jpg"
          videoSrc={activePreview ? activePreview.videoSrc : activeTarget?.videoSrc}
          opacityClass={activePreview ? 'opacity-[0.26]' : 'opacity-[0.30]'}
          overlayClass="from-[#0A0C10]/70 via-[#0A0C10]/75 to-[#0A0C10]"
        />
      </div>

      {/* Minimal Top Bar */}
      <header className="relative z-10 border-b border-[#1E2533]/60">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
            <span className="font-mono-quiet text-xs text-[#9BA6B8]">
              Cluj-Napoca, RO · EET (UTC+2) · English C2
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <a
              href={identity.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>

            <Tooltip
              label="Portfolio QA Inspect"
              detail="See the live DOM, viewport & Web Vitals checks I run on this site"
              align="end"
            >
              <button
                type="button"
                onClick={onToggleQaInspect}
                aria-pressed={qaInspectOpen}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono-quiet text-[11px] transition active:translate-y-[0.5px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44] ${
                  qaInspectOpen
                    ? 'border-[#E06C44] bg-[#E06C44]/15 text-[#E6EAF2]'
                    : 'border-[#1E2533] bg-[#11151D]/75 text-[#8D99AE] hover:border-[#2F3B52] hover:text-[#E6EAF2]'
                }`}
              >
                <Terminal className="h-3 w-3 text-[#E06C44]" />
                My QA Checks
              </button>
            </Tooltip>
          </div>
        </div>
      </header>

      {/* Personal, Human, Individual Candidate Hero + Delayed-Hover Expanding Role Cards */}
      <main className="relative z-10 mx-auto flex w-full max-w-5xl min-w-0 flex-1 flex-col justify-center px-5 py-10 sm:px-8 sm:py-14">
        <section className="max-w-2xl space-y-4">
          <p
            style={activeTarget ? { color: activeTarget.accentColor } : undefined}
            className="hero-stagger-1 font-mono-quiet text-xs tracking-wider text-[#E06C44]"
          >
            {activeTarget
              ? `Tailored for ${activeTarget.name} · ${CONTRACT_MODE_LABELS[contractMode]}`
              : CONTRACT_MODE_LABELS[contractMode]}
          </p>
          <h1 className="hero-stagger-2 font-display text-4xl leading-[1.08] font-bold text-[#E6EAF2] sm:text-5xl">
            {identity.name}
            <span className="mt-2 block text-2xl font-medium text-[#9BA6B8] sm:text-3xl">
              I find the hard bugs early—and build the tools my team needs.
            </span>
          </h1>
          <p className="hero-stagger-3 max-w-xl text-sm leading-relaxed text-[#9BA6B8] sm:text-base">
            I’ve spent 6 years testing AAA &amp; live-ops games (PC, Nintendo Switch, PS4/PS5, Xbox
            &amp; Mobile) — promoted to Senior QA at Scopely (Monopoly GO!) and Tencent. I built
            Python/JS dashboards that saved my team ~8 hours a day, and solo-built{' '}
            <span className="font-medium text-[#E6EAF2]">quizazo.app</span> with 9 Playwright
            suites.
          </p>

          {/* Fast Employer Actions */}
          <div className="hero-stagger-3 flex flex-wrap items-center gap-2.5 pt-2">
            <button type="button" onClick={onOpenCv} className="btn-primary">
              <FileText className="h-3.5 w-3.5" />
              Download / Print CV
            </button>
            <button
              type="button"
              onClick={() => onBrowseSection('projects')}
              className="btn-secondary border-[#E06C44]/40 hover:border-[#E06C44]"
            >
              <Layers className="h-3.5 w-3.5 text-[#E06C44]" />
              Shipped Projects (5)
            </button>
            <a href={`mailto:${identity.email}`} className="btn-secondary">
              <Mail className="h-3.5 w-3.5 text-[#E06C44]" />
              Email Me
            </a>
            <Tooltip label={identity.email} detail="Click to copy email address" align="start">
              <button type="button" onClick={copyEmail} className="btn-secondary">
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 text-[#34D399]" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[#8D99AE]" />
                )}
                {copiedEmail ? 'Email Copied' : identity.email}
              </button>
            </Tooltip>
          </div>
        </section>

        {activeTarget && onClearTarget && (
          <div className="mt-8">
            <TargetHandshakeBanner
              key={activeTarget.slug}
              target={activeTarget}
              contractMode={contractMode}
              onEnterRecommendedRole={() => onEnterRole(activeTarget.recommendedRoleId)}
              onClearTarget={onClearTarget}
            />
          </div>
        )}

        {/* Tangible Proof & Shipped Projects Directly Accessible from Home */}
        <section
          id="home-projects"
          aria-label="Shipped projects and QA showcase reports"
          className="hero-stagger-4 mt-8 sm:mt-9"
        >
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-mono-quiet text-xs font-semibold uppercase tracking-wider text-[#E6EAF2]">
              Tangible Proof · Projects &amp; QA Showcase Reports
            </h2>
            <button
              type="button"
              onClick={() => onBrowseSection('projects')}
              className="inline-flex items-center gap-1 font-mono-quiet text-xs text-[#E06C44] transition hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
            >
              View all 5 builds &amp; schematics
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
            {QA_SHOWCASE_REPORTS.map((item) => (
              <article
                key={item.id}
                className="flex min-w-0 flex-col justify-between gap-3 rounded-xl border border-[#1E2533] bg-[#11151D]/85 p-4 transition hover:border-[#2F3B52]"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-quiet text-[10px] font-medium text-[#8D99AE]">
                      {item.targetLabel}
                    </span>
                    <span
                      className={`rounded border px-1.5 py-0.5 font-mono-quiet text-[10px] ${
                        item.badge === 'LIVE PROJECT' || item.badge === 'SELF-VERIFIED'
                          ? 'border-[#34D399]/30 bg-[#34D399]/10 text-[#34D399]'
                          : 'border-[#2F3B52] bg-[#0A0C10] text-[#9BA6B8]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-sm font-semibold text-[#E6EAF2]">
                    {item.projectTitle}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#9BA6B8]">{item.summary}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 border-t border-[#1E2533]/80 pt-2.5 text-[11px]">
                  {item.projectId ? (
                    <button
                      type="button"
                      onClick={() => onOpenProject(item.projectId!, item.recommendedRoleId)}
                      className="inline-flex items-center gap-1 rounded-md border border-[#E06C44]/50 bg-[#E06C44]/10 px-2.5 py-1 font-medium text-[#E6EAF2] transition hover:bg-[#E06C44]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
                    >
                      Architecture
                      <ArrowRight className="h-3 w-3 text-[#E06C44]" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onBrowseSection('gate', item.recommendedRoleId)}
                      className="inline-flex items-center gap-1 rounded-md border border-[#E06C44]/50 bg-[#E06C44]/10 px-2.5 py-1 font-medium text-[#E6EAF2] transition hover:bg-[#E06C44]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
                    >
                      Release Gate
                      <ArrowRight className="h-3 w-3 text-[#E06C44]" />
                    </button>
                  )}

                  <a
                    href={item.pdfPath}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-[#2F3B52] bg-[#0A0C10]/85 px-2.5 py-1 font-mono-quiet text-[#E6EAF2] transition hover:border-[#34D399]/60 hover:text-[#34D399] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
                  >
                    <FileCheck2 className="h-3 w-3 text-[#34D399]" />
                    QA PDF
                  </a>

                  {item.demoLabel && (
                    <button
                      type="button"
                      onClick={onOpenQuizazoDemo}
                      className="inline-flex items-center gap-1 rounded-md border border-[#2F3B52] bg-[#0A0C10]/85 px-2.5 py-1 font-mono-quiet text-[#E6EAF2] transition hover:border-[#f97316] hover:text-[#f97316] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f97316]"
                    >
                      <Play className="h-3 w-3 text-[#f97316]" />
                      {item.demoLabel}
                    </button>
                  )}

                  {item.externalUrl && item.projectId && (
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="ml-auto inline-flex items-center gap-0.5 font-mono-quiet text-[#9BA6B8] transition hover:text-[#E6EAF2]"
                    >
                      Live
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* 1-Click Direct Jump Chips for Additional Builds & NDA Tooling */}
          <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
            <span className="font-mono-quiet text-[#8D99AE]">More builds:</span>
            <button
              type="button"
              onClick={() => onOpenProject('quizazo-qa-suite', 'sdet')}
              className="rounded-md border border-[#1E2533] bg-[#11151D]/70 px-2.5 py-1 font-mono-quiet text-[#9BA6B8] transition hover:border-[#E06C44]/60 hover:text-[#E6EAF2]"
            >
              Playwright 9-Suite Gate →
            </button>
            <button
              type="button"
              onClick={() => onOpenProject('live-events-manager', 'liveops-ops')}
              className="rounded-md border border-[#1E2533] bg-[#11151D]/70 px-2.5 py-1 font-mono-quiet text-[#9BA6B8] transition hover:border-[#E06C44]/60 hover:text-[#E6EAF2]"
            >
              Scopely Live Events Manager (~8h/d saved) →
            </button>
            <button
              type="button"
              onClick={() => onOpenProject('homelab-cli-hub', 'devex-tools')}
              className="rounded-md border border-[#1E2533] bg-[#11151D]/70 px-2.5 py-1 font-mono-quiet text-[#9BA6B8] transition hover:border-[#E06C44]/60 hover:text-[#E6EAF2]"
            >
              Ubuntu 26.04 LTS Atomic Release Hub →
            </button>
          </div>
        </section>

        {/* Visual Role Cards — Hover Pause (~240ms) Smoothly Opens a Mini Extended View */}
        <section
          aria-label="Select the role you're hiring me for"
          className="hero-stagger-4 mt-9 sm:mt-10"
        >
          <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-mono-quiet text-xs font-semibold uppercase tracking-wider text-[#E6EAF2]">
              Select the role you’re hiring me for
            </h2>
            <button
              type="button"
              onClick={() => onEnterRole(activeTarget?.recommendedRoleId ?? 'sdet')}
              className="inline-flex items-center gap-1 font-mono-quiet text-xs text-[#E06C44] transition hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
            >
              Browse full portfolio
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          <div className="grid grid-cols-1 items-start gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {ROLE_LENSES.map((role, idx) => {
              const isHighlighted = previewRoleId === role.id;
              const isExpanded = expandedCardId === role.id;
              const isTargetMatch = activeTarget?.recommendedRoleId === role.id;
              return (
                <button
                  key={role.id}
                  ref={(el) => {
                    roleButtonRefs.current[role.id] = el;
                  }}
                  type="button"
                  onMouseEnter={() => handleCardMouseEnter(role.id)}
                  onMouseLeave={() => handleCardMouseLeave(role.id)}
                  onFocus={() => handleCardFocus(role.id)}
                  onBlur={() => handleCardMouseLeave(role.id)}
                  onClick={() => onEnterRole(role.id)}
                  onKeyDown={(e) => handleCardKeyDown(e, idx)}
                  aria-current={isHighlighted ? 'true' : undefined}
                  aria-expanded={isExpanded}
                  style={
                    isTargetMatch && !isExpanded && activeTarget
                      ? { borderColor: `${activeTarget.accentColor}73` }
                      : undefined
                  }
                  className={`group relative flex min-h-[124px] min-w-0 flex-col justify-between overflow-hidden rounded-xl border p-4 text-left transition-[border-color,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none active:translate-y-[0.5px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44] ${
                    isExpanded
                      ? 'border-[#E06C44]/80 bg-[#11151D]/95 shadow-lg shadow-black/40'
                      : isHighlighted
                        ? 'border-[#2F3B52] bg-[#11151D]/85'
                        : 'border-[#1E2533] bg-[#11151D]/75 hover:border-[#2F3B52]'
                  }`}
                >
                  <AmbientBackdrop
                    src={role.artworkSrc}
                    fallbackSrc={role.artworkFallbackSrc}
                    opacityClass={
                      isExpanded
                        ? 'opacity-[0.34]'
                        : isHighlighted
                          ? 'opacity-[0.26]'
                          : 'opacity-[0.16] group-hover:opacity-[0.26]'
                    }
                    overlayClass="from-[#0A0C10]/30 via-[#0A0C10]/75 to-[#0A0C10]/95"
                  />

                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-quiet text-[11px] font-semibold text-[#E06C44]">
                        {role.index}
                      </span>
                      {isTargetMatch && activeTarget && (
                        <span
                          style={{
                            borderColor: `${activeTarget.accentColor}66`,
                            color: activeTarget.accentColor,
                          }}
                          className="rounded border bg-[#0A0C10]/85 px-1.5 py-0.5 font-mono-quiet text-[9px] font-semibold uppercase tracking-wider"
                        >
                          Recommended
                        </span>
                      )}
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 transition-transform duration-300 ${
                        isExpanded || isHighlighted
                          ? 'translate-x-0.5 text-[#E06C44]'
                          : 'text-[#8D99AE] group-hover:translate-x-0.5 group-hover:text-[#E6EAF2]'
                      }`}
                    />
                  </div>

                  <div className="relative z-10 mt-4 space-y-1">
                    <h3 className="font-display text-base font-semibold text-[#E6EAF2]">
                      {role.shortLabel}
                    </h3>
                    <p className="text-xs text-[#9BA6B8] sm:line-clamp-1">{role.subtitle}</p>
                  </div>

                  {/* Slow Delayed Inline Extended View */}
                  <div
                    className={`relative z-10 grid transition-[grid-template-rows,opacity,margin] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      isExpanded ? 'mt-3 grid-rows-[1fr] opacity-100' : 'mt-0 grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="border-t border-[#2F3B52]/70 pt-3 text-xs leading-relaxed text-[#E6EAF2]/90">
                        {role.welcomePitch}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#1E2533]/70 pt-4 font-mono-quiet text-[11px] text-[#8D99AE]">
            <span>Open to Remote · Part-Time, Project-Based &amp; Full-Time (Tencent contract runs through Mar 2027)</span>
            <span>{identity.languages}</span>
          </div>
        </section>
      </main>
    </div>
  );
}
