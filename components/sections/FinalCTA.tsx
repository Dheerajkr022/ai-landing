import { siteConfig } from "@/lib/siteConfig";
import { EnrollButton } from "@/components/ui/EnrollButton";
import { RevealSection } from "@/components/ui/MotionPrimitives";

export function FinalCTA() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="relative overflow-hidden rounded-3xl border border-[#8B35FF]/45 bg-gradient-to-br from-[#10152E] via-[#080B22] to-[#150c2e] px-6 py-12 text-center shadow-[0_24px_80px_rgba(139,53,255,0.22)] sm:px-12 sm:py-16">
            <p className="text-xs font-semibold tracking-wider text-[#25D9FF] uppercase">
              {siteConfig.courseFullTitle}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#F8F8FF] sm:text-4xl">
              Ready to Create with AI?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#B8BCD1] sm:text-lg">
              Explore the complete AI Editing Lab course and start learning practical creative workflows across mobile and desktop.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3">
              <EnrollButton location="final" variant="primary" size="lg" />
              <p className="text-xs text-[#B8BCD1] sm:text-sm">
                One-time payment of {siteConfig.priceFormatted} · 14 Modules · 150+ Lessons · Free eBook &amp; Certificate
              </p>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
