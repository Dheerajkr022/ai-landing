import Image from "next/image";
import { CheckCircle2, Quote } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { instructorInfo } from "@/lib/courseContent";
import { SectionHeading, GlowCard } from "@/components/ui/SectionHeading";
import { RevealSection } from "@/components/ui/MotionPrimitives";

export function InstructorSection() {
  return (
    <section
      id="instructor"
      className="scroll-mt-20 border-y border-white/10 bg-[#080B22]/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <SectionHeading
            eyebrow="Learn from Industry Expert"
            title="Meet Your Instructor"
            description="Guided by practical creative experience across animation, VFX, editing, and emerging AI tools."
            accent="purple"
          />
        </RevealSection>

        <RevealSection delay={0.08} className="mt-12">
          <GlowCard highlight className="overflow-hidden p-6 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <div className="relative mx-auto max-w-xs overflow-hidden rounded-2xl border border-white/15 bg-[#050510] shadow-xl">
                  <Image
                    src={siteConfig.assets.instructorPortrait}
                    alt={`${instructorInfo.name} — Founder of SkillBlaze`}
                    width={800}
                    height={800}
                    sizes="(max-width: 1024px) 320px, 340px"
                    className="h-auto w-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-8">
                <p className="text-xs font-semibold tracking-wider text-[#25D9FF] uppercase">
                  {instructorInfo.role}
                </p>
                <h3 className="mt-2 text-2xl font-bold text-[#F8F8FF] sm:text-3xl">
                  {instructorInfo.name}
                </h3>

                <blockquote className="mt-4 flex items-start gap-3 rounded-2xl border border-[#8B35FF]/30 bg-[#080B22]/90 p-4 text-sm leading-relaxed text-[#F8F8FF] sm:text-base">
                  <Quote
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#B44CFF]"
                    aria-hidden="true"
                  />
                  <span>{instructorInfo.mission}</span>
                </blockquote>

                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {instructorInfo.credentials.map((cred) => (
                    <li
                      key={cred}
                      className="flex items-start gap-2.5 text-sm text-[#B8BCD1]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD45A]"
                        aria-hidden="true"
                      />
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </GlowCard>
        </RevealSection>
      </div>
    </section>
  );
}
