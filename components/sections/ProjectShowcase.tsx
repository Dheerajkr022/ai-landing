"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { showcaseProjects, type ShowcaseProject } from "@/lib/courseContent";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealSection, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { ProjectLightbox, type LightboxMedia } from "@/components/ui/ProjectLightbox";
import { EnrollButton } from "@/components/ui/EnrollButton";
import { trackEvent } from "@/components/analytics/events";

export function ProjectShowcase() {
  const [selectedProject, setSelectedProject] = useState<LightboxMedia | null>(null);

  const openProject = (project: ShowcaseProject) => {
    trackEvent("view_project", { itemName: project.title });
    setSelectedProject({
      title: project.title,
      tag: project.tag,
      caption: project.caption,
      poster: project.poster,
      videoSrc: project.videoSrc,
    });
  };

  return (
    <section id="projects" className="scroll-mt-20 border-y border-white/10 bg-[#080B22]/60 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <SectionHeading
            eyebrow="Project Showcase"
            title="Create Work Like This Through the Course"
            description="Every practical module guides you through building tangible projects — click any showcase below to watch the preview."
            accent="yellow"
          />
        </RevealSection>

        <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {showcaseProjects.map((project, idx) => (
            <StaggerItem
              key={project.id}
              className={idx === 0 ? "sm:col-span-2 lg:col-span-2" : ""}
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#10152E]/90 transition-colors hover:border-[#25D9FF]/45">
                <button
                  type="button"
                  onClick={() => openProject(project)}
                  aria-label={`Watch ${project.title} project preview`}
                  className="relative block w-full cursor-pointer overflow-hidden bg-[#050510] text-left"
                  style={{ aspectRatio: "16 / 9" }}
                >
                  <Image
                    src={project.poster}
                    alt={`${project.title} — ${project.tag} preview`}
                    width={project.width}
                    height={project.height}
                    sizes={
                      idx === 0
                        ? "(max-width: 640px) 100vw, 66vw"
                        : "(max-width: 640px) 100vw, 33vw"
                    }
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050510]/85 via-[#050510]/15 to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full border border-[#FFD45A]/35 bg-[#050510]/80 px-3 py-1 text-xs font-semibold text-[#FFD45A] backdrop-blur-md">
                    {project.tag}
                  </span>
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#050510]/80 text-[#F8F8FF] shadow-[0_0_24px_rgba(37,217,255,0.45)] transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#8B35FF]">
                      <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                    </span>
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold text-[#F8F8FF]">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#B8BCD1]">
                    {project.caption}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center">
          <p className="text-sm text-[#B8BCD1]">
            Watch any project preview above, or unlock every module and project file today.
          </p>
          <EnrollButton
            location="preview"
            label="Unlock Complete Course – ₹897"
            size="md"
          />
        </div>
      </div>

      <ProjectLightbox
        item={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
