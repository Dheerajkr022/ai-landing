"use client";

import { useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Mail,
  MessageCircle,
  Play,
  Rocket,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { thankYouContent, type OnboardingVideo } from "@/lib/courseContent";
import { GlowCard, SectionHeading } from "@/components/ui/SectionHeading";
import { RevealSection, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { ProjectLightbox, type LightboxMedia } from "@/components/ui/ProjectLightbox";

export function ThankYouContent() {
  const [activeVideo, setActiveVideo] = useState<LightboxMedia | null>(null);

  const openVideo = (item: OnboardingVideo) => {
    setActiveVideo({
      title: item.title,
      tag: item.step,
      caption: item.description,
      poster: item.poster,
      videoSrc: item.videoSrc,
    });
  };

  return (
    <>
      {/* Welcome Hero */}
      <section className="relative overflow-hidden border-b border-white/10 pt-10 pb-14 sm:pt-14 sm:pb-20">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#25D9FF]/40 bg-[#25D9FF]/12 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#25D9FF] uppercase">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{thankYouContent.eyebrow}</span>
            </p>

            <h1 className="mt-4 text-3xl leading-[1.12] font-extrabold tracking-tight text-[#F8F8FF] sm:mt-5 sm:text-5xl">
              Welcome to{" "}
              <span className="bg-gradient-to-r from-[#25D9FF] via-[#B44CFF] to-[#FF4FD8] bg-clip-text text-transparent">
                AI Editing Lab
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#B8BCD1] sm:text-lg">
              {thankYouContent.subtitle}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={siteConfig.contact.coursePortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl border border-white/15 bg-gradient-to-r from-[#8B35FF] via-[#B44CFF] to-[#FF4FD8] px-6 py-3.5 text-sm font-semibold text-[#F8F8FF] shadow-[0_8px_30px_rgba(139,53,255,0.4)] transition-transform hover:scale-[1.01] sm:text-base"
              >
                <span
                  aria-hidden="true"
                  className="animate-cta-shine pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                />
                <span className="relative z-10">Open Course Portal</span>
                <ExternalLink className="relative z-10 h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={siteConfig.contact.whatsappCommunityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#FFD45A]/40 bg-[#10152E] px-6 py-3.5 text-sm font-semibold text-[#FFD45A] transition-colors hover:border-[#FFD45A]/80 hover:bg-[#1a1f3d] sm:text-base"
              >
                <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Join WhatsApp Community</span>
              </a>
            </div>
          </div>

          {/* Featured Thank You Welcome Video */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-white/15 bg-[#10152E]/85 p-3 shadow-[0_24px_80px_rgba(139,53,255,0.2)]">
              <button
                type="button"
                onClick={() => openVideo(thankYouContent.welcomeVideo)}
                aria-label="Play Thank You and Welcome Video"
                className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl bg-[#050510] text-left"
                style={{ aspectRatio: "854 / 480" }}
              >
                <Image
                  src={thankYouContent.welcomeVideo.poster}
                  alt={thankYouContent.welcomeVideo.title}
                  width={thankYouContent.welcomeVideo.width}
                  height={thankYouContent.welcomeVideo.height}
                  preload={true}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050510]/85 via-[#050510]/15 to-transparent" />
                <span className="absolute top-3 left-3 rounded-full border border-[#25D9FF]/35 bg-[#050510]/80 px-3 py-1 text-xs font-semibold text-[#25D9FF] backdrop-blur-md">
                  Watch First
                </span>
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-[#8B35FF]/90 text-white shadow-[0_0_32px_rgba(139,53,255,0.65)] transition-transform duration-200 group-hover:scale-110">
                    <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                  </span>
                </span>
              </button>
              <div className="px-2 pt-3 pb-1">
                <p className="text-sm font-semibold text-[#F8F8FF]">
                  {thankYouContent.welcomeVideo.title}
                </p>
                <p className="mt-0.5 text-xs text-[#B8BCD1]">
                  {thankYouContent.welcomeVideo.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Onboarding Videos Grid */}
      <section className="border-b border-white/10 bg-[#080B22]/60 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <SectionHeading
              eyebrow="Getting Started"
              title="Watch These 4 Quick Onboarding Videos"
              description="Follow these short walkthroughs so you can access lessons on web or mobile, join live Q&A sessions, and set up your certificate name correctly."
              accent="purple"
            />
          </RevealSection>

          <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2">
            {thankYouContent.onboardingVideos.map((video) => (
              <StaggerItem key={video.id}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#10152E]/90 transition-colors hover:border-[#25D9FF]/45">
                  <button
                    type="button"
                    onClick={() => openVideo(video)}
                    aria-label={`Play ${video.title}`}
                    className="relative block w-full cursor-pointer overflow-hidden bg-[#050510] text-left"
                    style={{ aspectRatio: `${video.width} / ${video.height}` }}
                  >
                    <Image
                      src={video.poster}
                      alt={video.title}
                      width={video.width}
                      height={video.height}
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050510]/85 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 rounded-full border border-white/20 bg-[#050510]/80 px-3 py-1 font-mono text-xs font-semibold text-[#FFD45A] backdrop-blur-md">
                      {video.step}
                    </span>
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#050510]/85 text-[#F8F8FF] shadow-[0_0_24px_rgba(37,217,255,0.45)] transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#8B35FF]">
                        <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                      </span>
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="text-lg font-bold text-[#F8F8FF]">
                      {video.title}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#B8BCD1]">
                      {video.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Community & Direct WhatsApp Action Buttons */}
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Join Our Community",
                subtitle: "Get Access Now",
                href: siteConfig.contact.whatsappCommunityUrl,
              },
              {
                title: "Introduce Yourself to Our Team",
                subtitle: "So We Can Support You Better",
                href: siteConfig.contact.whatsappEnrolledUrl,
              },
              {
                title: "Interested in Live Classes?",
                subtitle: "We Will Share Details",
                href: siteConfig.contact.whatsappLiveClassesUrl,
              },
            ].map((action) => (
              <a
                key={action.title}
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3.5 rounded-2xl border border-[#25D366]/55 bg-[#041d11]/90 px-4 py-3.5 shadow-[0_0_24px_rgba(37,211,102,0.2)] transition-all hover:border-[#25D366] hover:bg-[#072a19] hover:shadow-[0_0_32px_rgba(37,211,102,0.35)]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#25D366]/60 bg-[#25D366]/15 text-[#25D366]">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="h-8 w-px shrink-0 bg-white/15" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm leading-snug font-bold text-[#F8F8FF] sm:text-[15px]">
                    {action.title}
                  </span>
                  <span className="mt-0.5 block text-xs leading-snug text-[#B8BCD1]">
                    {action.subtitle}
                  </span>
                </span>
                <ChevronRight
                  className="h-5 w-5 shrink-0 text-[#F8F8FF]/80 transition-transform group-hover:translate-x-0.5 group-hover:text-[#25D366]"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2.5 rounded-2xl border border-[#B44CFF]/50 bg-[#10152E]/90 px-5 py-2.5 shadow-[0_0_28px_rgba(180,76,255,0.25)]">
              <Rocket className="h-5 w-5 text-[#FFD45A]" aria-hidden="true" />
              <span className="text-lg font-extrabold tracking-tight text-[#F8F8FF] sm:text-xl">
                You&apos;re All Set!
              </span>
            </div>
            <p className="mt-2.5 text-base font-bold text-[#B8BCD1] sm:text-lg">
              Happy Learning!
            </p>
          </div>
        </div>
      </section>

      {/* Important Checklist & Direct Support */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <GlowCard className="p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#FFD45A]/35 bg-[#FFD45A]/12 text-[#FFD45A]">
                <UserCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-lg font-bold text-[#F8F8FF]">
                Check Your Profile Name
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#B8BCD1]">
                Enter your exact full name in your SkillBlaze user profile before starting. Your Certificate of Completion uses your profile name and cannot be edited after generation.
              </p>
            </GlowCard>

            <GlowCard className="p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#25D9FF]/35 bg-[#25D9FF]/12 text-[#25D9FF]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-lg font-bold text-[#F8F8FF]">
                Need Help? Share Screenshots
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#B8BCD1]">
                If you ever get stuck during a lesson, reach out via SkillBlaze chat or support with relevant screenshots so our team can help you quickly.
              </p>
            </GlowCard>

            <GlowCard highlight className="flex flex-col justify-between p-6">
              <div>
                <h2 className="text-lg font-bold text-[#F8F8FF]">
                  Direct Support Channels
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#B8BCD1]">
                  Connect with SkillBlaze anytime for onboarding or course access questions.
                </p>
              </div>

              <div className="mt-5 space-y-2.5">
                <a
                  href={siteConfig.contact.whatsappEnrolledUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-white/15 bg-[#080B22] px-4 py-2.5 text-sm font-medium text-[#F8F8FF] transition-colors hover:border-[#FFD45A]/50"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#FFD45A]" aria-hidden="true" />
                  <span>WhatsApp: {siteConfig.contact.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-2 rounded-xl border border-white/15 bg-[#080B22] px-4 py-2.5 text-sm font-medium text-[#F8F8FF] transition-colors hover:border-[#25D9FF]/50"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#25D9FF]" aria-hidden="true" />
                  <span className="truncate">{siteConfig.contact.email}</span>
                </a>
              </div>
            </GlowCard>
          </div>
        </div>
      </section>

      <ProjectLightbox
        item={activeVideo}
        onClose={() => setActiveVideo(null)}
        completionMode="replay"
      />
    </>
  );
}
