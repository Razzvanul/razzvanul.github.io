import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, FileCheck2, FileText, Mail, Maximize2, X } from 'lucide-react';
import type { ProjectDeepDive } from '../data/portfolio';
import { useDialogA11y } from '../hooks/useDialogA11y';
import { ProjectVisual } from './ProjectVisual';

export interface DrawerProjectPayload {
  id: string;
  title: string;
  subtitle: string;
  url?: string;
  qaReportPdf?: string;
  stack: string[];
  deepDive: ProjectDeepDive;
}

interface ProjectDrawerProps {
  project: DrawerProjectPayload | null;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
  positionLabel?: string;
  email?: string;
  onOpenCv?: () => void;
}

type DeepDiveTab = 'arch' | 'qa' | 'impact';

function DrawerBody({
  project,
  onOpenLightbox,
  slideIdx,
  onSelectSlide,
  email,
  onOpenCv,
}: {
  project: DrawerProjectPayload;
  onOpenLightbox: () => void;
  slideIdx: number;
  onSelectSlide: (idx: number) => void;
  email?: string;
  onOpenCv?: () => void;
}) {
  const [activeTab, setActiveTab] = useState<DeepDiveTab>('arch');
  const tabBaseId = useId();
  const gallery = project.deepDive.gallery;
  const activeSlide = gallery[slideIdx] ?? gallery[0];

  const tabItems = [
    { key: 'arch' as const, label: 'Architecture & Decisions', notes: project.deepDive.architectureNotes },
    { key: 'qa' as const, label: 'QA Strategy & Edge Cases', notes: project.deepDive.qaStrategy },
    { key: 'impact' as const, label: 'Impact & Metrics', notes: project.deepDive.impactNotes },
  ];
  const currentTab = tabItems.find((t) => t.key === activeTab) ?? tabItems[0];

  return (
    <div className="space-y-6 p-5 sm:p-6">
      {/* Project Subtitle & Stack */}
      <div className="space-y-2.5 border-b border-[#1E2533]/80 pb-4">
        <p className="text-xs leading-relaxed text-[#9BA6B8]">{project.subtitle}</p>
        {project.stack.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-[#1E2533] bg-[#0A0C10]/80 px-2 py-0.5 font-mono-quiet text-[10px] text-[#9BA6B8]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Visual Gallery */}
      {activeSlide && (
        <div className="space-y-3">
          <div className="relative overflow-hidden rounded-xl border border-[#1E2533] bg-[#0A0C10]">
            <ProjectVisual visual={activeSlide.visual} />
            <button
              type="button"
              onClick={onOpenLightbox}
              aria-label="Expand visual in fullscreen"
              className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-[#2F3B52] bg-[#0A0C10]/90 px-2.5 py-1 text-[11px] font-medium text-[#E6EAF2] transition hover:border-[#E06C44] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
            >
              <Maximize2 className="h-3 w-3" />
              Expand
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-[#9BA6B8]">{activeSlide.caption}</p>
            {gallery.length > 1 && (
              <div className="flex gap-1.5">
                {gallery.map((g, idx) => (
                  <button
                    key={g.caption}
                    type="button"
                    onClick={() => onSelectSlide(idx)}
                    className={`rounded px-2 py-0.5 font-mono-quiet text-[11px] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44] ${
                      idx === slideIdx
                        ? 'bg-[#E06C44] font-semibold text-[#0A0C10]'
                        : 'border border-[#1E2533] bg-[#11151D] text-[#8D99AE] hover:text-[#E6EAF2]'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Problem Context */}
      <div className="space-y-1.5 border-l-2 border-[#E06C44] pl-4">
        <div className="font-mono-quiet text-[10px] font-semibold uppercase tracking-wider text-[#E06C44]">
          The Problem
        </div>
        <p className="text-sm leading-relaxed text-[#E6EAF2]">
          {project.deepDive.problemStatement}
        </p>
      </div>

      {/* Explanation Tabs with ARIA */}
      <div>
        <div
          role="tablist"
          aria-label="Technical deep dive sections"
          className="flex flex-wrap gap-1.5 border-b border-[#1E2533] pb-3"
        >
          {tabItems.map((tab) => (
            <button
              key={tab.key}
              id={`${tabBaseId}-tab-${tab.key}`}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.key}
              aria-controls={`${tabBaseId}-panel-${tab.key}`}
              onClick={() => setActiveTab(tab.key)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44] ${
                activeTab === tab.key
                  ? 'bg-[#E6EAF2] text-[#0A0C10]'
                  : 'border border-[#1E2533] text-[#9BA6B8] hover:border-[#2F3B52] hover:text-[#E6EAF2]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div
          key={currentTab.key}
          id={`${tabBaseId}-panel-${currentTab.key}`}
          role="tabpanel"
          aria-labelledby={`${tabBaseId}-tab-${currentTab.key}`}
          className="tab-panel-anim mt-4 space-y-2.5 text-sm leading-relaxed"
        >
          {currentTab.notes.map((item) => (
            <p key={item} className="flex gap-2.5 text-[#9BA6B8]">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E06C44]" />
              <span>{item}</span>
            </p>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#1E2533] pt-4">
        {project.url ? (
          <>
            <div className="flex flex-wrap items-center gap-2">
              {onOpenCv && (
                <button type="button" onClick={onOpenCv} className="btn-secondary">
                  <FileText className="h-3.5 w-3.5 text-[#E06C44]" />
                  Open CV / PDF
                </button>
              )}
              {project.qaReportPdf && (
                <a
                  href={project.qaReportPdf}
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
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#E06C44] px-3.5 py-2 text-xs font-semibold text-[#0A0C10] transition hover:bg-[#f08b68]"
            >
              Open Live
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </>
        ) : (
          <>
            <span className="text-xs text-[#8D99AE]">
              Private / NDA work — happy to walk through this in an interview.
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {project.qaReportPdf && (
                <a
                  href={project.qaReportPdf}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary border-[#34D399]/35 hover:border-[#34D399]"
                >
                  <FileCheck2 className="h-3.5 w-3.5 text-[#34D399]" />
                  QA Report (PDF)
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
              {onOpenCv && (
                <button type="button" onClick={onOpenCv} className="btn-secondary">
                  <FileText className="h-3.5 w-3.5 text-[#E06C44]" />
                  Open CV / PDF
                </button>
              )}
              {email && (
                <a
                  href={`mailto:${email}?subject=${encodeURIComponent(`Walkthrough Request — ${project.title}`)}`}
                  className="btn-primary"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Ask Razvan for a Walkthrough
                </a>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function ProjectDrawer({
  project,
  onClose,
  onNext,
  onPrev,
  positionLabel,
  email,
  onOpenCv,
}: ProjectDrawerProps) {
  const [slideState, setSlideState] = useState<{ projectId: string; idx: number }>({
    projectId: '',
    idx: 0,
  });
  const [lightboxProjectId, setLightboxProjectId] = useState<string | null>(null);
  const asideRef = useRef<HTMLElement>(null);

  const lightboxOpen = Boolean(project && lightboxProjectId === project.id);
  const slideIdx = project && slideState.projectId === project.id ? slideState.idx : 0;

  const handleEscape = useCallback(() => {
    if (lightboxOpen) {
      setLightboxProjectId(null);
    } else {
      onClose();
    }
  }, [lightboxOpen, onClose]);

  useDialogA11y(Boolean(project), asideRef, handleEscape);

  useEffect(() => {
    if (!project) return;
    const onArrowKey = (e: KeyboardEvent) => {
      if (lightboxOpen) return;
      const target = e.target as HTMLElement | null;
      if (target?.getAttribute('role') === 'tab') return;
      if (e.key === 'ArrowRight' && onNext) onNext();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
    };
    window.addEventListener('keydown', onArrowKey);
    return () => window.removeEventListener('keydown', onArrowKey);
  }, [project, lightboxOpen, onNext, onPrev]);

  if (!project) return null;

  const activeSlide = project.deepDive.gallery[slideIdx] ?? project.deepDive.gallery[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} deep dive`}
      className="no-print drawer-backdrop fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside
        ref={asideRef}
        tabIndex={-1}
        className="drawer-panel flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[#1E2533] bg-[#11151D] text-[#E6EAF2] focus:outline-none"
      >
        {/* Sticky Drawer Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-[#1E2533] bg-[#11151D]/95 px-5 py-4 backdrop-blur-sm sm:px-6">
          <h2 className="min-w-0 truncate text-lg font-semibold text-[#E6EAF2]">{project.title}</h2>

          <div className="flex items-center gap-1.5">
            {positionLabel && (
              <span className="mr-1 font-mono-quiet text-[11px] text-[#8D99AE]">
                {positionLabel}
              </span>
            )}
            {onPrev && (
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous project"
                className="rounded-md border border-[#1E2533] p-1.5 text-[#9BA6B8] transition hover:border-[#2F3B52] hover:text-[#E6EAF2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            {onNext && (
              <button
                type="button"
                onClick={onNext}
                aria-label="Next project"
                className="rounded-md border border-[#1E2533] p-1.5 text-[#9BA6B8] transition hover:border-[#2F3B52] hover:text-[#E6EAF2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close deep dive drawer"
              className="ml-1 rounded-md border border-[#1E2533] p-1.5 text-[#9BA6B8] transition hover:border-[#2F3B52] hover:text-[#E6EAF2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <DrawerBody
          key={project.id}
          project={project}
          slideIdx={slideIdx}
          onSelectSlide={(idx) => setSlideState({ projectId: project.id, idx })}
          onOpenLightbox={() => setLightboxProjectId(project.id)}
          email={email}
          onOpenCv={onOpenCv}
        />
      </aside>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && activeSlide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeSlide.caption}
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/90 p-4 sm:p-10"
          onClick={() => setLightboxProjectId(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-5xl space-y-3 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 text-xs text-[#9BA6B8]">
              <span>{activeSlide.caption}</span>
              <button
                type="button"
                onClick={() => setLightboxProjectId(null)}
                className="rounded border border-[#2F3B52] bg-[#11151D] px-2.5 py-1 text-[#E6EAF2] hover:border-[#E06C44] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
              >
                Close
              </button>
            </div>
            <div className="overflow-hidden rounded-xl border border-[#2F3B52]">
              <ProjectVisual visual={activeSlide.visual} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
