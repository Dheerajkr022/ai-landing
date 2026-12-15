"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { trackEvent } from "@/components/analytics/events";

type VideoPreviewProps = {
  poster: string;
  videoSrc: string;
  title: string;
  width: number;
  height: number;
  analyticsEvent?: "play_course_preview" | "view_project";
  badge?: string;
  preloadPoster?: boolean;
  className?: string;
};

export function VideoPreview({
  poster,
  videoSrc,
  title,
  width,
  height,
  analyticsEvent = "play_course_preview",
  badge,
  preloadPoster = false,
  className = "",
}: VideoPreviewProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    setIsPlaying(true);
    trackEvent(analyticsEvent, { itemName: title });
  };

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/15 bg-[#080B22] shadow-[0_20px_60px_rgba(0,0,0,0.65)] ${className}`}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {isPlaying ? (
        <video
          src={videoSrc}
          poster={poster}
          controls
          autoPlay
          playsInline
          preload="metadata"
          aria-label={title}
          className="h-full w-full bg-black object-cover"
        />
      ) : (
        <button
          type="button"
          onClick={handlePlay}
          aria-label={`Play ${title}`}
          className="group relative block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#25D9FF]"
        >
          <Image
            src={poster}
            alt={title}
            width={width}
            height={height}
            preload={preloadPoster}
            sizes="(max-width: 768px) 100vw, 60vw"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050510]/85 via-[#050510]/20 to-transparent" />

          {badge ? (
            <span className="absolute top-3 left-3 rounded-full border border-white/20 bg-[#050510]/80 px-3 py-1 text-xs font-medium text-[#F8F8FF] backdrop-blur-md">
              {badge}
            </span>
          ) : null}

          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#8B35FF]/90 text-white shadow-[0_0_32px_rgba(139,53,255,0.65)] transition-transform duration-200 group-hover:scale-110 sm:h-16 sm:w-16">
              <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
