import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Maximize2, Minimize2, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { useDialogA11y } from '../hooks/useDialogA11y';

interface QuizazoDemoModalProps {
  open: boolean;
  onClose: () => void;
}

interface VideoChapter {
  sec: number;
  stamp: string;
  label: string;
}

const DEMO_DURATION_SEC = 75;
const VIDEO_SRC = './media/quizazo-demo.mp4';
const POSTER_SRC = './media/quizazo-poster.webp';
const LIVE_BUILD_URL = 'https://quizazo.app/';

const DEMO_CHAPTERS: VideoChapter[] = [
  { sec: 0, stamp: '00:00', label: 'Live Gameplay Hook' },
  { sec: 6, stamp: '00:06', label: 'Buzzer, Matchweek & Modes' },
  { sec: 21, stamp: '00:21', label: 'Career, Quests & Stamps' },
  { sec: 35, stamp: '00:35', label: 'Desktop + Mobile Sync' },
  { sec: 50, stamp: '00:50', label: 'Mid-Match Reload QA Recovery' },
];

function formatTimestamp(seconds: number): string {
  const safe = Number.isFinite(seconds) && seconds >= 0 ? Math.floor(seconds) : 0;
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getActiveChapterSec(currentTime: number): number {
  let active = DEMO_CHAPTERS[0].sec;
  for (const ch of DEMO_CHAPTERS) {
    if (currentTime + 0.15 >= ch.sec) {
      active = ch.sec;
    }
  }
  return active;
}

export function QuizazoDemoModal({ open, onClose }: QuizazoDemoModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const pendingSeekRef = useRef<number | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(DEMO_DURATION_SEC);
  const [hasStarted, setHasStarted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const resetPlayback = useCallback(() => {
    const video = videoRef.current;
    if (video) {
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        // Ignore if metadata not yet loaded
      }
    }
    pendingSeekRef.current = null;
    setIsPlaying(false);
    setCurrentTime(0);
    setHasStarted(false);
  }, []);

  const handleClose = useCallback(() => {
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    }
    resetPlayback();
    onClose();
  }, [onClose, resetPlayback]);

  useDialogA11y(open, dialogRef, handleClose);

  useEffect(() => {
    if (!open) {
      resetPlayback();
      return;
    }
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      resetPlayback();
    };
  }, [open, resetPlayback]);

  if (!open) return null;

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      setHasStarted(true);
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const seekTo = (sec: number, autoplay: boolean) => {
    const video = videoRef.current;
    const clamped = Math.max(0, Math.min(duration || DEMO_DURATION_SEC, sec));
    setCurrentTime(clamped);
    setHasStarted(true);
    if (!video) return;

    if (video.readyState >= 1) {
      video.currentTime = clamped;
      if (autoplay && video.paused) {
        void video.play().catch(() => {});
      }
    } else {
      pendingSeekRef.current = clamped;
      video.load();
      if (autoplay) {
        void video.play().catch(() => {});
      }
    }
  };

  const toggleFullscreen = () => {
    const target = viewportRef.current;
    const video = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
      return;
    }
    if (target?.requestFullscreen) {
      void target.requestFullscreen().catch(() => {
        video?.webkitEnterFullscreen?.();
      });
    } else {
      video?.webkitEnterFullscreen?.();
    }
  };

  const effectiveDuration = duration > 0 ? duration : DEMO_DURATION_SEC;
  const progressPct = Math.min(100, Math.max(0, (currentTime / effectiveDuration) * 100));
  const activeChapterSec = getActiveChapterSec(currentTime);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quizazo 75-second demo walkthrough"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      className="no-print fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#0d0f12]/90 p-3 sm:p-6"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="w-full max-w-4xl border border-[#262b35] bg-[#14171c] text-[#E6EAF2] focus:outline-none"
      >
        {/* Top Telemetry Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262b35] bg-[#0d0f12] px-3.5 py-2.5 sm:px-4">
          <div className="flex min-w-0 items-center gap-2 font-mono-quiet text-[11px] tracking-wider text-[#9BA6B8]">
            <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-[#f97316]" />
            <span className="truncate text-[#E6EAF2]">
              ARTIFACT // QUIZAZO.APP · 60FPS MULTIPLAYER &amp; QA WALKTHROUGH
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={LIVE_BUILD_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 border border-[#262b35] bg-[#14171c] px-2.5 py-1 font-mono-quiet text-[11px] text-[#E6EAF2] transition-colors hover:border-[#f97316] hover:text-[#f97316] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f97316]"
            >
              Open Live Build
              <ArrowUpRight className="h-3 w-3 text-[#f97316]" />
            </a>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close demo modal"
              className="inline-flex h-7 w-7 items-center justify-center border border-[#262b35] bg-[#14171c] font-mono-quiet text-sm text-[#9BA6B8] transition-colors hover:border-[#f97316] hover:text-[#E6EAF2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f97316]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* 16:9 Video Viewport + Custom Controls */}
        <div className="space-y-3 p-3.5 sm:p-4">
          <div
            ref={viewportRef}
            className="flex flex-col border border-[#262b35] bg-[#0d0f12]"
          >
            <div className="relative aspect-video w-full bg-[#0d0f12]">
              <video
                ref={videoRef}
                src={VIDEO_SRC}
                poster={POSTER_SRC}
                preload="none"
                playsInline
                onClick={togglePlay}
                onLoadedMetadata={(e) => {
                  const vid = e.currentTarget;
                  if (Number.isFinite(vid.duration) && vid.duration > 0) {
                    setDuration(vid.duration);
                  }
                  if (pendingSeekRef.current !== null) {
                    vid.currentTime = pendingSeekRef.current;
                    setCurrentTime(pendingSeekRef.current);
                    pendingSeekRef.current = null;
                  }
                }}
                onTimeUpdate={(e) => {
                  setCurrentTime(e.currentTarget.currentTime);
                }}
                onPlay={() => {
                  setIsPlaying(true);
                  setHasStarted(true);
                }}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                onVolumeChange={(e) => setIsMuted(e.currentTarget.muted)}
                className="h-full w-full cursor-pointer object-contain bg-[#0d0f12]"
              />

              {!isPlaying && (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={hasStarted ? 'Resume demo video' : 'Play demo video'}
                  className="absolute inset-0 flex items-center justify-center bg-[#0d0f12]/25 transition-colors hover:bg-[#0d0f12]/10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#f97316]"
                >
                  <span className="inline-flex items-center gap-2 border border-[#262b35] bg-[#14171c] px-4 py-2 font-mono-quiet text-xs font-semibold text-[#E6EAF2]">
                    <Play className="h-3.5 w-3.5 fill-[#f97316] text-[#f97316]" />
                    {hasStarted ? 'RESUME // 01:15' : 'PLAY DEMO // 01:15'}
                  </span>
                </button>
              )}
            </div>

            {/* Custom Controls Bar */}
            <div className="flex items-center gap-2.5 border-t border-[#262b35] bg-[#14171c] px-3 py-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[#262b35] bg-[#0d0f12] text-[#E6EAF2] transition-colors hover:border-[#f97316] hover:text-[#f97316] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f97316]"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[#262b35] bg-[#0d0f12] text-[#E6EAF2] transition-colors hover:border-[#f97316] hover:text-[#f97316] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f97316]"
              >
                {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              </button>

              {/* Scrubbable Progress Rail */}
              <div className="relative flex h-7 min-w-0 flex-1 items-center focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#f97316]">
                <div className="relative h-2 w-full border border-[#262b35] bg-[#0d0f12]">
                  <div
                    className="h-full bg-[#f97316] transition-[width] duration-75"
                    style={{ width: `${progressPct}%` }}
                  />
                  {DEMO_CHAPTERS.slice(1).map((ch) => (
                    <span
                      key={ch.sec}
                      aria-hidden="true"
                      style={{ left: `${(ch.sec / effectiveDuration) * 100}%` }}
                      className="absolute top-0 bottom-0 w-px bg-[#262b35]"
                    />
                  ))}
                </div>
                <input
                  type="range"
                  min={0}
                  max={effectiveDuration}
                  step={0.1}
                  value={Math.min(currentTime, effectiveDuration)}
                  onChange={(e) => seekTo(Number(e.target.value), false)}
                  aria-label="Scrub video progress"
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
              </div>

              <span className="shrink-0 font-mono-quiet text-[11px] text-[#9BA6B8]">
                <span className="text-[#E6EAF2]">{formatTimestamp(currentTime)}</span> / 01:15
              </span>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[#262b35] bg-[#0d0f12] text-[#E6EAF2] transition-colors hover:border-[#f97316] hover:text-[#f97316] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f97316]"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-3.5 w-3.5" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* 5 Clickable Chapter Buttons */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between font-mono-quiet text-[10px] uppercase tracking-wider text-[#8D99AE]">
              <span>Chapters // Click to Jump</span>
              <span>1920×1080 · H.264 · AAC</span>
            </div>
            <div
              role="group"
              aria-label="Video chapters"
              className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5"
            >
              {DEMO_CHAPTERS.map((chapter) => {
                const isActive = activeChapterSec === chapter.sec;
                return (
                  <button
                    key={chapter.sec}
                    type="button"
                    onClick={() => seekTo(chapter.sec, true)}
                    aria-pressed={isActive}
                    data-chapter-sec={chapter.sec}
                    className={`flex min-w-0 flex-row items-center justify-between gap-2 border px-2.5 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f97316] lg:flex-col lg:items-start lg:justify-start lg:gap-1 ${
                      isActive
                        ? 'border-[#f97316] bg-[#0d0f12] text-[#E6EAF2]'
                        : 'border-[#262b35] bg-[#0d0f12] text-[#9BA6B8] hover:border-[#f97316]/60 hover:text-[#E6EAF2]'
                    }`}
                  >
                    <span
                      className={`shrink-0 font-mono-quiet text-[11px] font-semibold ${
                        isActive ? 'text-[#f97316]' : 'text-[#8D99AE]'
                      }`}
                    >
                      {chapter.stamp}
                    </span>
                    <span className="min-w-0 truncate text-xs font-medium lg:whitespace-normal lg:leading-snug">
                      {chapter.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
