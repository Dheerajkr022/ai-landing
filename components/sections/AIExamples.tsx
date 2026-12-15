"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { aiExamples, type VideoExample } from "@/lib/courseContent";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealSection, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { ProjectLightbox, type LightboxMedia } from "@/components/ui/ProjectLightbox";
import { trackEvent } from "@/components/analytics/events";

export function AIExamples() {
  const [activeExample, setActiveExample] = useState<LightboxMedia | null>(null);

  const openExample = (ex: VideoExample) => {
    trackEvent("view_project", { itemName: ex.title });
    setActiveExample({
      title: ex.title,
      tag: ex.category,
      caption: ex.caption,
      poster: ex.poster,
      videoSrc: ex.videoSrc,
    });
  };

  return (
    <section className="border-y border-white/10 bg-[#080B22]/60 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <SectionHeading
            eyebrow="See the Possibilities · AI in Action"
            title="Explore What You Can Create with AI & Editing"
            description="Watch real visual examples from the SkillBlaze AI Editing Lab showcase across mythology, commercials, action sequences, and consumer product ads."
            accent="purple"
          />
        </RevealSection>

        <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2">
          {aiExamples.map((example) => (
            <StaggerItem key={example.id}>
              <article className="group overflow-hidden rounded-2xl border border-white/10 bg-[#10152E]/90 transition-colors hover:border-[#B44CFF]/50">
                <button
                  type="button"
                  onClick={() => openExample(example)}
                  aria-label={`Play ${example.title} AI video example`}
                  className="relative block w-full cursor-pointer overflow-hidden bg-[#050510] text-left"
                  style={{ aspectRatio: `${example.width} / ${example.height}` }}
                >
                  <Image
                    src={example.poster}
                    alt={`${example.title} — ${example.category} preview`}
                    width={example.width}
                    height={example.height}
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050510]/85 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full border border-white/20 bg-[#050510]/75 px-3 py-1 text-xs font-medium text-[#25D9FF] backdrop-blur-md">
                    {example.category}
                  </span>
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#8B35FF]/90 text-white shadow-[0_0_28px_rgba(139,53,255,0.65)] transition-transform duration-200 group-hover:scale-110">
                      <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                    </span>
                  </span>
                </button>

                <div className="p-5">
                  <h3 className="text-lg font-semibold text-[#F8F8FF]">
                    {example.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#B8BCD1]">
                    {example.caption}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>

      <ProjectLightbox item={activeExample} onClose={() => setActiveExample(null)} />
    </section>
  );
}
