import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, FileText, Github, Mail, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA, ROLE_LENSES, RoleId, RoleLens } from '../data/portfolio';
import { AmbientBackdrop } from './AmbientBackdrop';
import { Tooltip } from './Tooltip';

interface WelcomeGatewayProps {
  onEnterRole: (roleId: RoleId) => void;
  onOpenCv: () => void;
  qaInspectOpen: boolean;
  onToggleQaInspect: () => void;
}

const HOVER_EXPAND_DELAY_MS = 240;

export function WelcomeGateway({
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
          src={activePreview ? activePreview.artworkSrc : './art/landing-pillars.jpg'}
          fallbackSrc="./art/landing-pillars.jpg"
          videoSrc={activePreview?.videoSrc}
          opacityClass={activePreview ? 'opacity-[0.26]' : 'opacity-[0.30]'}
          overlayClass="from-[#0A0C10]/70 via-[#0A0C10]/75 to-[#0A0C10]"
        />
      </div>

      {/* Minimal Top Bar */}
      <header className="relative z-10 border-b border-[#1E2533]/60">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
            <span className="font-mono-quiet text-xs text-[#9BA6B8]">
              Cluj-Napoca, RO · Remote / Hybrid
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

            <Tooltip label={identity.email} detail="Click to copy email address" align="end">
              <button
                type="button"
                onClick={copyEmail}
                className="btn-ghost"
              >
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 text-[#34D399]" />
                ) : (
                  <Mail className="h-3.5 w-3.5" />
                )}
                {copiedEmail ? 'Copied' : 'Email'}
              </button>
            </Tooltip>

            <button
              type="button"
              onClick={onOpenCv}
              className="btn-secondary"
            >
              <FileText className="h-3.5 w-3.5 text-[#E06C44]" />
              CV / PDF
            </button>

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
              QA Inspect
            </button>
          </div>
        </div>
      </header>

      {/* Personal, Human, Emotional Hero + Delayed-Hover Expanding Role Cards */}
      <main className="relative z-10 mx-auto flex w-full max-w-5xl min-w-0 flex-1 flex-col justify-center px-5 py-10 sm:px-8 sm:py-14">
        <section className="max-w-2xl space-y-4">
          <p className="hero-stagger-1 font-mono-quiet text-xs tracking-wider text-[#E06C44]">
            Hi, I’m {identity.name} · 6 Years in Games, QA &amp; Building Things
          </p>
          <h1 className="hero-stagger-2 font-display text-4xl leading-[1.08] font-bold text-[#E6EAF2] sm:text-5xl">
            {identity.name}
            <span className="mt-2 block text-2xl font-medium text-[#9BA6B8] sm:text-3xl">
              Breaking games and systems early. Building products from zero.
            </span>
          </h1>
          <p className="hero-stagger-3 max-w-xl text-sm leading-relaxed text-[#9BA6B8] sm:text-base">
            Six years testing AAA &amp; multi-platform games (PC, Switch, Consoles, Mobile) at
            Electronic Arts, Snoopgame &amp; Tencent, automating Monopoly GO! live-ops tooling,
            and building ~9 web apps and PoCs including{' '}
            <span className="font-medium text-[#E6EAF2]">quizazo.app</span>.
          </p>
        </section>

        {/* Visual Role Cards — Hover Pause (~240ms) Smoothly Opens a Mini Extended View */}
        <section aria-label="Choose a focus area" className="hero-stagger-4 mt-10 sm:mt-12">
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-quiet text-[11px] uppercase tracking-widest text-[#8D99AE]">
              Pick a perspective
            </span>
            <span className="font-mono-quiet text-[11px] text-[#8D99AE]">
              Hover briefly to peek · Click to enter
            </span>
          </div>

          <div className="grid grid-cols-1 items-start gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {ROLE_LENSES.map((role, idx) => {
              const isHighlighted = previewRoleId === role.id;
              const isExpanded = expandedCardId === role.id;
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
                    <span className="font-mono-quiet text-[11px] font-semibold text-[#E06C44]">
                      {role.index}
                    </span>
                    <ArrowRight
                      className={`h-4 w-4 transition-transform duration-300 ${
                        isExpanded || isHighlighted
                          ? 'translate-x-0.5 text-[#E06C44]'
                          : 'text-[#8D99AE] group-hover:translate-x-0.5 group-hover:text-[#E6EAF2]'
                      }`}
                    />
                  </div>

                  <div className="relative z-10 mt-4 space-y-1">
                    <h2 className="font-display text-base font-semibold text-[#E6EAF2]">
                      {role.shortLabel}
                    </h2>
                    <p className="line-clamp-1 text-xs text-[#9BA6B8]">{role.subtitle}</p>
                  </div>

                  {/* Slow Delayed Inline Extended View */}
                  <div
                    className={`relative z-10 grid transition-[grid-template-rows,opacity,margin] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      isExpanded ? 'mt-3 grid-rows-[1fr] opacity-100' : 'mt-0 grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="space-y-2.5 border-t border-[#2F3B52]/70 pt-3">
                        <p className="text-xs leading-relaxed text-[#E6EAF2]/90">
                          {role.welcomePitch}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {role.proofPoints.slice(0, 2).map((pt) => (
                            <span
                              key={pt}
                              className="rounded border border-[#2F3B52]/80 bg-[#0A0C10]/85 px-1.5 py-0.5 font-mono-quiet text-[10px] text-[#9BA6B8]"
                            >
                              {pt}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-1 font-mono-quiet text-[11px] font-medium text-[#E06C44]">
                          <span>Open {role.shortLabel} view</span>
                          <ArrowRight className="h-3 w-3" />
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#1E2533]/70 pt-4 font-mono-quiet text-[11px] text-[#8D99AE]">
            <span>Every view shares the same verified history, schematics, and tailored CV.</span>
            <span>{identity.languages}</span>
          </div>
        </section>
      </main>
    </div>
  );
}
