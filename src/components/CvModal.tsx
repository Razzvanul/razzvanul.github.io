import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, ExternalLink, Mail, MapPin, Printer, X } from 'lucide-react';
import { PORTFOLIO_DATA, RoleLens, buildAtsPlainTextCv } from '../data/portfolio';
import { useDialogA11y } from '../hooks/useDialogA11y';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
  activeLens?: RoleLens | null;
  targetName?: string | null;
}

export function CvModal({ open, onClose, activeLens = null, targetName = null }: CvModalProps) {
  const [copiedAts, setCopiedAts] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const dialogRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<number | null>(null);

  useDialogA11y(open, dialogRef, onClose);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  if (!open) return null;

  const { identity, featuredProject, builtProjects, experience, skillEvidence } = PORTFOLIO_DATA;
  const displayedTitle = activeLens
    ? `${activeLens.title} — ${activeLens.subtitle}`
    : identity.fullRoleTitle;
  const displayedSummary = activeLens ? activeLens.cvSummaryFocus : identity.bio;

  const orderedProjects = activeLens
    ? [...builtProjects].sort((a, b) => {
        const ai = activeLens.projectOrder.indexOf(a.id);
        const bi = activeLens.projectOrder.indexOf(b.id);
        return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
      })
    : builtProjects;

  const copyAts = async () => {
    if (!navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(buildAtsPlainTextCv(activeLens, targetName));
      setCopiedAts(true);
      setAnnouncement('ATS plain-text CV copied to clipboard');
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedAts(false), 1800);
    } catch {
      setCopiedAts(false);
    }
  };

  const downloadTxt = () => {
    const text = buildAtsPlainTextCv(activeLens, targetName);
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const safeTarget = targetName
      ? `-${targetName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`
      : '';
    link.download = `razvan-butoiu-cv-${activeLens?.id ?? 'general'}${safeTarget}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setAnnouncement('Plain-text CV downloaded');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Curriculum Vitae"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/75 p-4 sm:p-8 print:static print:inset-auto print:block print:overflow-visible print:bg-white print:p-0"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="relative w-full max-w-3xl bg-white text-neutral-900 shadow-2xl focus:outline-none print:max-w-none print:shadow-none"
      >
        <div className="sr-only" aria-live="polite">
          {announcement}
        </div>

        <div className="no-print sticky top-0 z-10 flex flex-wrap items-center justify-end gap-2 border-b border-neutral-200 bg-neutral-50 px-6 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-md bg-neutral-900 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-neutral-700"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <a
              href={`mailto:${identity.email}`}
              className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-white px-3 py-1.5 text-xs font-medium text-neutral-800 transition hover:bg-neutral-100"
            >
              <Mail className="h-3.5 w-3.5" />
              Email Razvan
            </a>
            <button
              type="button"
              onClick={copyAts}
              className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-white px-3 py-1.5 text-xs font-medium text-neutral-800 transition hover:bg-neutral-100"
            >
              {copiedAts ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copiedAts ? 'Copied ATS Text' : 'Copy ATS Text'}
            </button>
            <button
              type="button"
              onClick={downloadTxt}
              className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-white px-3 py-1.5 text-xs font-medium text-neutral-800 transition hover:bg-neutral-100"
            >
              <Download className="h-3.5 w-3.5" />
              Download .txt
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV view"
              className="rounded-md border border-neutral-300 bg-white p-1.5 text-neutral-700 hover:bg-neutral-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-10 print:p-0">
          <header className="print-avoid-break border-b border-neutral-300 pb-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-neutral-950">
                  {identity.name}
                </h1>
                <p className="mt-0.5 text-sm font-medium text-neutral-700">
                  {displayedTitle}
                  {targetName ? ` · Prepared for ${targetName}` : ''}
                </p>
              </div>
              <div className="space-y-1 text-left text-xs text-neutral-600 sm:text-right">
                <div className="flex items-center gap-1.5 sm:justify-end">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span>{identity.location}</span>
                </div>
                <div className="text-[11px] font-medium text-neutral-700">
                  {identity.languages}
                </div>
                <div className="flex items-center gap-1.5 sm:justify-end">
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                  <a href={`mailto:${identity.email}`} className="underline">
                    {identity.email}
                  </a>
                </div>
                <div className="flex items-center gap-1.5 sm:justify-end">
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  <a href={identity.githubUrl} target="_blank" rel="noreferrer" className="underline">
                    github.com/{identity.handle}
                  </a>
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-neutral-700">{displayedSummary}</p>
          </header>

          <section className="space-y-4">
            <h2 className="font-mono-quiet text-xs font-medium uppercase tracking-wider text-neutral-500">
              Work Experience
            </h2>
            {experience.map((job) => (
              <article key={job.id} className="print-avoid-break space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-neutral-950">
                    {job.title} — <span className="font-normal text-neutral-700">{job.company}</span>
                  </h3>
                  <span className="font-mono-quiet text-xs text-neutral-500">{job.period}</span>
                </div>
                {job.contractNote && (
                  <div className="text-[11px] font-medium text-neutral-600">{job.contractNote}</div>
                )}
                <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-neutral-700">
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </article>
            ))}
          </section>

          <section className="print-avoid-break space-y-3 border-t border-neutral-200 pt-5">
            <h2 className="font-mono-quiet text-xs font-medium uppercase tracking-wider text-neutral-500">
              Shipped Products &amp; Team Tooling
            </h2>
            <div className="space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-neutral-950">
                  {featuredProject.name} ({featuredProject.domain})
                </h3>
                <span className="font-mono-quiet text-xs text-neutral-500">
                  {featuredProject.metricsSummary}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-neutral-700">
                {featuredProject.description}
              </p>
            </div>
            <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-neutral-700">
              {orderedProjects.map((proj) => (
                <li key={proj.id}>
                  <span className="font-semibold text-neutral-900">{proj.name}:</span> {proj.summary}
                </li>
              ))}
            </ul>
          </section>

          <section className="print-avoid-break space-y-2.5 border-t border-neutral-200 pt-5">
            <h2 className="font-mono-quiet text-xs font-medium uppercase tracking-wider text-neutral-500">
              Core Skills &amp; Where I Used Them
            </h2>
            <ul className="grid gap-1.5 text-xs text-neutral-700 sm:grid-cols-2">
              {skillEvidence.map((sk) => (
                <li key={sk.id}>
                  <span className="font-semibold text-neutral-900">{sk.name}:</span> {sk.derivedFrom}
                </li>
              ))}
            </ul>
          </section>

          <footer className="print-avoid-break grid gap-4 border-t border-neutral-200 pt-4 text-xs text-neutral-600 sm:grid-cols-2">
            <div>
              <span className="font-medium text-neutral-900">{identity.education.degree}</span>
              <div>
                {identity.education.school} ({identity.education.period})
              </div>
            </div>
            <div>
              <span className="font-medium text-neutral-900">Languages</span>
              <div>{identity.languages}</div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
