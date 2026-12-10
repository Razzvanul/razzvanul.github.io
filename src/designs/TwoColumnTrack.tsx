import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Download,
  FileCheck2,
  FileCode2,
  FileText,
  Github,
  Layers,
  Mail,
  Play,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { NdaDossierBlock } from '../components/NdaDossierBlock';
import { DrawerProjectPayload, ProjectDrawer } from '../components/ProjectDrawer';
import { QaReleaseGate } from '../components/QaReleaseGate';
import { TargetHandshakeBanner } from '../components/TargetHandshakeBanner';
import { Tooltip } from '../components/Tooltip';
import {
  ContractModeId,
  EmployerTargetProfile,
} from '../data/employerTargets';
import {
  PORTFOLIO_DATA,
  PlatformTag,
  ProjectCategory,
  ProofTarget,
  ROLE_LENSES,
  RoleId,
  RoleLens,
  SkillEvidence,
  buildAtsPlainTextCv,
} from '../data/portfolio';

type SectionId = 'about' | 'gate' | 'experience' | 'projects' | 'skills';
type SkillCategory = SkillEvidence['category'];

const NAV_ZONES: { id: SectionId; label: string; shortLabel: string }[] = [
  { id: 'about', label: 'Availability & Platforms', shortLabel: 'Platforms' },
  { id: 'gate', label: 'How I Verify Releases', shortLabel: 'QA Process' },
  { id: 'experience', label: 'Work Experience', shortLabel: 'Experience' },
  { id: 'projects', label: 'Tools & Products I Built', shortLabel: 'Projects' },
  { id: 'skills', label: 'Skills & Proof', shortLabel: 'Skills' },
];

const JOB_ARTWORK: Record<string, string> = {
  tencent: './art/role-ar-camera.jpg',
  'scopely-snoopgame': './art/role-perf.jpg',
  'snoopgame-cross': './art/role-sdet.jpg',
  ea: './art/role-game-qa.jpg',
  pentalog: './art/bg-nodes-flow.jpg',
};

const PROJECT_ARTWORK: Record<string, string> = {
  'quizazo-qa-suite': './art/role-sdet.jpg',
  'live-events-manager': './art/card-gpu-profiler.jpg',
  'homelab-cli-hub': './art/role-app-builder.jpg',
  streampulse: './art/role-game-dev.jpg',
};

const SKILL_CATEGORY_ARTWORK: Record<SkillCategory, string> = {
  'QA & Verification': './art/bg-shield.jpg',
  'Code & Automation': './art/card-python-validator.jpg',
  'Systems & Infra': './art/card-offline-cache.jpg',
  'AI-First Workflow': './art/role-ai-workflow.jpg',
};

interface TwoColumnTrackProps {
  activeLens: RoleLens;
  activeTarget?: EmployerTargetProfile | null;
  contractMode?: ContractModeId;
  onClearTarget?: () => void;
  onBackToRoles: () => void;
  onSelectRole: (roleId: RoleId) => void;
  drawerProjectId: string | null;
  onChangeDrawerProject: (projectId: string | null) => void;
  initialSection?: 'projects' | 'gate' | null;
  onConsumedInitialSection?: () => void;
  onOpenCv: () => void;
  onOpenQuizazoDemo: () => void;
  qaInspectOpen: boolean;
  onToggleQaInspect: () => void;
}

