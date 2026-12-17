import { Clapperboard, Layers, Smartphone, Workflow } from "lucide-react";
import { valueOutcomes } from "@/lib/courseContent";
import { SectionHeading, GlowCard } from "@/components/ui/SectionHeading";
import { RevealSection, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";

const iconMap = {
  layers: Layers,
  smartphone: Smartphone,
  workflow: Workflow,
  clapperboard: Clapperboard,
};

const accentStyleMap = {
  purple: "border-[#8B35FF]/35 bg-[#8B35FF]/15 text-[#d4a6ff]",
  cyan: "border-[#25D9FF]/35 bg-[#25D9FF]/15 text-[#25D9FF]",
  magenta: "border-[#FF4FD8]/35 bg-[#FF4FD8]/15 text-[#ff8ce6]",
  yellow: "border-[#FFD45A]/35 bg-[#FFD45A]/15 text-[#FFD45A]",
};

export function ValueProposition() {
  return (
    <section id="what-youll-learn" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <SectionHeading
            eyebrow="Why AI Editing Lab"
            title="Everything You Need to Start Creating"
            description="Today, video content powers Social Media, YouTube, Digital Marketing, Education, and Entertainment. Editing turns simple footage into a powerful story — across both mobile and desktop."
          />
        </RevealSection>

        <StaggerGrid className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {valueOutcomes.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <StaggerItem key={item.id}>
                <GlowCard className="flex h-full flex-col p-6">
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${accentStyleMap[item.accent]}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-[#F8F8FF]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#B8BCD1]">
                    {item.description}
                  </p>
                </GlowCard>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
