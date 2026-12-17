import { faqItems } from "@/lib/courseContent";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { RevealSection } from "@/components/ui/MotionPrimitives";

export function FAQSection() {
  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-white/10 bg-[#080B22]/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Clear Answers Before You Enrol"
            description="Everything you need to know about prerequisites, mobile vs. desktop tools, AI tool subscriptions, support, updates, and your certificate."
          />
        </RevealSection>

        <RevealSection delay={0.08} className="mt-10">
          <Accordion items={faqItems} defaultOpenId="faq-1" />
        </RevealSection>
      </div>
    </section>
  );
}
