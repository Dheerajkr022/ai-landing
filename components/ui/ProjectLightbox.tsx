"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, LockOpen, Pause, Play, RotateCcw, X } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { EnrollButton } from "@/components/ui/EnrollButton";

export type LightboxMedia = {
  title: string;
  tag?: string;
  caption?: string;
  poster: string;
  videoSrc: string;
};

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function LightboxPlayer({
  item,
  completionMode = "enroll",
  onClose,
}: {
  item: LightboxMedia;
  completionMode?: "enroll" | "replay";
  onClose: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [hasEnded, setHasEnded] = useState(false);
  const [showPurchase, setShowPurchase] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const togglePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setHasEnded(false);
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const handleReplay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    setCurrentTime(0);
    setHasEnded(false);
    setShowPurchase(false);
    video.play().catch(() => {});
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    const video = videoRef.current;
    if (video && Number.isFinite(nextTime)) {
      video.currentTime = nextTime;
      setCurrentTime(nextTime);
      if (duration > 0 && nextTime < duration) {
        setHasEnded(false);
      }
    }
  };

  const progressPct =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  return (
    <div
      className={`relative w-full bg-black select-none ${
        hasEnded ? "min-h-[260px] sm:aspect-video" : "aspect-video"
      }`}
    >
      <video
        ref={videoRef}
        src={item.videoSrc}
        poster={item.poster}
        autoPlay
        playsInline
        preload="metadata"
        disablePictureInPicture
        onClick={togglePlayPause}
        onContextMenu={(e) => e.preventDefault()}
        onLoadedMetadata={() => {
          if (videoRef.current) setDuration(videoRef.current.duration || 0);
        }}
        onTimeUpdate={() => {
          if (videoRef.current) setCurrentTime(videoRef.current.currentTime || 0);
        }}
        onPlay={() => {
          setIsPlaying(true);
          setHasEnded(false);
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false);
          setHasEnded(true);
        }}
        className={`h-full w-full cursor-pointer object-contain ${
          hasEnded ? "absolute inset-0" : ""
        }`}
      />

      {hasEnded ? (
        <div className="relative z-10 flex min-h-[260px] flex-col items-center justify-center bg-[#050510]/92 px-5 py-6 text-center backdrop-blur-md sm:absolute sm:inset-0">
          {completionMode === "replay" ? (
            <div className="max-w-md space-y-4">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#25D9FF]/35 bg-[#25D9FF]/12 px-3 py-1 text-xs font-semibold text-[#25D9FF]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Onboarding Video Complete</span>
              </div>

              <h4 className="text-lg font-bold text-[#F8F8FF] sm:text-2xl">
                {item.title}
              </h4>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-gradient-to-r from-[#8B35FF] via-[#B44CFF] to-[#FF4FD8] px-5 py-3 text-sm font-semibold text-[#F8F8FF] shadow-[0_8px_24px_rgba(139,53,255,0.4)] transition-transform hover:scale-[1.02]"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Replay Video</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-[#10152E] px-5 py-3 text-sm font-semibold text-[#F8F8FF] transition-colors hover:border-white/35 hover:bg-[#192145]"
                >
                  <span>Close</span>
                </button>
              </div>
            </div>
          ) : !showPurchase ? (
            <div className="max-w-md space-y-4">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#25D9FF]/35 bg-[#25D9FF]/12 px-3 py-1 text-xs font-semibold text-[#25D9FF]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Preview Complete</span>
              </div>

              <h4 className="text-lg font-bold text-[#F8F8FF] sm:text-2xl">
                Ready to Master Projects Like This?
              </h4>

              <div className="flex flex-col items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setShowPurchase(true)}
                  className="group relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl border border-white/15 bg-gradient-to-r from-[#8B35FF] via-[#B44CFF] to-[#FF4FD8] px-6 py-3.5 text-sm font-semibold text-[#F8F8FF] shadow-[0_8px_30px_rgba(139,53,255,0.45)] transition-transform hover:scale-[1.02] sm:text-base"
                >
                  <span
                    aria-hidden="true"
                    className="animate-cta-shine pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  />
                  <LockOpen className="relative z-10 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="relative z-10">Unlock Complete Course</span>
                </button>

                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#B8BCD1] transition-colors hover:text-[#F8F8FF]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Replay Video</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="w-full max-w-md space-y-4 rounded-2xl border border-[#FFD45A]/35 bg-[#10152E]/95 p-5 shadow-[0_12px_40px_rgba(255,212,90,0.16)]">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#FFD45A] uppercase">
                  One-Time Payment · No Upsells
                </p>
                <h4 className="mt-1 text-lg font-bold text-[#F8F8FF] sm:text-xl">
                  {siteConfig.courseFullTitle}
                </h4>
                <p className="mt-1 text-xs text-[#B8BCD1] sm:text-sm">
                  14 Modules · 150+ Lessons · 21+ Hours · Free eBook &amp; Certificate
                </p>
              </div>

              <EnrollButton
                location="preview"
                label={`Purchase Complete Course – ${siteConfig.priceFormatted}`}
                variant="yellow"
                size="md"
                fullWidth
              />

              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#B8BCD1] transition-colors hover:text-[#F8F8FF]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Replay Video</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Minimal Custom Control Bar: Only Play/Pause + Video Time Scrubber */
        <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/90 via-black/65 to-transparent px-3.5 pt-8 pb-3 sm:px-4">
          <button
            type="button"
            onClick={togglePlayPause}
            aria-label={isPlaying ? "Pause video" : "Play video"}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#10152E]/90 text-[#F8F8FF] transition-colors hover:border-[#25D9FF]/60 hover:bg-[#8B35FF]"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
            )}
          </button>

          <span className="shrink-0 font-mono text-xs font-medium text-[#F8F8FF] tabular-nums">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>

          <input
            type="range"
            min={0}
            max={duration > 0 ? duration : 100}
            step={0.1}
            value={duration > 0 ? currentTime : 0}
            onChange={handleSeek}
            aria-label="Seek video timeline"
            style={{
              background: `linear-gradient(to right, #25D9FF ${progressPct}%, rgba(255, 255, 255, 0.25) ${progressPct}%)`,
            }}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full accent-[#25D9FF]"
          />
        </div>
      )}
    </div>
  );
}

export function ProjectLightbox({
  item,
  onClose,
  completionMode = "enroll",
}: {
  item: LightboxMedia | null;
  onClose: () => void;
  completionMode?: "enroll" | "replay";
}) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050510]/85 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#080B22] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div className="min-w-0">
                {item.tag ? (
                  <p className="text-xs font-semibold tracking-wider text-[#25D9FF] uppercase">
                    {item.tag}
                  </p>
                ) : null}
                <h3 className="truncate text-base font-semibold text-[#F8F8FF] sm:text-lg">
                  {item.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-[#10152E] text-[#F8F8FF] transition-colors hover:border-white/35 hover:bg-[#192145]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <LightboxPlayer
              key={item.videoSrc}
              item={item}
              completionMode={completionMode}
              onClose={onClose}
            />

            {item.caption ? (
              <p className="border-t border-white/10 px-5 py-3.5 text-sm text-[#B8BCD1]">
                {item.caption}
              </p>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
