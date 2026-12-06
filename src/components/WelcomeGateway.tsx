import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Copy, FileText, Github, Mail, Terminal } from 'lucide-react';
import {
  CONTRACT_MODE_LABELS,
  ContractModeId,
  EmployerTargetProfile,
} from '../data/employerTargets';
import { PORTFOLIO_DATA, ROLE_LENSES, RoleId, RoleLens } from '../data/portfolio';
import { AmbientBackdrop } from './AmbientBackdrop';
import { TargetHandshakeBanner } from './TargetHandshakeBanner';
import { Tooltip } from './Tooltip';

interface WelcomeGatewayProps {
  activeTarget?: EmployerTargetProfile | null;
  contractMode?: ContractModeId;
  onClearTarget?: () => void;
  onEnterRole: (roleId: RoleId) => void;
  onOpenCv: () => void;
  qaInspectOpen: boolean;
  onToggleQaInspect: () => void;
}

const HOVER_EXPAND_DELAY_MS = 240;

export function WelcomeGateway({
  activeTarget = null,
  contractMode = 'remote',
  onClearTarget,
  onEnterRole,
  onOpenCv,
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

        {/* Visual Role Cards — Hover Pause (~240ms) Smoothly Opens a Mini Extended View */}
        <section
          aria-label="Select the role you're hiring me for"
          className="hero-stagger-4 mt-10 sm:mt-11"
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
