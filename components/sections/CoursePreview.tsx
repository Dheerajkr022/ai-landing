import { siteConfig } from "@/lib/siteConfig";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VideoPreview } from "@/components/ui/VideoPreview";
import { EnrollButton } from "@/components/ui/EnrollButton";
import { RevealSection } from "@/components/ui/MotionPrimitives";

export function CoursePreview() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <SectionHeading
            eyebrow="Course Intro"
            title="See How the Course Works"
            description="Watch this short video to explore the modules, lessons and learning journey. Get a glimpse of what you'll learn!"
          />
        </RevealSection>

        <RevealSection delay={0.08} className="mt-10">
          <VideoPreview
            poster={siteConfig.assets.introVideo.poster}
            videoSrc={siteConfig.assets.introVideo.src}
            title={siteConfig.assets.introVideo.title}
            width={854}
            height={480}
            badge="Course Intro · 2:00 Preview"
            analyticsEvent="play_course_preview"
          />
        </RevealSection>

        <div className="mt-8 flex flex-col items-center gap-3 text-center">
          <EnrollButton location="preview" size="lg" />
          <p className="text-xs text-[#B8BCD1] sm:text-sm">
            Instant access to all 14 modules · One-time ₹897 payment
          </p>
        </div>
      </div>
    </section>
  );
}
