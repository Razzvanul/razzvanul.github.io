import { useEffect, useState } from 'react';

interface AmbientBackdropProps {
  src: string;
  fallbackSrc?: string;
  videoSrc?: string;
  opacityClass?: string;
  overlayClass?: string;
  className?: string;
}

/**
 * Renders a subtle, low-opacity atmospheric image (or optional single-play video)
 * behind open categories and hero stages without interfering with text contrast or clicks.
 */
export function AmbientBackdrop({
  src,
  fallbackSrc,
  videoSrc,
  opacityClass = 'opacity-[0.12]',
  overlayClass = 'from-[#0A0C10]/70 via-[#0A0C10]/85 to-[#0A0C10]',
  className = '',
}: AmbientBackdropProps) {
  const [activeSrc, setActiveSrc] = useState(src);
  const [imgFailed, setImgFailed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [allowVideo, setAllowVideo] = useState(false);

  useEffect(() => {
    setActiveSrc(src);
    setImgFailed(false);
    setVideoFailed(false);
  }, [src, fallbackSrc]);

  useEffect(() => {
    if (!videoSrc) {
      setAllowVideo(false);
      return;
    }
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    const saveData = Boolean(nav.connection?.saveData);
    setAllowVideo(!reduced && !saveData);
  }, [videoSrc]);

  const handleImgError = () => {
    if (fallbackSrc && activeSrc !== fallbackSrc) {
      setActiveSrc(fallbackSrc);
      return;
    }
    setImgFailed(true);
  };

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] select-none ${className}`}
    >
      {allowVideo && videoSrc && !videoFailed ? (
        <video
          key={videoSrc}
          src={videoSrc}
          poster={imgFailed ? undefined : activeSrc}
          muted
          playsInline
          autoPlay
          loop
          preload="metadata"
          onError={() => setVideoFailed(true)}
          className={`h-full w-full object-cover transition-opacity duration-500 ${opacityClass}`}
        />
      ) : !imgFailed ? (
        <img
          src={activeSrc}
          alt=""
          decoding="async"
          onError={handleImgError}
          className={`h-full w-full object-cover transition-opacity duration-500 ${opacityClass}`}
        />
      ) : null}
      <div className={`absolute inset-0 bg-gradient-to-b ${overlayClass}`} />
    </div>
  );
}
