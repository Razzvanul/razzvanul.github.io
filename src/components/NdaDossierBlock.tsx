import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Copy, Lock, Mail } from 'lucide-react';
import type { RoleLens } from '../data/portfolio';
import { AmbientBackdrop } from './AmbientBackdrop';

interface NdaDossierBlockProps {
  email: string;
  activeLens: RoleLens;
  compact?: boolean;
  collapsible?: boolean;
  onAnnounce?: (msg: string) => void;
}

export function NdaDossierBlock({
  email,
  activeLens,
  compact = false,
  collapsible = false,
  onAnnounce,
}: NdaDossierBlockProps) {
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(!collapsible);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const subject = encodeURIComponent(`Dossier & References Request — ${activeLens.title}`);
  const body = encodeURIComponent(
    `Hi Razvan,\n\nI reviewed your ${activeLens.shortLabel} portfolio track and would like to request the private walkthrough / NDA-scoped artifacts (${activeLens.ndaOfferItems.join(', ')}).\n\nBest regards,`,
  );
  const mailtoHref = `mailto:${email}?subject=${subject}&body=${body}`;

  const copyEmail = async () => {
    if (!navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      onAnnounce?.('Email address copied to clipboard');
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className={`relative rounded-xl border border-[#1E2533] bg-[#11151D] transition-colors duration-200 ${
        open ? 'border-[#2F3B52]' : ''
      } ${compact ? 'p-4' : 'p-5'}`}
    >
      {open && (
        <AmbientBackdrop
          src="./art/bg-radar-triage.jpg"
          opacityClass="opacity-[0.11]"
          overlayClass="from-[#11151D]/65 via-[#11151D]/90 to-[#11151D]"
        />
      )}

      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono-quiet text-[11px] font-semibold uppercase tracking-wider text-[#E06C44]">
            <Lock className="h-3.5 w-3.5" />
            NDA-Scoped Summary
          </span>

          <div className="flex items-center gap-3">
            <span className="font-mono-quiet text-[11px] text-[#8D99AE]">
              {activeLens.shortLabel} Track
            </span>
            {collapsible && (
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                className="inline-flex items-center gap-1 font-mono-quiet text-[11px] text-[#E6EAF2] transition hover:text-[#E06C44] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
              >
                {open ? 'Hide' : 'View Artifacts'}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    open ? 'rotate-180 text-[#E06C44]' : ''
                  }`}
                />
              </button>
            )}
          </div>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-[#9BA6B8]">
          Commercial engagements (Tencent, Scopely, Unreal/EA) are NDA-bound. Private walkthroughs
          and references are available on request.
        </p>

        {open && (
          <div className="mt-3 space-y-3 border-t border-[#1E2533]/80 pt-3">
            <ul className="space-y-1 text-xs text-[#E6EAF2]">
              {activeLens.ndaOfferItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#E06C44]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={mailtoHref}
                className="btn-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
              >
                <Mail className="h-3.5 w-3.5" />
                Request Full Dossier
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="btn-secondary py-2"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[#34D399]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copied ? 'Email Copied' : 'Copy Email'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
