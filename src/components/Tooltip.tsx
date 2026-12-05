import { ReactNode, useEffect, useId, useRef, useState } from 'react';

interface TooltipProps {
  label: string;
  detail?: string;
  align?: 'center' | 'start' | 'end';
  children: ReactNode;
}

export function Tooltip({ label, detail, align = 'center', children }: TooltipProps) {
  const [open, setOpen] = useState(false);
  const [placeBelow, setPlaceBelow] = useState(false);
  const tooltipId = useId();
  const wrapperRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleOpen = () => {
    if (wrapperRef.current) {
      const rect = wrapperRef.current.getBoundingClientRect();
      setPlaceBelow(rect.top < 140);
    }
    setOpen(true);
  };

  const positionClass =
    align === 'start'
      ? 'left-0'
      : align === 'end'
        ? 'right-0'
        : 'left-1/2 -translate-x-1/2';

  const verticalClass = placeBelow ? 'top-full mt-2' : 'bottom-full mb-2';

  return (
    <span
      ref={wrapperRef}
      className="relative inline-flex"
      onMouseEnter={handleOpen}
      onMouseLeave={() => setOpen(false)}
      onFocus={handleOpen}
      onBlur={() => setOpen(false)}
      aria-describedby={open ? tooltipId : undefined}
    >
      {children}
      <span
        id={tooltipId}
        role="tooltip"
        aria-hidden={!open}
        className={`pointer-events-none absolute z-50 w-56 max-w-[calc(100vw-2rem)] rounded-lg border border-[#2F3B52] bg-[#11151D] px-3 py-2 text-left shadow-xl transition-opacity duration-150 ${verticalClass} ${positionClass} ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span className="block font-mono-quiet text-[11px] font-semibold text-[#E06C44]">
          {label}
        </span>
        {detail && (
          <span className="mt-0.5 block text-[11px] leading-snug text-[#9BA6B8]">{detail}</span>
        )}
      </span>
    </span>
  );
}
