import { useState } from 'react';
import { ChevronDown, Lock, Mail } from 'lucide-react';
import type { RoleLens } from '../data/portfolio';
import { AmbientBackdrop } from './AmbientBackdrop';

interface NdaDossierBlockProps {
  email: string;
  activeLens: RoleLens;
  compact?: boolean;
  collapsible?: boolean;
}

export function NdaDossierBlock({
  email,
  activeLens,
  compact = false,
  collapsible = false,
}: NdaDossierBlockProps) {
  const [open, setOpen] = useState(!collapsible);

  const subject = encodeURIComponent(`Role & Reference Inquiry — Razvan Butoiu (${activeLens.shortLabel})`);
  const body = encodeURIComponent(
    `Hi Razvan,\n\nI reviewed your ${activeLens.shortLabel} profile and would like to connect about a role and request references / a walkthrough (${activeLens.ndaOfferItems.join(', ')}).\n\nBest regards,`,
  );
  const mailtoHref = `mailto:${email}?subject=${subject}&body=${body}`;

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
            References &amp; NDA Walkthroughs
          </span>

          {collapsible && (
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className="inline-flex items-center gap-1 font-mono-quiet text-[11px] text-[#E6EAF2] transition hover:text-[#E06C44] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
            >
              {open ? 'Hide' : 'What I Can Share'}
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  open ? 'rotate-180 text-[#E06C44]' : ''
                }`}
              />
            </button>
          )}
        </div>

        <p className="mt-2 text-xs leading-relaxed text-[#9BA6B8]">
          My work at Tencent, Scopely, and EA is under NDA, so I can’t post proprietary code or
          builds publicly. Happy to share my Tencent Letter of Recommendation, manager references,
          and sanitized architecture walkthroughs in an interview.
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

            <a
              href={mailtoHref}
              className="btn-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
            >
              <Mail className="h-3.5 w-3.5" />
              Email About a Role / Request References
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
