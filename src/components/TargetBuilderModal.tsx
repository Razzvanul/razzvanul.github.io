import { useEffect, useRef, useState } from 'react';
import { Check, Copy, ExternalLink, Link2, X } from 'lucide-react';
import {
  CONTRACT_MODE_LABELS,
  ContractModeId,
  EMPLOYER_PRESETS,
  resolveEmployerTarget,
} from '../data/employerTargets';
import { ROLE_LENSES, RoleId } from '../data/portfolio';
import { useDialogA11y } from '../hooks/useDialogA11y';

interface TargetBuilderModalProps {
  open: boolean;
  onClose: () => void;
  onPreviewTarget: (targetSlug: string, roleId: RoleId, mode: ContractModeId) => void;
}

const PUBLIC_BASE_URL = 'https://razzvanul.github.io/';

export function TargetBuilderModal({
  open,
  onClose,
  onPreviewTarget,
}: TargetBuilderModalProps) {
  const [targetInput, setTargetInput] = useState('Engineering Team');
  const [roleId, setRoleId] = useState<RoleId>('sdet');
  const [mode, setMode] = useState<ContractModeId>('full-time');
  const [includeRoleInUrl, setIncludeRoleInUrl] = useState(true);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);

  useDialogA11y(open, panelRef, onClose);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  if (!open) return null;

  const resolved = resolveEmployerTarget(targetInput, roleId);
  const slugParam = resolved?.slug ?? (targetInput.trim() || 'custom');

  const params = new URLSearchParams();
  params.set('for', resolved?.isPreset ? resolved.slug : targetInput.trim() || slugParam);
  if (includeRoleInUrl) params.set('role', roleId);
  if (mode !== 'remote') params.set('mode', mode);

  const prodUrl = `${PUBLIC_BASE_URL}?${params.toString()}`;
  const selectedRole = ROLE_LENSES.find((r) => r.id === roleId) ?? ROLE_LENSES[0];

  const outreachText = [
    `Hi — I’m Razvan Butoiu (Cluj-Napoca, RO · EET · English C2), reaching out regarding ${
      resolved?.name ?? 'your team'
    } (${selectedRole.title}, ${CONTRACT_MODE_LABELS[mode]}).`,
    resolved?.outreachHook ?? selectedRole.welcomePitch,
    `Tailored portfolio & CV ready here: ${prodUrl}`,
  ].join('\n\n');

  const copyText = async (val: string, kind: 'url' | 'msg') => {
    if (!navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(val);
      if (kind === 'url') {
        setCopiedUrl(true);
        if (timerRef.current !== null) window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => setCopiedUrl(false), 1800);
      } else {
        setCopiedMsg(true);
        if (timerRef.current !== null) window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => setCopiedMsg(false), 1800);
      }
    } catch {
      // ignore clipboard errors cleanly
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Target Employer Link Builder"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="no-print drawer-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        className="w-full max-w-2xl rounded-xl border border-[#2F3B52] bg-[#11151D] p-5 text-[#E6EAF2] shadow-2xl focus:outline-none sm:p-6"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#1E2533] pb-4">
          <div>
            <span className="font-mono-quiet text-[11px] uppercase tracking-wider text-[#E06C44]">
              Candidate Outreach Tool
            </span>
            <h2 className="font-display text-lg font-semibold text-[#E6EAF2]">
              Generate Targeted Employer Variant
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Target Builder"
            className="btn-secondary p-1.5"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <div>
            <span className="mb-1.5 block font-mono-quiet text-[11px] text-[#8D99AE]">
              Presets (role &amp; domain archetypes):
            </span>
            <div className="flex flex-wrap gap-1.5">
              {EMPLOYER_PRESETS.map((preset) => (
                <button
                  key={preset.slug}
                  type="button"
                  onClick={() => {
                    setTargetInput(preset.name);
                    setRoleId(preset.recommendedRoleId);
                  }}
                  className={`rounded-md border px-2.5 py-1 text-xs transition ${
                    resolved?.slug === preset.slug
                      ? 'border-[#E06C44] bg-[#E06C44]/15 font-medium text-[#E6EAF2]'
                      : 'border-[#1E2533] bg-[#0A0C10] text-[#9BA6B8] hover:border-[#2F3B52] hover:text-[#E6EAF2]'
                  }`}
                >
                  {preset.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <label className="space-y-1 text-xs">
              <span className="font-mono-quiet text-[11px] text-[#8D99AE]">Company / Target Name</span>
              <input
                type="text"
                value={targetInput}
                onChange={(e) => setTargetInput(e.target.value)}
                placeholder="e.g. Company Name"
                className="w-full rounded-lg border border-[#1E2533] bg-[#0A0C10] px-3 py-2 text-xs text-[#E6EAF2] focus:border-[#E06C44] focus:outline-none"
              />
            </label>

            <label className="space-y-1 text-xs">
              <span className="font-mono-quiet text-[11px] text-[#8D99AE]">Target Role Lens</span>
              <select
                value={roleId}
                onChange={(e) => setRoleId(e.target.value as RoleId)}
                className="w-full rounded-lg border border-[#1E2533] bg-[#0A0C10] px-2.5 py-2 text-xs text-[#E6EAF2] focus:border-[#E06C44] focus:outline-none"
              >
                {ROLE_LENSES.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.index} · {r.shortLabel}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1 text-xs">
              <span className="font-mono-quiet text-[11px] text-[#8D99AE]">Engagement Type</span>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as ContractModeId)}
                className="w-full rounded-lg border border-[#1E2533] bg-[#0A0C10] px-2.5 py-2 text-xs text-[#E6EAF2] focus:border-[#E06C44] focus:outline-none"
              >
                <option value="full-time">Remote Full-Time</option>
                <option value="part-time">Remote Part-Time</option>
                <option value="contract">Project-Based / Contract</option>
                <option value="remote">Open (FT / PT / Contract)</option>
              </select>
            </label>
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-[#9BA6B8]">
            <input
              type="checkbox"
              checked={includeRoleInUrl}
              onChange={(e) => setIncludeRoleInUrl(e.target.checked)}
              className="accent-[#E06C44]"
            />
            Deep-link directly into the tailored role view (uncheck to land on Hero first)
          </label>

          <div className="space-y-2 rounded-lg border border-[#1E2533] bg-[#0A0C10] p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono-quiet text-[11px] text-[#8D99AE]">
                <Link2 className="h-3.5 w-3.5 text-[#E06C44]" />
                Shareable Tailored Link
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => copyText(prodUrl, 'url')}
                  className="btn-secondary px-2.5 py-1 text-[11px]"
                >
                  {copiedUrl ? <Check className="h-3 w-3 text-[#34D399]" /> : <Copy className="h-3 w-3" />}
                  {copiedUrl ? 'Copied URL' : 'Copy URL'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onPreviewTarget(
                      resolved?.isPreset ? resolved.slug : targetInput.trim() || slugParam,
                      roleId,
                      mode,
                    );
                    onClose();
                  }}
                  className="btn-primary px-2.5 py-1 text-[11px]"
                >
                  <ExternalLink className="h-3 w-3" />
                  Preview Now
                </button>
              </div>
            </div>
            <div className="break-all font-mono-quiet text-[11px] text-[#E6EAF2]">{prodUrl}</div>
          </div>

          <div className="space-y-2 rounded-lg border border-[#1E2533] bg-[#0A0C10] p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-quiet text-[11px] text-[#8D99AE]">
                Ready Outreach Message
              </span>
              <button
                type="button"
                onClick={() => copyText(outreachText, 'msg')}
                className="btn-secondary px-2.5 py-1 text-[11px]"
              >
                {copiedMsg ? <Check className="h-3 w-3 text-[#34D399]" /> : <Copy className="h-3 w-3" />}
                {copiedMsg ? 'Copied Message' : 'Copy Message'}
              </button>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#9BA6B8]">
              {outreachText}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