export function TwoColumnTrack({
  activeLens,
  activeTarget = null,
  contractMode = 'remote',
  onClearTarget,
  onBackToRoles,
  onSelectRole,
  drawerProjectId,
  onChangeDrawerProject,
  initialSection = null,
  onConsumedInitialSection,
  onOpenCv,
  onOpenQuizazoDemo,
  qaInspectOpen,
  onToggleQaInspect,
}: TwoColumnTrackProps) {
  const {
    identity,
    platformMastery,
    featuredProject,
    builtProjects,
    skillEvidence,
    experience,
  } = PORTFOLIO_DATA;

  const [activeSection, setActiveSection] = useState<SectionId>('about');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [gateOpen, setGateOpen] = useState(() => initialSection === 'gate');
  const [expFilter, setExpFilter] = useState<'All' | PlatformTag>(
    () => activeTarget?.defaultExpFilter ?? activeLens.defaultExpFilter,
  );
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('All');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);
  const [expandedJobId, setExpandedJobId] = useState<string | null>(
    () => activeTarget?.defaultExpandedJobId ?? activeLens.defaultExpandedJobId,
  );
  const [skillFilter, setSkillFilter] = useState<'All' | SkillCategory>('All');
  const [openSkillCategories, setOpenSkillCategories] = useState<SkillCategory[]>([
    activeLens.skillCategoryOrder[0] ?? 'QA & Verification',
  ]);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [pendingScrollTarget, setPendingScrollTarget] = useState<ProofTarget | null>(null);
  const [copiedAts, setCopiedAts] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const highlightTimerRef = useRef<number | null>(null);
  const atsTimerRef = useRef<number | null>(null);
  const emailTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setExpFilter(activeTarget?.defaultExpFilter ?? activeLens.defaultExpFilter);
    setExpandedJobId(activeTarget?.defaultExpandedJobId ?? activeLens.defaultExpandedJobId);
    setExpandedProjectId(null);
    setProjectFilter('All');
    setSkillFilter('All');
    setOpenSkillCategories([activeLens.skillCategoryOrder[0] ?? 'QA & Verification']);
  }, [activeLens, activeTarget]);

  useEffect(() => {
    if (!initialSection) return;
    if (initialSection === 'gate') setGateOpen(true);
    const raf1 = window.requestAnimationFrame(() => {
      const targetEl = document.getElementById(initialSection);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      onConsumedInitialSection?.();
    });
    return () => window.cancelAnimationFrame(raf1);
  }, [initialSection, onConsumedInitialSection]);

  const orderedBuiltProjects = useMemo(() => {
    return [...builtProjects].sort((a, b) => {
      const ai = activeLens.projectOrder.indexOf(a.id);
      const bi = activeLens.projectOrder.indexOf(b.id);
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    });
  }, [builtProjects, activeLens]);

  const drawerCatalog: DrawerProjectPayload[] = useMemo(
    () => [
      {
        id: featuredProject.id,
        title: `${featuredProject.name} (${featuredProject.domain})`,
        subtitle: featuredProject.tagline,
        url: featuredProject.url,
        qaReportPdf: featuredProject.qaReportPdf,
        stack: ['Vanilla JS', 'Python Build', 'Playwright', 'Caddy', 'Tailscale', 'Cloudflare'],
        deepDive: featuredProject.deepDive,
      },
      ...orderedBuiltProjects.map((p) => ({
        id: p.id,
        title: p.name,
        subtitle: `${p.status} · ${p.kind}`,
        url: p.url,
        qaReportPdf: p.qaReportPdf,
        stack: p.stack,
        deepDive: p.deepDive,
      })),
    ],
    [featuredProject, orderedBuiltProjects],
  );

  const activeDrawerIdx = drawerCatalog.findIndex((p) => p.id === drawerProjectId);
  const activeDrawerProject = activeDrawerIdx >= 0 ? drawerCatalog[activeDrawerIdx] : null;

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current !== null) window.clearTimeout(highlightTimerRef.current);
      if (atsTimerRef.current !== null) window.clearTimeout(atsTimerRef.current);
      if (emailTimerRef.current !== null) window.clearTimeout(emailTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const sectionEls = NAV_ZONES.map((z) => document.getElementById(z.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.01, rootMargin: '160px 0px' },
    );

    sectionEls.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) {
        el.classList.add('is-visible');
      }
      revealObserver.observe(el);
    });

    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollProgress(pct);

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection(NAV_ZONES[NAV_ZONES.length - 1].id);
        return;
      }

      const anchorY = window.innerHeight * 0.28;
      let current: SectionId = NAV_ZONES[0].id;
      for (const el of sectionEls) {
        if (el.getBoundingClientRect().top <= anchorY) {
          current = el.id as SectionId;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      revealObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [activeLens.id]);

  useEffect(() => {
    if (!pendingScrollTarget) return;

    const domId =
      pendingScrollTarget.type === 'project'
        ? `build-${pendingScrollTarget.id}`
        : `exp-${pendingScrollTarget.id}`;

    let raf1 = 0;
    let raf2 = 0;

    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        const el = document.getElementById(domId);
        if (el) {
          const targetTop =
            el.getBoundingClientRect().top + window.scrollY - Math.round(window.innerHeight * 0.22);
          window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
        }
        setHighlightedId(domId);
        if (highlightTimerRef.current !== null) window.clearTimeout(highlightTimerRef.current);
        highlightTimerRef.current = window.setTimeout(() => setHighlightedId(null), 1800);
        setPendingScrollTarget(null);
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [pendingScrollTarget, projectFilter, expFilter]);

  const filteredExperience = useMemo(
    () =>
      expFilter === 'All'
        ? experience
        : experience.filter((job) => job.platforms.includes(expFilter)),
    [experience, expFilter],
  );

  const filteredProjects = useMemo(
    () =>
      projectFilter === 'All'
        ? orderedBuiltProjects
        : orderedBuiltProjects.filter((p) => p.category === projectFilter),
    [orderedBuiltProjects, projectFilter],
  );

  const skillCategoriesToShow = useMemo(() => {
    const order = activeLens.skillCategoryOrder;
    return skillFilter === 'All' ? order : order.filter((c) => c === skillFilter);
  }, [activeLens, skillFilter]);

  const toggleSkillCategory = (cat: SkillCategory) => {
    setOpenSkillCategories((curr) =>
      curr.includes(cat) ? curr.filter((c) => c !== cat) : [...curr, cat],
    );
  };

  const handlePlatformPillClick = (tag: PlatformTag) => {
    setExpFilter(tag);
    const firstMatch = experience.find((job) => job.platforms.includes(tag));
    if (firstMatch) setExpandedJobId(firstMatch.id);
    document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const jumpToProofTarget = (target: ProofTarget) => {
    if (target.type === 'project') {
      setProjectFilter('All');
      if (target.id !== featuredProject.id) {
        setExpandedProjectId(target.id);
      }
    } else {
      setExpFilter('All');
      setExpandedJobId(target.id);
    }
    setPendingScrollTarget(target);
  };

  const copyAts = async () => {
    if (!navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(buildAtsPlainTextCv(activeLens));
      setCopiedAts(true);
      setAnnouncement('ATS plain-text CV copied to clipboard');
      if (atsTimerRef.current !== null) window.clearTimeout(atsTimerRef.current);
      atsTimerRef.current = window.setTimeout(() => setCopiedAts(false), 1800);
    } catch {
      setCopiedAts(false);
    }
  };

  const downloadAtsTxt = () => {
    const text = buildAtsPlainTextCv(activeLens);
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `razvan-butoiu-cv-${activeLens.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setAnnouncement('Plain-text CV downloaded');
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

  return (
    <div className="no-print relative min-h-screen overflow-x-clip bg-[#0A0C10] text-[#E6EAF2]">
      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>

      {/* Top reading progress line */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 z-40 h-[2px] bg-[#E06C44] transition-[width] duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Sticky Compact Mobile Navigation (< lg) — Clean, No Images in Header */}
      <nav
        aria-label="Mobile navigation"
        className="sticky top-0 z-30 space-y-2 border-b border-[#1E2533] bg-[#0A0C10]/95 px-4 py-2.5 backdrop-blur-sm lg:hidden"
      >
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBackToRoles}
            className="inline-flex items-center gap-1 rounded border border-[#1E2533] bg-[#11151D] px-2.5 py-1 font-mono-quiet text-[11px] text-[#E6EAF2] hover:border-[#E06C44]"
          >
            <ArrowLeft className="h-3 w-3 text-[#E06C44]" />
            All Roles
          </button>
          <div className="flex items-center gap-2">
            <select
              aria-label="Switch active role lens"
              value={activeLens.id}
              onChange={(e) => onSelectRole(e.target.value as RoleId)}
              className="rounded border border-[#1E2533] bg-[#11151D] px-2 py-1 font-mono-quiet text-[11px] text-[#E6EAF2] focus:border-[#E06C44] focus:outline-none"
            >
              {ROLE_LENSES.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.index} · {r.shortLabel}
                </option>
              ))}
            </select>
            <a
              href={`mailto:${identity.email}`}
              aria-label="Email Razvan"
              className="inline-flex items-center justify-center rounded border border-[#1E2533] bg-[#11151D] p-1.5 text-[#E6EAF2] hover:border-[#E06C44]"
            >
              <Mail className="h-3.5 w-3.5 text-[#E06C44]" />
            </a>
            <button
              type="button"
              onClick={onOpenCv}
              className="rounded border border-[#2F3B52] bg-[#11151D] px-2 py-1 text-[11px] font-medium text-[#E06C44]"
            >
              CV
            </button>
          </div>
        </div>
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto text-xs">
          {NAV_ZONES.map((zone) => {
            const isActive = activeSection === zone.id;
            return (
              <a
                key={zone.id}
                href={`#${zone.id}`}
                onClick={() => {
                  if (zone.id === 'gate') setGateOpen(true);
                }}
                className={`shrink-0 rounded-md px-2.5 py-1 font-medium transition ${
                  isActive
                    ? 'bg-[#E06C44] text-[#0A0C10]'
                    : 'border border-[#1E2533] bg-[#11151D] text-[#9BA6B8] hover:text-[#E6EAF2]'
                }`}
              >
                {zone.shortLabel}
              </a>
            );
          })}
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-6 lg:flex lg:justify-between lg:gap-14 lg:px-10 lg:py-0">
        {/* CALM STICKY LEFT RAIL — Intuitive Navigation, Zero Header Clutter */}
        <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[35%] lg:flex-col lg:justify-between lg:overflow-y-auto lg:py-12">
          <div>
            <div className="mb-5 hidden space-y-2.5 border-b border-[#1E2533]/80 pb-4 lg:block">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={onBackToRoles}
                  className="inline-flex items-center gap-1.5 font-mono-quiet text-xs text-[#9BA6B8] transition hover:text-[#E06C44] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  All Roles
                </button>
                <span className="font-mono-quiet text-[10px] uppercase tracking-wider text-[#8D99AE]">
                  Switch View
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Switch active role lens">
                {ROLE_LENSES.map((r) => {
                  const isActiveLens = r.id === activeLens.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => onSelectRole(r.id)}
                      aria-pressed={isActiveLens}
                      className={`rounded-md border px-2 py-1 font-mono-quiet text-[11px] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44] ${
                        isActiveLens
                          ? 'border-[#E06C44] bg-[#E06C44]/15 font-semibold text-[#E6EAF2]'
                          : 'border-[#1E2533] bg-[#11151D]/80 text-[#9BA6B8] hover:border-[#2F3B52] hover:text-[#E6EAF2]'
                      }`}
                    >
                      {r.index} {r.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5">
              <h1 className="font-display text-3xl font-bold text-[#E6EAF2] sm:text-4xl">
                {identity.name}
              </h1>
              <p className="text-base font-medium text-[#E6EAF2]">{activeLens.title}</p>
              <p className="max-w-sm text-sm leading-relaxed text-[#9BA6B8]">{activeLens.bio}</p>
              <div className="space-y-0.5 pt-1 font-mono-quiet text-[11px] text-[#8D99AE]">
                <p className="font-medium text-[#E06C44]">
                  Remote · Part-Time / Contract Now · Full-Time Apr 2027
                </p>
                <p>Cluj-Napoca (EET / UTC+2) · English C2 · Solo &amp; embedded teams</p>
              </div>
            </div>

            {/* Clean ScrollSpy Anchors */}
            <nav aria-label="Portfolio sections" className="mt-7 hidden lg:block">
              <ul className="space-y-2.5 text-xs font-medium tracking-wide">
                {NAV_ZONES.map((zone) => {
                  const isActive = activeSection === zone.id;
                  return (
                    <li key={zone.id}>
                      <a
                        href={`#${zone.id}`}
                        onClick={() => {
                          if (zone.id === 'gate') setGateOpen(true);
                        }}
                        className={`group inline-flex items-center gap-3 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E06C44] ${
                          isActive ? 'text-[#E6EAF2]' : 'text-[#8D99AE] hover:text-[#E6EAF2]'
                        }`}
                      >
                        <span
                          className={`h-px transition-all duration-300 ${
                            isActive
                              ? 'w-10 bg-[#E06C44]'
                              : 'w-5 bg-[#2F3B52] group-hover:w-8 group-hover:bg-[#9BA6B8]'
                          }`}
                        />
                        <span>{zone.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="mt-8 space-y-2.5 lg:mt-6">
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" onClick={onOpenCv} className="btn-primary">
                <FileText className="h-3.5 w-3.5" />
                Open / Save CV (PDF)
              </button>
              <a href={`mailto:${identity.email}`} className="btn-secondary">
                <Mail className="h-3.5 w-3.5 text-[#E06C44]" />
                Email Razvan
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#9BA6B8]">
              <Tooltip label={identity.email} detail="Click to copy email address" align="start">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 transition hover:text-[#E6EAF2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
                >
                  {copiedEmail ? (
                    <Check className="h-3.5 w-3.5 text-[#34D399]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copiedEmail ? 'Copied!' : identity.email}
                </button>
              </Tooltip>
              <a
                href={identity.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-[#E6EAF2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <Tooltip
                label="Portfolio QA Inspect"
                detail="Toggle live DOM, viewport & Web Vitals QA bar"
                align="start"
              >
                <button
                  type="button"
                  onClick={onToggleQaInspect}
                  aria-pressed={qaInspectOpen}
                  className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono-quiet text-[11px] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44] ${
                    qaInspectOpen
                      ? 'border-[#E06C44] bg-[#E06C44]/15 text-[#E6EAF2]'
                      : 'border-[#1E2533] bg-[#11151D] text-[#8D99AE] hover:border-[#2F3B52] hover:text-[#E6EAF2]'
                  }`}
                >
                  <Terminal className="h-3 w-3 text-[#E06C44]" />
                  My QA Checks
                </button>
              </Tooltip>
            </div>
          </div>
        </header>

        {/* BREATHABLE RIGHT TRACK — Progressive Disclosure + Ambient Art on Open Categories */}
        <main style={{ overflowAnchor: 'none' }} className="mt-8 space-y-14 lg:mt-0 lg:w-[61%] lg:py-12">
          {activeTarget && onClearTarget && (
            <TargetHandshakeBanner
              key={`${activeTarget.slug}-${activeLens.id}`}
              target={activeTarget}
              contractMode={contractMode}
              compact
              onClearTarget={onClearTarget}
            />
          )}

          {/* ZONE 1: AVAILABILITY & PLATFORM MASTERY */}
          <section id="about" className="reveal-section is-visible scroll-mt-16 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[#8D99AE]">
                Availability &amp; Platforms
              </h2>
              <span className="font-mono-quiet text-[11px] text-[#8D99AE]">
                Part-Time / Contract Now · Full-Time Apr 2027
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {platformMastery.map((item, idx) => (
                <Tooltip
                  key={item.id}
                  label={item.tooltipTitle}
                  detail={item.tooltipDetail}
                  align={idx === 0 ? 'start' : 'center'}
                >
                  <button
                    type="button"
                    onClick={() => handlePlatformPillClick(item.filterTag)}
                    className={`rounded-lg border px-3 py-1.5 font-mono-quiet text-xs transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44] ${
                      expFilter === item.filterTag
                        ? 'border-[#E06C44] bg-[#E06C44]/15 text-[#E6EAF2]'
                        : 'border-[#1E2533] bg-[#11151D] text-[#E6EAF2] hover:border-[#2F3B52]'
                    }`}
                  >
                    {item.label}
                  </button>
                </Tooltip>
              ))}
            </div>
            <p className="text-xs text-[#8D99AE]">
              Click any platform above to filter Work Experience below.
            </p>
          </section>

          {/* ZONE 2: EXPANDABLE RELEASE GATE CATEGORY (Ambient Shield Backdrop when Open) */}
          <section id="gate" className="reveal-section scroll-mt-16">
            <div
              className={`relative rounded-xl border transition-colors duration-200 ${
                gateOpen
                  ? 'border-[#2F3B52] bg-[#11151D]'
                  : 'border-[#1E2533] bg-[#11151D]/70 hover:border-[#2F3B52]'
              }`}
            >
              {gateOpen && (
                <AmbientBackdrop
                  src="./art/bg-shield.jpg"
                  videoSrc="./art/verification-shield.mp4"
                  opacityClass="opacity-[0.11]"
                  overlayClass="from-[#11151D]/65 via-[#11151D]/90 to-[#11151D]"
                />
              )}

              <button
                type="button"
                onClick={() => setGateOpen((v) => !v)}
                aria-expanded={gateOpen}
                className="relative z-10 flex w-full items-center justify-between gap-4 p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 font-mono-quiet text-xs font-semibold text-[#E06C44]">
                    <ShieldCheck className="h-4 w-4" />
                    How I Verify Releases
                  </div>
                  <p className="text-xs text-[#9BA6B8]">
                    {gateOpen
                      ? identity.verificationStatement
                      : 'Self-built Playwright checks + Python build guards — zero babysitting required'}
                  </p>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#8D99AE] transition-transform duration-200 ${
                    gateOpen ? 'rotate-180 text-[#E06C44]' : ''
                  }`}
                />
              </button>

              {gateOpen && (
                <div className="expand-panel-anim relative z-10 space-y-4 border-t border-[#1E2533]/80 p-4 pt-4">
                  <ul className="space-y-1.5 text-xs leading-relaxed text-[#9BA6B8]">
                    {identity.verificationDetails.map((detail) => (
                      <li key={detail}>• {detail}</li>
                    ))}
                  </ul>
                  <QaReleaseGate
                    key={`${activeLens.id}-${activeTarget?.slug ?? 'default'}`}
                    defaultTab={activeTarget?.defaultGateTab ?? activeLens.defaultGateTab}
                  />
                </div>
              )}
            </div>
            <p className="text-xs text-[#8D99AE]">
              Click any platform above to filter Work Experience below.
            </p>
          </section>

          {/* ZONE 3: WORK EXPERIENCE (Minimal Summary When Closed · Ambient ZIP Art When Open) */}
          <section id="experience" className="reveal-section scroll-mt-16 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[#8D99AE]">
                Work Experience
              </h2>

              <div className="flex flex-wrap gap-1">
                {(
                  [
                    'All',
                    'Performance',
                    'Windows',
                    'Linux',
                    'Consoles G4/G5',
                    'iOS / Android',
                    'Web & AI/AR',
                  ] as const
                ).map((plat) => (
                  <button
                    key={plat}
                    type="button"
                    onClick={() => setExpFilter(plat)}
                    className={`rounded-md px-2 py-1 text-[11px] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44] ${
                      expFilter === plat
                        ? 'bg-[#E06C44] font-semibold text-[#0A0C10]'
                        : 'text-[#8D99AE] hover:bg-[#11151D] hover:text-[#E6EAF2]'
                    }`}
                  >
                    {plat}
                  </button>
                ))}
              </div>
            </div>

            {expFilter !== 'All' && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#1E2533] bg-[#11151D]/70 px-3 py-2 text-xs text-[#9BA6B8]">
                <span>
                  Filtered to <strong className="text-[#E6EAF2]">{expFilter}</strong> (
                  {filteredExperience.length} of {experience.length} roles)
                </span>
                <button
                  type="button"
                  onClick={() => setExpFilter('All')}
                  className="font-mono-quiet text-[11px] font-medium text-[#E06C44] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
                >
                  Show all {experience.length}
                </button>
              </div>
            )}

            <div className="space-y-3">
              {filteredExperience.map((job) => {
                const isOpen = expandedJobId === job.id;
                const domId = `exp-${job.id}`;
                const isHighlighted = highlightedId === domId;
                const jobBg = JOB_ARTWORK[job.id] ?? './art/bg-plexus.jpg';

                return (
                  <article
                    key={job.id}
                    id={domId}
                    className={`relative rounded-xl border transition duration-200 ${
                      isHighlighted
                        ? 'border-[#E06C44] bg-[#E06C44]/10'
                        : isOpen
                          ? 'border-[#2F3B52] bg-[#11151D]'
                          : 'border-[#1E2533] bg-[#11151D]/70 hover:border-[#2F3B52]'
                    }`}
                  >
                    {isOpen && (
                      <AmbientBackdrop
                        src={jobBg}
                        fallbackSrc="./art/bg-plexus.jpg"
                        opacityClass="opacity-[0.13]"
                        overlayClass="from-[#11151D]/60 via-[#11151D]/90 to-[#11151D]"
                      />
                    )}

                    <button
                      type="button"
                      onClick={() => setExpandedJobId(isOpen ? null : job.id)}
                      aria-expanded={isOpen}
                      className="relative z-10 grid w-full gap-2 p-4 text-left sm:grid-cols-[136px_1fr_auto] sm:gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
                    >
                      <div className="font-mono-quiet text-xs text-[#8D99AE] sm:pt-0.5">
                        {job.period}
                      </div>
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <h3 className="font-display text-sm font-semibold text-[#E6EAF2] sm:text-base">
                            {job.title}
                          </h3>
                          <span className="text-xs font-medium text-[#E06C44]">@ {job.company}</span>
                        </div>
                        <p className="text-xs leading-relaxed text-[#9BA6B8]">{job.summary}</p>
                        {job.id === 'tencent' && job.contractNote && (
                          <p className="font-mono-quiet text-[11px] text-[#34D399]">
                            {job.contractNote}
                          </p>
                        )}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {job.platforms.map((p) => (
                            <span
                              key={p}
                              className="rounded border border-[#1E2533] bg-[#0A0C10]/80 px-2 py-0.5 font-mono-quiet text-[10px] text-[#9BA6B8]"
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                      <ChevronDown
                        className={`mt-0.5 hidden h-4 w-4 shrink-0 text-[#8D99AE] transition-transform duration-200 sm:block ${
                          isOpen ? 'rotate-180 text-[#E06C44]' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="expand-panel-anim relative z-10 space-y-3 border-t border-[#1E2533]/80 px-4 pt-3 pb-4 sm:pl-[168px]">
                        {job.contractNote && (
                          <p className="font-mono-quiet text-[11px] text-[#8D99AE]">
                            {job.contractNote}
                          </p>
                        )}
                        {job.beforeAfter && (
                          <div className="space-y-1.5 border-l-2 border-[#E06C44]/70 pl-3 text-xs leading-relaxed">
                            <p className="text-[#9BA6B8]">
                              <span className="font-semibold text-[#E6EAF2]">Before:</span>{' '}
                              {job.beforeAfter.before}
                            </p>
                            <p className="text-[#E6EAF2]">
                              <span className="font-semibold text-[#E06C44]">Built:</span>{' '}
                              {job.beforeAfter.built}
                            </p>
                            <p className="text-[#34D399]">
                              <span className="font-semibold">Outcome:</span>{' '}
                              {job.beforeAfter.outcome}
                            </p>
                          </div>
                        )}
                        <ul className="space-y-1.5 text-xs leading-relaxed text-[#9BA6B8]">
                          {job.highlights.map((h) => (
                            <li key={h}>• {h}</li>
                          ))}
                        </ul>
                        {job.titles && (
                          <p className="font-mono-quiet text-[11px] text-[#8D99AE]">
                            Titles / Projects: {job.titles.join(' · ')}
                          </p>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            <NdaDossierBlock
              email={identity.email}
              activeLens={activeLens}
              collapsible
              compact
            />
          </section>

          {/* ZONE 4: TOOLS & PRODUCTS I BUILT */}
          <section id="projects" className="reveal-section scroll-mt-16 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[#8D99AE]">
                Tools &amp; Products I Built
              </h2>
              <div className="flex flex-wrap gap-1">
                {(['All', 'Product', 'QA & Tooling', 'Automation & Infra'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setProjectFilter(cat)}
                    className={`rounded-md px-2 py-1 text-[11px] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44] ${
                      projectFilter === cat
                        ? 'border border-[#2F3B52] bg-[#181E29] font-medium text-[#E6EAF2]'
                        : 'text-[#8D99AE] hover:bg-[#11151D] hover:text-[#E6EAF2]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Featured Product: quizazo.app (Subtle Ambient Artwork Background Inside Card) */}
            {(projectFilter === 'All' || projectFilter === 'Product') && (
              <article
                id="build-quizazo"
                className={`relative rounded-xl border p-5 transition ${
                  highlightedId === 'build-quizazo'
                    ? 'border-[#E06C44] bg-[#E06C44]/10'
                    : 'border-[#2F3B52] bg-[#11151D]'
                }`}
              >
                <AmbientBackdrop
                  src="./art/role-game-dev.jpg"
                  fallbackSrc={featuredProject.image}
                  opacityClass="opacity-[0.14]"
                  overlayClass="from-[#11151D]/55 via-[#11151D]/88 to-[#11151D]"
                />

                <div className="relative z-10 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={featuredProject.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-base font-semibold text-[#E6EAF2] transition hover:text-[#E06C44]"
                    >
                      <span>
                        {featuredProject.name} · {featuredProject.domain}
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <span className="rounded border border-[#34D399]/30 bg-[#34D399]/10 px-2 py-0.5 font-mono-quiet text-[10px] font-medium text-[#34D399]">
                      {featuredProject.status}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-[#9BA6B8]">
                    {featuredProject.description}
                  </p>

                  <div className="flex flex-wrap gap-5 border-t border-[#1E2533]/80 pt-3">
                    {featuredProject.engineeringStats.map((stat, idx) => (
                      <Tooltip
                        key={stat.label}
                        label={stat.label}
                        detail={stat.detail}
                        align={idx === 0 ? 'start' : idx === 2 ? 'end' : 'center'}
                      >
                        <div className="cursor-default">
                          <div className="font-mono-quiet text-sm font-semibold text-[#E6EAF2]">
                            {stat.value}
                          </div>
                          <div className="text-[11px] text-[#8D99AE]">{stat.label}</div>
                        </div>
                      </Tooltip>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => onChangeDrawerProject(featuredProject.id)}
                      className="btn-secondary"
                    >
                      <Layers className="h-3.5 w-3.5 text-[#E06C44]" />
                      See Architecture &amp; Live Metrics
                    </button>
                    <button
                      type="button"
                      onClick={onOpenQuizazoDemo}
                      className="btn-secondary border-[#2F3B52] hover:border-[#f97316]"
                    >
                      <Play className="h-3.5 w-3.5 text-[#f97316]" />
                      Demo 01:15
                    </button>
                    {featuredProject.qaReportPdf && (
                      <a
                        href={featuredProject.qaReportPdf}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-secondary border-[#34D399]/35 hover:border-[#34D399]"
                      >
                        <FileCheck2 className="h-3.5 w-3.5 text-[#34D399]" />
                        QA Report (PDF)
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            )}

            {/* Built Systems Shelf — Calm Until Opened; Ambient Art on Open */}
            <div className="space-y-3">
              {filteredProjects.map((proj) => {
                const isOpen = expandedProjectId === proj.id;
                const domId = `build-${proj.id}`;
                const isHighlighted = highlightedId === domId;
                const projBg = PROJECT_ARTWORK[proj.id] ?? './art/bg-nodes-flow.jpg';

                return (
                  <article
                    key={proj.id}
                    id={domId}
                    className={`relative rounded-xl border transition duration-200 ${
                      isHighlighted
                        ? 'border-[#E06C44] bg-[#E06C44]/10'
                        : isOpen
                          ? 'border-[#2F3B52] bg-[#11151D]'
                          : 'border-[#1E2533] bg-[#11151D]/70 hover:border-[#2F3B52]'
                    }`}
                  >
                    {isOpen && (
                      <AmbientBackdrop
                        src={projBg}
                        fallbackSrc="./art/bg-nodes-flow.jpg"
                        opacityClass="opacity-[0.13]"
                        overlayClass="from-[#11151D]/60 via-[#11151D]/90 to-[#11151D]"
                      />
                    )}

                    <div className="relative z-10 p-4">
                      <button
                        type="button"
                        onClick={() => setExpandedProjectId(isOpen ? null : proj.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-start justify-between gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-display text-sm font-semibold text-[#E6EAF2] sm:text-base">
                              {proj.name}
                            </h3>
                            <span
                              className={`rounded border px-1.5 py-0.5 font-mono-quiet text-[10px] ${
                                proj.status === 'LIVE PROJECT'
                                  ? 'border-[#34D399]/30 bg-[#34D399]/10 text-[#34D399]'
                                  : 'border-[#1E2533] bg-[#0A0C10] text-[#9BA6B8]'
                              }`}
                            >
                              {proj.status}
                            </span>
                          </div>
                          <p className="text-xs text-[#9BA6B8]">{proj.summary}</p>
                        </div>
                        <ChevronDown
                          className={`mt-1 h-4 w-4 shrink-0 text-[#8D99AE] transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#E06C44]' : ''
                          }`}
                        />
                      </button>

                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {proj.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-[#1E2533] bg-[#0A0C10]/70 px-2 py-0.5 font-mono-quiet text-[10px] text-[#9BA6B8]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                          {proj.qaReportPdf && (
                            <a
                              href={proj.qaReportPdf}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 font-mono-quiet text-[11px] text-[#34D399] transition hover:underline"
                            >
                              <FileCheck2 className="h-3 w-3" />
                              QA PDF
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => onChangeDrawerProject(proj.id)}
                            className="text-xs font-medium text-[#E06C44] transition hover:text-[#f08b68] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
                          >
                            How It Works →
                          </button>
                        </div>
                      </div>

                      {isOpen && (
                        <div className="expand-panel-anim mt-3 space-y-2.5 border-t border-[#1E2533]/80 pt-3">
                          {proj.metrics && (
                            <p className="font-mono-quiet text-xs text-[#E6EAF2]">{proj.metrics}</p>
                          )}
                          <ul className="space-y-1.5 text-xs leading-relaxed text-[#9BA6B8]">
                            {proj.details.map((d) => (
                              <li key={d}>• {d}</li>
                            ))}
                          </ul>
                          {proj.availabilityNote && (
                            <p className="font-mono-quiet text-[11px] text-[#8D99AE]">
                              {proj.availabilityNote}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
            <p className="text-xs text-[#8D99AE]">
              Click any platform above to filter Work Experience below.
            </p>
          </section>

          {/* ZONE 5: SKILLS & PROOF */}
          <section id="skills" className="reveal-section scroll-mt-16 space-y-5 pb-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[#8D99AE]">
                Skills &amp; Proof
              </h2>
              <div className="flex flex-wrap gap-1">
                {(
                  [
                    'All',
                    'QA & Verification',
                    'Code & Automation',
                    'Systems & Infra',
                    'AI-First Workflow',
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSkillFilter(cat);
                      if (cat !== 'All' && !openSkillCategories.includes(cat)) {
                        setOpenSkillCategories((curr) => [...curr, cat]);
                      }
                    }}
                    className={`rounded-md px-2 py-1 text-[11px] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44] ${
                      skillFilter === cat
                        ? 'border border-[#2F3B52] bg-[#181E29] font-medium text-[#E6EAF2]'
                        : 'text-[#8D99AE] hover:bg-[#11151D] hover:text-[#E6EAF2]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {expFilter !== 'All' && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#1E2533] bg-[#11151D]/70 px-3 py-2 text-xs text-[#9BA6B8]">
                <span>
                  Filtered to <strong className="text-[#E6EAF2]">{expFilter}</strong> (
                  {filteredExperience.length} of {experience.length} roles)
                </span>
                <button
                  type="button"
                  onClick={() => setExpFilter('All')}
                  className="font-mono-quiet text-[11px] font-medium text-[#E06C44] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
                >
                  Show all {experience.length}
                </button>
              </div>
            )}

            <div className="space-y-3">
              {skillCategoriesToShow.map((category) => {
                const items = skillEvidence.filter((s) => s.category === category);
                const isOpen = openSkillCategories.includes(category);
                return (
                  <div
                    key={category}
                    className={`relative rounded-xl border transition-colors duration-200 ${
                      isOpen
                        ? 'border-[#2F3B52] bg-[#11151D]'
                        : 'border-[#1E2533] bg-[#11151D]/70 hover:border-[#2F3B52]'
                    }`}
                  >
                    {isOpen && (
                      <AmbientBackdrop
                        src={SKILL_CATEGORY_ARTWORK[category]}
                        fallbackSrc="./art/bg-plexus.jpg"
                        opacityClass="opacity-[0.11]"
                        overlayClass="from-[#11151D]/60 via-[#11151D]/90 to-[#11151D]"
                      />
                    )}

                    <div className="relative z-10 p-4">
                      <button
                        type="button"
                        onClick={() => toggleSkillCategory(category)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
                      >
                        <span className="text-sm font-semibold text-[#E6EAF2]">{category}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-[#8D99AE] transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#E06C44]' : ''
                          }`}
                        />
                      </button>

                      {isOpen ? (
                        <ul className="expand-panel-anim mt-3 space-y-2.5 border-t border-[#1E2533]/80 pt-3">
                          {items.map((sk) => (
                            <li
                              key={sk.id}
                              className="flex flex-col justify-between gap-1.5 text-xs sm:flex-row sm:items-center sm:gap-4"
                            >
                              <div className="min-w-0 space-y-0.5">
                                <Tooltip
                                  label={sk.classification}
                                  detail={sk.derivedFrom}
                                  align="start"
                                >
                                  <button
                                    type="button"
                                    onClick={() => jumpToProofTarget(sk.proofTarget)}
                                    className="text-left font-medium text-[#E6EAF2] transition hover:text-[#E06C44] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
                                  >
                                    {sk.name}
                                  </button>
                                </Tooltip>
                                <p className="text-[#9BA6B8]">{sk.derivedFrom}</p>
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  sk.proofTarget.type === 'project'
                                    ? onChangeDrawerProject(sk.proofTarget.id)
                                    : jumpToProofTarget(sk.proofTarget)
                                }
                                className="shrink-0 self-start font-mono-quiet text-[11px] text-[#E06C44] hover:underline sm:self-center"
                              >
                                {sk.proofTarget.type === 'project' ? 'Open Drawer →' : 'Jump to Role ↑'}
                              </button>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {items.map((sk) => (
                            <Tooltip
                              key={sk.id}
                              label={`${sk.classification} · Click to jump to proof`}
                              detail={sk.derivedFrom}
                              align="start"
                            >
                              <button
                                type="button"
                                onClick={() => jumpToProofTarget(sk.proofTarget)}
                                className="rounded-lg border border-[#1E2533] bg-[#0A0C10]/85 px-3 py-1.5 text-left text-xs text-[#E6EAF2] transition hover:border-[#E06C44] hover:text-[#E06C44] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
                              >
                                {sk.name} <span className="text-[#8D99AE]">↑</span>
                              </button>
                            </Tooltip>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Compact Employer Actions & Credentials Footer */}
            <footer className="space-y-4 border-t border-[#1E2533] pt-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={onOpenCv}
                  className="btn-primary py-2"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Open Printable CV
                </button>

                <a
                  href={`mailto:${identity.email}`}
                  className="btn-secondary py-2"
                >
                  <Mail className="h-3.5 w-3.5 text-[#E06C44]" />
                  Email Razvan
                </a>

                <button
                  type="button"
                  onClick={copyAts}
                  className="btn-secondary py-2"
                >
                  {copiedAts ? (
                    <Check className="h-3.5 w-3.5 text-[#34D399]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copiedAts ? 'Copied ATS CV' : 'Copy ATS CV'}
                </button>

                <button
                  type="button"
                  onClick={downloadAtsTxt}
                  className="btn-secondary py-2"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download .txt
                </button>

                <a
                  href="./llms.txt"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost border border-[#1E2533] px-2.5 py-2 font-mono-quiet text-[#9BA6B8]"
                >
                  <FileCode2 className="h-3.5 w-3.5" />
                  /llms.txt
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8D99AE]">
                <span>
                  {identity.education.degree} · {identity.education.school} ({identity.education.period})
                </span>
                <span>Cluj-Napoca, RO · EET (UTC+2) · {identity.languages}</span>
              </div>
            </footer>
          </section>
        </main>
      </div>

      {/* Deep-Dive Project Drawer + Lightbox */}
      <ProjectDrawer
        project={activeDrawerProject}
        onClose={() => onChangeDrawerProject(null)}
        positionLabel={
          activeDrawerIdx >= 0 ? `${activeDrawerIdx + 1} / ${drawerCatalog.length}` : undefined
        }
        email={identity.email}
        onOpenCv={onOpenCv}
        onNext={() =>
          onChangeDrawerProject(drawerCatalog[(activeDrawerIdx + 1) % drawerCatalog.length].id)
        }
        onPrev={() =>
          onChangeDrawerProject(
            drawerCatalog[(activeDrawerIdx - 1 + drawerCatalog.length) % drawerCatalog.length].id,
          )
        }
      />
    </div>
  );
}
