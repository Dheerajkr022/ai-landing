import { Clapperboard, Compass, Monitor, Smartphone, ChevronRight } from "lucide-react";
import { learningJourney } from "@/lib/courseContent";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealSection, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";

const stageStyles = [
  {
    icon: Compass,
    badge: "border-[#25D9FF]/40 bg-[#25D9FF]/12 text-[#25D9FF]",
    node: "border-[#25D9FF]/60 bg-[#071829] text-[#25D9FF] shadow-[0_0_24px_rgba(37,217,255,0.28)]",
    topBar: "from-[#25D9FF] to-[#25D9FF]/20",
    hoverBorder: "hover:border-[#25D9FF]/45",
    dot: "bg-[#25D9FF]",
  },
  {
    icon: Monitor,
    badge: "border-[#B44CFF]/40 bg-[#8B35FF]/15 text-[#d9a8ff]",
    node: "border-[#B44CFF]/60 bg-[#170c2e] text-[#d9a8ff] shadow-[0_0_24px_rgba(139,53,255,0.32)]",
    topBar: "from-[#8B35FF] to-[#B44CFF]/25",
    hoverBorder: "hover:border-[#B44CFF]/45",
    dot: "bg-[#B44CFF]",
  },
  {
    icon: Smartphone,
    badge: "border-[#FF4FD8]/40 bg-[#FF4FD8]/12 text-[#ff9ce8]",
    node: "border-[#FF4FD8]/60 bg-[#240a26] text-[#ff9ce8] shadow-[0_0_24px_rgba(255,79,216,0.28)]",
    topBar: "from-[#FF4FD8] to-[#FF4FD8]/20",
    hoverBorder: "hover:border-[#FF4FD8]/45",
    dot: "bg-[#FF4FD8]",
  },
  {
    icon: Clapperboard,
    badge: "border-[#FFD45A]/40 bg-[#FFD45A]/12 text-[#FFD45A]",
    node: "border-[#FFD45A]/60 bg-[#231b08] text-[#FFD45A] shadow-[0_0_24px_rgba(255,212,90,0.26)]",
    topBar: "from-[#FFD45A] to-[#FFD45A]/20",
    hoverBorder: "hover:border-[#FFD45A]/45",
    dot: "bg-[#FFD45A]",
  },
];

export function LearningJourney() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <SectionHeading
            eyebrow="Your Complete Learning Journey"
            title="Understand. Explore. Practise. Create."
            description="Progress step by step from creative fundamentals to desktop software, mobile editing, and five real-world practical projects."
          />
        </RevealSection>

        <div className="mt-12">
          {/* Desktop connected timeline track */}
          <div className="relative mb-6 hidden lg:block">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-[12.5%] left-[12.5%] h-[2px] -translate-y-1/2 bg-gradient-to-r from-[#25D9FF]/60 via-[#8B35FF]/70 via-60% to-[#FFD45A]/70"
            />
            <div className="relative grid grid-cols-4 gap-5">
              {learningJourney.map((item, idx) => {
                const style = stageStyles[idx] ?? stageStyles[0];
                const Icon = style.icon;
                return (
                  <div
                    key={item.stage}
                    className="relative flex items-center justify-center"
                  >
                    <div
                      className={`inline-flex h-12 items-center gap-2.5 rounded-2xl border px-4 backdrop-blur-md ${style.node}`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="font-mono text-xs font-bold tracking-wider uppercase whitespace-nowrap">
                        {item.stage}
                      </span>
                    </div>

                    {idx < learningJourney.length - 1 ? (
                      <ChevronRight
                        aria-hidden="true"
                        className="absolute -right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35"
                      />
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stage cards */}
          <StaggerGrid className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {learningJourney.map((item, idx) => {
              const style = stageStyles[idx] ?? stageStyles[0];
              const Icon = style.icon;
              return (
                <StaggerItem key={item.stage}>
                  <article
                    className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#10152E]/90 p-6 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 ${style.hoverBorder}`}
                  >
                    <div
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${style.topBar}`}
                    />

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border lg:hidden ${style.badge}`}
                        >
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-xs font-bold tracking-wider text-[#B8BCD1] uppercase whitespace-nowrap">
                          {item.stage}
                        </span>
                      </div>

                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${style.badge}`}
                      >
                        {item.modulesRange}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-bold tracking-tight text-[#F8F8FF]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#B8BCD1]">
                      {item.description}
                    </p>

                    <div className="mt-auto pt-5">
                      <div className="flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                        {item.tools.map((tool) => (
                          <span
                            key={tool}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#080B22]/90 px-2.5 py-1 text-xs font-medium text-[#F8F8FF]"
                          >
                            <span
                              aria-hidden="true"
                              className={`h-1.5 w-1.5 rounded-full ${style.dot}`}
                            />
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
