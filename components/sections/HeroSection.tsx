"use client";

import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Film,
  BookOpen,
  Clock,
  Award,
  Volume2,
  VolumeX,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";
import { heroContent } from "@/lib/courseContent";
import { EnrollButton } from "@/components/ui/EnrollButton";
import { trackEvent } from "@/components/analytics/events";

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const muteBtnRef = useRef<HTMLButtonElement | null>(null);
  const hasUnmutedOnceRef = useRef(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const cleanup = () => {
      window.removeEventListener("pointerdown", handleInteraction, true);
      window.removeEventListener("touchstart", handleInteraction, true);
      window.removeEventListener("keydown", handleInteraction, true);
      window.removeEventListener("click", handleInteraction, true);
    };

    const handleInteraction = (event: Event) => {
      if (hasUnmutedOnceRef.current) {
        cleanup();
        return;
      }

      const target = event.target as Node | null;
      if (target && muteBtnRef.current?.contains(target)) {
        return;
      }

      const video = videoRef.current;
      if (!video) return;

      hasUnmutedOnceRef.current = true;
      video.muted = false;
      setIsMuted(false);
      video.play().catch(() => {});
      trackEvent("play_course_preview", {
        itemName: "Hero Showreel Unmuted",
        onceKey: "hero_video_unmute",
      });
      cleanup();
    };

    window.addEventListener("pointerdown", handleInteraction, { capture: true, passive: true });
    window.addEventListener("touchstart", handleInteraction, { capture: true, passive: true });
    window.addEventListener("keydown", handleInteraction, { capture: true });
    window.addEventListener("click", handleInteraction, { capture: true });

    return cleanup;
  }, []);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    hasUnmutedOnceRef.current = true;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      video.play().catch(() => {});
      trackEvent("play_course_preview", {
        itemName: "Hero Showreel Unmuted",
        onceKey: "hero_video_unmute",
      });
    }
  };

  return (
    <section
      id="course"
      className="relative scroll-mt-20 overflow-hidden border-b border-white/10 pt-6 pb-14 sm:pt-14 sm:pb-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 lg:order-1 lg:col-span-6"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-[#8B35FF]/40 bg-[#8B35FF]/15 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#e1c2ff] uppercase sm:px-3.5 sm:text-xs">
            {heroContent.eyebrow}
          </p>

          <h1 className="mt-4 text-[1.875rem] leading-[1.12] font-extrabold tracking-tight text-[#F8F8FF] sm:mt-5 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
            Master Video Editing.{" "}
            <span className="bg-gradient-to-r from-[#25D9FF] via-[#B44CFF] to-[#FF4FD8] bg-clip-text text-transparent">
              Create More with AI.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B8BCD1] sm:text-lg">
            {heroContent.subheadline}
          </p>

          <ul className="mt-6 space-y-2.5" aria-label="Course highlights">
            {heroContent.proofPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm text-[#F8F8FF] sm:text-base"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#25D9FF]"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div
            id="hero-cta-sentinel"
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <EnrollButton location="hero" size="lg" variant="primary" />
            <a
              href="#what-youll-learn"
              className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-[#10152E]/80 px-6 py-4 text-sm font-semibold text-[#F8F8FF] transition-colors hover:border-[#25D9FF]/50 hover:bg-[#151c3d] sm:text-base"
            >
              {siteConfig.secondaryCtaLabel}
            </a>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-[#B8BCD1] sm:text-sm">
            {heroContent.reassurance}
          </p>
        </motion.div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 lg:order-2 lg:col-span-6"
        >
          <div className="rounded-3xl border border-white/15 bg-[#10152E]/85 p-3 shadow-[0_24px_80px_rgba(139,53,255,0.22)]">
            <div
              className="relative overflow-hidden rounded-2xl bg-[#050510]"
              style={{ aspectRatio: "16 / 9" }}
            >
              <video
                ref={videoRef}
                src={siteConfig.assets.heroVideo.src}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label={siteConfig.assets.heroVideo.title}
                onVolumeChange={() => {
                  if (videoRef.current) setIsMuted(videoRef.current.muted);
                }}
                className="h-full w-full bg-black object-cover"
              />

              <button
                ref={muteBtnRef}
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute video" : "Mute video"}
                className="absolute right-3 bottom-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-[#050510]/80 px-3 py-1.5 text-xs font-medium text-[#F8F8FF] backdrop-blur-md transition-colors hover:border-[#25D9FF]/60 hover:bg-[#10152E]"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="h-3.5 w-3.5 text-[#FFD45A]" aria-hidden="true" />
                    <span>Unmute</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-[#25D9FF]" aria-hidden="true" />
                    <span>Sound on</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { icon: Film, label: "150+ Lessons", sub: "14 Modules" },
                { icon: Clock, label: "21+ Hours", sub: "Practical learning" },
                { icon: BookOpen, label: "Free eBook", sub: "Included" },
                { icon: Award, label: "Certificate", sub: "On completion" },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/10 bg-[#080B22]/90 px-2.5 py-2.5"
                  >
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold whitespace-nowrap text-[#F8F8FF] xl:text-xs">
                      <Icon className="h-3.5 w-3.5 shrink-0 text-[#25D9FF]" aria-hidden="true" />
                      <span>{stat.label}</span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#B8BCD1]">{stat.sub}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
