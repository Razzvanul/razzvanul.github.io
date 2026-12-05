import { ArrowRight, CheckCircle2, Sparkles, X } from 'lucide-react';
import {
  CONTRACT_MODE_LABELS,
  ContractModeId,
  EmployerTargetProfile,
} from '../data/employerTargets';
import { ROLE_LENSES } from '../data/portfolio';
import { AmbientBackdrop } from './AmbientBackdrop';

interface TargetHandshakeBannerProps {
  target: EmployerTargetProfile;
  contractMode: ContractModeId;
  compact?: boolean;
  onEnterRecommendedRole?: () => void;
  onClearTarget: () => void;
}

export function TargetHandshakeBanner({
  target,
  contractMode,
  compact = false,
  onEnterRecommendedRole,
  onClearTarget,
}: TargetHandshakeBannerProps) {
  const recommendedRole =
    ROLE_LENSES.find((r) => r.id === target.recommendedRoleId) ?? ROLE_LENSES[0];

  return (
    <aside
      aria-label={`Tailored brief for ${target.name}`}
      style={{ borderColor: `${target.accentColor}4D` }}
      className={`target-reveal-banner relative overflow-hidden rounded-xl border bg-[#11151D]/95 ${
        compact ? 'p-4' : 'p-5'
      }`}
    >
      <AmbientBackdrop
        src={target.backdropSrc}
        videoSrc={target.videoSrc}
        opacityClass="opacity-[0.14]"
        overlayClass="from-[#11151D]/60 via-[#11151D]/88 to-[#11151D]"
      />

      {/* Target-tinted hairline reveal sweep */}
      <div
        aria-hidden="true"
        style={{ backgroundColor: target.accentColor }}
        className="target-line-sweep absolute top-0 right-0 left-0 h-[2px]"
      />

      <div className="relative z-10 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{
                borderColor: `${target.accentColor}66`,
                color: target.accentColor,
              }}
              className="inline-flex items-center gap-1.5 rounded border bg-[#0A0C10]/85 px-2 py-0.5 font-mono-quiet text-[11px] font-semibold uppercase tracking-wider"
            >
              <Sparkles className="h-3 w-3" />
              Prepared for {target.name}
            </span>
            <span className="font-mono-quiet text-[11px] text-[#9BA6B8]">
              {target.sector} · {CONTRACT_MODE_LABELS[contractMode]}
            </span>
          </div>

          <button
            type="button"
            onClick={onClearTarget}
            className="btn-ghost px-2 py-1 text-[11px]"
            title="Show unfiltered portfolio"
          >
            <X className="h-3 w-3" />
            Reset
          </button>
        </div>

        <p className="font-display text-sm font-semibold text-[#E6EAF2] sm:text-base">
          {target.focusLine}
        </p>

        <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-3 sm:gap-3">
          {target.whyFitBullets.map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-2 rounded-lg border border-[#1E2533]/90 bg-[#0A0C10]/70 px-3 py-2 text-xs leading-snug text-[#9BA6B8]"
            >
              <CheckCircle2
                style={{ color: target.accentColor }}
                className="mt-0.5 h-3.5 w-3.5 shrink-0"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {!compact && onEnterRecommendedRole && (
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onEnterRecommendedRole}
              style={{ backgroundColor: target.accentColor }}
              className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-[#0A0C10] transition hover:brightness-110 active:translate-y-[0.5px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E06C44]"
            >
              Open {recommendedRole.shortLabel} View for {target.name}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <span className="font-mono-quiet text-[11px] text-[#8D99AE]">
              Or pick another role below
            </span>
          </div>
        )}
      </div>
    </aside>
  );
}
