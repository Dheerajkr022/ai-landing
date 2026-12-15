import { siteConfig } from "@/lib/siteConfig";
import { instructorInfo } from "@/lib/courseContent";
import { AmbientOrbs } from "@/components/ui/MotionPrimitives";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { MobileStickyCTA } from "@/components/layout/MobileStickyCTA";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ValueProposition } from "@/components/sections/ValueProposition";
import { AIExamples } from "@/components/sections/AIExamples";
import { CourseCurriculum } from "@/components/sections/CourseCurriculum";
import { ShortFilmWorkflow } from "@/components/sections/ShortFilmWorkflow";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { InstructorSection } from "@/components/sections/InstructorSection";
import { StudentReviews } from "@/components/sections/StudentReviews";
import { PricingSection } from "@/components/sections/PricingSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

const courseStructuredData = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: siteConfig.courseFullTitle,
  description:
    "A complete learning programme to master video editing, storytelling, professional desktop and mobile tools, and AI-powered creative workflows through real-world projects.",
  provider: {
    "@type": "Organization",
    name: siteConfig.brandName,
    url: siteConfig.siteUrl,
  },
  instructor: {
    "@type": "Person",
    name: instructorInfo.name,
  },
  offers: {
    "@type": "Offer",
    price: siteConfig.priceValue,
    priceCurrency: siteConfig.currency,
    availability: "https://schema.org/InStock",
    url: siteConfig.checkoutUrl || `${siteConfig.siteUrl}/ai-editing-lab`,
  },
};

export default function HomePage() {
  return (
    <div id="top" className="relative flex min-h-screen flex-col">
      <AmbientOrbs />
      <AnnouncementBar />
      <Header />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <ValueProposition />
        <AIExamples />
        <CourseCurriculum />
        <ShortFilmWorkflow />
        <ProjectShowcase />
        <InstructorSection />
        <StudentReviews />
        <PricingSection />
        <FAQSection />
        <FinalCTA />
      </main>

      <Footer />
      <MobileStickyCTA />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(courseStructuredData),
        }}
      />
    </div>
  );
}
